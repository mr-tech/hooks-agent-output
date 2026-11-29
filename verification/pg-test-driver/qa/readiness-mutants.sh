#!/usr/bin/env bash
# QA Phase 2: two readiness-loop mutants of tools/pg-test-driver.js at 6fa2451b, each run through the whole tool suite
# (PGTD_REAL_DOCKER=1) in a git archive export of the record. Usage: readiness-mutants.sh <scratch-dir> <out-dir>
set -u
S="$1"; OUT="$2"; REC=/usr/local/bin/hooks/agent-output
for m in M1 M2; do
  E="$S/export-$m"; mkdir -p "$E"
  git -C "$REC" archive 6fa2451b tools/pg-test-driver.js tools/pgTestDriver.test.js | tar -x -C "$E"
  git -C "$REC" rev-parse 6fa2451b:tools/pg-test-driver.js > "$OUT/mutant-$m.base-blob"
  git hash-object "$E/tools/pg-test-driver.js" >> "$OUT/mutant-$m.base-blob"
  case $m in
    M1) sed -i "306s/.*/      ready = true;/" "$E/tools/pg-test-driver.js";;
    M2) sed -i "305s/i < 60/i < 1/" "$E/tools/pg-test-driver.js";;
  esac
  diff <(git -C "$REC" show 6fa2451b:tools/pg-test-driver.js) "$E/tools/pg-test-driver.js" > "$OUT/mutant-$m.diff"
  ( cd "$E" && timeout -k 10 900 setsid env PGTD_REAL_DOCKER=1 node --test tools/pgTestDriver.test.js > "$OUT/mutant-$m.txt" 2>&1 < /dev/null ); echo "exit=$?" > "$OUT/mutant-$m.exit"
done
