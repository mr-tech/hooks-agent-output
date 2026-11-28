#!/usr/bin/env bash
# Review instrument: website-dependency-audit.js at a given SHA over the real website ref, with a stub pnpm that records the exported
# file set and returns an audit with no advisories. Inbox, state and dispositions are scratch copies; the real INBOX.md and state file
# are hashed before and after to show they are untouched.
set -uo pipefail
REC=/usr/local/bin/hooks/agent-output
SHA=${1:?sha}
WORK=${2:?scratch dir}
mkdir -p "${WORK:?}"
git -C "$REC" show "$SHA:tools/website-dependency-audit.js" > "$WORK/audit.js"
cat > "$WORK/pnpm" <<'SH'
#!/usr/bin/env bash
find . -type f | sort > "$LISTING"
printf '{"actions":[],"advisories":{},"muted":[],"metadata":{}}'
SH
chmod +x "$WORK/pnpm"
cp "$REC/tools/website-audit-dispositions.json" "$WORK/dispositions.json"
printf '# Inbox\n' > "$WORK/inbox.md"
REAL_STATE=$HOME/.local/state/website-dependency-audit/reported.json
before=$(sha256sum "$REC/INBOX.md" "$REAL_STATE" | cut -c1-16 | tr '\n' ' ')
echo "website ref: $(git -C /usr/local/bin/hooks/website rev-parse --short origin/master)"
echo "ls-tree optional at ref: [$(git -C /usr/local/bin/hooks/website ls-tree --name-only origin/master -- pnpm-workspace.yaml patches | tr '\n' ' ')]"
LISTING="$WORK/listing.txt" timeout 120 node "$WORK/audit.js" --pnpm "$WORK/pnpm" --dispositions "$WORK/dispositions.json" \
  --inbox "$WORK/inbox.md" --state "$WORK/state.json"
echo "exit $?"
echo "exported files: $(tr '\n' ' ' < "$WORK/listing.txt" 2>/dev/null || echo none)"
after=$(sha256sum "$REC/INBOX.md" "$REAL_STATE" | cut -c1-16 | tr '\n' ' ')
[ "$before" = "$after" ] && echo "real INBOX.md and state unchanged" || echo "REAL FILES CHANGED: $before -> $after"
