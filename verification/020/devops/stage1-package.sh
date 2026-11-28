#!/bin/sh
# Stage 1 packaging at the release tip: install and build in a git-archive export (no .env file).
# Usage: stage1-package.sh <export-dir> <sha-short> <capture-dir>
# Run under: systemd-run --user --scope -p RuntimeMaxSec=1800 -p MemoryMax=6G -p TasksMax=2000 sh stage1-package.sh ...
set -u
EXP="${1:?export dir}"
SHA="${2:?sha}"
OUT="${3:?capture dir}"
cd "$EXP" || exit 90
{
  echo "export: $EXP  tip: $SHA  started: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "node $(node --version)  pnpm $(corepack pnpm --version 2>/dev/null || pnpm --version)"
} > "$OUT/stage1-install-$SHA.txt"
pnpm install --frozen-lockfile --prefer-offline >> "$OUT/stage1-install-$SHA.txt" 2>&1
echo "install exit=$? at $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$OUT/stage1-install-$SHA.txt"
echo "build started: $(date -u +%Y-%m-%dT%H:%M:%SZ)" > "$OUT/stage1-build-$SHA.txt"
SKIP_ENV_VALIDATION=1 pnpm build >> "$OUT/stage1-build-$SHA.txt" 2>&1
echo "build exit=$? at $(date -u +%Y-%m-%dT%H:%M:%SZ)" >> "$OUT/stage1-build-$SHA.txt"
