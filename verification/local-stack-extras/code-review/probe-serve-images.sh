#!/usr/bin/env bash
# probe-serve-images.sh <record-sha> <out-dir>
#
# Code review probe, chain local-stack-extras. Runs tools/uat-local-stack.sh from a git archive export of <record-sha>, with a
# stub docker and pnpm and a real systemd user unit, all on loopback. Touches no real container and no real website tree.
#
#   P1 foreign-serve   a foreign listener binds the served port during the install (from the pnpm stub). The fake next does not
#                      listen (a build still compiling). Prints the tool's exit, its last line, and who answers the port.
#   P2 foreign-images  a foreign listener binds the images port inside systemd-run (a wrapper binds it, then runs the real one).
#                      Repeated 5 times; prints the exit and the answerer each time.
#   P3 export-lock     an export folder another call made (marker file, no serve.unit) exists when serve starts. Prints the
#                      tool's exit and whether the marker survived.
#   C  control         P1 with no foreign listener and a fake next that listens: exit 0 and the answer is the fake next.
#
# Every unit and listener it starts is stopped by its EXIT trap; the run is capped by timeout at each step.
set -uo pipefail
SHA=$1; OUT=$2
REC=/usr/local/bin/hooks/agent-output
W=$(mktemp -d /tmp/uls-cr-probe-XXXXXX)
PIDS=()
cleanup() {
  for u in $(cat "$W"/st*/serve.unit "$W"/st*/images.unit 2>/dev/null); do systemctl --user stop "$u" >/dev/null 2>&1; done
  for p in "${PIDS[@]:-}"; do [ -n "$p" ] && kill "$p" 2>/dev/null; done
  pkill -f "$W/foreign.js" 2>/dev/null
  rm -rf "${W:?}"
}
trap cleanup EXIT
mkdir -p "$OUT" "$W/x" "$W/bin" "$W/web"
git -C "$REC" archive "$SHA" tools | tar -x -C "$W/x"
TOOL=$W/x/tools/uat-local-stack.sh
git -C "$W/web" init -q; echo f > "$W/web/README"; git -C "$W/web" -c user.name=f -c user.email=f@x.invalid add -A
git -C "$W/web" -c user.name=f -c user.email=f@x.invalid commit -qm f; WSHA=$(git -C "$W/web" rev-parse HEAD)
pick() { node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})'; }
DBP=$(pick)
printf 'DATABASE_URL="postgresql://u:p@127.0.0.1:%s/d"\nREDISHOST=127.0.0.1\nREDISPORT=1\n' "$DBP" > "$W/env"
cat > "$W/bin/docker" <<EOF
#!/usr/bin/env bash
case "\$1" in
  inspect) echo "abc123 running hooks.uat-local-stack=1" | sed 's/ hooks.uat-local-stack=1/ 1/' ;;
  port) echo "127.0.0.1:$DBP" ;;
  exec) case "\$*" in *pg_isready*) exit 0 ;; *'where id <'*) echo 0 ;; *is_called*) echo 900000000000001 ;; *) echo 7 ;; esac ;;
  *) exit 64 ;;
esac
EOF
cat > "$W/foreign.js" <<'EOF'
require('http').createServer((q, r) => r.end('FOREIGN\n')).listen(Number(process.argv[2]), '127.0.0.1');
EOF
# pnpm stub: in P1 mode, starts the foreign listener during the install
cat > "$W/bin/pnpm" <<EOF
#!/usr/bin/env bash
if [ -n "\${FOREIGN_PORT:-}" ]; then nohup node "$W/foreign.js" "\$FOREIGN_PORT" >/dev/null 2>&1 & sleep 0.5; fi
exit 0
EOF
cat > "$W/bin/next-silent.js" <<'EOF'
setTimeout(() => {}, 120000);
EOF
cat > "$W/bin/next-listens.js" <<'EOF'
const a = process.argv.slice(2);
require('http').createServer((q, r) => r.end('fake next\n')).listen(Number(a[a.indexOf('-p') + 1]), a[a.indexOf('-H') + 1]);
EOF
cat > "$W/bin/systemd-run" <<EOF
#!/usr/bin/env bash
if [ -n "\${FOREIGN_PORT_RUN:-}" ]; then nohup node "$W/foreign.js" "\$FOREIGN_PORT_RUN" >/dev/null 2>&1 & sleep 0.5; fi
exec /usr/bin/systemd-run "\$@"
EOF
chmod +x "$W/bin/"*
base_env() {
  env -i PATH=/usr/local/bin:/usr/bin:/bin HOME="$W" XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-}" DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-}" \
    ULS_DOCKER="$W/bin/docker" ULS_ENV_FILE="$W/env" ULS_WEBSITE="$W/web" ULS_PNPM="$W/bin/pnpm" ULS_NODE="$(command -v node)" \
    ULS_SYSTEMD_RUN="$W/bin/systemd-run" ULS_SERVE_TRIES=10 "$@"
}
answer() { curl -s -m 2 "http://127.0.0.1:$1/" || echo "(no answer)"; }

