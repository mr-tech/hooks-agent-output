# Brief common — website-audit-paracord (one-stage assessment)

Written by `steering-hooks-cleanup`, 2026-11-29. Read whole before your own brief.

- **Determination, stage set, scope:** `/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, block
  2026-11-29T08:19:01Z, read whole. Stage set: security alone. Steering applies your dispositions to the record's file afterwards.
- **The 74 advisories:** the entries headed `## 2026-11-29 — website-dependency-audit (crontab, …) — FYI` in
  `/usr/local/bin/hooks/agent-output/INBOX.md`. They are uncommitted and yours to read, never to edit.
- **The schema and procedure:** `node /usr/local/bin/hooks/agent-output/tools/website-dependency-audit.js --help`, § "Adding a
  disposition". The existing file is `/usr/local/bin/hooks/agent-output/tools/website-audit-dispositions.json` (62 keys, none on a paracord
  path).
- **Precedent:** `/usr/local/bin/hooks/agent-output/security/closed/website-deps-review-security-audit.md` and
  `verification/website-deps-review/security/`, the review the file was seeded from (its method, `usage-evidence.sh`,
  `tabulate-audit.js`).
- **Architecture citations:** `/usr/local/bin/hooks/agent-output/architecture/system-architecture.md` line 144 (Packaging: `paracord`
  from git) and `/usr/local/bin/hooks/agent-output/architecture/website.md`. Standing prohibitions relied on: the workspace `CLAUDE.md`
  § "Builds and lints run in an export" (never install or build in the shared `website` tree), and `.env.local` values are never read.
- **Hazard-bearing analysis (this thread's, each a candidate to re-derive):** the site constructs paracord's `Api` with the bot token on
  the server (`src/utils/discord.ts`) and imports `isApiError` (`src/server/api/utils/guild.ts`). Both import from the package root, so
  what the root entry loads, not just what the site calls, decides UNLOADED against loaded.
- **Not checked by this brief:** what paracord's root entry requires; whether paracord's REST client is axios; whether the advisories'
  versions are the installed ones at `4dcbf7d`; the deployed build's bundle (Vercel).
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage. No status reports:
  your committed document is the receipt.
