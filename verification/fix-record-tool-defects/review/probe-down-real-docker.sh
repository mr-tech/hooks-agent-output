#!/usr/bin/env bash
# Review instrument: `uat-local-stack.sh down` at a given SHA against real docker, over the container-state class at the tool's name
# (absent, unlabelled, label value other than the tool's, the tool's label) and the mount class (anonymous, named, bind).
# Oracle per case: the tool's exit and stdout/stderr; docker inspect of the container; docker volume inspect of each volume; the bind
# directory's file. Every probe object is removed at the end; the residue count is printed.
set -uo pipefail
REC=/usr/local/bin/hooks/agent-output
SHA=${1:?sha}
WORK=${2:?scratch dir}
NAME=hooks-postgres-local
NAMED=uls-review-probe-named
mkdir -p "${WORK:?}/bind"
echo keep > "${WORK:?}/bind/marker"
git -C "$REC" show "$SHA:tools/uat-local-stack.sh" > "${WORK:?}/uls.sh"
printf 'DATABASE_URL="postgresql://probe:probe@127.0.0.1:59999/probe"\n' > "${WORK:?}/env"
if docker inspect --type container "$NAME" >/dev/null 2>&1; then echo "ABORT: a container named $NAME exists"; exit 3; fi
tool() { ULS_ENV_FILE="$WORK/env" timeout 60 bash "$WORK/uls.sh" down; }
anon_of() { docker inspect --type container --format '{{range .Mounts}}{{if eq .Type "volume"}}{{if eq .Destination "/var/lib/postgresql/data"}}{{.Name}}{{end}}{{end}}{{end}}' "$1"; }
present() { if docker "$@" >/dev/null 2>&1; then echo PRESENT; else echo GONE; fi; }

echo "== case absent"; tool; echo "exit $?"

for label in none other tool; do
  echo "== case label=$label"
  docker volume create "$NAMED" >/dev/null
  args=()
  case "$label" in
    other) args=(--label hooks.uat-local-stack=0) ;;
    tool) args=(--label hooks.uat-local-stack=1) ;;
  esac
  docker create --name "$NAME" "${args[@]}" -v "$NAMED:/probe-named" -v "$WORK/bind:/probe-bind" postgres:16 >/dev/null
  anon=$(anon_of "$NAME")
  echo "anon volume: ${anon:0:12}"
  tool; echo "exit $?"
  echo "container: $(present inspect --type container "$NAME")  anon: $(present volume inspect "$anon")  named: $(present volume inspect "$NAMED")  bind marker: $(cat "$WORK/bind/marker" 2>/dev/null || echo GONE)"
  docker rm -fv "$NAME" >/dev/null 2>&1
  docker volume rm "$anon" >/dev/null 2>&1
  docker volume rm "$NAMED" >/dev/null 2>&1
done
echo "== residue: containers $(docker ps -aq --filter name=hooks-postgres-local | grep -c '') named-volume $(docker volume ls -q --filter name=$NAMED | grep -c '')"