{
echo "record sha: $(git -C "$REC" rev-parse "$SHA")"
echo "== C control: no foreign listener, fake next listens"
SP=$(pick)
base_env ULS_STATE="$W/stC" ULS_SERVE_PORT="$SP" ULS_NEXT="$W/bin/next-listens.js" timeout 60 bash "$TOOL" serve "$WSHA" > "$W/c.out" 2>&1; echo "exit $?"
tail -1 "$W/c.out"; echo "answer: $(answer "$SP")"
base_env ULS_STATE="$W/stC" ULS_SERVE_PORT="$SP" timeout 60 bash "$TOOL" down >/dev/null 2>&1

echo "== P1 foreign-serve: a foreign listener binds the served port during the install; next still compiling"
SP=$(pick)
base_env ULS_STATE="$W/st1" ULS_SERVE_PORT="$SP" ULS_NEXT="$W/bin/next-silent.js" FOREIGN_PORT="$SP" timeout 60 bash "$TOOL" serve "$WSHA" > "$W/p1.out" 2>&1; echo "exit $?"
tail -1 "$W/p1.out" | sed "s#$W#<work>#g"; echo "answer: $(answer "$SP")"
pkill -f "$W/foreign.js"
base_env ULS_STATE="$W/st1" ULS_SERVE_PORT="$SP" timeout 60 bash "$TOOL" down >/dev/null 2>&1

echo "== P2 foreign-images: a foreign listener binds the images port inside systemd-run (5 runs)"
for i in 1 2 3 4 5; do
  IP=$(pick)
  base_env ULS_STATE="$W/st2-$i" ULS_IMAGES_PORT="$IP" FOREIGN_PORT_RUN="$IP" timeout 60 bash "$TOOL" images > "$W/p2.out" 2>&1; rc=$?
  echo "run $i: exit $rc; last: $(tail -1 "$W/p2.out" | cut -c1-60); answer: $(answer "$IP")"
  pkill -f "$W/foreign.js"
  base_env ULS_STATE="$W/st2-$i" ULS_IMAGES_PORT="$IP" timeout 60 bash "$TOOL" down >/dev/null 2>&1
done

echo "== P3 export-lock: an export another call made exists, no serve.unit"
SP=$(pick); mkdir -p "$W/st3/serve-export"; echo theirs > "$W/st3/serve-export/MARKER"
base_env ULS_STATE="$W/st3" ULS_SERVE_PORT="$SP" ULS_NEXT="$W/bin/next-listens.js" timeout 60 bash "$TOOL" serve "$WSHA" > "$W/p3.out" 2>&1; echo "exit $?"
sed "s#$W#<work>#g" "$W/p3.out"
if [ -e "$W/st3/serve-export/MARKER" ]; then echo "marker: survived"; else echo "marker: REMOVED"; fi
base_env ULS_STATE="$W/st3" ULS_SERVE_PORT="$SP" timeout 60 bash "$TOOL" down >/dev/null 2>&1
echo "== after: uls units for this probe"
systemctl --user list-units 'uls-*' --no-legend --plain | wc -l
} 2>&1 | tee "$OUT/probe-$(git -C "$REC" rev-parse --short=8 "$SHA").txt"
