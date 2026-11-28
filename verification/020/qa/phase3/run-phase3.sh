#!/bin/sh
# QA Phase 3, plan 020: the release-tip run at one website SHA, in an isolated export.
# usage: run-phase3.sh <sha> <export-dir> <out-dir>
# Steps, one at a time, each to files: git archive export and blob-identity check; pnpm install (frozen, prefer-offline);
# runbook R-1's `pnpm test` (projects node, dom) in a loopback-only namespace, JSON reporter; R-1's `pnpm test:discord`
# (projects discord-node, discord-dom, network on); `pnpm run typecheck` after `next typegen` writes the gitignored
# next-env.d.ts; then the gated time-based set's release-tip run (testing-patterns, "Time-Based Tests"): the two
# withPasses bench files, one worker, offline, the fence bench against the frozen base readings.
set -u
sha="${1:?sha}"; ex="${2:?export}"; out="${3:?out}"
W=/usr/local/bin/hooks/website
full=$(git -C "$W" rev-parse --verify --quiet "$sha^{commit}") || { echo "not a commit: $sha" >&2; exit 2; }
sha="$full"
mkdir -p "$out"; [ -e "$ex" ] && { echo "export dir exists: $ex" >&2; exit 2; }
mkdir -p "$ex"
git -C "$W" archive "$sha" | tar -x -C "$ex"
echo "$sha" > "$out/sha.txt"
stamp() { echo "$(date -u +%FT%TZ) load=$(cut -d' ' -f1 /proc/loadavg) avail=$(free -m | awk '/^Mem:/{print $7}')MB $1" >> "$out/box.txt"; }
# blob identity: every tracked blob at sha against the export's file
stamp blobs
git -C "$W" ls-tree -r "$sha" | awk '$2=="blob"{print $3"\t"$4}' > "$out/tree.tsv"
total=0; equal=0
while IFS="$(printf '\t')" read -r b p; do
  total=$((total+1))
  [ "$(git hash-object "$ex/$p")" = "$b" ] && equal=$((equal+1))
done < "$out/tree.tsv"
echo "tracked blobs at $sha: $total; equal in export: $equal" > "$out/blob-identity.txt"
cd "$ex" || exit 2
stamp install; pnpm install --frozen-lockfile --prefer-offline > "$out/install.log.txt" 2>&1; echo $? > "$out/install.exit"
stamp offline
start=$(date +%s)
systemd-run --user --scope --quiet -p MemoryMax=5G -p TasksMax=400 -p RuntimeMaxSec=1800 unshare -rn sh -c 'ip link show > "$2"; ip link set lo up && exec npx vitest run --project node --project dom --maxWorkers=4 --reporter=json --outputFile="$1"' sh "$out/offline.json" "$out/netns.txt" > "$out/offline.stdout.txt" 2> "$out/offline.stderr.txt"; echo $? > "$out/offline.exit"
echo $(( $(date +%s) - start ))s > "$out/offline.time"
stamp discord
timeout -k 10 1200 npx vitest run --project discord-node --project discord-dom --reporter=json --outputFile="$out/discord.json" > "$out/discord.stdout.txt" 2> "$out/discord.stderr.txt"; echo $? > "$out/discord.exit"
stamp typegen; timeout -k 10 300 npx next typegen > "$out/typegen.log.txt" 2>&1; echo $? > "$out/typegen.exit"
stamp typecheck; timeout -k 10 900 pnpm run typecheck > "$out/typecheck.log.txt" 2>&1; echo $? > "$out/typecheck.exit"
U=src/components/SlateEditor/utils/__tests__
BASEFILE=/usr/local/bin/hooks/agent-output/verification/020/implementation/bench-base.json
sha256sum "$U/withPasses.keystroke-time.bench.ts" "$U/withPasses.fence-and-quote-time.bench.ts" "$BASEFILE" > "$out/bench-sha.txt"
for b in keystroke-time fence-and-quote-time; do
  stamp "bench $b"
  systemd-run --user --scope --quiet -p MemoryMax=4G -p TasksMax=200 -p RuntimeMaxSec=3600 env EDITOR_BENCH_BASE="$BASEFILE" unshare -rn sh -c "ip link set lo up; exec npx vitest bench --run --project node --maxWorkers=1 $U/withPasses.$b.bench.ts" > "$out/bench-$b.stdout.txt" 2> "$out/bench-$b.stderr.txt"; echo $? > "$out/bench-$b.exit"
done
stamp end
