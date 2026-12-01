---
UUID: 98837d2e
Parent: competitive-feature-landscape-2026-11-08
Status: Active
Status-Detail: >-
  Groundwork delivered on both limbs. Limb 1: Hooks.gg holds a schedule table and read-side joins
  only; the executor and its Vercel schedule were deleted on 2026-11-21 (F1), so scheduling is a
  build, not a finish. Limb 2: a census of 29 products over 49 capabilities (F9, F9b), under the
  owner's 2026-12-01 requirement to match every competitor. He ruled Q1 to Q4 at 10:37Z; the second
  pass read the 13 named products and sorted the 17 unclassified names, and he ruled Q5 at 10:58Z
  (row 49 counts). No question is open. Not Answered: most second-pass cells rest on bot-list pages
  (G3) and no competitor's send was seen (G4). Stays Active until a planner cites it.
---

# Research — scheduling for Hooks.gg: what it entails, and what every competitor's scheduling does

## Changelog

| When (UTC) | Who | What | Result |
|---|---|---|---|
| 2026-12-01T10:22 | researcher-scheduling | Document created. Read `website` at `origin/master` `4dcbf7d` (object-only), `project-utils` at `origin/master` `a47e683`, two fresh competitor clones, Vercel's and Discord's documentation, and nine helper sweeps. The owner's 10:13:50Z requirement (relayed by steering) turned the competitor limb into a census | Status: Active |
| 2026-12-01T10:47 | researcher-scheduling | Second pass, on his Q1 selection (`steering/scheduling-research-rulings.md`, block 10:37:21Z). Added F9b: 15 columns, for the 13 named products that schedule (12; ProBot documents none) and 3 of the 17 sorted names. Filled Discord Webhook Builder's column from its form, seen signed in. Added row 49 and mark P. Q1 to Q4 collapsed to their dispositions; Q5 added | Status: Active |
| 2026-12-01T11:01 | researcher-scheduling | Carl-bot's column filled from its dashboard's autofeed form, seen signed in (bot added to the test server and removed; both site grants revoked; the walk recorded in Methodology and in the test estate file). Q5 set to his answer, "count it" (rulings block 10:58:49Z) | Status: Active |
| 2026-12-01T11:14 | researcher-scheduling | Checkpoint, asked for by `steering-hooks-new2` on its retirement. Resumption State written; no unit was in progress | Status: Active |

## Question

The owner's words, typed in `steering-hooks-new2`'s pane on 2026-12-01 at about 10:08Z:

> I want to add scheduling to the product. Run a researcher to do some initial groundwork on what that entails, and who else may
> have such a thing. I know of at least one service that does https://message.style/app/editor/new

"The product" is read as Hooks.gg, the `website` repository. That reading is steering's (brief
`steering/hooks-new2-briefs/researcher-scheduling.md`, from the workspace `CLAUDE.md`), not his words.

Two limbs: (1) what adding scheduling to Hooks.gg entails; (2) who else offers scheduling, and how.

His second statement, at 10:13:50Z (`steering/scheduling-research-rulings.md`), governs limb 2:

> Requirement for the eventual planner, we must support **everything** **all** competitors do, as it applies to scheduling.

So limb 2 is a census: every competitor, every scheduling capability, one cell each (F9). Nothing he
said narrows scheduling to one-off or to recurring sends, and the requirement covers both, because
competitors ship both. Where this document would leave a competitor or a capability out, it asks him
(Q1, Q2) and decides nothing.

## Context

- **Master Product Objective: absent.** `agent-output/roadmap/` holds only `.gitkeep`, so there is no
  objective to align against.
- **Architecture record read:** `architecture/system-architecture.md` and `architecture/website.md`.
  Four entries bear on scheduling:
  - Runtime Flow 2: a send is issued from the browser, never through the website's own API.
  - D-006: `@vercel/functions` `waitUntil` is "the one place the website couples to Vercel in code".
  - W-2: a message may be saved in a bad state. Validity is recorded in `Messages.valid`, never enforced.
  - A-5: a bot-token read of a user-supplied Discord id is bound to the authorised guild.
- **The record is stale on one point.** `system-architecture.md` still names `cron.ts` in its diagram,
  in Components and as Runtime Flow 6 ("daily `/api/cron?key=vercel` per `vercel.json`"). Neither file
  exists at `origin/master` (F1). `handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md`
  limb (4) carries the reconciliation of chains released since 2026-11-20.
- **Parent document:** `research/competitive-feature-landscape-2026-11-08.md` (Active), read whole and
  not edited. It scored scheduling as S1, S2 and S26 at website `7ce866b`. F2 re-derives each claim
  this document relies on.
- **Standing rulings in the parent, read there in his words:** Q1, to "does Hooks.gg start sending as
  a bot, so it can offer interactive buttons?", he answered "sure". Q2: "no, no paid tier. everything
  free forever. this project is a loss leader for Statbot."

## Methodology

- **`website`** was read with object-only git commands at `origin/master`, which is
  `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8` (2026-11-28): `git show`, `git grep`, `git log`,
  `git cat-file`, `git ls-tree`. No checkout, no working-tree read, no install, no build and no run.
  Removed files were read at `132a7ab^`.
