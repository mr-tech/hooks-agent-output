#!/usr/bin/env bash
# probe-r1-addendum.sh <record-sha> — code review Round 1 sub-entry 1, chain local-stack-extras.
#   I1 images with no interference: exit 0 and the answer is a PNG (control for P2).
#   I2 a foreign listener on 0.0.0.0:<port> (all IPv4 addresses; IPv6 is disabled on this box, EAFNOSUPPORT) bound inside systemd-run: images must exit 1.
#   D1 an orphan export (no serve.unit): down removes it.
# Stub docker as in probe-serve-images.sh; real systemd user units; every unit and listener stopped on exit.
set -uo pipefail
SHA=$1; REC=/usr/local/bin/hooks/agent-output
W=$(mktemp -d /tmp/uls-cr-add-XXXXXX)
trap 'for u in $(cat "$W"/st*/images.unit 2>/dev/null); do systemctl --user stop "$u" >/dev/null 2>&1; done; pkill -f "$W/foreign6.js"; rm -rf "${W:?}"' EXIT
mkdir -p "$W/x" "$W/bin"; git -C "$REC" archive "$SHA" tools | tar -x -C "$W/x"; TOOL=$W/x/tools/uat-local-stack.sh
pick() { node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})'; }
DBP=$(pick); printf 'DATABASE_URL="postgresql://u:p@127.0.0.1:%s/d"\n' "$DBP" > "$W/env"
printf '#!/usr/bin/env bash\ncase "$1" in inspect) echo "abc123 running 1";; port) echo "127.0.0.1:%s";; exec) echo 0;; *) exit 64;; esac\n' "$DBP" > "$W/bin/docker"
echo "require('http').createServer((q,r)=>r.end('FOREIGN6\n')).listen(Number(process.argv[2]),'0.0.0.0');" > "$W/foreign6.js"
printf '#!/usr/bin/env bash\n[ -n "${F6:-}" ] && { nohup node %s "$F6" >/dev/null 2>&1 & sleep 0.5; }\nexec /usr/bin/systemd-run "$@"\n' "$W/foreign6.js" > "$W/bin/systemd-run"
chmod +x "$W/bin/"*
E() { env -i PATH=/usr/local/bin:/usr/bin:/bin HOME="$W" XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-}" DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-}" ULS_DOCKER="$W/bin/docker" ULS_ENV_FILE="$W/env" ULS_NODE="$(command -v node)" ULS_SYSTEMD_RUN="$W/bin/systemd-run" ULS_SERVE_TRIES=10 "$@"; }
echo "record sha: $(git -C "$REC" rev-parse "$SHA")"
P=$(pick); E ULS_STATE="$W/st1" ULS_IMAGES_PORT=$P timeout 60 bash "$TOOL" images >"$W/o" 2>&1; echo "I1 exit $?; content-type: $(curl -s -m 2 -o /dev/null -w '%{content_type}' http://127.0.0.1:$P/good/a.png)"
E ULS_STATE="$W/st1" ULS_IMAGES_PORT=$P timeout 60 bash "$TOOL" down >/dev/null 2>&1
P=$(pick); E ULS_STATE="$W/st2" ULS_IMAGES_PORT=$P F6=$P timeout 60 bash "$TOOL" images >"$W/o" 2>&1; echo "I2 exit $?; $(grep -o 'another listener holds[^;]*' "$W/o" | head -1)"
pkill -f "$W/foreign6.js"
mkdir -p "$W/st3/serve-export"; echo theirs > "$W/st3/serve-export/MARKER"; : > "$W/st3/serve.env"
E ULS_STATE="$W/st3" timeout 60 bash "$TOOL" down >"$W/o" 2>&1; echo "D1 exit $?; $(head -1 "$W/o"); export left: $([ -e "$W/st3/serve-export" ] && echo yes || echo no); serve.env left: $([ -e "$W/st3/serve.env" ] && echo yes || echo no)"
echo "units left: $(systemctl --user list-units 'uls-*' --no-legend --plain | wc -l)"
