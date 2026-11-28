#!/bin/sh
# Rebuild an export's production build with inert placeholder values for the three client variables env.mjs requires
# (no .env.local is read; the walk runs network-isolated, so a placeholder Pusher key reaches no Pusher app).
# usage: rebuild-public-env.sh <export-dir> <log>
cd "${1:?export}" || exit 2
SKIP_ENV_VALIDATION=1 NEXT_PUBLIC_PUSHER_KEY=qa-placeholder NEXT_PUBLIC_PUSHER_CLUSTER=qa-placeholder NEXT_PUBLIC_DISCORD_CLIENT_ID=000000000000000000 npx next build > "${2:?log}" 2>&1
