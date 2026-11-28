#!/bin/sh
# Code review 020 M2 Round 3: does a test fail on an assertion when onClick's emoji guard is lost? Runs the probe
# SlateEditor.probe-click-on-text.test.tsx.txt (clicks on the first, a middle and the last text of a line holding two emoji)
# in two git-archive exports of website 7345e2b: "control" as committed, and "no-guard" with `|| !isEmojiElement(node)` removed
# from onClick.ts (the implementer's named mutant "the emoji guard dropped"). node_modules is symlinked from the shared tree.
# Capped scope, loopback-only namespace. Usage: sh run-click-on-text-probe.sh <work dir>   Output: ./click-on-text/<variant>.*
set -u
here=$(cd "$(dirname "$0")" && pwd); work=$1; out="$here/click-on-text"; mkdir -p "$out" "$work"
W=/usr/local/bin/hooks/website
for v in control no-guard; do
  ex="$work/$v"; mkdir -p "$ex"
  git -C "$W" archive 7345e2b | tar -x -C "$ex"
  ln -s "$W/node_modules" "$ex/node_modules"
  cp "$here/SlateEditor.probe-click-on-text.test.tsx.txt" "$ex/src/components/SlateEditor/__tests__/SlateEditor.probe-click-on-text.test.tsx"
  if [ "$v" = no-guard ]; then
    python3 - "$ex/src/components/SlateEditor/utils/onClick.ts" <<'PY'
import sys
p = sys.argv[1]; s = open(p, encoding='utf8').read()
old = "if (Editor.isEditor(node) || !isEmojiElement(node)) return;"
assert s.count(old) == 1, s.count(old)
open(p, 'w', encoding='utf8').write(s.replace(old, "if (Editor.isEditor(node)) return;"))
PY
    grep -c 'isEmojiElement(node)' "$ex/src/components/SlateEditor/utils/onClick.ts" > "$out/$v.mutant-readback.txt"
  fi
  (cd "$ex" && timeout 600 systemd-run --user --scope --quiet -p RuntimeMaxSec=600 -p MemoryMax=3G -p TasksMax=300 \
    unshare -rn sh -c 'ip link set lo up && exec npx vitest run --project dom src/components/SlateEditor/__tests__/SlateEditor.probe-click-on-text.test.tsx' \
    > "$out/$v.stdout" 2>&1; echo $? > "$out/$v.exit")
done
