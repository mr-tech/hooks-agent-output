---
ID: n/a
Origin: scheduling-groundwork-2026-12-01
UUID: d8964468
Status: Active
Status-Detail: >-
  Owner selected 2026-12-01T10:47Z: sender S2 built S1 first, trigger E1. Verdict
  APPROVED_WITH_CHANGES on that design. G1 (Vercel plan tier) open as E1's precondition. No chain
  open; a plan opens only on his word. Stays Active until a planner cites this document; closes no
  later than that chain's devops Stage 1.
---

# Architecture findings — scheduling: who sends, what fires it, what is stored

## Changelog

| When (UTC) | Who | Handoff context | Outcome |
|---|---|---|---|
| 2026-12-01T10:42 | architect-scheduling | Brief `steering/hooks-new2-briefs/architect-scheduling.md` from steering-hooks-new2; owner selection block 2026-12-01T10:37:21Z ("Agent: architect designs it, you decide"); input `research/scheduling-groundwork-2026-12-01.md` at d70ae2e6 | Document created; verdict APPROVED_WITH_CHANGES; two owner choices drafted |
| 2026-12-01T10:48 | architect-scheduling | steering-hooks-new2 relayed the owner's selection, rulings block 2026-12-01T10:47:38Z (commit 4a202766aa) | Owner Choice and Verdict updated to his selection: S2 built S1 first; E1. G1 carried as E1's precondition; two of three saved-link competitors noted as not re-checked |

## Scope and reads

- **Pre-planning review, ID-less** (brief: no chain open, only the planner mints an ID). Origin names the
  research document this review answers.
- **Code read**: `website` at `origin/master` `4dcbf7da0e38`, object-only (`git show`, `git grep`,
  `git ls-tree`); `preview-image-generator` `origin/master` `package.json` (one `git show`, to check for a
  `project-utils` dependency: none). No working-tree read, no run. Every mechanism claim below is "read
  from code, not run" unless marked otherwise.
- **Web**: two searches, 2026-12-01 — Vercel Schedules (vercel.com/docs/schedules, changelog) and
  Discord's Execute Webhook rule for application-owned webhooks (docs.discord.com/developers/resources/webhook).
  Search summaries only; the pages themselves were not fetched. Marked where relied on.
