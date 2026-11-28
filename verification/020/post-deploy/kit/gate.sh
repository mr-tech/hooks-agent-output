#!/bin/bash
# Plan 020 B8R gate: exit 0 only when the carrier's E-WEBSITE-PUSH "When" cell is filled at least 15 minutes ago, its
# E-PLATFORM-READ "When" cell is filled (devops's Vercel read showing the release tip's deployment serving production),
# and no completion row exists. Run from the record root. Nothing is read from the network.
#   usage: bash verification/020/post-deploy/kit/gate.sh
set -u
NAME=020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md
LOG_DIR=/home/dev/.local/state/020-b8
mkdir -p "$LOG_DIR"
log() { echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $*" >>"$LOG_DIR/gate.log"; }

CARRIER=handoff/$NAME
[ -f "$CARRIER" ] || CARRIER=handoff/closed/$NAME
[ -f "$CARRIER" ] || { log "skipped: carrier absent"; exit 1; }
grep -q '| *run-B8R-complete *| *$' "$CARRIER" && { log "skipped: read already complete"; exit 1; }

cell() { awk -F'|' -v ev="$1" '$2 ~ "^ *" ev " *$" { gsub(/^ +| +$/, "", $3); print $3; exit }' "$CARRIER"; }
WHEN=$(cell E-WEBSITE-PUSH)
[ -n "$WHEN" ] || { log "skipped: E-WEBSITE-PUSH not filled"; exit 1; }
PUSHED=$(date -u -d "$WHEN" +%s 2>/dev/null) || { log "skipped: E-WEBSITE-PUSH When does not parse: $WHEN"; exit 1; }
READ=$(cell E-PLATFORM-READ)
[ -n "$READ" ] || { log "skipped: E-PLATFORM-READ not filled"; exit 1; }
date -u -d "$READ" +%s >/dev/null 2>&1 || { log "skipped: E-PLATFORM-READ When does not parse: $READ"; exit 1; }
AGE=$(( $(date -u +%s) - PUSHED ))
[ "$AGE" -ge 900 ] || { log "skipped: ${AGE}s since the push, under 900"; exit 1; }
log "open: ${AGE}s since the push"
