#!/bin/sh
# after run.sh ends: ABBA over plain and empty fills (200 and AN-7's top size), 5 samples x 5 rounds
D=/usr/local/bin/hooks/agent-output/verification/020/steering/an7-refutation
while kill -0 3399944 2>/dev/null; do sleep 5; done
cd $D/ex || exit 2
for fill in plain empty; do
  if [ $fill = plain ]; then F=a; NS=200,2048; else F=; NS=200,4097; fi
  i=0
  for spec in base proto-history proto-history base; do
    i=$((i+1)); tag=$D/own/fill-$fill-$i-$spec
    { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.start
    systemd-run --user --unit=refute-020-an7-$fill-$i -p MemoryMax=6G --wait --collect --setenv=RF_OUT=$tag.jsonl --setenv=RF_FORM=$spec --setenv=RF_FILL=$F --setenv=RF_NS=$NS --setenv=RF_SAMPLES=5 --setenv=AN9_EMOJI_FORM=rebuild-clean-sel-fold --setenv=AN7_EMOJI=changed --working-directory=$D/ex \
      unshare -rn npx vitest run --project node --pool=forks --maxWorkers=1 --no-file-parallelism --testTimeout=3000000 src/components/SlateEditor/proto/probe-fill.test.ts > $tag.log 2>&1
    echo "exit=$?" > $tag.exit
    { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.end
  done
done
