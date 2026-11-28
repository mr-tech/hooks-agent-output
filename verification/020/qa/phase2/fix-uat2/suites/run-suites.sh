#!/bin/sh
# QA Phase 2, plan 020, the UAT fix round's UAT-2 limb: suites at one website SHA in an isolated export.
# usage: run-suites.sh <sha> <export-dir> <out-dir>
# Steps: git archive export; pnpm install (frozen, prefer-offline); offline suite (projects node, dom) in a
# loopback-only namespace with the JSON reporter; both tsc programs; eslint over the round's three files;
# pnpm test:discord (needs the network); SKIP_ENV_VALIDATION=1 next build; then both tsc programs (after the build, which
# writes next-env.d.ts; at 5b06c2e the typecheck ran before the build and failed on that file alone).
set -u
sha="${1:?sha}"; ex="${2:?export}"; out="${3:?out}"
full=$(git -C /usr/local/bin/hooks/website rev-parse --verify --quiet "$sha^{commit}") || { echo "not a commit: $sha" >&2; exit 2; }
sha="$full"
mkdir -p "$out"; [ -e "$ex" ] && { echo "export dir exists: $ex" >&2; exit 2; }
mkdir -p "$ex"
git -C /usr/local/bin/hooks/website archive "$sha" | tar -x -C "$ex"
echo "$sha" > "$out/sha.txt"
stamp() { echo "$(date -u +%FT%TZ) load=$(cut -d' ' -f1 /proc/loadavg) avail=$(free -m | awk '/^Mem:/{print $7}')MB $1" >> "$out/box.txt"; }
cd "$ex" || exit 2
stamp install; pnpm install --frozen-lockfile --prefer-offline > "$out/install.log.txt" 2>&1; echo $? > "$out/install.exit"
stamp offline
systemd-run --user --scope --quiet -p MemoryMax=5G -p TasksMax=400 unshare -rn sh -c 'ip link set lo up && exec npx vitest run --project node --project dom --maxWorkers=4 --reporter=json --outputFile="$1"' sh "$out/offline.json" > "$out/offline.stdout.txt" 2> "$out/offline.stderr.txt"; echo $? > "$out/offline.exit"
stamp eslint; npx eslint --max-warnings=0 -f json -o "$out/eslint.json" src/components/SlateEditor/index.tsx src/components/SlateEditor/__tests__/SlateEditor.typed-keys-settle.test.tsx src/components/SlateEditor/__tests__/SlateEditor.typed-text-reaches-the-message.test.tsx src/components/SlateEditor/utils/onClick.ts src/components/SlateEditor/utils/withPasses.ts src/components/SlateEditor/utils/index.tsx src/components/SlateEditor/__tests__/SlateEditor.click-selects-emoji.test.tsx src/components/SlateEditor/__tests__/SlateEditor.arrows-cross-emoji.test.tsx src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx > "$out/eslint.stdout.txt" 2>&1; echo $? > "$out/eslint.exit"
stamp discord; npx vitest run --project discord-node --project discord-dom --reporter=json --outputFile="$out/discord.json" > "$out/discord.stdout.txt" 2> "$out/discord.stderr.txt"; echo $? > "$out/discord.exit"
stamp build; SKIP_ENV_VALIDATION=1 npx next build > "$out/build.log.txt" 2>&1; echo $? > "$out/build.exit"
stamp typecheck; pnpm run typecheck > "$out/typecheck.log.txt" 2>&1; echo $? > "$out/typecheck.exit"
stamp end
