#!/bin/sh
# QA Phase 2: run qa/refute-probe.js against an export, network-isolated (unshare -rn, loopback up, capabilities dropped),
# with a private TMPDIR removed afterwards. usage: refute-run.sh <mode clean|persistent|seeded> <export root> <out prefix> [attacks]
set -u
MODE=$1; EXP=$2; OUT=$3; ONLY=${4:-}
HERE=$(cd "$(dirname "$0")" && pwd)
T=$(mktemp -d /tmp/qa-rp-XXXXXX)
TMPDIR=$T ATTACK_MODE=$MODE ATTACK_PERSISTENT=$([ "$MODE" = clean ] && echo 0 || echo 1) timeout 1500 unshare -rn sh -c \
  'ip link set lo up && exec setpriv --bounding-set=-all --inh-caps=-all node "$0" "$1" "$2" $3' \
  "$HERE/refute-probe.js" "$EXP/tools" "$OUT.json" "$ONLY" > "$OUT.stdout" 2> "$OUT.stderr"
echo $? > "$OUT.exit"
ls -A "$T" > "$OUT.tmpdir-left"
rm -rf "${T:?}"
cat "$OUT.exit"
