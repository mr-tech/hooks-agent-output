#!/usr/bin/env bash
# uat-local-stack.sh up [--seed] | serve <sha> | images | status | down
#
# The hooks UAT walk's local stack. Its database is a postgres:16 container `hooks-postgres-local` on the host and port of
# website/.env.local's DATABASE_URL, with that URL's user, password and database. Local only: a URL whose host is not
# loopback is refused before any container, network or schema act. The URL and its password are never printed.
#
#   up           create (labelled), or reuse or start the tool's own container, wait until it accepts connections,
#                push project-utils/prisma/schema.prisma (db push --skip-generate), fail if a stored message id is below
#                900000000000001, move "Messages_id_seq" past every stored id, print the next id and the table count
#   up --seed    the same, applying seed.sql before the id check; only to an empty container this call created
#   serve <sha>  `next dev` of website at <sha> on http://127.0.0.1:3000/, from a `git archive` export under the state
#                folder with its own `pnpm install --frozen-lockfile --offline --ignore-scripts`; never the website tree.
#                Refused unless the tool's container is running, ready, holds no message id below 900000000000001 and its
#                next message id is at least 900000000000001. The build reads only the env file the tool writes (mode
#                600, values never printed): the tool's database URL; NEXTAUTH_URL set to the served URL; from
#                .env.local, NEXT_PUBLIC_DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, NEXTAUTH_SECRET, DISCORD_URL and
#                DISCORD_BOT_TOKEN, and the REDIS* keys when REDISHOST is loopback; a dummy value for every other key
#                website's env schema names, Pusher, the CDN and the preview service among them. So a save that updates
#                an existing message errors at the Pusher publish after its database write. It runs as a systemd user
#                unit, memory-capped (3G) and time-capped (4 h), and counts as started only when the port's listener is
#                in that unit. The last line printed is `serve: <sha12> at <url> ...`
#   images       the fixture image server on http://127.0.0.1:8765/, every response Cache-Control: no-store:
#                /good/<name>.png 200, /slow/<ms>/<name>.png 200 after <ms> (0 to 60000), /missing/<name>.png and
#                anything else 404. A systemd user unit, capped as serve is. The last line printed is `images: <url> ...`
#   status       seven lines: container, listener, ready, tables, redis, serve, images. Changes nothing
#   down         stop serve and images and remove serve's export (also one no unit owns), then stop and remove the tool's container with its
#                anonymous volumes, by the id its check read; the image stays. Refuses a same-named container it did
#                not label
#
# Overrides: ULS_NAME (container name), ULS_ENV_FILE, ULS_STATE (state folder, default ~/.cache/uat-local-stack/<name>),
# ULS_SERVE_PORT, ULS_IMAGES_PORT, ULS_SERVE_MEM, ULS_SERVE_MAX_SEC, ULS_WEBSITE, and the tool paths ULS_DOCKER,
# ULS_PRISMA, ULS_PNPM, ULS_NODE, ULS_NEXT, ULS_SYSTEMD_RUN, ULS_SYSTEMCTL, ULS_SS.
#
# Exit 0 done; 1 a step failed (what this call started is undone: a created container with its anonymous volumes, a
# started unit with its export); 2 refused or misused.
#
# Review state: pending review at 51ba542d

set -uo pipefail

