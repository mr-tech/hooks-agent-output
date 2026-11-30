# QA Phase 2 mutant set over the Irreversible Side-Effect Register guards of tools/uat-local-stack.sh at a SHA.
# Usage: make-mutants.py <repo> <sha> <out.json>. Each "old" is checked to occur exactly once at <sha>.
import json, subprocess, sys
repo, sha, out = sys.argv[1:4]
F = "tools/uat-local-stack.sh"
src = subprocess.run(["git", "-C", repo, "show", f"{sha}:{F}"], capture_output=True, text=True, check=True).stdout
M = [
 ("R1-down-label-guard-off", '[ "$LABELLED" = 1 ] || die "a container named $NAME exists and is not this tool\'s (no label); not removed"', 'true'),
 ("R1-down-rm-by-name", '"$DOCKER" rm -fv "$CID" >/dev/null 2>&1 || fail "docker rm failed"', '"$DOCKER" rm -fv "$NAME" >/dev/null 2>&1 || fail "docker rm failed"'),
 ("R2-undo-rm-filter-by-name", 'for id in $("$DOCKER" ps -aq --filter "label=$CALL_KEY=$CALL_VAL" 2>/dev/null); do', 'for id in $("$DOCKER" ps -aq --filter "name=$NAME" 2>/dev/null); do'),
 ("R3-undo-stop-label-guard-off", '    if inspect && [ "$LABELLED" = 1 ]; then\n      if "$DOCKER" stop', '    if inspect; then\n      if "$DOCKER" stop'),
 ("R3-undo-stop-by-name", '"$DOCKER" stop "$CID"', '"$DOCKER" stop "$NAME"'),
 ("R4-leftover-clears-active", 'if unit_active "$u"; then die "$what is already running', 'if false; then die "$what is already running'),
 ("R4-export-flag-before-mkdir", '  mkdir "$SERVE_EXPORT" 2>/dev/null \\\n', '  EXPORT_BEGUN=1\n  mkdir "$SERVE_EXPORT" 2>/dev/null \\\n'),
 ("R4-mkdir-not-exclusive", '  mkdir "$SERVE_EXPORT" 2>/dev/null \\\n', '  mkdir -p "$SERVE_EXPORT" 2>/dev/null \\\n'),
 ("R4-undo-clears-export-always", '  if [ "$EXPORT_BEGUN" = 1 ]; then\n    clear_serve_state', '  if true; then\n    clear_serve_state'),
 ("R5-unit-stop-name-guard-off", 'case "$u" in uls-serve-*|uls-images-*) ;; *) echo "unit name $u is not one this tool makes; not stopped"; return 1 ;; esac', ':'),
 ("R6-pusher-cdn-passed", 'PASSED = ["NEXT_PUBLIC_DISCORD_CLIENT_ID",', 'PASSED = ["PUSHER_APP_ID", "PUSHER_SECRET", "NEXT_PUBLIC_PUSHER_KEY", "NEXT_PUBLIC_PUSHER_CLUSTER", "CDN_ENDPOINT", "CDN_KEY", "CDN_SECRET", "NEXT_PUBLIC_DISCORD_CLIENT_ID",'),
 ("R6-preview-passed", 'PASSED = ["NEXT_PUBLIC_DISCORD_CLIENT_ID",', 'PASSED = ["PREVIEW_IMAGE_URL", "PREVIEW_IMAGE_API_KEY", "NEXT_PUBLIC_DISCORD_CLIENT_ID",'),
 ("R6-redis-loopback-guard-off", 'if loopback(found.get("REDISHOST", "")):', 'if True:'),
 ("R6-newline-guard-off", '        if "\\n" in value or "\\r" in value:\n            sys.exit(5)\n', ''),
 ("R7-serve-low-id-off", '[ "$low" = 0 ] || die "the tool\'s database holds message ids below $floor', 'true || die "the tool\'s database holds message ids below $floor'),
 ("R7-serve-next-id-ge-to-gt", '[ "$next" -ge "$floor" ] || die "the next message id is $next', '[ "$next" -gt "$floor" ] || die "the next message id is $next'),
 ("R7-serve-floor-minus-one", 'local low next floor=900000000000001', 'local low next floor=900000000000000'),
 ("R7-serve-label-running-off", 'inspect && [ "$LABELLED" = 1 ] && [ "$STATE" = running ] || die', 'inspect || die'),
 ("R7-serve-publishes-off", '  publishes || die "the tool\'s container is not publishing $HOSTPORT; nothing was changed"\n  pg_ready', '  pg_ready'),
 ("R8-serve-binds-all", 'dev -H 127.0.0.1 -p', 'dev -H 0.0.0.0 -p'),
 ("R8-no-memory-cap", ' -p "MemoryMax=$mem"', ''),
 ("R8-install-online", 'install --frozen-lockfile --offline --ignore-scripts)', 'install --frozen-lockfile --ignore-scripts)'),
]
rows = []
for mid, old, new in M:
    n = src.count(old)
    assert n == 1, (mid, n)
    rows.append({"id": mid, "file": F, "old": old, "new": new})
json.dump(rows, open(out, "w"), indent=1)
print(len(rows), "mutants written")
