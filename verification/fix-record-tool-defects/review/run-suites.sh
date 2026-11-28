#!/usr/bin/env bash
# Review instrument: runs both tools' test files at the reviewed SHA (tip) and the tip's tests against the base production files (red),
# each in its own git archive export, output to files, exit codes in exits.tsv.
set -uo pipefail
REC=/usr/local/bin/hooks/agent-output
TIP=${1:?tip sha}
BASE=${2:?base sha}
OUT=$REC/verification/fix-record-tool-defects/review/runs-$TIP
WORK=${3:?scratch dir}
mkdir -p "$OUT"
: > "$OUT/exits.tsv"
for form in tip red; do
  d="${WORK:?}/$form"
  mkdir -p "$d"
  git -C "$REC" archive "$TIP" tools | tar -x -C "$d"
  if [ "$form" = red ]; then
    for p in tools/website-dependency-audit.js tools/uat-local-stack.sh; do git -C "$REC" show "$BASE:$p" > "$d/$p"; done
  fi
  for t in websiteDependencyAudit uatLocalStack; do
    (cd "$d" && timeout -k 10 600 node --test "tools/$t.test.js" > "$OUT/$form-$t.txt" 2>&1)
    rc=$?
    printf '%s\t%s\t%s\t%s\n' "$form" "$t" "$rc" "$(grep -oP '^ℹ (tests|pass|fail) \d+' "$OUT/$form-$t.txt" | tr '\n' ' ')" >> "$OUT/exits.tsv"
  done
done
cat "$OUT/exits.tsv"
