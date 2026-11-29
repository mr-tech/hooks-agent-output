---
UUID: 72fa4cf3
Status: Open
Status-Detail: "The next website change takes a pnpm override that moves paracord's axios from 1.6.2 to ^1.18.0, closing 8 CONDITIONAL advisories (security M-001). Blocks nothing; the owner chose to carry it, not deploy it alone."
Owning-Stage: the implementer or fixer of the next website chain (its scoping by steering names this handoff)
Review-Trigger: "when website's package.json or pnpm-lock.yaml is next edited, or the next website chain is scoped, whichever comes first; or when a prototype-pollution flaw is found in the website's server process"
---

# Handoff: website: override paracord's axios to ^1.18.0

## What is seeded

The next `website` change, on whatever chain, adds this to `website/package.json`:

```json
"pnpm": { "overrides": { "paracord>axios": "^1.18.0" } }
```

It then re-locks `pnpm-lock.yaml` (`pnpm install --lockfile-only --ignore-scripts`, online). That moves the axios under `paracord` from
1.6.2 to the newest in range (1.21.1 on 2026-11-29). It also moves that axios's own dependencies: follow-redirects 1.16.3, form-data
4.0.6, proxy-from-env 2.1.0, hasown 2.0.4 (new), and https-proxy-agent 5.0.1 (new). The 0.21.4 axios under `paracord > pm2 >
@pm2/js-api` is not touched; it is never loaded. Then the chain's gates run as for any website change. Its release goes through devops
with `pnpm test:discord` at Stage 1, and a push of website `master` deploys production `hooks.gg` (Vercel's Git integration), on the
owner's approval.

**Done when** `pnpm why axios` in an export of the released website shows paracord's axios at 1.18.0 or later. The dependency audit's
dispositions for the 8 keys below are then re-read: each should then match no advisory, because the installed version is outside its range.

The 8 advisories, all `CONDITIONAL` in `tools/website-audit-dispositions.json` (keys `axios|<GHSA id>`): GHSA-35jp-ww65-95wh,
GHSA-q8qp-cvcw-x6jj, GHSA-pf86-5x62-jrwf, GHSA-3g43-6gmg-66jw, GHSA-6chq-wfr3-2hj9, GHSA-898c-q2cr-xwhg, GHSA-fvcv-3m26-pcqx,
GHSA-mmx7-hfxf-jppx. Their condition: `Object.prototype` is already polluted by a separate flaw in the server process when it calls
Discord with the bot token (paracord's `Api`, `src/utils/discord.ts`). None is known. The site's own code was not searched for one. If one
is found, this handoff becomes urgent, and steering puts the deploy to the owner at once.

## Evidence

- `security/website-audit-paracord-security-audit.md` (`a25c035c`), `## Conditional advisories` and finding M-001 MEDIUM.
- A refutation in an export of website `4dcbf7d` (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:46:52Z). `pnpm update` moved
  nothing. The override moved axios to 1.21.1 (`package.json` +6 −1, `pnpm-lock.yaml` +49 −7), and `next build` exited 0. Tests were not run.
- GitHub's advisory API: the highest first patched version of the eight is 1.18.0 (GHSA-mmx7-hfxf-jppx).

## Origin

`security-website-audit-paracord`, the reachability review of the 74 dependency-audit inbox entries, which steering-hooks-cleanup
commissioned on his command "process the inbox entries". His selection: "Agent: carry it to the next website change (Recommended)"
(`steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:48:07Z).

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T08:47 | steering-hooks-cleanup | Created on his selection to carry the axios override to the next website change. |