- **Not read**: the Vercel account (plan tier, G1), the production database (G2), Statbot plan 084
  itself (F8 is the research's helper extraction).
- **Duties negated by the brief**: the master-document changelog and diagram are not edited; the edits
  are proposed below (Proposed Record Edits). The Session-Start reconciliation is not done here.
- **Owner's words this design must meet** (`steering/scheduling-research-rulings.md`): "we must support
  **everything** **all** competitors do, as it applies to scheduling" (10:13:50Z); Limits "no count cap,
  1-minute repeat", abuse guarded some other way; Scope edge "count three" — rows 45, 20, 26/27
  (10:37:21Z). Parent research Q1 "sure" (bot sending for interactive buttons) and Q2 "no, no paid tier.
  everything free forever".

## Mechanisms re-derived (the brief's hazards)

| # | Hazard | Holds? | Read |
|---|---|---|---|
| H1 | No server-side send | Holds. `src/utils/sendWebhook.ts` imports `react-toastify` and returns `toast.promise(...)`: it cannot run on the server as written. Its request building (data-URL → multipart `file[n]`, `payload_json`, `thread_name`, `thread_id`, `with_components=true` when `IS_COMPONENTS_V2_FLAG` is set, `PATCH` for an edit) is pure and can be lifted | `git show` |
| H2 | Stored URL is a credential; `encryption.ts` unsafe | Holds. `encrypt`/`decrypt` take one `encryptionIV` for every value under `aes-256-ctr`; `ENCRYPTION_KEY`/`ENCRYPTION_IV` are declared in `src/env.mjs` | `git show` |
| H3 | Cron at-least-once, no retry | Research F6 (Vercel's words, fetched there). Not re-fetched | — |
| H4 | 404 must not be retried; invalid requests restrict the IP | Research F7 (Discord's words). Not re-fetched | — |
| H5 | A dashboard cron may still call `/api/cron` | Unverifiable without a Vercel read; design avoids the path | — |
| H6 | 084 is prior art only | Agreed; nothing taken as code | — |

**New mechanism facts this review relies on** (read here):

- **The server already holds every guild webhook token the bot can see.** `fetchWebhooks`
  (`src/utils/redis/index.ts`) calls `GET /guilds/{id}/webhooks` with the bot client and keeps type-1
  webhooks that have a token and are user-made or made by this application
  (`webhook.user?.id === NEXT_PUBLIC_DISCORD_CLIENT_ID`), cached 10 s. `getWebhooksAndChannels`
  (`src/server/api/utils/guild.ts`) returns them, tokens included, to a caller that passes
  `authorizeGuildAdmin`; a bot-less guild yields "The bot is not in this server." So a schedule in a
  bot guild can name a webhook **by id** and resolve its token at send time with no stored secret.
- **No code creates a webhook.** `git grep` for `createWebhook` and webhook `POST` over `src` and `bot`:
  0 matches. A bot-managed webhook is new code.
- **Component interactions are refused today.** `src/pages/api/interactions-edge.ts` handles PING and
  commands and otherwise returns `400`. Working buttons (row 20) need an interaction handler as well as
  an application-owned sender.
- **The 2023 table's readers** (`git grep ScheduledMessages|scheduledMessage`, `src`): the left joins in
  `getGuildMessages` (`src/server/api/utils/guild.ts`) and the message read in `src/server/api/utils/shared.ts`;
  `mapMessage` (`shared.ts`) builds `scheduledMessage` (id, cron, error, sendAt, sent — **not**
  `webhookUrl`); the type `ApiScheduledMessage` (`src/@types/global.d.ts`); three test files
  (`MessageNotFound.edit-and-send-pages`, `message.get-one-not-found`, `message.personal-ownership`).
  No UI reads the field (research F1). `preview-image-generator` does not depend on `project-utils`.
- **Discord** (search summary, docs page not fetched): "application-owned webhooks can always send
  components"; non-application-owned ones ignore `components` unless `with_components` is set, and
  cannot send interactive ones (research F7 quotes the same page).
- **Vercel Schedules** (search summary): dynamic schedules target queue topics only; one-time runs are
  `single` with an `at`; the queue retries delivery to the consumer. With the research's F6 limit of
  10,000 schedules per team on Pro.

## The design

One sentence: **a per-minute trigger calls one executor route that claims due schedule slots from
Postgres and sends each through a webhook resolved at send time — by id through the bot, or (option)
from an encrypted stored link — using the same request builder the browser send uses.**

```
 trigger (each minute)          executor route (website, serverless)                    Discord
 ─────────────────────   ──────────────────────────────────────────────────────   ─────────────────
 Vercel cron  ───────────▶ /api/schedules/run  (CRON_SECRET)                     
                          1 select due slots, fair per guild, bounded          
                          2 INSERT ScheduleRun(scheduleId, slotAt) — unique ──▶ loser of a duplicate
                                                                               invocation stops here
                          3 load message (live or copy), validate (A-4)
                          4 resolve sender:
                              bot guild:  webhook id → token via bot (cached)  ──▶ GET /guilds/{id}/webhooks
                              link (opt): decrypt AES-256-GCM row             
                          5 build request (shared builder, H1)                  ──▶ POST/PATCH webhook
                          6 record outcome; advance nextRunAt; stop on
                            401/403/404 or gone target; publish / delete jobs  ──▶ crosspost / delete (bot)
                          7 one log line per run; per-tick counts
```

### 1. Who sends — alternatives and the census reach of each

Census rows from research F9; "counted" = inside his Q2 selection.

| | S1 Bot-resolved webhook (by id; bot-managed one where needed) | S2 S1 **plus** a pasted link, stored encrypted | S3 User's stored link only (Discohook model) | S4 The bot posts as itself |
|---|---|---|---|---|
| Servers without the bot | **No** | Yes, through the link | Yes | No |
| Personal (guild-less) messages | Yes, the schedule names a target guild the user administers | Yes | Yes | Yes, same as S1 |
| Custom name/avatar (23) | Yes: webhook identity, or `username`/`avatar_url` per send | Yes | Yes | **No**: the bot's own identity |
| Working buttons (20, counted) | Yes, through an application-owned webhook the bot creates, plus an interaction handler (new) | Yes on the bot limb; **no** on the link limb | **No** | Yes |
| Publish to followers (30) | Yes, bot crosspost; needs `MANAGE_MESSAGES` | Bot limb only | **No** | Yes |
| Someone is told (44) | Yes, bot DM | Yes (the bot can DM a Hooks user regardless of the target server — inference) | DM only if the bot shares a server with the user | Yes |
| Post only if people talked (45, counted) | Yes, bot reads the channel's last message | Bot limb only | **No** (no channel read) | Yes |
| Edit in place / delete after (26, 27, counted) | Yes, `PATCH`/`DELETE` with the same webhook token | Yes | Yes | Yes |
| Threads / forum posts (24), files (21), embeds (19) | Yes, via the shared builder | Yes | Yes | Yes for the API; different body shape |
| Stored secret | **None** (webhook id, channel id) | Encrypted webhook tokens for the link limb | Webhook tokens | None |
| Dead-target detection | Before sending: the id is absent from the bot's list → stop, no 404 sent | Bot limb as S1; link limb by a 404, then stop at once | By a 404, then stop | Channel fetch |
| New code beyond the common core | webhook create/reuse per channel; resolve-by-id | S1 + encryption module + key handling + link validation at save | encryption module | a second send path (channel message create), no webhook identity |

**Cost to existing callers.** S1: `fetchWebhooks` gains a second caller (the executor); its filter
already admits this application's webhooks, so a bot-managed webhook appears in the user's webhook menu
too (`WebhookMenu`) — a visible change the plan must decide (hide by name, or show as "Hooks.gg
scheduler"). The bot needs `MANAGE_WEBHOOKS` (already needed by `GET /guilds/{id}/webhooks`, by
Discord's rule — not read here) and `MANAGE_MESSAGES` for publishing; servers that invited it without
the latter lose row 30 until re-authorised. S2 adds: `encryption.ts` replaced (below); the pasted-link
inputs in `NewMessageModal` and `WebhookMenu` are reused for the link limb. S3 and S4 change no
existing caller but fail counted rows.

**Recommendation: S2, built in order — the S1 core first, the encrypted-link limb as its own
milestone.** S1 alone narrows his requirement: three counted competitors (Discohook, WebhookStudio,
Discord Webhook Manager, census row 22) schedule into a server through a saved link with no bot there,
and Hooks.gg's own send today works with a pasted link and no bot. S1 is still the default path,
because it stores no secret and reaches every counted row. S3 fails rows 20, 30 and 45, which he
counted. S4 loses the webhook identity that is the product.

### 2. Where the executor runs and what fires it

| | E1 Vercel Cron, `* * * * *`, one route draining a table (recommended) | E2 Vercel Schedules, static, every minute, same route | E3 Vercel Schedules, dynamic, one per user schedule | E4 Long-running process on the estate's own host (Embed Generator's shape) |
|---|---|---|---|---|
| Meets the 1-minute repeat | Yes on Pro/Enterprise; **no on Hobby** (daily) | Pro yes (jitter 1–15 min, default 1); Hobby no (15 min) | Pro yes | Yes, any tick (10 s possible) |
| At-least-once, no retry | Absorbed: the claim (below) makes duplicates harmless; a lost invocation is picked up by the next tick, because due rows stay due | Same | Queue retries until success: duplicates must still be claimed | Own loop; no platform duplicates |
| "No count cap" | No platform cap: schedules are rows | Same | **Conflicts**: 10,000 schedules per team on Pro (F6) is a hard ceiling on his uncapped count | No cap |
| Status | GA, but "legacy … will be migrated to Schedules" | Beta, "limits may change" | Beta | Ours |
| Coupling to Vercel | One `vercel.json` entry; the route is trigger-agnostic | Same | Source of truth split between Postgres and Vercel; reconciliation owed | None |
| Cost | Invocations: 1,440 a day plus sends. A paid plan (G1) | Same, beta risk | Beta + cap + split state | A second runtime that holds the bot token, the database credential and the send builder; a host to watch; a single point of failure; a new deploy surface |

**Recommendation: E1, with the route written trigger-agnostic** — so a move to E2 when Cron is
migrated, or to an outside pinger, is a configuration change. E1 is conditional on G1: on Hobby no
Vercel option meets the 1-minute repeat, and E4 becomes the recommendation. E3 is rejected outright on
the count cap.

**The route is not `/api/cron`.** A job possibly held in Vercel's dashboard calls that path daily
(research System Weaknesses); a new route there would receive it. Name it anything else and leave
`/api/cron` absent.

**Claim and lateness** (084 F8 as prior art, re-shaped for Postgres):

- **Exactly one send per slot**: insert `ScheduleRun(scheduleId, slotAt)` under a unique constraint
  before sending; a duplicate invocation's insert conflicts and it moves on. A run whose function died
  between insert and outcome stays `unknown` and is not retried (Discord may hold the post).
- **No burst after an outage**: a slot more than a lateness window behind is written `missed` and
  `nextRunAt` advances to the next future slot. For a 1-minute repeat the window is one slot.
- **Bounded per tick**: the select is ordered by `nextRunAt` and capped per guild per tick (a window
  function over `guildId`), then globally. The per-tick budget is sized from the function limit
  (60 s measured, plan 017 D-10) and Discord's 50 requests/s per IP for unauthenticated calls (F7).
  Backlog is a counted, logged quantity.

**Abuse, with no count cap** (his "some other way"): creation needs `authorizeGuildAdmin` on the target
guild (S1) or a signed-in user plus a link that validates (S2 link limb); per-guild fair share per tick;
an immediate stop on 401, 403 or 404 and on a target the bot no longer lists, so a dead schedule never
spends the shared IP's invalid-request allowance (F7); a per-guild and a global kill switch (an
operator flag, not a user limit); and the backlog count in normal telemetry, so a flood is visible
before it is felt. None of these caps how many schedules a user holds.

### 3. What credential is stored, and how

- **S1 stores no credential.** The row holds `channelId`, optional `threadId`, and `webhookId`; the
  token is fetched through the bot at send time (the existing 10 s cache serves a burst).
- **S2's link limb stores the webhook token encrypted**, never the URL as text: AES-256-GCM, a random
  96-bit nonce per value stored beside it, the auth tag verified on decrypt, the key from an environment
  secret with a key-version column so it can be rotated. Only the executor and the owner's own edit
  path decrypt; no read path returns it to a client. `webhookId` is stored in clear for display and
  dedupe.
- **`src/utils/encryption.ts` is not used as written** under any option: its single fixed IV under CTR
  reuses the keystream (research F5). Replace it with the GCM module, or delete it if S1 alone is
  chosen; `ENCRYPTION_IV` then has no reader.

### 4. What the 2023 table becomes

**Replace it.** Of its columns, `fk_messages_id @unique` forbids more than one schedule per message,
`webhookUrl String` is a plaintext credential and required, and `fk_guilds_id` is required — three of
its constraints contradict the design, and every column research F4 lists as missing is new. Extending
would keep the name and little else.

- New: a schedule table (target guild, channel, thread or forum, sender kind and webhook id or
  encrypted token, rule — one time, interval, calendar, raw cron, date list — timezone, start, end,
  count, paused, mode post/edit/delete-after, message pointer or copy, creator, `nextRunAt`, last
  outcome) and a run table (the claim key, outcome class, Discord status, posted message id, a
  delete-at for row 27). Run history (row 36) falls out of the run table.
- Old: drop `ScheduledMessages` after G2 is read. Rows found there are 2023 plaintext webhook URLs that
  nothing executes; they are purged, not migrated.
- **Cost to existing callers** (all listed above): the two left joins and their five selected columns,
  `mapMessage`'s `scheduledMessage` block, the `ApiScheduledMessage` type, and three test files'
  fixtures. No UI consumer. The schema lives in `project-utils` (committed dist, D-002), so the change
  ships as a `project-utils` commit and a re-pin of `website`'s lockfile.

### Common core every option shares

- **One request builder for both sends.** Lift the pure part of `sendWebhook.ts` into a module with no
  browser import, called by the browser send (which keeps its toast) and by the executor. This is the
  fix for the deleted executor's defect (research F3) and keeps the two sends from drifting.
- **Validity at save and at send** (W-2 records it, A-4 holds the module): a schedule over an invalid
  message is refused at save; one that becomes invalid is skipped at send with a shown reason.
- **Authorisation re-checked where it matters**: for a message with interactive actions, the creator's
  standing in the guild is re-read before the actions run (Embed Generator stops such a schedule when
  its creator leaves, F9).

## Integration requirements for the planner

1. `project-utils` schema change and `website` re-pin, in that order (D-002).
2. The bot's permission set, read from its invite and its live guilds, before rows 20 and 30 are
   promised: `MANAGE_WEBHOOKS`, `MANAGE_MESSAGES`.
3. `vercel.json` returns with one entry; `CRON_SECRET` is a new environment secret; the route path is
   not `/api/cron`.
4. A new interaction handler for message components before row 20 is offered.
5. The pasted-link inputs' validation (`useValidateWebhook`) is reused for the S2 link limb at save.

## Observability (owed by the design, not optional)

- **Normal, always on**: one line per run — schedule id, guild, sender kind, outcome class, Discord
  status and error code, duration, lateness; one line per stop or pause with its reason; per tick the
  counts due, claimed, sent, failed, missed, unknown, and the backlog; a rolling count of 401/403/404/429.
  No line carries a token, a URL or a message body.
- **Debug, opt-in per window**: `X-RateLimit-Bucket`, `-Remaining`, `-Scope` per response, to test the
  shared-egress hypothesis (research F7, G7).

## Findings

AF-1 HIGH — The executor and the browser send must share one request builder. A second, server-only
send drops multipart files, `thread_id` and `with_components`, as the deleted executor did (research
F3). Change required: the plan lifts the pure builder out of `sendWebhook.ts` and both callers use it.

AF-2 HIGH — `src/utils/encryption.ts` must not protect any stored credential: one fixed IV under CTR
for every value. Change required: replace with AES-256-GCM per-value nonce (S2), or delete (S1).

AF-3 HIGH — Exactly-once per slot is the design's job, not Vercel's. Change required: a unique
`(scheduleId, slotAt)` claim inserted before the send; `unknown` never retried; a lateness window with
no catch-up burst.

AF-4 MEDIUM — A dead target must stop its schedule on the first sign, never be retried. Change required:
stop on 401/403/404 and on a webhook id the bot no longer lists; counted in normal telemetry.

AF-5 MEDIUM — The executor route must not live at `/api/cron`. A dashboard-held daily job may still
call it.

AF-6 MEDIUM — The 2023 table is replaced, not extended; its rows, if any, are purged. G2 decides only
whether a purge is needed.

AF-7 MEDIUM — No count cap needs a fairness bound per guild per tick and a global kill switch, so one
server cannot starve the rest or spend the shared IP's allowances.

AF-8 LOW — A bot-managed webhook will appear in the user's webhook menu through `fetchWebhooks`' filter.
The plan decides whether it is shown or hidden.

AF-9 INFO — Unverified: whether sending a webhook execute with the bot's `Authorization` header moves
Discord's global limit from the shared Vercel IP to the bot (F7: "If no authorization header is
provided, then the limit is applied to the IP address"). Unread; an analyst probe on the test server
settles it. If it holds, S1 sends carry the header.

## Remaining gaps

| # | Unknown | What would close it | Who |
|---|---|---|---|
| G1 | Vercel plan tier — **precondition of E1, which he selected**; inferred paid from build logs, not read | A read-only `vercel` read under the team, or the owner's word, before the plan relies on the 1-minute repeat; a Hobby result reopens the trigger choice | a stage with the Vercel read |
| G2 | Rows in production `ScheduledMessages` | A read-only count | a stage with the database read |
| G3 | The bot's granted permissions across its guilds | A read of the invite URL's permission integer and a sample of guild member permissions | analyst |
| G4 | AF-9 | A probe on the test server | analyst |
| G5 | Throughput ceiling per tick from Vercel egress | The normal telemetry over the first week | the first chain's devops |

## Verdict

**APPROVED_WITH_CHANGES** for a scheduling effort on the design the owner selected (2026-12-01T10:47Z):
sender **S2, built S1 first** (bot-resolved webhook core; encrypted pasted-link limb as its own later
milestone) and trigger **E1** (Vercel Cron every minute, one trigger-agnostic route), with AF-1 to AF-7
as required changes. E1 holds only on a paid Vercel plan: **G1 is a precondition** the plan reads
before it relies on the 1-minute repeat; a Hobby read reopens the trigger choice (E4). No chain is
open, and a plan opens only on his word.

## Owner Choice — selected 2026-12-01T10:47Z

Recorded in `steering/scheduling-research-rulings.md`, block 2026-12-01T10:47:38Z (commit 4a202766aa),
labels his, wording steering's: **Sender: "both senders, bot first"** (Recommended) → S2, S1 first.
**Trigger: "Vercel's every-minute timer"** (Recommended) → E1. The drafts as put are kept below.

**Premise read with his selection** (steering's refutation helper, 10:45Z, per that block): Discohook's
saved-link, no-bot scheduling held (its source). **WebhookStudio and Discord Webhook Manager were not
re-checked** at the mechanism that turn; their "saved link, no bot" rests on the research's census row
22 (D and v) and a 10:33Z helper read. The S2 link limb's competitor basis is therefore one verified
and two documented-only; the planner's analyst re-reads both before the link-limb milestone is
scoped (research G5).

### The drafts as put

Context for him: he asked the architect to design who sends scheduled posts, what fires them and how
the webhook address is kept, and to bring the choice back before any plan.

**Choice A — who sends a scheduled post.**
- *Agent: build both senders, bot first (Recommended).* Schedules in servers where the Hooks.gg bot is
  go through a webhook the bot looks up at send time, so no posting link is stored; a later step adds
  scheduling to a pasted webhook link for servers without the bot, kept encrypted. Matches the three
  competitors that schedule without a bot. Cost: one encrypted store of posting links, and those
  link-only schedules cannot have working buttons, publishing or "only if people talked".
- *Agent: bot-found webhooks only.* No posting link is ever stored. Cost: scheduling needs the bot in the
  server, which three competitors and today's Hooks.gg send do not; that narrows "everything all
  competitors do".
- *Agent: don't build scheduling yet.*

**Choice B — what fires the scheduled sends.**
- *Agent: Vercel's every-minute timer calling the website (Recommended).* No new server to run. Needs a
  paid Vercel plan; on the free plan it can fire only once a day. Vercel calls the feature legacy and
  will move it to a newer one; the switch is a settings change.
- *Agent: a separate always-running process on the estate's own server.* Fires every 10 seconds if
  wanted, independent of the Vercel plan. Cost: a second place that holds the bot and database secrets
  and sends messages, to deploy and watch.
- *Agent: don't build scheduling yet.*

Not put to him (the stage's under Standing Defaults, recorded here as agent-designed): replacing the
2023 table; the claim, lateness and fairness rules; the encryption form; the telemetry. Vercel's
per-schedule beta is not offered: its 10,000-schedule team limit conflicts with his "no count cap".

## Proposed Record Edits (not made; the brief negates them)

1. `system-architecture.md` Changelog: "2026-12-01 — Pre-planning design for scheduling (sender,
   executor, credential, table), `architecture/scheduling-sender-architecture-findings.md`; pending the
   owner's selection".
2. Problem Areas: "Sends from Vercel share Discord's IP-scoped limits with other tenants (hypothesis,
   research F7/G7)"; "`src/utils/encryption.ts` uses one fixed IV under CTR; unused" (AF-2).
3. Decisions, once he selects: a D-entry "Scheduled sends: trigger, sender, credential", with the
   alternatives above. D-006's "the one place the website couples to Vercel in code" then gains
   `vercel.json` as a second, configuration-only coupling.
4. Diagram (`architecture-diagram.mmd`), once built: trigger → executor route → Postgres and Discord;
   removal of `cron` (handoff limb (4) already carries the stale entry).
5. `website.md`: a candidate agent-designed entry for "a scheduled send and the browser send share one
   request builder" once implemented — landed then, not now.

**Landed 2026-12-01 under the coordinator's go** (rulings block 2026-12-01T10:48:20Z): items 1–3 in
`system-architecture.md`, commit 19b2ef639f (changelog row; two Problem Areas rows; D-007). Item 4
was not made: nothing D-007 decides is built, and removing `cron` from the figure alone would leave
Components and Runtime Flow 6 stale; that belongs to handoff limb (4). Item 5 waits for the
implementation.

## Resumption State

Written 2026-12-01T11:13Z at steering-hooks-new2's request (thread being retired).

- **Done**: this document (commits 7cc67fe3, 1894a08d, and this checkpoint); owner selection recorded
  (S2 built S1 first, E1; rulings block 2026-12-01T10:47:38Z); `system-architecture.md` items 1–3,
  commit 19b2ef639f. Two reports sent to steering-hooks-new2; nothing is unanswered.
- **Next**: nothing scheduled. The effort's next act is the owner's word on opening a chain. When a
  plan exists, this role's next act is its conformance pass, reading the plan against D-007 and AF-1
  to AF-9; the plan must read G1 before relying on the 1-minute repeat.
- **Open, carried here**: G1 to G5 (§ Remaining gaps); Proposed Record Edits items 4 and 5;
  re-reading WebhookStudio and Discord Webhook Manager before the link-limb milestone; the research
  document's second pass, which had not landed at d70ae2e6 (re-read it at the conformance pass).
- **Repos and reads**: hooks record `master`; website read at `origin/master` `4dcbf7da0e38`,
  object-only. Nothing uncommitted or locally mutated; no runs, no probes; no scratchpad entries kept.
- **Closure**: Status stays Active. The document closes Resolved no later than the chain's devops
  Stage 1; if the owner declines the effort, steering or the owner closes it.
