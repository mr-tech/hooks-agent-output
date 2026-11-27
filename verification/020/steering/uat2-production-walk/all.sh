cd /tmp/claude-1000/-usr-local-bin-hooks/4bdc5c87-819a-42bd-89a1-fb8a49579a55/scratchpad/uat2-refute
for r in 1 2 3 4 5 6; do systemd-run --user --scope -q -p MemoryMax=2G timeout 300 node walk.js https://hooks.gg $r > prod-$r.log 2>&1; done
echo done > ALLDONE
