#!/bin/sh
# QA Phase 2, plan 020: one mutation-run.py stage at website <sha>, each mutant in its own export (node_modules bound
# read-only), in a capped user scope inside a loopback-only namespace. A mutant's "tests" list narrows its run; with
# none, the whole offline suite (projects node and dom) runs. MemoryMax is `available` less 1 GB, at most 5 GB; 2 workers.
# usage: run-sweep.sh <sha> <mutants.json> <out-dir> <work-dir> <runtime-cap-seconds>
set -u
sha="${1:?sha}"; mutants="${2:?mutants}"; out="${3:?out}"; work="${4:?work}"; cap="${5:?cap}"
mkdir -p "$out" "$work"
avail=$(free -m | awk '/^Mem:/ {print $7}')
mem=$((avail - 1024)); [ "$mem" -gt 5120 ] && mem=5120
echo "start $(date -u +%FT%TZ) load=$(cut -d' ' -f1 /proc/loadavg) available=${avail}MB MemoryMax=${mem}M" > "$out/box.txt"
systemd-run --user --scope --quiet -p RuntimeMaxSec="$cap" -p MemoryMax=${mem}M -p TasksMax=400 \
  unshare -rn sh -c 'ip link set lo up && exec python3 "$HOME/.claude/tools/mutation-run.py" "$@"' sh \
  --repo /usr/local/bin/hooks/website --sha "$sha" --mutants "$mutants" \
  --work "$work" --out "$out" --timeout 1200 --dep node_modules \
  -- npx vitest run --project node --project dom --maxWorkers=2 > "$out/runner.log" 2>&1
code=$?
echo "$code" > "$out/runner.exit"
echo "end $(date -u +%FT%TZ) exit=$code" >> "$out/box.txt"
exit "$code"