- **`project-utils`** (the schema's home) was read the same way at its `origin/master` `a47e683`
  (2026-11-22). The brief named only `website`; this read is disclosed as an extension in the same
  read form. The website's lockfile pins `40ba5d3`, and
  `git diff --quiet 40ba5d3 origin/master -- prisma/schema.prisma` exits 0, so the schema read is the
  one the website builds against.
- **Competitor source** was cloned fresh into the session scratchpad and read here:
  `merlinfuchs/embed-generator` at `6c65222` (2026-12-01) and `discohook/discohook` at `07ed84f`
  (2026-11-24). The workspace's own `../embed-generator` clone (2025-11-13) was not used.
- **Web pages** were fetched to scratchpad files with `curl`, through `r.jina.ai` where a page renders
  client-side, and read from those files. Vercel's pages were fetched as its own Markdown.
- **Kept and removed.** The fetched pages and the Statbot extraction are kept, outside the repository
  because they hold third-party text, at
  `/tmp/claude-1000/-usr-local-bin-hooks/df939b50-0bf9-438e-9b35-5f6282a14f2e/scratchpad/web/` and
  `/tmp/claude-1000/-usr-local-bin-hooks/df939b50-0bf9-438e-9b35-5f6282a14f2e/scratchpad/statbot-084-extract.md`.
  A reboot clears that folder; every page is named by its address in the text and can be fetched
  again. The two clones were removed at run end and can be re-cloned at the SHAs above.
- **Helpers.** Nine `Explore` and `general-purpose` helpers ran: Embed Generator, Discohook, a first
  market sweep, platform limits, the Statbot plan extraction, and four census sweeps (set discovery,
  web builders, general bots, dedicated schedulers). Their prose is treated as a summary. F9 marks
  each cell by who read what.
- **Statbot plan 084** was not read by this session. A helper extracted it into a 38 KB report with a
  line number on every quote, and this session read that report. F8 says so again.
- **message.style in the browser.** The test-account browser was used once, without signing in:
  `https://message.style/app/editor/new` and `https://message.style/app/scheduled` were opened and
  their page text read. The editor works without a login. Scheduling is a separate page that asks for
  a Discord login and a server. No login was made, no bot was added, **no schedule was created, so
  none had to be deleted**. The browser was closed, its four page files removed and the profile's
  cache directories emptied. Why the login walk was not made: G4.
- **Second pass (10:39Z to 10:47Z).** Three helpers read the 13 products of Q1's groups (a) and (b)
  and sorted the 17 names of group (f). This session then:
  - fetched and read Reminder Pro's site, Sapphire's raw documentation (`docs.sapph.xyz/*.md`),
    BotGhost's and Arcbots' guides and Discord Webhook Builder's scheduling article;
  - read nine top.gg listings through the test-account browser, which top.gg serves where it refuses
    `curl`: Announcement Bot, AnnounceDock, Zimmy, Circle, DWEEB, Message Scheduler, Embed.UI,
    Schedule Pro and MsgPlanner;
  - opened Discord Webhook Builder's "Schedule message" form signed in as test account 1 and read it.
    **Nothing was scheduled there.**
  - added Carl-bot to the test server, read its dashboard's "Create Autofeed" form signed in as test
    account 1, and removed it. **No autofeed was created.** Carl-bot joined at 10:58:21Z with View
    Channels, Send Messages, Embed Links and Read Message History, after the owner cleared Discord's
    human check on the authorisation (`challenge-alert.js challenge`, 10:50:53Z, cleared about 450 s
    later; nothing in the check was touched). The test bot removed it at 10:59:39Z (REST `DELETE`
    member, 204; a `GET` of the member then answered 404).
  - **The sign-in.** The form needs a Discord login. Discord's page showed "Please log in again" for
    the test account, so the owner was alerted (`challenge-alert.js signin`, 10:41:42Z) and nothing on
    that page was touched. It cleared about 105 s later and the alert was closed (`resolved`). The
    login gave `discord-webhook.com` the scopes `identify`, `email`, `guilds` and `guilds.join` on
    test account 1. The Carl-bot walk signed the account in to `carl.gg` with `identify` and `guilds`.
  - **Both grants were revoked** at about 11:00Z, in the account's User Settings under Connected
    Apps, Authorized Apps ("webhook" and "carl-bot", each shown as authorised today). The six other
    apps listed there were not touched. The walk is recorded in the skill's `test-estate.json`, under
    test account 1; the estate's net change is none.
  - **Walks not made:** Message Scheduler's command flow, Sapphire's dashboard, and the products read
    only from a bot-list page (G3).
  - The browser was closed after each walk, its page files removed and the profile's caches emptied.
- **Process facts.**
  1. One search of the record was not completed in its first form and was re-issued with absolute
     paths under `agent-output/verification` and `agent-output/deployment`, which is the form that
     shows the control its true target. Reported to steering.
  2. The output filter cut `grep` output over source files to its first lines. Source files were then
     read with the Read tool, or by a script printing matched lines, never from the cut output.
  3. Two fetched pages (WebhookStudio's pricing page and `discord-webhook.com/app`) carried text
     addressed to an automated reader. A helper reported it and did not act on it. Neither did this
     session.
  4. In the second pass, the sorting helper's write of two decoded README files into the scratchpad
     was not completed, and neither was its report file. It returned its report as text. Reported to
     steering.

### How the competitor set was drawn

1. **Seeds.** Every product in the parent's F3 table, plus the product the owner named.
2. **Searches** (helper, WebSearch, 2026-12-01), each with the count of relevant products it surfaced:
   "discord schedule message bot" (7), "discord scheduled messages webhook" (6), "discord recurring
   message bot" (8), "discord auto message bot timer" (10), "discord embed builder schedule message"
   (6), "discohook alternative scheduled messages" (8), "schedule discord announcement in advance"
   (5), "discord webhook scheduler" on github.com (10), "discord message scheduler open source" (9),
   "best discord scheduler bots 2026" (6), "discord native scheduled messages" (0 products, one
   official page).
3. **Directories and lists.** discordbotlist.com search "schedule" (16 bots on page 1 of 4, 2 of them
   message schedulers); GitHub repository search "discord schedule message" by stars (232 results, 18
   read); alternativeto.net's Discohook page (8 alternatives); two roundup articles.
4. **Where the method is blind.** top.gg returned 403 or a bot check to every fetch, so bots listed
   only there are known by search snippet at most. Pages 2 to 4 of the discordbotlist search were not
   read. alternativeto's Embed Generator page returned 404 on a guessed address.

A product has a column in F9 when a vendor page, a bot-list page or its source was read for it. Every
other candidate is listed in Q1 with the reason it has no column. None is dropped silently.

## Findings

### F1 — What `website` holds today: a table and a read path, and no scheduler (Verified at `4dcbf7d`)

| Piece | State | Evidence |
|---|---|---|
| Schedule table | Exists. `model ScheduledMessage` maps to `"ScheduledMessages"`: `id`, `fk_guilds_id` (required), `fk_messages_id` (`@unique`), `webhookUrl String`, `createdAt`, `updatedAt`, `cron String?`, `sendAt DateTime`, `sent Boolean @default(false)`, `error String?`. Both relations cascade on delete | `project-utils` `prisma/schema.prisma` at `a47e683` |
| Read-side joins | Exist. `getGuildMessages` (`src/server/api/utils/guild.ts`) and the message read in `src/server/api/utils/shared.ts` left-join the table. `mapMessage` puts `scheduledMessage` on the API message | `git grep ScheduledMessages` |
| A consumer of that field | None. Outside tests, `scheduledMessage` appears only in its type (`ApiScheduledMessage`, `src/@types/global.d.ts`) and in `mapMessage` | `git grep` over `src`, tests excluded |
| A writer | None. The `message` router has eight procedures (`get`, `getOne`, `getAll`, `getFromUrl`, `getFromCode`, `upsert`, `updateRecentMessageData`, `delete`) and the `guild` router three (`getGuild`, `getMessages`, `getWebhooksAndChannels`). None writes the table | procedure lines of both routers |
| The executor | **Gone.** `src/pages/api/cron.ts` is absent | `git cat-file -e origin/master:src/pages/api/cron.ts` exits 128; `git log --diff-filter=D` names `132a7ab` |
| The Vercel schedule | **Gone.** `vercel.json` is absent | `git cat-file -e` exits 128; the same commit |
| `cron-parser` | **Gone** from `package.json` (0 matches) | the same commit |
| A user interface | None | `git grep -n -iE 'ScheduledMessages\|sendAt\|cron-parser\|CRON_SECRET'` over `src`, `bot`, `package.json` and `next.config.js` matches only the type file, `guild.ts`, `shared.ts` and three test files |

**The executor was deleted ten days ago, on the owner's own selection.** Commit `132a7ab`
(2026-11-21, chain `fix-delete-dead-cron`, released to production) removed the route, its test,
`vercel.json` and `cron-parser`. Its message: "/api/cron selected rows from a table no code fills,
behind a fixed key". The selection is in `steering/fixer-queue-2026-11-21-rulings.md`, block 05:50Z:
"Agent: delete the cron (Recommended)". The same block records what was not read then: "whether the
production table holds unsent rows".

**What this means for the question.** The parent called scheduling a matter of finishing existing
wiring (its S1, ease 4 of 5). That no longer holds. What remains is a table shape from 2023 and a
read path. Everything that acts is to be built.

### F2 — The parent's scheduling claims, re-derived (Verified unless marked)

| Parent's claim, made at `7ce866b` | Holds today? |
|---|---|
| `ScheduledMessages` has `webhookUrl`, `cron`, `sendAt`, `sent`, `error` | Holds (F1) |
| "Executor exists": `cron.ts` selects due rows, posts, advances `sendAt` | **No longer holds.** Deleted in `132a7ab` |
| `shared.ts` and `guild.ts` join the table into reads | Holds |
| No tRPC procedure creates or edits a row | Holds |
| `vercel.json` runs the cron once a day at 00:00 UTC | **No longer holds.** The file is deleted |
| S1 "needs a tRPC writer + a send-page control" | **Understated now.** It also needs an executor, a trigger and a server-side send |
| `webhookUrl` is stored in plaintext, and `src/utils/encryption.ts` exists | Holds, with a caveat (F5) |
| "Hobby permits only daily crons, Pro permits per-minute" (Inference, G2) | Now Verified from Vercel's documentation (F6) |
| Which Vercel plan runs the site (Q6, G2) | Narrowed to "a paid plan", as a high-confidence inference (F6) |
| Embed Generator: timezone, the scheduling overhaul, auto-publish | The features are Verified in its source at `6c65222` (F9). The dates are the parent's, from its `#changelogs` read |
| Discohook: recurring at 2 hours or more | Verified in source |
| Embed Generator: one-off free, recurring count gated | Verified: 5 per server free, 1 of them recurring |
| WebhookStudio: 1 schedule free | Documented, read here |

### F3 — What the deleted executor did, as a warning rather than a base (Verified from `132a7ab^`)

- **A fixed key.** It answered only `?key=vercel`. That was the defect the deletion closed.
- **It may never have sent anything.** Commit `61056e7` (2026-11-08) says of the code before it:
  "`error = null` never matches in SQL, so no due row was ever selected". How long that held was not
  derived.
- **A failed send was final.** Any error set `sent: true` with the message. No retry, and no way back.
- **It posted the stored JSON and nothing else.** One `api.request('post', webhookUrl, { data })`
  through the bot's client. It set no `thread_id` and no `with_components`, and built no multipart
  body, all of which the browser send does (F4).
- **Recurrence ran in UTC from "now".** `parseExpression(cron).next()` with no timezone.
- **All due rows were sent at once.** `Promise.allSettled` over every row, with no bound.
- **Its cadence was a plan limit, not a design.** The schedule read `* * * * *` until commit `3ac6de2`
  (2023-03-29) changed it to `0 0 * * *`, under the message "make cron hobby account compliant". The
  route itself was two days old (`fd1fe18`, 2023-03-27).

### F4 — What is missing for a user to create, see, edit and cancel a schedule (Verified reads; the list is an Inference)

| Need | What is there today | The gap |
|---|---|---|
| Store a schedule | The 2023 table (F1) | One schedule per message (`@unique`). A guild is required, so a personal message cannot be scheduled as the table stands. No timezone, no thread or forum target, no creator, no start or end, no list of dates, no pause flag, no last-run fields, no claim column |
| Create, edit, cancel | Authorisation helpers exist (`authorizeGuildAdmin`; the owner-scoped writes in `shared.ts`) | No procedure writes the table |
| Send without a browser | `src/utils/sendWebhook.ts`, a client module called from `send/page.tsx` | It is the only send path. It turns `data:` image URLs in embeds into multipart files, adds `thread_id`, `thread_name` and `with_components=true`, and uses `PATCH` to edit a sent message. A scheduled send needs the same behaviour on the server |
| Fire at a time | Nothing | No executor and no trigger (F6) |
| Know which webhook | The send page holds the webhook in page state. `Messages.recentWebhookId` stores an id, never a token. `fetchWebhooks` (`src/utils/redis/index.ts`) reads a guild's webhooks, tokens included, through the bot, cached 10 s. It keeps a webhook only when it is an incoming webhook made by a user or by this bot | Either the schedule stores a credential (F5), or the server looks the webhook up by id at send time. The lookup cannot serve a pasted URL from a server the bot is not in |
| See and manage | `ApiMessage.scheduledMessage` reaches the client | Nothing renders it. No list, calendar, status or error display |
| A sendable message | W-2 lets a message be saved invalid. `valid` is recorded on save | A schedule over an invalid message fails at Discord at send time. Embed Generator checks at save and again at send (F9) |
| Times in the user's zone | `dayjs` with one importer of its `utc` or `timezone` plugin | No timezone is stored anywhere |
| Uploaded images | Embed images are held as `data:` URLs in the message JSON | The server must rebuild the multipart body. Discohook's scheduler sends no files at all (F9) |

### F5 — The webhook URL on a stored row is a credential (Verified)

- A webhook URL carries its token. Whoever reads the row can post to that channel as the webhook.
- `ScheduledMessage.webhookUrl` is a plain `String`.
- `src/utils/encryption.ts` exports `encrypt` and `decrypt` over `aes-256-ctr`, taking one key and one
  IV. **Nothing imports it** (`git grep` for the module path: 0 files). `ENCRYPTION_KEY` and
  `ENCRYPTION_IV` are declared in `src/env.mjs` and read nowhere else under `src` or `bot`.
- **Weakness, by Inference from the cipher mode:** counter mode with one fixed IV for every value
  reuses the keystream. Two ciphertexts under it leak the XOR of their plaintexts, and webhook URLs
  share a long known prefix. The helper would need a per-value IV before it protected anything. This
  is a property of the mode, not a run.
- **How the two source-available competitors handle it.** Embed Generator stores no URL: a schedule
  names a channel, and the bot sends through a webhook it manages there
  (`webhookManager.SendMessageToChannel`). Discohook stores the URL inside the backup's `targets`.

### F6 — Hosting and cadence (Verified from Vercel's pages fetched 2026-12-01; the plan tier is an Inference)

**Vercel Cron Jobs** (`vercel.com/docs/cron-jobs` and its sub-pages):

| Property | Statement |
|---|---|
| Status | "Cron Jobs are a legacy feature and will be migrated to Schedules in the future." |
| Hobby | "Once per day", precision "Per-hour (±59 min)". A more frequent expression "will fail during deployment" |
| Pro, Enterprise | "Once per minute", precision per-minute; 100 cron jobs per project |
| Failure | "Vercel will not retry an invocation if a cron job fails." |
| Duplicates | "Cron delivery can also occasionally invoke the same scheduled run more than once", and a second instance can start while the first still runs |
| Where | "Cron jobs run only on production deployments." |
| Timezone | "The timezone is always UTC" |
| Auth | `CRON_SECRET`, sent as the `Authorization` header |

**Vercel Schedules** ("Beta on all plans"; "these limits may change before general availability"):

| Property | Statement |
|---|---|
| What | "Run a function, route, or queue consumer on a recurring cron cadence or once at a specific time, in any timezone. Create schedules at runtime so each of your users gets their own." |
| One-time runs | Only as dynamic schedules, whose target is a queue topic only |
| Hobby | Cron at most every 15 minutes, with a fixed 15-minute jitter window; 500 dynamic schedules created and 5,000 runs per billing period; 1,000 schedules per team |
| Pro | Every minute, jitter window 1 to 15 minutes (default 1); 10,000 schedules per team |
| Payload | 16 KB |

**Function time.** With fluid compute, the default and Hobby maximum is 300 s, and Pro's maximum is
800 s. This project's functions were measured at a 60 s limit on 2026-11-18 (plan 017 D-10, "Observed";
"no Fluid compute" is that plan's Inference).

**Which plan Hooks.gg is on — High-confidence inference: a paid plan.**
- 13 lines in the record's Vercel build logs read "Build machine configuration: 8 cores, 16 GB
  (Enhanced Build Machine)" (`grep -rhoiE` over `verification/` and `deployment/`). One of the files
  holding it, `verification/fix-decorator-offsets/devops/vercel-build-log-post-release.txt`, carries
  a file time of 2026-11-22. The four files were not ordered by date.
- Vercel's builds page (read through `r.jina.ai`) says: "Hobby teams always use the Basic build
  machine. Basic has 2 vCPUs and 8 GB of memory."
- So the team was not on Hobby on 2026-11-22. Whether it is Pro or Enterprise is not established (G1).
- In March 2023 it was on Hobby (F3, the "hobby account compliant" commit).

**Three executor shapes are in use by the products read.** This is observation, not a design:

| Shape | Who | Precision it gives |
|---|---|---|
| A long-running process polls a table on a tick | Embed Generator (10 s tick, `manager.go` `Run`); Statbot 084 (60 s tick); Discord Webhook Manager (Laravel `schedule:run`) | The tick |
| One alarm per schedule | Discohook (a Cloudflare Durable Object per backup, `scheduler.ts` `alarm`) | The alarm |
| The platform holds each schedule | Vercel Schedules (dynamic), Upstash QStash | The platform's jitter |

`website` has no long-running process: it is serverless on Vercel. `preview-image-generator` is the
estate's one long-running service (PM2, its own host).

**External schedulers, free tiers** (documented; helper-read except QStash, read here): Upstash
QStash 1,000 messages a day, 10 active schedules, 7 days maximum delay (pay-as-you-go: $1 per 100,000
messages, 1,000 schedules, 1 year delay). cron-job.org: once a minute, 30 s timeout. GitHub Actions:
5 minutes at best, and runs "can be delayed" or dropped. Cloudflare Cron Triggers: 5 per account free.
Trigger.dev: 10 schedules free.

### F7 — Discord's rules that bind a scheduler (Verified from `docs.discord.com/developers/topics/rate-limits`, fetched 2026-12-01, unless marked)

- "**rate limits should not be hard coded into your app**". Limits are read from response headers.
- Per-route limits are counted per top-level resource, and for webhooks that is "`webhook_id` or
  `webhook_id + webhook_token`". One webhook's limit does not spend another's.
- "All bots can make up to 50 requests per second to our API. If no authorization header is provided,
  then the limit is applied to the IP address."
- **Invalid requests:** "IP addresses that make too many invalid HTTP requests are automatically and
  temporarily restricted from accessing the Discord API. Currently, this limit is **10,000 per 10
  minutes**. An invalid request is one that results in **401**, **403**, or **429** statuses."
- **A deleted webhook must be dropped:** "If a webhook returns a **404** status you should not attempt
  to use it again - repeated attempts to do so will result in a temporary restriction." A recurring
  schedule that keeps firing at a deleted webhook breaks this rule. Discohook's scheduler does exactly
  that (F9, the stop row).
- **Components** (webhook resource page, helper-read): "Non-application-owned webhooks cannot send
  interactive components, and the `components` field will be ignored unless they set the
  `with_components` query param."
- **Publishing** (message resource page, helper-read): crossposting a message someone else sent needs
  `MANAGE_MESSAGES`. A webhook's message is not the bot's own.
- **Hypothesis (Medium): shared egress.** Sends from Vercel functions leave from addresses shared with
  other Vercel customers, and webhook calls carry no bot token, so the IP-scoped limits above could be
  spent by strangers. Fastest disconfirming test: log `X-RateLimit-Scope` and the status of every
  scheduled send for a week and look for `429`s with scope `global` on quiet webhooks. Missing
  telemetry: Hooks.gg records no send outcome at all today, because sends leave from the browser.
- **Discord's own scheduled messages** (documented by third parties only): Embed Generator's blog of
  2026-11-29 says "Discord added scheduled messages on November 9, 2026, as a beta for a small, random
  group of users". MsgPlanner's site says it reaches "8 days ahead at most", one message, sent once,
  from the user's account, plain text. Discord's own FAQ page returned 403 to this session. A helper's
  relay read it as: "Scheduled messages: set a time in the future to send your messages in DMs and
  channels."

**What three census rows need from Discord** (Verified from the statements above). Interactive buttons
in a scheduled post, publishing to followers, and a direct message on send or failure all need the
application or the bot. A user's own webhook cannot do them. Everything else in F9 is within what a
webhook, or a webhook plus the bot's existing guild reads, can do.

### F8 — Prior art in the estate: Statbot's plan 084, scheduled posting (helper extraction, read here; the plan itself was not read)

Plan 084 is `Status: Committed` at revision 74, mid-release. It posts Statbot's image stat cards to a
channel on a schedule, as the bot. Quotes are the plan's, with the extraction's line numbers.

**Reusable as code: nothing.**
- It is a new service, `statbot-scheduled-post-service`, run as two pm2 apps on Statbot's own host
  (L582-588, D-50). Its shared code is in `statbot-utils`, and `website`'s `package.json` does not
  depend on that (0 matches).
- It stores rows in MySQL and posts through a bot client. Hooks.gg stores in Postgres and sends through
  webhooks.
- The plan states no reuse outside the Statbot estate.

**Reusable as decisions already paid for:**

| Subject | What 084 settled |
|---|---|
| Finding due work | A table polled once a minute: "reads at most `readLimit` due rows in drain order" on an (`isActive`, `nextRunUnixTimestamp`) index (L738-739) |
| No double post | "The claim is a conditional update on (`id`, `nextRunUnixTimestamp`) that reports whether it won" (L1186-1189). One scheduler process is an invariant (L588) |
| Late runs | A slot runs only within 55 minutes of its time. Later, it is written `missed` and waits for its next slot (L1000-1003). There is no catch-up of several missed slots |
| What pauses a schedule | "A missing permission, deleted channel, removed bot or missing target pauses it at once. Statbot-side failures (render error, 5xx, handler down) never pause it" (D-32, L264). "no row pauses on a count of failures" |
| Unknown outcomes | On a 5xx or a timeout: "`lastOutcome=unknown` (Discord may hold the post); no retry, so no slot is posted twice" (L1095) |
| Crowding on the hour | "today 98.5 % of servers are on the default UTC zone … so hour-scale presets would otherwise meet in one minute". A free schedule's minute is assigned as `id mod 60` (L714-720) |
| Cron grammar | Five fields, with nicknames, `L`, `W`, `#` and names refused. The minute field is one number (L1049-1061). Library: croner |
| Timezone | The guild's zone "resolved … to a fixed offset with no DST". The plan lists the cost: "a server in a daylight-saving zone sees its post move by an hour twice a year" (L499-501, L4620-4623) |
| Modes | Each schedule "either posts a new message or edits its last one" (D-5). "Send test" and "Post now" exist. Copy creates a paused copy (D-88) |
| What the user sees | "Every outcome that is not a post is shown to the server on the page" (L391). No direct message, no run history: "the post history waits for the Audit Log" (D-93) |
| Limits | "2 active schedules free, 25 premium" (D-18). Free at most daily, premium hourly. The cron field is premium (D-36) |
| Telemetry | "one line per run with the row id, guild, card, trigger … outcome and duration; one line per pause with its reason; a per-minute count of rows due, claimed, posted, missed, failed and unknown" (L2104-2107) |

**What 084 does not have, and the census shows competitors do:** a one-off send at a single future
time, a per-schedule timezone, daylight-saving-following times, and any interval under an hour.

### F9 — The census: every scheduling capability, by competitor

**Cell marks.**
- **V** — verified in the product's source, read by this session (Embed Generator `6c65222`, Discohook
  `07ed84f`).
- **v** — in the product's source, read by a helper only.
- **D** — documented on the vendor's own page or its bot-list page, read by this session from a
  fetched copy. Not seen working.
- **d** — documented, read by a helper only.
- **P** — seen in the hosted product's own form by this session, signed in. The control exists; no
  send was made or watched.
- **✗** — established absent: the source excludes it, the form seen has no such control, or the
  vendor says it has none.
- **·** — not stated in anything read. This is unknown, not absent.

No scheduled send by any competitor was observed (G4). Only Discord Webhook Builder's and Carl-bot's
cells carry P.

**Columns.** EG Embed Generator (message.style) · DH Discohook · WS WebhookStudio · WB Discord Webhook
Builder (discord-webhook.com) · WM Discord Webhook Manager (edgarqs, self-hosted) · MP MsgPlanner ·
SP Schedule Pro · DY Dyno · M6 MEE6 · NK Nekotina · YG YAGPDB · CB Carl-bot · RB Reminder Bot ·
MS Message Scheduler (the 69,600-server bot on discordbotlist).

**Read and found to document no message scheduling** (helper-read, so no column): Mimu, Arcane, Wick,
Glitchii's embedbuilder, embed.dan.onl. Mini Kraken (erpg.app) is not a message builder. Five names
from the parent's F3 were not found by search or returned 404: liamt8d/Discord-Embed-Builder-V2,
Miona, Mamba, Phantom and Guildbase.

#### Schedule shapes

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Send once at a date and time | V | V, at least 30 s ahead | D | P, a date and time picker to the minute | v | D, to the second | D; free up to 30 days ahead (d) | D "One Time" | D "Single Message" | · | · | P, a date and time, at least 5 minutes ahead | D | D |
| 2 | Several chosen dates in one schedule | V, up to 100, several times a day | ✗ | · | · | ✗ | · | · | · | · | · | · | · | · | · |
| 3 | Repeat every N minutes, hours or days | V | ✗ | d "Every few hours" (paid) | ✗ the form has one date and time and no repeat (P) | ✗ | D "Every 45 minutes" | D custom interval (paid) | D | D | D | D, hours or minutes | P, repeat every N months, days, hours and minutes | D (paid) | D "how often" |
| 4 | Weekly on chosen weekdays | V | V | D (paid) | · | v | D | D daily and weekly free | · | D "designated days" | D | via cron | · | · | · |
| 5 | Monthly on a day of the month | V | V | D (paid) | · | v | D | D (paid); the 31st falls on the last day | · | · | · | via cron | · | D | · |
| 6 | Every Nth period, counted from a start (every 2 weeks, every 3 months) | V, up to 1,000 | ✗ | · | · | ✗ | · | · | · | · | · | · | P, every N months or days, counted from the first date | · | · |
| 7 | Calendar rules beyond those | via cron | V several hours a day; chosen months | D several times a day (paid) | · | ✗ | D last day of month, third Friday, time windows | D yearly (paid) | · | · | · | via cron | · | D yearly | · |
| 8 | A raw cron expression | V | ✗ in the form; the API field takes one (V) | · | · | ✗ | ✗ "no cron to write" | ✗ (d) | · | · | · | D, UTC | · | · | · |
| 9 | A start date or first-send time | V | · | · | · | v | D | D | D | D | D | · | P | D | D |
| 10 | End on a date | V | · | D (paid) | · | · | D | · | · | D "end times" | · | · | · | d | · |
| 11 | End after N sends | V, up to 1,000 | · | d (paid) | · | v | · | · | · | · | · | · | · | · | · |
| 12 | Skip dates, or exclude hours or weekdays | · | · | D skip dates (paid) | · | · | D time windows | · | · | · | · | D, in UTC | · | · | · |
| 13 | Pause and resume | V | ·; the schedule can be switched off, and whether its rule is kept was not read | · | ✗ cancel before sending only (D) | v | D (paid) | D (paid) | · | · | D | · | · | · | · |

#### Time

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 14 | Timezone per schedule | V, defaults to the browser's | V, the browser's, taken silently | d "Time zone" field | ✗ one zone, shown as "Your timezone: UTC" with no control to change it in the form (P); "uses UTC by default" (D) | v, six zones offered | D, any IANA zone | ✗ the viewer's browser, or a personal `/timezone` (D) | · | · | ✗ one server zone (D) | ✗ UTC only (D) | ✗ the viewer's own: "Uses your local time zone" (P) | · | · |
| 15 | Times follow daylight saving | V | V passes the zone to its cron library; the behaviour is the library's | · | · | · | D, with an option | · | · | · | · | ✗ | · | ✗ "may become offset by an hour" (D) | · |
| 16 | Shortest repeat | V, 1 minute | V, 2 hours | · | · | · | · | · | D, 1 hour free | · | D, 1 hour free, 1 minute paid | D, 5 minutes; cron over 10 | · | · | · |
| 17 | Longest repeat, how far ahead, and the timing promised | V, a 10 s tick | · | · | D "The server checks that queue every 30 seconds" | · | D, no limit ahead, "to the second" | d, 30 days ahead free | D, 3 days free; times "may drift overtime" | · | D, 3 days free, 30 paid | D, 1 month | · | · | · |

#### What is sent, and where

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 18 | What a schedule sends: a saved message it points at (a later edit changes what is sent), or its own copy | saved message (V) | saved backup (V) | own copy, composed at scheduling (D) | own copy: "Schedules the current message as it is now." (P) | own copy (v) | own copy or a template (D) | · | own copy (D) | own copy (D) | own copy (D) | a command's output (D) | own copy, typed into the form (P) | · | · |
| 19 | Embeds | V | V | D | · | v | D, up to 10 (paid) | D, 1 free, 10 paid | D | D | D | · | P, an embed builder | · | · |
| 20 | Working buttons and menus in the scheduled post | V | · | · | · | · | · | · | · | · | D | · | · | · | · |
| 21 | Files or images attached | · | ✗ `// TODO: pull files from S3` | · | · | v | D, up to 10 images | D, 1 free, 10 paid | · | · | · | · | · | · | · |
| 22 | Who sends | V, a webhook the bot manages in the channel | V, the user's stored webhook URL | D, a saved webhook | the webhook URL typed into the editor (P: the form sits in the "Send messages via Webhook URL" editor) | v, a saved webhook URL | D, the bot | D, the bot | D, webhooks, through the bot | D, the bot | D, the bot | D, the bot | the bot, by its nature (not stated) | the bot, by its nature (not stated) | the bot, by its nature (not stated) |
| 23 | A custom name and avatar on the post | V, a custom bot (paid) | V, the webhook's or the message's own | · | · | · | D (paid) | D avatar (paid) | · | · | · | · | · | · | · |
| 24 | A new forum post, or a thread, each run | V `thread_name` | · | · | · | · | D | D, opens a discussion thread under the post | · | · | · | · | · | · | · |
| 25 | Several channels, or several messages, in one schedule | ✗ | V, every message to every target | · | · | · | · | · | · | · | D, up to 10 channels | · | · | · | · |
| 26 | Edit one existing message each run instead of posting | V | · | · | · | ✗ (v) | · | · | · | · | · | · | · | · | · |
| 27 | Delete after a delay, or keep only the latest post | · | · | · | · | ✗ (v) | D | · | · | · | · | · | · | · | · |
| 28 | Variables filled in at send time | V | ✗ "In the future" | · | · | · | D, a timestamp of the next delivery | · | ✗ "no variables" (D) | D | · | d | d `{server}`, `{channel}`, `{unix}` | · | · |
| 29 | Mentions and pings | V, the message's own settings | · | · | · | · | D | · | D, by id | · | · | · | P, one role to mention, or silent | · | · |
| 30 | Publish to followers of an announcement channel | V | · | · | · | · | D | D | · | · | · | · | · | · | · |
| 31 | Rotate through a list of messages | · | · | · | · | · | D (paid) | · | · | · | · | · | · | · | · |

#### Managing schedules

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 32 | A list with each schedule's status | V | D | D | P, a list of pending messages under the form | v | D | D | D | · | D | · | P, a table with each autofeed's next announcement | d | D |
| 33 | A calendar of upcoming sends | V | ✗ | D; drag to another day (d) | · | · | · | · | · | · | · | · | · | · | · |
| 34 | The next sends shown before saving | V | V, the rule in words and the next run | d | · | · | D | · | · | · | · | · | · | · | · |
| 35 | Send a test, or send now | V | · | · | · | · | D | · | · | · | · | D "Run now" | · | · | · |
| 36 | A history of what was sent | V, the last result, plus a server audit log entry | V, the last run only | D, the last 5 free, 200 paid | · | · | · | d | · | · | · | · | · | · | · |
| 37 | Export or import of schedules | · | v | D, an account export | · | · | D, import paid | · | · | · | · | · | · | · | · |
| 38 | Move every schedule by a fixed amount | · | · | · | · | · | · | D `/shift` (paid) | · | · | · | · | · | D `/offset` | · |
| 39 | Who may manage | V, a per-server "scheduled messages" capability; its blog says Manage Webhooks (D) | D, the account that owns the backup | D, the account; a team plan shows who made each | P, any Discord login: "Sign in with Discord to schedule messages for later." | v, the account | D, moderators by role | D, a role granted in `/config` | · | · | · | · | D, Manage Server | · | · |
| 40 | The message is checked when the schedule is saved | V | · | · | · | · | · | · | · | · | · | · | · | · | · |

#### When a send fails

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 41 | The reason shown on the schedule | V | V | D, sent or failed | · | v | ·; a permission check command (D) | D, a warning on a channel it cannot post to | · | · | · | · | · | · | · |
| 42 | Retry | V, each 10 s tick for 30 minutes, on transient errors only | ✗ | D "auto-retry" | · | v, 3 tries | · | · | · | · | · | · | · | · | · |
| 43 | Stops for good when it can no longer succeed | V | ✗ a recurring schedule keeps firing | · | · | v, failed after 3 tries | · | d, pauses if it cannot post | · | · | · | · | · | · | · |
| 44 | Someone is told | ✗ none in `manager.go` | ✗ | · | · | v, a notification class exists; where it is sent was not found | · | D, a notify target is messaged on send | · | · | · | · | · | · | · |
| 45 | Sends only if people have talked since the last one | · | · | · | · | · | · | · | · | D | · | · | · | · | · |

#### Limits and what is paid

| # | Capability | EG | DH | WS | WB | WM | MP | SP | DY | M6 | NK | YG | CB | RB | MS |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 46 | Schedules allowed, free | V and D: 5 per server, 1 of them repeating | ·; none in the schedule route read (`backups.$id.ts`) | D, 1 at a time, one-off only | P and D: 25 pending at once ("0/25" in the form; "up to 25 messages scheduled at once"), with a free account | self-hosted | D, 3 per server | d, 1 | D, 1 | D, 1 | D, 3 | · | · | repeating is paid (D) | · |
| 47 | Schedules allowed, paid, and the price | D: 25 at $4.99 a month, 100 at $9.99 | · | D, unlimited at $2.99 a month | none: "no paid plan" (D) | none | D, 120 at $2.99 a month per server | d, 120 at $2.99 a month | · | D, 100 | D, 100 | · | · | d, $2 a month | · |
| 48 | Capabilities behind payment | more than 1 repeating; a custom bot | none found | repeating, end conditions, several times a day, skip dates | · | none | pause, rotation, import, embed count | pause, edit, monthly, custom intervals | intervals outside 1 hour to 3 days | · | intervals under 1 hour | · | P: for repeats more often than daily, making the role mentionable is for patrons | repeating | paid features exist, not described (D) |
| 49 | Send after a number of user messages, in place of a time (added in the second pass; see F9b and Q5) | · | · | · | · | · | · | · | · | · | · | · | · | · | · |

**Embed Generator's failure rule, in full (V, `manager.go` and `failure.go`).** A failed send has
three outcomes. *Retry*: any unclassified error is tried again on each tick until 30 minutes past the
due time (`sendRetryWindow`), then recorded as a skipped run. *Skip*: a Discord 400 ("Discord rejected
the message: …"), a template error or invalid components record the reason and move to the next run.
*Stop*: the schedule is disabled when the saved message was deleted, the channel is gone or
inaccessible, the member who created it left (where the message has actions), or the message it edits
is gone. A run is recorded even when sending used up its time, "or it's sent again".

**Scale signals, as the pages state them:** Embed Generator "280,000+ servers"; Message Scheduler
69,600 (discordbotlist) and 65,135 (top.gg); MsgPlanner "10,600+"; Schedule Pro 362.

### F9b — The census, second pass: 15 more columns

These columns share F9's rows and marks. They are a second block only because 29 columns do not fit
one table. **A row that is not listed below is "·" for all 15.**

**Columns.** RP Reminder Pro · AB Announcement Bot · AD AnnounceDock · ZM Zimmy · CI Circle ·
EU Embed.UI · DW DWEEB · SC Scheduler (the discordbotlist listing) · QM Message Scheduler by Qucy ·
BG BotGhost Timed Messages · AR Arcbots Timed messages · SA Sapphire · SH Shofar · AN Announce ·
MB MEE6 Bot Maker's "Scheduled announcements" module.

**What was read for each.** A vendor's own page: RP (reminderpro.net), BG and AR (their guides), SA
(its raw documentation), MB (the module's page, which prints its code). A bot-list page only: AB, AD,
ZM, CI, EU, DW (top.gg, read here through the browser); SC and QM (discordbotlist); SH and AN
(directory listings, helper-read; Shofar's own site returns 404 and Announce's is a parked domain).
ProBot, the thirteenth named product, documents no scheduling: its documentation sidebar holds
Welcome and Goodbye Messages, Self-Assignable Roles, Embed and Level System (helper-read), so it has
no column.

| # | Capability | RP | AB | AD | ZM | CI | EU | DW | SC | QM | BG | AR | SA | SH | AN | MB |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Send once at a date and time | D | D (paid) | D | D | · | D | D "schedule", no detail | d "send messages", no detail | D, from a message's Apps menu | · | · | D "Specific date" | D | d | D `once` |
| 3 | Repeat every N minutes, hours or days | D, a custom interval (paid) | D "recurring", shape not stated (paid) | · | D "each X minutes" | D "on an interval" | · | · | · | · | D, days, hours and minutes | D, a list from 30 seconds to 24 hours | D "Short interval" | · | · | · |
| 4 | Weekly on chosen weekdays | D weekly | · | D weekly | · | · | · | · | · | · | · | · | D, selected weekdays | D weekly | · | D weekly |
| 5 | Monthly on a day of the month | D (paid) | · | D | · | · | · | · | · | · | · | · | D, chosen days of the month | · | · | D |
| 6 | Every Nth period, counted from a start | · | · | · | · | · | · | · | · | · | · | · | · | · | · | D `biweekly` |
| 7 | Calendar rules beyond those | D daily; yearly (paid) | · | D daily | · | · | · | · | · | · | · | · | D daily at a time | D daily | · | D daily |
| 8 | A raw cron expression | · | · | · | D | · | · | · | · | · | · | · | · | · | · | · |
| 9 | A start date or first-send time | D | · | · | · | · | · | · | · | · | · | · | · | · | · | D |
| 10 | End on a date | D | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| 12 | Skip dates, or exclude hours or weekdays | D, up to 3 weekdays | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| 13 | Pause and resume | D, one or all at once | · | · | · | · | · | · | · | · | · | · | · | · | · | D |
| 14 | Timezone per schedule | ✗ one per server (D) | · | · | ✗ one bot setting (D) | · | · | · | · | · | · | · | · | ✗ the server's (D) | d, the user's local zone | ✗ UTC only (D) |
| 16 | Shortest repeat | D, 24 hours free, 30 minutes paid | · | · | · | · | · | · | · | · | D, minutes in steps of 5 | D, 30 seconds | · | · | · | · |
| 17 | Longest repeat, how far ahead, and the timing promised | D, 7 days ahead free, any date paid | · | · | · | · | · | · | · | · | · | D, 24 hours | · | · | d, 7 days ahead | d, 1 year ahead |
| 18 | What a schedule sends: a saved message it points at, or its own copy | · | · | D, a reusable template | own copy, started from a template (D) | · | D, a stored message | · | · | own copy of the chosen message (D) | own copy (D) | own copy (D) | D, a template | D, drafts and templates | · | own copy (D) |
| 19 | Embeds | D | D | D | · | · | D | · | · | ✗ "Future updates will introduce support for message embeds" (D) | D | · | D | D | D | · |
| 20 | Working buttons and menus in the scheduled post | · | · | · | · | · | · | · | · | · | · | · | D | · | · | · |
| 21 | Files or images attached | D, images | · | · | · | · | · | · | · | · | · | · | · | · | d | · |
| 22 | Who sends | D, the bot | · | · | D, the bot or a webhook (`/schedule webhook`) | · | · | · | · | · | · | · | · | · | · | · |
| 23 | A custom name and avatar on the post | D (paid) | · | · | · | · | · | · | · | D | · | · | · | · | D | · |
| 25 | Several channels, or several messages, in one schedule | · | · | D, several channels at once | · | · | · | · | · | · | · | · | · | · | · | · |
| 27 | Delete after a delay, or keep only the latest post | D, deletes the previous post (paid) | · | · | · | · | · | · | · | · | · | · | · | · | · | D, deletes the previous post |
| 28 | Variables filled in at send time | · | · | · | ·; template variables are filled when the schedule is made (D) | · | · | · | · | · | · | D `{online}`, `{chat}` | · | · | · | · |
| 29 | Mentions and pings | D | · | · | · | · | · | · | · | · | · | · | · | · | · | · |
| 31 | Rotate through a list of messages | · | · | · | · | · | · | · | · | · | · | · | · | · | · | D, a random pick from five |
| 32 | A list with each schedule's status | · | · | · | D `/planned` | · | D | · | · | D `schedules list` | · | · | · | · | · | D, paused or active |
| 36 | A history of what was sent | · | · | D "Full announcement history" | · | · | · | · | · | · | · | · | · | · | D, a logging channel | · |
| 39 | Who may manage | · | · | D, invited editors and admins | D, admins and one chosen role, in one channel | · | D, roles with "modify messages" | · | · | · | · | · | · | · | · | · |
| 45 | Sends only if people have talked since the last one | · | · | · | · | · | · | · | · | · | d "Block Stacked Messages" | · | · | · | · | · |
| 46 | Schedules allowed, free | D, 3 per server | ✗ none: scheduling is paid (D) | · | · | · | · | · | · | · | · | · | · | D, a free plan, limits not stated | · | d, 10 in the module |
| 47 | Schedules allowed, paid, and the price | d, 50 at $3.99 a month per server | D "Loud Mode", price not read | · | · | · | · | · | · | · | d, plans from $6.25 a month | · | · | D "Paid features", no price | · | d, $19.99 a month for Bot Maker |
| 48 | Capabilities behind payment | D: monthly and yearly, custom intervals, delete previous, custom name | D: all scheduling | · | · | · | · | · | · | · | · | · | · | · | · | · |
| 49 | Send after a number of user messages, in place of a time | · | · | · | · | · | · | · | · | · | · | · | D "After 100 messages" | · | · | · |

**Notes on these columns.**
- **Sapphire's scheduling is switched off today.** Its guide opens: "As this feature is causing issues,
  it is currently disabled. A fix is being worked on." It offers six schedule types: specific date,
  short interval, daily, weekly, monthly, and "Messages" (row 49).
- **AnnounceDock is very small:** 4 servers on its listing, and a helper found its dashboard address
  answering "This deployment is temporarily paused".
- **Scale, as the listings state it:** Circle 255,000 servers; Reminder Pro 12,800 (helper-read);
  Scheduler 8,540 (helper-read); DWEEB 468; Announcement Bot 224; Zimmy 189.
- **MEE6 Bot Maker** is MEE6's separate bot-building product. The module is one entry in its library.
  The sorting helper proposed leaving it out as "a different kind of product". This document counts
  it, because BotGhost and Arcbots are bot builders of the same kind and sit in the counted group.

**The 17 unclassified names, sorted** (by the first pass's own groups, tested in the order (e), (c),
(d), (a); each row rests on a page the helper saved, spot-checked here for the three counted names):

| Name | Group | Why |
|---|---|---|
| Shofar | (a), counted: column SH | A hosted bot: "Choose the exact date, time, channel, and server timezone." |
| Announce | (a), counted: column AN | A hosted bot: its listing has "Scheduling and editing" and an `announce` command that "Lets you send or schedule a message" |
| MEE6 Bot Maker | (a), counted: column MB | A hosted bot builder whose library has a "Scheduled announcements" module |
| Postiz | (c), out | "the agentic social media scheduler", posting to 30 or more networks |
| Taskade | (c), out | An AI workspace; Discord appears only as a notification target |
| Ordinal (tryordinal.com) | (c), out | "A social media scheduler for B2B teams" |
| crontap.com | (c), out | "Run any URL on a schedule": a generic HTTP scheduler |
| timetopost.co | (c), out | A social-media scheduler; Discord is not among its 17 networks |
| posteverywhere.ai | (c), out | "Social Media Scheduling Tool for AI Agents" |
| Harmiox/discord-repeat | (d), out | A self-hosted repository, last pushed 2019 |
| rak3rman/remindcord | (d), out | A self-hosted repository ("Clone the repo") |
| wynyga/Discord-WebHook | (d), out | A self-hosted repository, built for a technical test |
| renemu/discord-task-scheduler | (d), out | A self-hosted repository ("How to Run the Application Locally") |
| keegan-carey/python-discord-scheduler-bot | (d), out | A self-hosted bot for one gaming community. The helper proposed (c); either way it is out |
| venipa/discord-scheduled-messages | (e), out | Its description: "works for bots & selfbot usage (which is bannable if found out/abused)" |
| Lempki/discord-api-scheduler | not found, out | The repository answers 404 |
| z3n1938/webhooktool | not found, out | The repository answers 404; the one snippet seen mentions no scheduling |

### F10 — What users ask for (the parent's census, with its scope)

The parent's F12 counted 835 feature requests in two communities, Embed Generator's and Discohook's.
Scheduling is 31 of them, 3.7%: 9 in Embed Generator's forum (7 open) and 22 in Discohook's (15
open). Its own caveat applies: "A request forum measures what that product lacks, not what users
value." Both products already ship scheduling. Hooks.gg's own 60 forum threads (the parent's F10)
hold no scheduling request the parent recorded. That census was taken on 2026-11-08 and was not
re-run.

## System Weaknesses (bearing on a scheduler; none is a defect of today's product)

| Weakness | Mechanism | How it would show |
|---|---|---|
| No server-side send exists | `sendWebhook.ts` is a client module (F4) | A scheduler that posts raw stored JSON drops uploads, thread targets and the V2 query flag, as the deleted executor did (F3) |
| The stored URL is a credential, and the one encryption helper is unused and unsafe as written | F5 | A database read exposes posting rights to every scheduled channel |
| Invalid messages can be saved | W-2 | A schedule fires and Discord answers 400, every run |
| Vercel cron delivery is neither exactly-once nor retried | F6, Vercel's own words | A duplicate invocation double-posts unless each run is claimed. A failed invocation is silently lost |
| A deleted webhook must not be retried | F7, Discord's own words | A recurring schedule on a dead webhook draws an IP-level restriction that hits every user's sends |
| Sends leave no trace | Runtime Flow 2: the browser sends | No baseline exists for failure rates or volume (the parent's G1) |
| A scheduled job may still exist in Vercel's dashboard | The read of the dashboard's Cron Jobs list was withdrawn (`steering/fixer-queue-2026-11-21-rulings.md`: "a job held in the dashboard, if one exists, stays unseen"; it "would call the deleted `/api/cron` once a day") | A new route at the old path would start receiving that call |

## Instrumentation Gaps

**Normal (always on, low volume, no secrets):**
- one line per scheduled run: schedule id, guild, outcome class, Discord status and error code,
  duration, and how late the run started;
- one line per stop or pause, with its reason;
- a per-tick count of schedules due, claimed, sent, failed and missed;
- a running count of 401, 403, 404 and 429 answers, since Discord's restriction is counted per IP over
  10 minutes (F7).

No line carries a webhook token or a message body.

**Debug (opt-in, short windows):** rate-limit headers per response (`X-RateLimit-Bucket`, `-Remaining`,
`-Scope`), to test the shared-egress hypothesis in F7.

## Open Questions

Q1 to Q4 were ruled by the owner on 2026-12-01 (`steering/scheduling-research-rulings.md`, block
10:37:21Z). Each is collapsed to its disposition; the option labels are steering's wording of his
choices. Q5 is open, and it is his.

| # | Question | Why it is his | What would close it |
|---|---|---|---|
| Q1 | RULED 2026-12-01: "Agent: the 14, plus 13 more once read (Recommended)". The 14 columns of F9 count. The 13 named products of groups (a) and (b) count once read: 12 have F9b columns, and ProBot documents no scheduling. The 17 names of group (f) are sorted in F9b, and 3 of them count. Left out on his selection: automation tools, event bots, Discord's own beta, small self-hosted projects and tools that post from a user account | — | Closed. Rulings block 10:37:21Z; F9b |
| Q2 | RULED 2026-12-01: "Agent: count three (Recommended)". Counted: posting only if people have talked since the last post (row 45), working buttons in a scheduled post (row 20), and scheduled edits or auto-deletes (rows 26 and 27). Left out on his selection: sticky messages, welcome messages, events with RSVPs, reminders to a person, time polls and expiring roles | — | Closed. Rulings block 10:37:21Z |
| Q3 | RULED 2026-12-01: "Agent: no count cap, 1-minute repeat", which was not this document's recommendation. Steering corrected an option this session had sent before it was put: the highest paid limit a competitor states is WebhookStudio's "unlimited", not 120 | — | Closed. Rulings block 10:37:21Z. The abuse guard that stands in for a cap is the architect's to design |
| Q4 | RULED 2026-12-01: "Agent: architect designs it, you decide (Recommended)". The sender, the executor's home and the stored credential are designed as one by `architect-scheduling`, and the choice returns to him before any plan | — | Closed. Rulings block 10:37:21Z; the architect's document |
| Q5 | RULED 2026-12-01: "count it" (his words). "Send after a number of user messages" (row 49) counts as a scheduling capability. Its one cell is Sapphire's (F9b) | — | Closed. Rulings block 10:58:49Z |

## Remaining Gaps

| # | Unknown | Why it was not resolved | What would close it | Owner |
|---|---|---|---|---|
| G1 | Whether the Vercel team is on Pro or Enterprise, and its current function limit | F6 infers "paid" from build logs. The exact plan is account data, and no read of the Vercel account was in this run's scope | A read-only `vercel` read under the team, in the form plan 017 D-10 used, by a session with that sanction | a stage with the Vercel read |
| G2 | Whether production's `ScheduledMessages` holds rows | Unread at the deletion, on his selection to go ahead without checking. A production database read is gate-bound | A read-only count on the table. It matters only if the table is reused | a stage with the database read |
| G3 | Thin evidence in the census. (1) Eight F9b columns rest on a bot-list page alone (AB, AD, ZM, CI, EU, DW, SC, QM), and SH and AN on directory listings a helper read. (2) Message Scheduler's command flow was not seen. (3) Sapphire's form was not seen, and its feature is switched off. (4) Discord Webhook Builder's and Carl-bot's forms were seen, with no send made | Each remaining walk needs a bot added to the test server, and Discord put a human check on the one bot this pass added, which waits on the owner each time. Sapphire's dashboard needs a further login | A walk per product as test account 1: add the bot, open its schedule form or command, read every field, remove the bot, revoke any login it needed. Message Scheduler and Circle first, by size | researcher |
| G4 | No competitor's scheduled send was seen. Every census cell is source (V, v), documentation (D, d) or a form seen without sending (P, Discord Webhook Builder only) | For Embed Generator the walk needs a Discord login to message.style and its bot added to the test server. The source at today's commit and the vendor's guide agree on every point checked (the 5 and 1 limits, the 1-minute floor, the three failure outcomes), so the walk would add observation, not a new cell | A walk as the test account: add the bot to the test server, save a message, schedule a one-off and a repeat to a test channel, watch one send, then delete both | researcher or uat |
| G5 | The `d` and `v` cells rest on a helper's read | Spot-checked, not re-read in full. The checked pages (Dyno, MEE6, Nekotina, YAGPDB, Schedule Pro, MsgPlanner, WebhookStudio, Reminder Bot) agreed with the helpers | Re-read at the point a ledger row is written from one | planner's analyst |
| G6 | Discord's limits on publishing announcements. "10 messages per hour in a channel" is Embed Generator's statement, in its guide and in a source comment | A helper did not find it in Discord's documentation | A read of Discord's message resource page, or a measured 429 on the test server | analyst |
| G7 | Whether sends from Vercel share Discord's IP-scoped limits with other tenants (F7, Hypothesis) | No send telemetry exists | The debug lines under Instrumentation Gaps, over a week | whoever builds the first server-side send |
| G8 | Hooks.gg's own usage: how many users, servers and sends a scheduler would serve | The parent's G1, still open | Read-only production counts | owner, or a stage with the database read |
| G9 | Discord's own scheduled-messages beta, in Discord's words | Its FAQ page answered 403 here. Two competitors' pages describe it | A read of the page from a signed-in browser | researcher |

## Recommendations (investigation only)

1. **No question is open for the owner from this document.** Q1 to Q5 are ruled. The architect's
   design returns the sender choice to him (Q4).
2. **Commission the architect before the planner.** F4, F5, F6 and Q4 are one design question: where
   the executor runs, who sends, and what credential is stored. The census cannot be planned row by
   row until that is drawn.
3. **Close G3 with walks,** one researcher pass that adds each thin product's bot to the test server,
   reads its schedule form and removes it, so every ledger cell rests on a read of the product.
4. **Treat the 2023 table as a sketch.** F4 lists what it cannot hold. Whether to extend or replace it
   is the architect's and planner's.

## Handoff

Recommend next: the **architect** (the executor's home, the sender, the stored credential: a
system-design question, not an implementation one); then the **planner**, once he has ruled on the
architect's design (it mints the ID and cites this document); the **researcher** again for G3, G4 and G9. This
document is never promoted.

## Resumption State

Written 2026-12-01T11:14Z at a checkpoint that `steering-hooks-new2` asked for as it retired. A later thread starts
a fresh researcher session from this section and the document above.

- **Done.** Both passes. The first answered both limbs of the question (F1 to F10). The second added
  F9b, sorted the 17 names, and filled Discord Webhook Builder's and Carl-bot's columns from their
  forms. Q1 to Q5 are ruled and collapsed to their dispositions. Three reports went to
  `steering-hooks-new2` by SendMessage, the last after commit `c750e96`.
- **Next.** Nothing is scheduled. The effort's next act is the owner's decision on whether to open a
  chain. `architect-scheduling` was designing the sender, the executor's home and the stored
  credential from this document (Q4).
- **If a researcher pass is commissioned,** its work is the Remaining Gaps table. G3: walk Message
  Scheduler's command flow, Sapphire's dashboard and the ten products read only from a bot-list or
  directory page (Circle first, by size). G4: watch one competitor's scheduled send. G9: read
  Discord's own page on its scheduled-messages beta from a signed-in browser. G1, G2 and G8 need a
  Vercel or production-database read that this session was never given.
- **Approach in flight.** None. No unit was in progress and no edit is half made.
- **What a walk costs.** Adding a bot to the test server met a Discord human check that waited on the
  owner for about 450 s. Budget one per bot. The walk's form is in Methodology: add the bot, read the
  form, remove the bot through the test bot, revoke any site login in the account's Authorized Apps,
  and note it in the skill's `test-estate.json`.
- **Branch and HEAD.** The hooks record, branch `master`; this document's last commit before the
  checkpoint is `c750e96`. `website` was read at `origin/master` `4dcbf7d` and `project-utils` at
  `origin/master` `a47e683`, object-only. Neither tree was touched.
- **Uncommitted or locally changed.** Nothing in any repository. Outside the record, one note was
  added to `~/.claude/skills/discord-test-browser/test-estate.json` under test account 1. The test
  server and the account's authorised apps are as they were before the walks.
- **Evidence run and not recorded.** None.
- **Scratchpad entries kept.** The fetched pages, the top.gg page text and the sorting helper's saved
  pages, in
  `/tmp/claude-1000/-usr-local-bin-hooks/df939b50-0bf9-438e-9b35-5f6282a14f2e/scratchpad/web/`
  (the sorting pages in its `sort/` folder), and the Statbot 084 extraction at
  `/tmp/claude-1000/-usr-local-bin-hooks/df939b50-0bf9-438e-9b35-5f6282a14f2e/scratchpad/statbot-084-extract.md`.
  A reboot clears them. Every page is named by its address in the text and can be fetched again; the
  competitor clones re-clone at the SHAs in Methodology.
- **Questions sent, and to whom.** None is open. Q1 to Q5 went to the owner through
  `steering-hooks-new2` and are answered in `steering/scheduling-research-rulings.md`.
- **Helpers and processes.** Twelve helper runs, all finished. No process this session started is
  running. The browser is closed.
- **Wake.** The cache-warm wake is deleted at this checkpoint. A resumed session arms its own.