NAME=${ULS_NAME:-hooks-postgres-local}
LABEL_KEY=hooks.uat-local-stack
LABEL_VAL=1
CALL_KEY=hooks.uat-local-stack.call
IMAGE=postgres:16
ENV_FILE=${ULS_ENV_FILE:-/usr/local/bin/hooks/website/.env.local}
SCHEMA=${ULS_SCHEMA:-/usr/local/bin/hooks/project-utils/prisma/schema.prisma}
DOCKER=${ULS_DOCKER:-docker}
PRISMA=${ULS_PRISMA:-/usr/local/bin/hooks/website/node_modules/.bin/prisma}
SEED_FILE=${ULS_SEED:-/usr/local/bin/hooks/agent-output/verification/015/upload-dialog/seed.sql}
READY_TRIES=${ULS_READY_TRIES:-60}
READY_PAUSE=${ULS_READY_PAUSE:-1}
WEBSITE=${ULS_WEBSITE:-/usr/local/bin/hooks/website}
STATE_DIR=${ULS_STATE:-$HOME/.cache/uat-local-stack/$NAME}
NODE=${ULS_NODE:-/usr/local/bin/node}
PNPM=${ULS_PNPM:-/home/dev/.local/share/pnpm/pnpm}
SYSTEMD_RUN=${ULS_SYSTEMD_RUN:-/usr/bin/systemd-run}
SYSTEMCTL=${ULS_SYSTEMCTL:-/usr/bin/systemctl}
SS=${ULS_SS:-/usr/bin/ss}
SERVE_PORT=${ULS_SERVE_PORT:-3000}
IMAGES_PORT=${ULS_IMAGES_PORT:-8765}
SERVE_MEM=${ULS_SERVE_MEM:-3G}
SERVE_MAX_SEC=${ULS_SERVE_MAX_SEC:-14400}
SERVE_TRIES=${ULS_SERVE_TRIES:-300}
INSTALL_MAX_SEC=${ULS_INSTALL_MAX_SEC:-900}
IMAGE_SERVER=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/uat-local-stack/image-server.js

USAGE='uat-local-stack.sh up [--seed] | serve <sha> | images | status | down'
die() { printf 'uat-local-stack: %s\n' "$1" >&2; exit "${2:-2}"; }
usage_error() { printf 'uat-local-stack: %s\nusage: %s\n' "$1" "$USAGE" >&2; exit 2; }

VERB=""
SEED=0
SHA=""
if [ $# -eq 1 ] && { [ "$1" = -h ] || [ "$1" = --help ]; }; then printf 'usage: %s\n' "$USAGE"; exit 0; fi
for a in "$@"; do
  case "$a" in
    up|down|status|images|serve) [ -z "$VERB" ] || usage_error "unknown argument: $a"; VERB=$a ;;
    --seed) [ "$VERB" = up ] || usage_error "--seed belongs to up"; [ "$SEED" = 0 ] || usage_error "unknown argument: $a"; SEED=1 ;;
    *)
      if [ "$VERB" = serve ] && [ -z "$SHA" ]; then
        [[ "$a" =~ ^[0-9a-fA-F]{7,40}$ ]] || usage_error "serve takes a commit sha (7 to 40 hex digits)"
        SHA=$a
      else
        usage_error "unknown argument: $a"
      fi ;;
  esac
done
[ -n "$VERB" ] || usage_error "give a verb"
[ "$VERB" != serve ] || [ -n "$SHA" ] || usage_error "serve takes a commit sha"
[[ "$NAME" =~ ^[A-Za-z0-9][A-Za-z0-9_.-]*$ ]] || usage_error "ULS_NAME is not a container name"
for p in "$SERVE_PORT" "$IMAGES_PORT"; do
  [[ "$p" =~ ^[0-9]{1,5}$ ]] && [ "$p" -ge 1 ] && [ "$p" -le 65535 ] || usage_error "a port override is not a port"
done

