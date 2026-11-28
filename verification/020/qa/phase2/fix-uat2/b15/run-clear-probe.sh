#!/bin/sh
# usage: run-clear-probe.sh <fix-export> <base-export> <out-dir> <reps>  (loopback-only namespace; servers as run-b15.sh)
set -u
mkdir -p "$3"
exec systemd-run --user --scope --quiet -p MemoryMax=5G -p TasksMax=600 unshare -rn sh -c '
  ip link set lo up; fix="$1"; base="$2"; out="$3"; reps="$4"; D="$5"
  E="SKIP_ENV_VALIDATION=1 NEXT_PUBLIC_PUSHER_KEY=qa-placeholder NEXT_PUBLIC_PUSHER_CLUSTER=qa-placeholder NEXT_PUBLIC_DISCORD_CLIENT_ID=000000000000000000 DATABASE_URL=postgres://none:none@127.0.0.1:1/none"
  (cd "$fix" && env $E npx next start -H 127.0.0.1 -p 3131) > "$out/server-fix.log" 2>&1 & pf=$!
  (cd "$base" && env $E npx next start -H 127.0.0.1 -p 3132) > "$out/server-base.log" 2>&1 & pb=$!
  for p in 3131 3132; do i=0; until curl -s -o /dev/null "http://127.0.0.1:$p/"; do i=$((i+1)); [ $i -gt 120 ] && exit 3; sleep 1; done; done
  node "$D/clear-probe.js" 3132 e97cc3b "$reps" "$out/base.json" >> "$out/probe.log" 2>&1
  node "$D/clear-probe.js" 3131 5b06c2e "$reps" "$out/fix.json" >> "$out/probe.log" 2>&1
  kill $pf $pb; wait
' sh "$1" "$2" "$3" "$4" /usr/local/bin/hooks/agent-output/verification/020/qa/phase2/fix-uat2/b15
