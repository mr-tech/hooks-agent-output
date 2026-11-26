#!/bin/sh
# gated driver: before each run wait for 1-min load < 18; after, a run with exit != 0 or any round load >= 18 is moved to set-aside/ and retried (max 3 tries)
D=/usr/local/bin/hooks/agent-output/verification/020/steering/an7-refutation
cd $D/ex || exit 2
gate() { while :; do l=$(cut -d' ' -f1 /proc/loadavg); [ "$(echo "$l < 18" | bc)" = 1 ] && break; sleep 20; done; }
one() { # tag form fill ns samples probefile
  tag=$D/own/$1; n=0
  while [ $n -lt 3 ]; do
    n=$((n+1)); gate
    rm -f $tag.jsonl
    { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.start
    systemd-run --user --unit=refute-020-an7-$1-t$n -p MemoryMax=6G --wait --collect --setenv=RF_OUT=$tag.jsonl --setenv=RF_FORM=$2 --setenv=RF_FILL=$3 --setenv=RF_NS=$4 --setenv=RF_SAMPLES=$5 --setenv=AN9_EMOJI_FORM=rebuild-clean-sel-fold --setenv=AN7_EMOJI=changed --working-directory=$D/ex \
      unshare -rn npx vitest run --project node --pool=forks --maxWorkers=1 --no-file-parallelism --testTimeout=3000000 src/components/SlateEditor/proto/$6 > $tag.log 2>&1
    rc=$?; echo "exit=$rc" > $tag.exit; { date -u +%FT%TZ; cat /proc/loadavg; } > $tag.end
    mx=$(python3 -I -c "
import json,sys
m=0
try:
  for l in open('$tag.jsonl'):
    for p in json.loads(l)['rounds'].values():
      for r in p: m=max(m,float(r['load'].split()[0]))
except Exception: m=999
print(m)")
    endl=$(cut -d' ' -f1 $tag.end | tail -1)
    if [ $rc = 0 ] && [ "$(echo "$mx < 18 && $endl < 18" | bc)" = 1 ]; then echo "$tag ok maxload=$mx" >> $D/own/run2.out; return 0; fi
    echo "$tag try $n set aside rc=$rc maxload=$mx endload=$endl" >> $D/own/run2.out
    mkdir -p $D/own/set-aside; for f in $tag.*; do mv $f $D/own/set-aside/$(basename $f).try$n; done
  done
}
one abba-4b-base base 'a🙂' 200,500,1000 11 probe.test.ts
for fill in plain empty; do
  if [ $fill = plain ]; then F=a; NS=200,2048; else F=; NS=200,4097; fi
  i=0
  for spec in base proto-history proto-history base; do i=$((i+1)); one fill-$fill-$i-$spec $spec "$F" $NS 5 probe-fill.test.ts; done
done
echo done >> $D/own/run2.out