CONFIG=$(python3 -I - "$ENV_FILE" <<'PY'
import ipaddress, shlex, sys
from urllib.parse import unquote, urlsplit

def last_value(path, key):
    value = None
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("export "):
                line = line[7:].lstrip()
            name, sep, rest = line.partition("=")
            if sep and name.strip() == key:
                rest = rest.strip()
                if len(rest) >= 2 and rest[0] == rest[-1] and rest[0] in "'\"":
                    rest = rest[1:-1]
                value = rest
    return value

try:
    path = sys.argv[1]
    raw = last_value(path, "DATABASE_URL")
    if raw is None:
        sys.exit(3)
    parts = urlsplit(raw)
    if parts.scheme not in ("postgres", "postgresql") or not parts.hostname:
        sys.exit(4)
    host = parts.hostname
    port = parts.port or 5432
    user = unquote(parts.username or "")
    password = unquote(parts.password or "")
    db = unquote(parts.path.lstrip("/"))
    if not (user and password and db):
        sys.exit(4)
    try:
        local = ipaddress.ip_address(host).is_loopback
    except ValueError:
        local = host.lower() == "localhost"
    out = {
        "DB_LOCAL": "1" if local else "0", "DB_HOST": host, "DB_PORT": str(port), "DB_USER": user,
        "DB_PASS": password, "DB_NAME": db, "DB_URL": raw,
        "REDIS_HOST": last_value(path, "REDISHOST") or "", "REDIS_PORT": last_value(path, "REDISPORT") or "",
        "REDIS_PASS": last_value(path, "REDISPASSWORD") or "",
    }
    for key, value in out.items():
        print(f"{key}={shlex.quote(value)}")
except OSError:
    sys.exit(3)
except ValueError:
    sys.exit(4)
PY
) || die "DATABASE_URL in $ENV_FILE is missing or cannot be parsed"
eval "$CONFIG"
unset CONFIG
[ "$DB_LOCAL" = 1 ] || die "refused: this tool is local only, and DATABASE_URL names a host that is not loopback"

case "$DB_HOST" in
  localhost) BIND=127.0.0.1 ;;
  *:*) BIND="[$DB_HOST]" ;;
  *) BIND=$DB_HOST ;;
esac
HOSTPORT="$BIND:$DB_PORT"

RUN_BEGUN=0
CALL_VAL=""
STARTED=0
OK=0
STATE=""
LABELLED=0
NOTED=0
UNIT_BEGUN=""
EXPORT_BEGUN=0
SERVE_EXPORT=$STATE_DIR/serve-export

unit_active() { [ "$("$SYSTEMCTL" --user is-active "$1" 2>/dev/null)" = active ]; }

unit_stop() {
  local u=$1
  case "$u" in uls-serve-*|uls-images-*) ;; *) echo "unit name $u is not one this tool makes; not stopped"; return 1 ;; esac
  "$SYSTEMCTL" --user stop "$u" >/dev/null 2>&1
  if unit_active "$u"; then echo "unit $u could not be stopped; it is left running"; return 1; fi
  return 0
}

clear_serve_state() {
  rm -rf "${STATE_DIR:?}/serve-export"
  rm -f "${STATE_DIR:?}/serve.unit" "${STATE_DIR:?}/serve.url" "${STATE_DIR:?}/serve.sha" "${STATE_DIR:?}/serve.env"
  [ ! -e "$SERVE_EXPORT" ]
}

clear_images_state() { rm -f "${STATE_DIR:?}/images.unit" "${STATE_DIR:?}/images.url"; }

read_state() { cat "$STATE_DIR/$1" 2>/dev/null; }

new_call_val() { printf -v CALL_VAL '%s-%(%s)T-%s%s' "$$" -1 "$RANDOM" "$RANDOM"; }

CID=""
inspect() {
  local line rest
  STATE=""; LABELLED=0; CID=""
  line=$("$DOCKER" inspect --type container --format "{{.Id}} {{.State.Status}} {{index .Config.Labels \"$LABEL_KEY\"}}" "${1:-$NAME}" 2>/dev/null) || return 1
  CID=${line%% *}
  case "$CID" in ''|*[!A-Za-z0-9]*) CID=""; return 1 ;; esac
  rest=${line#* }
  STATE=${rest%% *}
  [ "${rest#* }" = "$LABEL_VAL" ] && [ "$rest" != "$STATE" ] && LABELLED=1
  return 0
}

publishes() { "$DOCKER" port "$NAME" 5432/tcp 2>/dev/null | grep -Fxq -- "$HOSTPORT"; }

port_open() { timeout 2 bash -c 'exec 3<>"/dev/tcp/$1/$2"' _ "$1" "$2" 2>/dev/null; }

listening() {
  local h=${BIND#\[}
  h=${h%\]}
  port_open "$h" "$DB_PORT"
}

pg_ready() { "$DOCKER" exec "$NAME" pg_isready -h 127.0.0.1 -p 5432 -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1; }

