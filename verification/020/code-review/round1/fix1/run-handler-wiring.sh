#!/bin/sh
# Code review 020 M2 round 1: the probe for the handler-wiring finding. Runs the two mutants in
# handler-wiring-mutants.json against the whole offline suite at website e75fb7c (Round 1 fix sub-entry), each in its own export
# (mutation-run.py, node_modules bound read-only), in a capped user scope inside a loopback-only namespace.
# MemoryMax is `available` less 1 GB, at most 5 GB; 2 vitest workers. Output under ./run-handler-wiring/.
set -u
here=$(cd "$(dirname "$0")" && pwd); m=$(dirname "$here")
out="$here/run-handler-wiring"; work=/tmp/claude-1000/-usr-local-bin-hooks/678c8fb5-0433-4fb4-9e26-4bfc827ad5c4/scratchpad/mwork
mkdir -p "$out" "$work"
avail=$(free -m | awk '/^Mem:/ {print $7}')
mem=$((avail - 1024)); [ "$mem" -gt 5120 ] && mem=5120
echo "start $(date -u +%FT%TZ) load=$(cut -d' ' -f1 /proc/loadavg) available=${avail}MB MemoryMax=${mem}M" > "$out/box.txt"
systemd-run --user --scope --quiet -p RuntimeMaxSec=3000 -p MemoryMax=${mem}M -p TasksMax=400 \
  unshare -rn sh -c 'ip link set lo up && exec python3 "$HOME/.claude/tools/mutation-run.py" "$@"' sh \
  --repo /usr/local/bin/hooks/website --sha e75fb7c --mutants "$m/handler-wiring-mutants.json" \
  --work "$work" --out "$out" --timeout 900 --dep node_modules \
  -- npx vitest run --project node --project dom --maxWorkers=2 > "$out/runner.log" 2>&1
code=$?
echo "$code" > "$out/runner.exit"
echo "end $(date -u +%FT%TZ) exit=$code" >> "$out/box.txt"
exit "$code"
