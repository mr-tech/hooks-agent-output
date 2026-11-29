---
ID: n/a
Origin: fix-local-stack-extras
UUID: 092a4b8d
Status: Blocked
Status-Detail: "Item 1 (serve) env path held on an owner-needing question sent to steering-hooks-cleanup: which env the served build reads (Pusher, CDN, Discord keys). Items 2-5 proceed meanwhile."
Handoff-At: none
Origin-Chain: none
---

# Implementation — local-stack extras (fixer chain `local-stack-extras`)

## Scope statement

The determination's five items, unwidened: `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, "Scope statement"
(1 `serve <sha>`; 2 fixture image server; 3 opt-in real-Docker case; 4 free-port race handoff; 5 down-by-id handoff), with its
Exclusions and Paths. Route: the owner chose the build (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:10:50Z) and said
"continue" (block 2026-11-29T23:12:56Z); steering scoped it as this fixer chain. Brief: `steering/local-stack-extras-brief-fixer.md`
and `steering/local-stack-extras-brief-common.md`.

`Origin-Chain: none`: this is a feature of a record tool, and no chain's change introduced a defect.

## Entry Conditions

| # | Condition | Read |
|---|---|---|
| 1 | Scoping determination | `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, read whole. No later block. |
| 2 | Bounded scope statement | Same block. Five items, exclusions and paths. The sweep is `verification/local-stack-extras/scoping/sweep.md`. Both fired handoffs (items 4 and 5) are in scope. |
| 3 | Fix branch | Negated by the brief: the work is on the record's `master`, over the determination's paths. No branch is created or switched. |
| 4 | Record on the mechanism | `architecture/`: 0 entries (sweep §5). `research/closed/hooks-walk-runner-2026-11-28.md` P-3 (94 of 182 walks need a local build). Nearest existing form: `verification/fix-desktop-draft-as-typed/qa/serve.sh` (read, never edited). |

## Diagnosis

There is no defect. The brief negates "a red test for the defect". Each behaviour lands with a test seen red first.

Item 5's shape, read from the code at `e90c1988`: `tools/uat-local-stack.sh` `cmd_down` calls `inspect` by name, then
`"$DOCKER" rm -fv "$NAME"` by name. `undo()`'s `STARTED=1` branch calls `docker stop "$NAME"` by name.

Item 4's shape, read from the code at `e90c1988`: in `tools/uatLocalStack.test.js`, `free` (line 130) closes its server before the port
is used. `hold` (line 210) and three inline `server.listen(port, …)` blocks (lines 504, 528 and 783) have no `error` handler.

### Env of the served build — read for the owner-needing question

Instrument: reads of code and of `website/.env.local` key names, hosts and ports only (no value printed). Website at `4dcbf7d`.

- `src/env.mjs` validates 26 keys unless `SKIP_ENV_VALIDATION` is set.
- `src/server/api/utils/shared.ts` lines 300-309: a save that updates an existing message constructs `new Pusher({appId, key, secret,
  cluster})` from env and `await`s `pusher.trigger(...)` on `message-update-<id>`. This happens after the database write, and nothing
  catches the error. A save that creates a message does not publish.
- `pusher@5.1.3` `lib/pusher_config.js` line 9: the host is `"api-" + cluster + ".pusher.com"`. A dummy cluster resolves nowhere, so
  the trigger rejects and the update save returns an error after its database write. This is read from code, not run.
- `src/server/api/utils/previewBucket.ts` and `previewImage.ts`: preview images are written through S3 to `CDN_ENDPOINT`/`CDN_BUCKET`.
  The `.env.local` `CDN_ENDPOINT` host is `nyc3.digitaloceanspaces.com`, which is not loopback.
- The `.env.local` `PREVIEW_IMAGE_URL` host is `127.0.0.1:3002`, and its `REDISHOST` is `127.0.0.1:6379`. Its `DATABASE_URL` host is
  `127.0.0.1:5432`, and its `NEXTAUTH_URL` host is `127.0.0.1:3000`.
- `src/server/auth.ts` reads `DISCORD_URL` (host `discord.com`) for sign-in. `src/utils/discord.ts` builds the bot API from
  `DISCORD_BOT_TOKEN`, used by `routers/message.ts` line 115 for a GET of a channel message. Other call sites were not traced.

Rulings searched for a prior answer: `grep -n -i pusher` over `steering/hooks-cleanup-standing.md`, `steering/hooks-cleanup-rulings.md`
and `steering/local-stack-extras-rulings.md`. None rules on a served build's env.

## Change

(Filled at handoff.)

## Test

(Filled at handoff.)

## Verification

(Filled at handoff.)

## Handoff

(Filled at handoff.)

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T23:22 | fixer-local-stack-extras | Created. Entry conditions recorded. Env reads recorded, and the served build's env choice sent to steering-hooks-cleanup as owner-needing. |