psql_value() {
  PGPASSWORD=$DB_PASS "$DOCKER" exec -e PGPASSWORD "$NAME" psql -U "$DB_USER" -d "$DB_NAME" -tAc "$1" 2>/dev/null | tr -d '[:space:]'
}

table_count() { psql_value "select count(*) from information_schema.tables where table_schema = 'public'"; }

undo() {
  if [ "$RUN_BEGUN" = 1 ]; then
    local id gone=0 mine=0
    for id in $("$DOCKER" ps -aq --filter "label=$CALL_KEY=$CALL_VAL" 2>/dev/null); do
      case "$id" in ''|*[!A-Za-z0-9]*) continue ;; esac
      mine=1
      if "$DOCKER" rm -fv "$id" >/dev/null 2>&1; then gone=1; else echo "container $id could not be removed (docker rm failed); it is left behind"; fi
    done
    if [ "$gone" = 1 ]; then echo "removed the container this call created"
    elif [ "$mine" = 0 ] && [ "$NOTED" = 0 ] && inspect; then echo "container $NAME not removed: it does not carry this call's label"; fi
  elif [ "$STARTED" = 1 ]; then
    if inspect && [ "$LABELLED" = 1 ]; then
      if "$DOCKER" stop "$CID" >/dev/null 2>&1; then echo "stopped the container this call started"
      else echo "container $NAME could not be stopped (docker stop failed); it is left running"; fi
    else
      echo "container $NAME not stopped: it no longer carries the tool's label"
    fi
  fi
  RUN_BEGUN=0; STARTED=0
  if [ -n "$UNIT_BEGUN" ]; then
    unit_stop "$UNIT_BEGUN" && echo "stopped the unit this call started ($UNIT_BEGUN)"
    case "$UNIT_BEGUN" in uls-images-*) clear_images_state ;; esac
    UNIT_BEGUN=""
  fi
  if [ "$EXPORT_BEGUN" = 1 ]; then
    clear_serve_state && echo "removed the export this call made"
    EXPORT_BEGUN=0
  fi
}

finish() {
  local rc=$?
  trap '' TERM INT HUP
  [ "$OK" = 1 ] || undo
  exit "$rc"
}
trap finish EXIT
trap 'exit 143' TERM
trap 'exit 130' INT
trap 'exit 129' HUP

fail() { printf 'uat-local-stack: %s\n' "$1"; exit 1; }

