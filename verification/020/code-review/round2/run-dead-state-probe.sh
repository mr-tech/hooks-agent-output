#!/bin/sh
# Code review 020 M2 Round 2: does the per-keystroke setDescendants (no reader at 5b06c2e) carry the desktop path's jsdom
# update-depth residue? Runs the implementer's desktop probe (copied here unchanged from implementation/fix-uat/red/) in two
# git-archive exports of website 5b06c2e: "control" as committed, and "no-store" with `storeValue(next);` removed from
# changeValue. node_modules is symlinked from the shared tree (read only by the run). Capped scope, loopback-only namespace.
# Usage: sh run-dead-state-probe.sh <work dir>   Output: ./dead-state/<variant>.txt (the probe's log) and .stdout/.exit
set -u
here=$(cd "$(dirname "$0")" && pwd); work=$1; out="$here/dead-state"; mkdir -p "$out" "$work"
W=/usr/local/bin/hooks/website
for v in control no-store; do
  ex="$work/$v"; mkdir -p "$ex"
  git -C "$W" archive 5b06c2e | tar -x -C "$ex"
  ln -s "$W/node_modules" "$ex/node_modules"
  cp "$here/SlateEditor.probe-update-depth.test.tsx.txt" "$ex/src/components/SlateEditor/__tests__/SlateEditor.probe-update-depth.test.tsx"
  if [ "$v" = no-store ]; then
    python3 - "$ex/src/components/SlateEditor/index.tsx" <<'PY'
import sys
p = sys.argv[1]; s = open(p, encoding='utf8').read()
old = "    storeValue(next);\n"
assert s.count(old) == 1, s.count(old)
open(p, 'w', encoding='utf8').write(s.replace(old, ""))
PY
    grep -c 'storeValue(next)' "$ex/src/components/SlateEditor/index.tsx" > "$out/$v.mutant-readback.txt"
  fi
  : > "$out/$v.txt"
  (cd "$ex" && PROBE_OUT="$out/$v.txt" timeout 600 systemd-run --user --scope --quiet -p RuntimeMaxSec=600 -p MemoryMax=3G -p TasksMax=300 \
    unshare -rn sh -c 'ip link set lo up && exec npx vitest run --project dom src/components/SlateEditor/__tests__/SlateEditor.probe-update-depth.test.tsx' \
    > "$out/$v.stdout" 2>&1; echo $? > "$out/$v.exit")
done
