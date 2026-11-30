#!/usr/bin/env bash
# QA probe for code review INFO-1: two `serve` calls on one ULS_NAME/state folder, when serve.unit names an ended unit.
# Usage: race-probe.sh <tool.sh> <workdir> <mode> [pairs]
#   mode widened: call B's `systemctl is-active` sleeps 1.5 s (B has read serve.unit, not yet cleared), A starts 0.3 s after B.
#   mode natural: no injected delay; A and B start together; repeated <pairs> times.
# Stubs only: docker, pnpm, systemctl, systemd-run, ss are fakes; no unit, container or network act. Prints per pair whether
# A's export vanished during A's install (the race's signature) and both exit codes.
set -u
TOOL=$1; W=$2; MODE=$3; PAIRS=${4:-1}
rm -rf "${W:?}"; mkdir -p "$W/bin" "$W/web"
git -C "$W/web" init -q; echo x > "$W/web/README"; git -C "$W/web" add README; git -C "$W/web" -c user.name=p -c user.email=p@example.invalid commit -qm x
SHA=$(git -C "$W/web" rev-parse HEAD)
printf 'DATABASE_URL="postgresql://u:p@127.0.0.1:5999/d"\n' > "$W/env"
cat > "$W/bin/docker" <<'S'
#!/usr/bin/env bash
case "$1" in
  inspect) echo "abc123 running 1" ;;
  port) echo "127.0.0.1:5999" ;;
  exec) case "$*" in *pg_isready*) exit 0 ;; *is_called*) echo 900000000000001 ;; *count*) echo 0 ;; esac ;;
esac
S
cat > "$W/bin/systemctl" <<'S'
#!/usr/bin/env bash
case "$*" in *is-active*) [ "${PROBE_SLOW:-0}" = 1 ] && sleep 1.5; echo inactive ;; esac
exit 0
S
cat > "$W/bin/pnpm" <<'S'
#!/usr/bin/env bash
# the install: holds 2 s, then reports whether the export it runs in still exists
sleep 2
if [ -e "$PWD/README" ]; then echo "install-cwd: intact"; exit 0; else echo "install-cwd: GONE"; exit 1; fi
S
printf '#!/bin/sh\nexit 1\n' > "$W/bin/systemd-run"; printf '#!/bin/sh\nexit 0\n' > "$W/bin/ss"
chmod +x "$W/bin/"*
envs=(ULS_NAME=probe ULS_ENV_FILE="$W/env" ULS_WEBSITE="$W/web" ULS_DOCKER="$W/bin/docker" ULS_PNPM="$W/bin/pnpm"
  ULS_SYSTEMCTL="$W/bin/systemctl" ULS_SYSTEMD_RUN="$W/bin/systemd-run" ULS_SS="$W/bin/ss" ULS_SERVE_PORT=1)
for i in $(seq 1 "$PAIRS"); do
  ST="$W/state-$i"; mkdir -p "$ST"; echo uls-serve-old-ended > "$ST/serve.unit"
  if [ "$MODE" = widened ]; then
    env "${envs[@]}" ULS_STATE="$ST" PROBE_SLOW=1 bash "$TOOL" serve "$SHA" >"$ST/B.out" 2>&1 & pb=$!
    sleep 0.3
    env "${envs[@]}" ULS_STATE="$ST" bash "$TOOL" serve "$SHA" >"$ST/A.out" 2>&1 & pa=$!
  else
    env "${envs[@]}" ULS_STATE="$ST" bash "$TOOL" serve "$SHA" >"$ST/A.out" 2>&1 & pa=$!
    env "${envs[@]}" ULS_STATE="$ST" bash "$TOOL" serve "$SHA" >"$ST/B.out" 2>&1 & pb=$!
  fi
  wait $pa; ra=$?; wait $pb; rb=$?
  gone=$(cat "$ST/A.out" "$ST/B.out" "$ST/serve-install.log" 2>/dev/null | grep -c 'install-cwd: GONE')
  left=$( [ -e "$ST/serve-export" ] && echo yes || echo no )
  echo "pair $i mode=$MODE A_rc=$ra B_rc=$rb install_saw_export_gone=$gone export_left=$left"
done