cmd_up() {
  if inspect; then
    [ "$LABELLED" = 1 ] || die "a container named $NAME exists and is not this tool's (no label); nothing was changed"
    [ "$SEED" = 0 ] || die "--seed applies only to a container this call created; $NAME already exists"
    case "$STATE" in
      running)
        publishes || die "the tool's container is not publishing $HOSTPORT; nothing was changed" ;;
      exited|created)
        if listening; then die "$HOSTPORT is held by another listener, not this tool's container; nothing was changed"; fi
        STARTED=1
        "$DOCKER" start "$NAME" >/dev/null 2>&1 || { STARTED=0; fail "docker start failed"; }
        publishes || fail "the started container is not publishing $HOSTPORT" ;;
      *) die "the tool's container is in state $STATE; nothing was changed" ;;
    esac
  else
    if listening; then die "$HOSTPORT is held by another listener, not this tool's container; nothing was changed"; fi
    local rc
    printf -v CALL_VAL '%s-%(%s)T-%s%s' "$$" -1 "$RANDOM" "$RANDOM"
    RUN_BEGUN=1
    POSTGRES_PASSWORD=$DB_PASS POSTGRES_USER=$DB_USER POSTGRES_DB=$DB_NAME "$DOCKER" run -d --name "$NAME" \
      --label "$LABEL_KEY=$LABEL_VAL" --label "$CALL_KEY=$CALL_VAL" -e POSTGRES_PASSWORD -e POSTGRES_USER -e POSTGRES_DB \
      -p "$HOSTPORT:5432" "$IMAGE" >/dev/null 2>&1
    rc=$?
    if [ "$rc" != 0 ]; then
      if [ -z "$("$DOCKER" ps -aq --filter "label=$CALL_KEY=$CALL_VAL" 2>/dev/null)" ] && inspect; then
        NOTED=1
        fail "docker run failed; the container named $NAME was not created by this call and is left as found"
      fi
      fail "docker run failed"
    fi
  fi

  local i=0
  until pg_ready; do
    i=$((i + 1))
    [ "$i" -lt "$READY_TRIES" ] || fail "container $NAME is not ready after $READY_TRIES tries"
    sleep "$READY_PAUSE"
  done

  local rc
  DATABASE_URL=$DB_URL "$PRISMA" db push --schema "$SCHEMA" --skip-generate >/dev/null 2>&1
  rc=$?
  [ "$rc" = 0 ] || fail "schema push failed (exit $rc); its output is withheld because it can carry the connection URL"
  echo "schema push: ok"

  if [ "$SEED" = 1 ]; then
    PGPASSWORD=$DB_PASS "$DOCKER" exec -i -e PGPASSWORD "$NAME" psql -v ON_ERROR_STOP=1 -U "$DB_USER" -d "$DB_NAME" <"$SEED_FILE" >/dev/null 2>&1 \
      || fail "seed failed"
    echo "seed: applied"
  fi

  local low floor=900000000000000 v
  low=$(psql_value 'select count(*) from "Messages" where id < 900000000000001')
  [ "$low" = 0 ] || fail "the database holds stored message ids below 900000000000001 (count: ${low:-unread}); recreate it, do not reuse it"
  v=$(psql_value "select setval('\"Messages_id_seq\"', greatest($floor, coalesce((select max(id) from \"Messages\"), 0)))")
  case "$v" in ''|*[!0-9]*) fail "message-id sequence move failed" ;; esac
  [ "$v" -ge "$floor" ] || fail "message-id sequence reads $v, inside production's range"
  echo "message ids: next $((v + 1))"

  local n
  n=$(table_count)
  [ -n "$n" ] || fail "table count failed"
  echo "container: $NAME ready at $HOSTPORT"
  echo "tables: $n"
  OK=1
}

redis_line() {
  local h=$REDIS_HOST p=$REDIS_PORT resp="" ok=1
  if [ -z "$h" ] || [ -z "$p" ]; then echo "redis: not configured (REDISHOST or REDISPORT missing)"; return; fi
  case "$h" in
    localhost|127.*|::1) ;;
    *) echo "redis: $h:$p not checked (REDISHOST is not loopback)"; return ;;
  esac
  { exec 4<>"/dev/tcp/$h/$p"; } 2>/dev/null || ok=0
  if [ "$ok" = 1 ]; then
    if [ -n "$REDIS_PASS" ]; then printf 'AUTH %s\r\n' "$REDIS_PASS" >&4; read -r -t 2 _ <&4; fi
    printf 'PING\r\n' >&4
    read -r -t 2 resp <&4
    exec 4>&-
  fi
  case "$resp" in
    +PONG*) echo "redis: $h:$p answered PING" ;;
    -*) echo "redis: $h:$p replied with an error to PING" ;;
    *) echo "redis: $h:$p no answer to PING" ;;
  esac
}

cmd_status() {
  local ready=0 held=0
  if inspect; then
    if [ "$LABELLED" = 1 ]; then echo "container: $STATE (the tool's)"; else echo "container: $STATE, not the tool's (no label)"; fi
  else
    echo "container: no container named $NAME"
  fi
  if listening; then held=1; fi
  if [ "$held" = 0 ]; then echo "listener: $HOSTPORT free"
  elif [ "$LABELLED" = 1 ] && [ "$STATE" = running ] && publishes; then echo "listener: $HOSTPORT the tool's container"
  else echo "listener: $HOSTPORT held by another listener"; fi
  if [ "$LABELLED" = 1 ] && [ "$STATE" = running ]; then
    if pg_ready; then ready=1; echo "ready: yes (pg_isready in the container, $HOSTPORT)"
    else echo "ready: no (pg_isready in the container did not accept connections)"; fi
  else
    echo "ready: no (no running container of the tool's)"
  fi
  if [ "$ready" = 1 ]; then
    local n; n=$(table_count)
    if [ -n "$n" ]; then echo "tables: $n"; else echo "tables: unknown (the count failed)"; fi
  else
    echo "tables: unknown (not ready)"
  fi
  redis_line
  unit_line serve
  unit_line images
}

