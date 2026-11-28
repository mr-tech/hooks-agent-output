#!/bin/sh
# Code review 020 M2 Round 3, CR-11 sub-entry: is the committed case red on its assertion when onClick's emoji guard is lost?
# Runs the committed SlateEditor.click-selects-emoji.test.tsx (no probe file) in three git-archive exports of website 8aa08a7:
# "control" as committed; "no-guard" with `|| !isEmojiElement(node)` removed (the implementer's named mutant); "or-to-and" with
# the guard's `||` turned to `&&`. node_modules symlinked from the shared tree; loopback-only namespace; capped scope.
# Usage: sh run-committed-case.sh <work dir>   Output: ./committed-case/<variant>.{stdout,exit,json,mutant-readback.txt}
set -u
here=$(cd "$(dirname "$0")" && pwd); work=$1; out="$here/committed-case"; mkdir -p "$out" "$work"
W=/usr/local/bin/hooks/website; SHA=8aa08a7
T=src/components/SlateEditor/__tests__/SlateEditor.click-selects-emoji.test.tsx
for v in control no-guard or-to-and; do
  ex="$work/$v"; mkdir -p "$ex"
  git -C "$W" archive "$SHA" | tar -x -C "$ex"
  ln -s "$W/node_modules" "$ex/node_modules"
  if [ "$v" != control ]; then
    python3 - "$ex/src/components/SlateEditor/utils/onClick.ts" "$v" <<'PY'
import sys
p, v = sys.argv[1], sys.argv[2]; s = open(p, encoding='utf8').read()
old = "if (Editor.isEditor(node) || !isEmojiElement(node)) return;"
new = {"no-guard": "if (Editor.isEditor(node)) return;",
       "or-to-and": "if (Editor.isEditor(node) && !isEmojiElement(node)) return;"}[v]
assert s.count(old) == 1, s.count(old)
open(p, 'w', encoding='utf8').write(s.replace(old, new))
PY
    grep -n 'if (Editor.isEditor(node)' "$ex/src/components/SlateEditor/utils/onClick.ts" > "$out/$v.mutant-readback.txt"
  fi
  (cd "$ex" && timeout 600 systemd-run --user --scope --quiet -p RuntimeMaxSec=600 -p MemoryMax=3G -p TasksMax=300 \
    unshare -rn sh -c "ip link set lo up && exec npx vitest run --project dom $T --reporter=json --outputFile=$out/$v.json" \
    > "$out/$v.stdout" 2>&1; echo $? > "$out/$v.exit")
done
