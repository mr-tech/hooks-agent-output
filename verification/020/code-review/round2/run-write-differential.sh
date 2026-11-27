#!/bin/sh
# Code review 020 M2 Round 2: the "same texts in the same order" claim, settled by execution. Runs the seeded mounted-edit probe
# (SlateEditor.probe-write-differential.test.tsx.txt, 150 sequences of 8 steps, recording every write) in git-archive exports of
# website e97cc3b (base) and 5b06c2e (fix). node_modules is symlinked from the shared tree. Capped scope, loopback-only namespace.
# Usage: sh run-write-differential.sh <work dir>   Output: ./write-diff/<sha>.jsonl, .stdout, .exit; compare with compare-writes.mjs
set -u
here=$(cd "$(dirname "$0")" && pwd); work=$1; out="$here/write-diff"; mkdir -p "$out" "$work"
W=/usr/local/bin/hooks/website
for sha in e97cc3b 5b06c2e; do
  ex="$work/$sha"; mkdir -p "$ex"
  git -C "$W" archive "$sha" | tar -x -C "$ex"
  ln -s "$W/node_modules" "$ex/node_modules"
  cp "$here/SlateEditor.probe-write-differential.test.tsx.txt" "$ex/src/components/SlateEditor/__tests__/SlateEditor.probe-write-differential.test.tsx"
  : > "$out/$sha.jsonl"
  (cd "$ex" && PROBE_OUT="$out/$sha.jsonl" timeout 900 systemd-run --user --scope --quiet -p RuntimeMaxSec=900 -p MemoryMax=3G -p TasksMax=300 \
    unshare -rn sh -c 'ip link set lo up && exec npx vitest run --project dom src/components/SlateEditor/__tests__/SlateEditor.probe-write-differential.test.tsx' \
    > "$out/$sha.stdout" 2>&1; echo $? > "$out/$sha.exit")
done