unit_line() {
  local what=$1 u url
  u=$(read_state "$what.unit")
  url=$(read_state "$what.url")
  if [ -z "$u" ]; then echo "$what: not running"
  elif unit_active "$u"; then
    if [ "$what" = serve ]; then echo "serve: $(read_state serve.sha | cut -c1-12) at $url (unit $u)"; else echo "images: $url (unit $u)"; fi
  else echo "$what: unit $u has ended; down clears what it left"; fi
}

down_unit() {
  local what=$1 u
  u=$(read_state "$what.unit")
  if [ -z "$u" ]; then
    if [ "$what" = serve ] && { [ -e "$SERVE_EXPORT" ] || [ -e "$STATE_DIR/serve.env" ]; }; then
      clear_serve_state || fail "serve's export $SERVE_EXPORT could not be removed"
      echo "down: removed a serve export that no unit owned"
    fi
    return 0
  fi
  unit_stop "$u" || fail "$what unit $u could not be stopped"
  if [ "$what" = serve ]; then
    clear_serve_state || fail "serve's export $SERVE_EXPORT could not be removed"
    echo "down: stopped serve (unit $u) and removed its export"
  else
    clear_images_state
    echo "down: stopped images (unit $u)"
  fi
}

cmd_down() {
  down_unit serve
  down_unit images
  if ! inspect; then echo "down: no container named $NAME"; return; fi
  [ "$LABELLED" = 1 ] || die "a container named $NAME exists and is not this tool's (no label); not removed"
  "$DOCKER" rm -fv "$CID" >/dev/null 2>&1 || fail "docker rm failed"
  echo "down: removed $NAME (the image stays)"
}

