#!/bin/sh
# QA Phase 2, plan 020, B-15: 10 runs at the fix and 10 at the base, alternating (base, fix, base, fix ...), inside one
# loopback-only network namespace so neither server nor browser reaches the network.
# usage: run-b15.sh <fix-export> <base-export> <out-dir> <runs>
# Each export holds a SKIP_ENV_VALIDATION=1 `next build`. Servers: `next start` (production), fix on 3131, base on 3132.
set -u
fix="${1:?fix}"; base="${2:?base}"; out="${3:?out}"; runs="${4:-10}"
mkdir -p "$out"
exec systemd-run --user --scope --quiet -p MemoryMax=5G -p TasksMax=600 unshare -rn sh -c '
  ip link set lo up
  fix="$1"; base="$2"; out="$3"; runs="$4"; D="$5"
  (cd "$fix" && SKIP_ENV_VALIDATION=1 NEXT_PUBLIC_PUSHER_KEY=qa-placeholder NEXT_PUBLIC_PUSHER_CLUSTER=qa-placeholder NEXT_PUBLIC_DISCORD_CLIENT_ID=000000000000000000 DATABASE_URL=postgres://none:none@127.0.0.1:1/none exec npx next start -H 127.0.0.1 -p 3131) > "$out/server-fix.log" 2>&1 &
  pf=$!
  (cd "$base" && SKIP_ENV_VALIDATION=1 NEXT_PUBLIC_PUSHER_KEY=qa-placeholder NEXT_PUBLIC_PUSHER_CLUSTER=qa-placeholder NEXT_PUBLIC_DISCORD_CLIENT_ID=000000000000000000 DATABASE_URL=postgres://none:none@127.0.0.1:1/none exec npx next start -H 127.0.0.1 -p 3132) > "$out/server-base.log" 2>&1 &
  pb=$!
  for p in 3131 3132; do i=0; until curl -s -o /dev/null "http://127.0.0.1:$p/"; do i=$((i+1)); [ $i -gt 120 ] && { echo "server $p not ready" >> "$out/box.txt"; kill $pf $pb; exit 3; }; sleep 1; done; done
  echo "servers ready $(date -u +%FT%TZ)" >> "$out/box.txt"
  r=1
  while [ $r -le "$runs" ]; do
    for t in base fix; do
      if [ $t = fix ]; then port=3131; label=${FIXLABEL:-5b06c2e}; else port=3132; label=e97cc3b; fi
      echo "$(date -u +%FT%TZ) load=$(cut -d" " -f1 /proc/loadavg) $t run $r" >> "$out/box.txt"
      timeout 600 node "$D/b15-walk.js" $port $label $r "$out/$t-$r.json" >> "$out/walks.log" 2>&1
      echo "exit $?" >> "$out/box.txt"
    done
    r=$((r+1))
  done
  kill $pf $pb; wait
  echo "end $(date -u +%FT%TZ)" >> "$out/box.txt"
' sh "$fix" "$base" "$out" "$runs" /usr/local/bin/hooks/agent-output/verification/020/qa/phase2/fix-uat2/b15
