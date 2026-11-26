#!/bin/sh
# ABBA: base, proto, proto, base. Each run in a capped systemd scope, loopback-only netns, one worker.
D=/usr/local/bin/hooks/agent-output/verification/020/steering/an7-refutation
cd $D/ex || exit 2
i=0
for spec in base proto-history proto-history base; do
  i=$((i+1)); tag=$D/own/abba-$i-$spec
  { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.start
  systemd-run --user --unit=refute-020-an7-$i -p MemoryMax=6G --wait --collect --setenv=RF_OUT=$tag.jsonl --setenv=RF_FORM=$spec --setenv=AN9_EMOJI_FORM=rebuild-clean-sel-fold --setenv=AN7_EMOJI=changed --working-directory=$D/ex \
    unshare -rn npx vitest run --project node --pool=forks --maxWorkers=1 --no-file-parallelism --testTimeout=3000000 src/components/SlateEditor/proto/probe.test.ts > $tag.log 2>&1
  echo "exit=$?" > $tag.exit
  { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.end
done