port_owner() {
  local port=$1 cg=$2 lines l scg found=none
  lines=$("$SS" -ltneH "sport = :$port" 2>/dev/null) || { echo foreign; return; }
  [ -n "$lines" ] || { echo none; return; }
  [ -n "$cg" ] || { echo foreign; return; }
  while IFS= read -r l; do
    [ -n "$l" ] || continue
    scg=$(grep -o 'cgroup:[^ ]*' <<<"$l")
    scg=${scg#cgroup:}
    case "$scg" in "$cg"|"$cg"/*) found=mine ;; *) echo foreign; return ;; esac
  done <<<"$lines"
  echo "$found"
}

start_unit() {
  local what=$1 port=$2 mem=$3 tasks=$4 dir=$5 envf=$6 i=0
  shift 6
  new_call_val
  local u="uls-$what-$CALL_VAL"
  local args=(--user --quiet --collect --unit="$u" -p "WorkingDirectory=$dir" -p "MemoryMax=$mem" -p "TasksMax=$tasks"
    -p "RuntimeMaxSec=$SERVE_MAX_SEC" -p "StandardOutput=append:$STATE_DIR/$what.log" -p "StandardError=append:$STATE_DIR/$what.log")
  [ "$envf" = - ] || args+=(-p "EnvironmentFile=$envf")
  UNIT_BEGUN=$u
  "$SYSTEMD_RUN" "${args[@]}" "$@" >/dev/null 2>&1 || fail "systemd-run failed to start the $what unit"
  printf '%s\n' "$u" >"$STATE_DIR/$what.unit"
  local cg=""
  while :; do
    [ -n "$cg" ] || cg=$("$SYSTEMCTL" --user show -p ControlGroup --value "$u" 2>/dev/null)
    case "$(port_owner "$port" "$cg")" in
      mine) break ;;
      foreign) fail "another listener holds 127.0.0.1:$port, not the $what unit; it is not reported as served" ;;
    esac
    unit_active "$u" || fail "the $what unit ended before it listened on 127.0.0.1:$port; its log is $STATE_DIR/$what.log"
    i=$((i + 1))
    [ "$i" -lt "$SERVE_TRIES" ] || fail "the $what unit did not listen on 127.0.0.1:$port after $SERVE_TRIES tries; its log is $STATE_DIR/$what.log"
    sleep 1
  done
  unit_active "$u" || fail "the $what unit ended after it listened on 127.0.0.1:$port"
  STARTED_UNIT=$u
}

leftover() {
  local what=$1 u
  u=$(read_state "$what.unit")
  [ -n "$u" ] || return 0
  if unit_active "$u"; then die "$what is already running (unit $u, $(read_state "$what.url")); run down first"; fi
  if [ "$what" = serve ]; then clear_serve_state || die "a previous serve's export $SERVE_EXPORT could not be removed"
  else clear_images_state; fi
  echo "$what: cleared what the ended unit $u left"
}

cmd_images() {
  leftover images
  if port_open 127.0.0.1 "$IMAGES_PORT"; then die "127.0.0.1:$IMAGES_PORT is held by another listener; nothing was changed"; fi
  mkdir -p "$STATE_DIR" || fail "cannot make the state folder $STATE_DIR"
  local url="http://127.0.0.1:$IMAGES_PORT/"
  start_unit images "$IMAGES_PORT" 256M 64 "$STATE_DIR" - "$NODE" "$IMAGE_SERVER" --port "$IMAGES_PORT"
  printf '%s\n' "$url" >"$STATE_DIR/images.url"
  UNIT_BEGUN=""
  echo "images: $url (good /good/<name>.png, 404 /missing/<name>.png, delayed /slow/<ms>/<name>.png; unit $STARTED_UNIT)"
  OK=1
}

write_serve_env() {
  python3 -I - "$ENV_FILE" "$1" "$DB_URL" "http://127.0.0.1:$SERVE_PORT" <<'PY'
import ipaddress, os, sys

DUMMY = {
    "NODE_ENV": "development", "NEXT_TELEMETRY_DISABLED": "1",
    "CDN_KEY": "dummy", "CDN_SECRET": "dummy", "CDN_BUCKET": "dummy", "CDN_ENDPOINT": "https://cdn.dummy.invalid",
    "NEXT_PUBLIC_CDN_HOST": "cdn.dummy.invalid",
    "PREVIEW_IMAGE_URL": "https://preview.dummy.invalid", "PREVIEW_IMAGE_API_KEY": "dummy",
    "PUSHER_APP_ID": "dummy", "PUSHER_SECRET": "dummy", "NEXT_PUBLIC_PUSHER_KEY": "dummy", "NEXT_PUBLIC_PUSHER_CLUSTER": "dummy",
    "DISCORD_PUBLIC_KEY": "dummy", "ENCRYPTION_KEY": "dummy", "ENCRYPTION_IV": "dummy", "HOOKS_API_TOKEN": "dummy",
    "REDISHOST": "127.0.0.1", "REDISPORT": "1", "REDISUSER": "dummy", "REDISPASSWORD": "dummy",
    "NEXT_PUBLIC_DISCORD_CLIENT_ID": "dummy", "DISCORD_CLIENT_SECRET": "dummy", "NEXTAUTH_SECRET": "dummy",
    "DISCORD_URL": "https://discord.dummy.invalid", "DISCORD_BOT_TOKEN": "dummy",
}
PASSED = ["NEXT_PUBLIC_DISCORD_CLIENT_ID", "DISCORD_CLIENT_SECRET", "NEXTAUTH_SECRET", "DISCORD_URL", "DISCORD_BOT_TOKEN"]
REDIS = ["REDISHOST", "REDISPORT", "REDISUSER", "REDISPASSWORD"]

def values(path):
    out = {}
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("export "):
                line = line[7:].lstrip()
            name, sep, rest = line.partition("=")
            if sep:
                rest = rest.strip()
                if len(rest) >= 2 and rest[0] == rest[-1] and rest[0] in "'\"":
                    rest = rest[1:-1]
                out[name.strip()] = rest
    return out

def loopback(host):
    try:
        return ipaddress.ip_address(host).is_loopback
    except ValueError:
        return host.lower() == "localhost"

src, dest, db_url, served = sys.argv[1:5]
found = values(src)
env = dict(DUMMY)
for key in PASSED:
    if key in found:
        env[key] = found[key]
if loopback(found.get("REDISHOST", "")):
    for key in REDIS:
        if key in found:
            env[key] = found[key]
env["DATABASE_URL"] = db_url
env["NEXTAUTH_URL"] = served
fd = os.open(dest, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
with os.fdopen(fd, "w", encoding="utf-8") as fh:
    for key, value in env.items():
        if "\n" in value or "\r" in value:
            sys.exit(5)
        fh.write('%s="%s"\n' % (key, value.replace("\\", "\\\\").replace('"', '\\"')))
PY
}

cmd_serve() {
  local full
  full=$(git -C "$WEBSITE" rev-parse --verify --quiet "$SHA^{commit}" 2>/dev/null) || die "$SHA is not a commit in $WEBSITE; nothing was changed"
  leftover serve
  inspect && [ "$LABELLED" = 1 ] && [ "$STATE" = running ] || die "the tool's container $NAME is not running; run up first"
  publishes || die "the tool's container is not publishing $HOSTPORT; nothing was changed"
  pg_ready || die "the tool's container is not accepting connections; nothing was changed"
  local low next floor=900000000000001
  low=$(psql_value 'select count(*) from "Messages" where id < 900000000000001')
  [ "$low" = 0 ] || die "the tool's database holds message ids below $floor (count: ${low:-unread}); recreate it with down and up"
  next=$(psql_value 'select case when is_called then last_value + 1 else last_value end from "Messages_id_seq"')
  case "$next" in ''|*[!0-9]*) die "the message-id sequence could not be read; run up first" ;; esac
  [ "$next" -ge "$floor" ] || die "the next message id is $next, inside production's range; run up first"
  if port_open 127.0.0.1 "$SERVE_PORT"; then die "127.0.0.1:$SERVE_PORT is held by another listener; nothing was changed"; fi

  mkdir -p "$STATE_DIR" || fail "cannot make the state folder $STATE_DIR"
  mkdir "$SERVE_EXPORT" 2>/dev/null \
    || die "the export folder $SERVE_EXPORT already exists with no unit: another serve is starting, or one was killed; down clears it"
  EXPORT_BEGUN=1
  printf '%s\n' "$full" >"$STATE_DIR/serve.sha"
  git -C "$WEBSITE" archive "$full" | tar -x -C "$SERVE_EXPORT" || fail "git archive of $full failed"
  echo "serve: exported $full"
  write_serve_env "$STATE_DIR/serve.env" || fail "the served build's env file could not be written"
  (cd "$SERVE_EXPORT" && timeout "$INSTALL_MAX_SEC" "$PNPM" install --frozen-lockfile --offline --ignore-scripts) >"$STATE_DIR/serve-install.log" 2>&1 \
    || fail "pnpm install in the export failed; its log is $STATE_DIR/serve-install.log"
  echo "serve: installed (offline, frozen lockfile)"
  local url="http://127.0.0.1:$SERVE_PORT/"
  local entry=${ULS_NEXT:-$SERVE_EXPORT/node_modules/next/dist/bin/next}
  start_unit serve "$SERVE_PORT" "$SERVE_MEM" 4096 "$SERVE_EXPORT" "$STATE_DIR/serve.env" "$NODE" "$entry" dev -H 127.0.0.1 -p "$SERVE_PORT"
  printf '%s\n' "$url" >"$STATE_DIR/serve.url"
  UNIT_BEGUN=""; EXPORT_BEGUN=0
  echo "serve: ${full:0:12} at $url (unit $STARTED_UNIT, memory cap $SERVE_MEM, log $STATE_DIR/serve.log)"
  OK=1
}

case "$VERB" in
  up) cmd_up ;;
  status) cmd_status ;;
  down) cmd_down ;;
  images) cmd_images ;;
  serve) cmd_serve ;;
esac
OK=1
