#!/bin/sh
# usage: run-vitest.sh <out-dir> <label> <repo-dir> [vitest args...]
# Runs the offline vitest projects in a capped user scope inside a loopback-only network namespace, one heavy job at a time
# (steering-020 block 17:35Z): sizes MemoryMax to `available` less 1 GB (at most 6 GB) and limits vitest to 4 workers.
# Writes <out-dir>/<label>.json (vitest JSON report), <label>.log, <label>.exit (process exit code) and <label>.box (the box
# state read at the start).
set -u
out="${1:?out dir}"; label="${2:?label}"; repo="${3:?repo}"; shift 3
mkdir -p "$out"
cd "$repo" || exit 2
load=$(cut -d' ' -f1 /proc/loadavg)
swapfree=$(free -m | awk '/^Swap:/ {print $4}')
avail=$(free -m | awk '/^Mem:/ {print $7}')
mem=$((avail - 1024)); [ "$mem" -gt 6144 ] && mem=6144
echo "start $(date -u +%FT%TZ) load=$load swapfree=${swapfree}MB available=${avail}MB MemoryMax=${mem}M" > "$out/$label.box"
systemd-run --user --scope --quiet -p RuntimeMaxSec=900 -p MemoryMax=${mem}M -p TasksMax=400 \
  unshare -rn sh -c 'ip link set lo up && exec npx vitest run --project node --project dom --maxWorkers=4 --reporter=json --outputFile="$0" "$@"' \
  "$out/$label.json" "$@" > "$out/$label.log" 2>&1
code=$?
echo "$code" > "$out/$label.exit"
exit "$code"
