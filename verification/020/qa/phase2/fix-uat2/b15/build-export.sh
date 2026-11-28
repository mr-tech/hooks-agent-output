#!/bin/sh
# usage: build-export.sh <sha> <export-dir> <out-dir> — git archive export, frozen install, SKIP_ENV_VALIDATION=1 next build.
set -u
sha=$(git -C /usr/local/bin/hooks/website rev-parse --verify --quiet "${1:?sha}^{commit}") || { echo "not a commit: $1" >&2; exit 2; }
ex="${2:?export}"; out="${3:?out}"; [ -e "$ex" ] && { echo "exists: $ex" >&2; exit 2; }
mkdir -p "$ex" "$out"; echo "$sha" > "$out/sha.txt"
git -C /usr/local/bin/hooks/website archive "$sha" | tar -x -C "$ex"
cd "$ex" || exit 2
pnpm install --frozen-lockfile --prefer-offline > "$out/install.log.txt" 2>&1; echo $? > "$out/install.exit"
SKIP_ENV_VALIDATION=1 npx next build > "$out/build.log.txt" 2>&1; echo $? > "$out/build.exit"
