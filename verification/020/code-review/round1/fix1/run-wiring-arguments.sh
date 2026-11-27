#!/bin/sh
# Code review 020 M2 Round 1 fix sub-entry: a re-attack on the handler wiring from first principles. Runs the two mutants in
# wiring-arguments-mutants.json (a wiring argument wrong, not the handler absent) against the two mounted files that carry the
# key and copy cases, at website e75fb7c, in exports (mutation-run.py), capped, loopback-only. Output under ./run-wiring-arguments/.
set -u
here=$(cd "$(dirname "$0")" && pwd)
out="$here/run-wiring-arguments"; work=/tmp/claude-1000/-usr-local-bin-hooks/678c8fb5-0433-4fb4-9e26-4bfc827ad5c4/scratchpad/mwork3
mkdir -p "$out" "$work"
avail=$(free -m | awk '/^Mem:/ {print $7}')
mem=$((avail - 1024)); [ "$mem" -gt 5120 ] && mem=5120
echo "start $(date -u +%FT%TZ) load=$(cut -d' ' -f1 /proc/loadavg) available=${avail}MB MemoryMax=${mem}M" > "$out/box.txt"
systemd-run --user --scope --quiet -p RuntimeMaxSec=1800 -p MemoryMax=${mem}M -p TasksMax=400 \
  unshare -rn sh -c 'ip link set lo up && exec python3 "$HOME/.claude/tools/mutation-run.py" "$@"' sh \
  --repo /usr/local/bin/hooks/website --sha e75fb7c --mutants "$here/wiring-arguments-mutants.json" \
  --work "$work" --out "$out" --timeout 900 --dep node_modules \
  -- npx vitest run --project node --project dom --maxWorkers=2 src/components/SlateEditor/__tests__/SlateEditor.typed-text-reaches-the-message.test.tsx src/components/SlateEditor/__tests__/SlateEditor.drag-drop-and-copy.test.tsx > "$out/runner.log" 2>&1
code=$?
echo "$code" > "$out/runner.exit"
echo "end $(date -u +%FT%TZ) exit=$code" >> "$out/box.txt"
exit "$code"
