---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Status: Active
Status-Detail: "Code review REJECTED at 3970bd50 on CR-4; the next round (CR-4, the Discord-host block and the network-log reconciliation) per steering block 2026-11-29T11:24:01Z. Resumption State current."
Handoff-At: 3970bd50 — repos=agent-output
Origin-Chain: record-walk-harness
---

# Implementation: walk harness — test-step writes on production, test-server-only Discord sends, the blank-page beacon

Fixer `fixer-walk-harness-production-writes`, steered by `steering-hooks-cleanup`. Brief:
`steering/walk-harness-production-writes-brief-fixer.md` and `steering/walk-harness-production-writes-brief-common.md`. The code is the
shared record repository's, on `master`, over the chain's paths alone: no branch was created or switched (the brief negates entry
condition 3). `Origin-Chain: record-walk-harness`: the blank-page beacon gap (item 3) is in the guard that chain built (`1f2751d1`
onward); items 1, 2 and 4 change behaviour that chain built to the owner's then-absent word, not a defect.

## Scope statement

The determination's five items, verbatim in `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T08:35:07Z
("Bounded scope statement"), route: fixer → code reviewer → QA Phase 2 → QA's verdict at the tip steering pushes → steering's push
(deploys nothing). In `tools/walk-harness/` of the hooks record:

1. A write to production `hooks.gg` (or a subdomain), browser-side or Node-side, is counted and listed with its host, and the run goes
   on. The result names the writes. The abort text's "(OQ-4: no standing word on scripted production writes)" goes.
2. On any run, a write to a Discord host (`DISCORD_HOSTS`) is allowed only when it is a webhook execute, edit or delete whose webhook a
   read before the write shows to belong to the test server's guild. Every other Discord write is refused and fails the run, as today.
   The read is a GET, so it is not itself a write.
3. Every write a run makes is counted, the beacon from the step's initial `about:blank` page included.
4. The usage header's "Writes:" paragraph, the `access-two-account.js` comment at line 14, and the README row's "a write counter that
   fails a production run at its first write" state the new rule.
5. The cases in `tools/walkHarness.test.js` that assert a production abort (its `describe('walk-harness write counter')` block and the
   case at line 282) are changed to the new property, each seen red against the released code first.

Paths: `tools/walk-harness/walk-harness.js`, `tools/walk-harness/steps/**`, `tools/walkHarness.test.js`, `README.md` (its walk-harness
row), this document, `verification/walk-harness-production-writes/`. Exclusions, unchanged: making `access-two-account.js` create its
own message; the shared skill and GLOSSARY lines (pi's); the 307/308 browser hop and the usage header's other "Not seen" paths; any
send outside the test server; any edit to `test-estate.json`.

**Reading of "a webhook execute, edit or delete" (item 2).** Read as the three acts a site Send makes through a webhook: execute
(`POST /api[/v<n>]/webhooks/<id>/<token>`), message edit (`PATCH …/<token>/messages/<message id>`) and message delete (`DELETE`, the
same path). Changing or deleting the webhook itself (`PATCH` or `DELETE` on `…/webhooks/<id>/<token>`) is refused. This is the
narrower reading; it removes nothing the site's Send uses, and a reviewer who reads the item wider can say so.

## Entry Conditions

| # | Condition | Value |
|---|---|---|
| 1 | Scoping determination | `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T08:35:07Z, relayed in the brief with its route (fixer → code reviewer → QA Phase 2 → QA Phase 3 at steering's tip → steering's push). His words: `steering/hooks-cleanup-rulings.md`, blocks 08:18:23Z (the standing ruling) and 08:24:24Z (the selection); premises 08:23:25Z (the refutation). |
| 2 | Bounded scope statement | The five items above, with the property and the scope sweep (`verification/walk-harness-production-writes/scoping/sweep.md`) as the rulings block records; one open handoff fired (`handoff/record-tool-builds-chosen-2026-11-28.md`), disposed by steering as "this chain is that scoping". Not widened. |
| 3 | Fix branch | Negated by the brief: the record's `master`, over the chain's paths. Base `8545c8fc`; the harness files last changed at `17fe01ba`. |
| 4 | Record on the mechanism | `architecture/`: none names walk tooling (the scope sweep, section 4; the brief common). `research/`: none read for the mechanism. The tool's history read: `implementation/closed/record-walk-harness-implementation.md` (its controls and lint rows), `steering/record-walk-harness-rulings.md` for the guard's bound (blocks 02:51:24Z and 03:26:13Z, as the brief cites). Precedent for the webhook check: `verification/016/corpus/resend.py` lines 22 and 62. |

## Diagnosis

### Item 3: why the blank page's beacon was not seen

**Cause.** Playwright's `context.route` never saw a keepalive-class request (a `navigator.sendBeacon`, or a `fetch` with
`keepalive: true`) sent from the context's **first** page while that page still held its initial, never-navigated `about:blank`
document. Chrome reported the request (`Network.requestWillBeSent`) but never paused it for Playwright's Fetch session, so Playwright's
`route` handler, and its `request` event, never ran, and the request left. A plain `fetch` from the same page was paused and routed.

**Instruments**, each a loopback probe in this session's scratchpad (`probe/`; the outputs below are copied from the runs):

| Probe | Result |
|---|---|
| `beacon.js`: a `route` on a fresh context, `newPage`, then one write from the blank page | beacon: `routed: [], evs: [], hits: ["POST /w-beacon"]`; keepalive: the same; plain fetch: routed and seen |
| `cdp.js`: a CDP session of my own on that page with `Fetch.enable` | `Fetch.requestPaused` fires for both, with a `networkId` and the page's `frameId` |
| A scratch copy of the pinned `playwright-core` with logs at `_onRequestPaused` and `_onRequestWillBeSent` | for the beacon only `RWBS …/w-beacon` is logged, no `PAUSED`; for a plain fetch both are |
| `first.js` | three beacons from one never-navigated page: none routed; the first beacon of each of two fresh contexts: none routed; a beacon after a navigation: routed; a second page's: routed while the first page's is not |
| `popup2.js` | a later `newPage`'s beacon is routed; a popup opened from a navigated page sends nothing (neither routed nor at the server); a popup opened from the never-navigated first page leaks |
| `fix.js`, persistent context (`launchPersistentContext`, the kept and second-account modes) | beacon, keepalive and an iframe's beacon all routed with no change: the gap is the clean-context launch only (`signed-out` mode) |

**Fix chosen, and the two rejected.**

- *Rejected: `--disable-features=KeepAliveInBrowserMigration`* (moves keepalive requests back into the renderer; `flag.js`: routed
  3 of 3). Chrome honours only the **last** `--disable-features` switch, and Playwright puts its own list first, so a second one
  replaces Playwright's list (`order.js`: with that flag alone a plain `goto('http://hooks.gg/')` failed `net::ERR_BLOCKED_BY_CLIENT`;
  with the flags merged into one switch it did not). Not safe.
- *Rejected: `goto('about:blank')` on the first page* (`fix.js`: routed 2 of 2). It changes the page's document: a browser-navigated
  `about:blank` has origin `null`, and Chrome's local-network-access check then fails every write from it to a loopback address
  (`cont.js`: `net::ERR_FAILED` with and without a route; `cont2.js`: delivered once `LocalNetworkAccessChecks` is disabled). Against
  the base that is a regression: a step's write from its blank page to a local build (`127.0.0.1`, `localhost`) would fail where the
  released harness let it through.
- *Chosen: a second `Fetch.enable` on each page that exists when the run sets up*, with a pattern that matches nothing, then
  `Fetch.disable` and a detach, through the harness's own CDP session before it withholds `newCDPSession` from steps.
  `refresh2.js`, clean context, the detached form: beacon, plain fetch, keepalive and an iframe's beacon all routed **and** delivered,
  origin unchanged, 5 runs of 5 (1, then 4 repeats); persistent context: unchanged, routed and delivered. Chrome re-applies its
  interception to the page's loaders when a session enables Fetch, which is what the initial document lacked; that reading is
  inferred from the runs, not read from Chrome's source.

Later pages are not touched: a page the context opens after setup was routed in every probe (`popup2.js`, `first.js`), and a popup of
the treated page sends nothing.

### Items 1 and 2: the released rule, read from the code

At `17fe01ba`, `isBlocked(url)` was `isProduction(url, prodHosts) || (production && isDiscordHost(url))` and `guardWrite` aborted and
failed the run on it, with the detail "(OQ-4: no standing word on scripted production writes)"; a Node-side 3xx was refused when its
`Location` was a host `isBlocked` named. Off production, a Discord write was let through unguarded (the released case "counts a write
to Discord's API off production and lets it through").

**Discord's webhook read, live** (`verification/walk-harness-production-writes/discord-webhook-get-shape.py`, GETs only, no token
printed; output `discord-webhook-get-shape.txt`, 08:52:20Z): `GET /webhooks/<id>/<token>` with no Authorization answers 200 with keys
`application_id, avatar, channel_id, guild_id, id, name, token, type, url`, `guild_id` a string equal to the test guild; a wrong token
answers 401, code 50027; an unknown id 404, code 10015. The body carries the token and a `url` with it, so the harness keeps only the
status and the `guild_id`. The probe listed the test channel's webhooks with the test bot's token from
`/home/dev/.claude-credentials/test_bot_token` (resend.py's file); both tokens went to `discord.com` alone.

**Test guild**: `servers[0].id` of `~/.claude/skills/discord-test-browser/test-estate.json` (key names read only;
`1566742402180456559`, the guild resend.py line 22 names).

### Consumers of the changed values

- `guardWrite`'s verdict: its two callers (the browser `route` handler and the Node-side `api.fetch` wrapper) now `await` it; the
  hop check calls `judge` directly. No other caller (`grep -n guardWrite`).
  From `652cd9f2` the browser caller is the browser-target `decide`, not a `route` handler, and the blank-page re-enable chosen
  above is removed (Code review Round 1, below). `hideTokens` keeps its five call sites; only its pattern changes.
- `result.writes.requests[]`: each entry gains `production` and, for a Discord webhook write, `webhook` (`{ id, act, guildRead,
  guild }`); its `url` is token-hidden. Read by the test file and by a reader of `result.json`; no record tool reads it
  (`git grep -l 'writes.requests'` over `tools/`: the harness and its test).
- `stopReason.kind`: the released value `production-write` is gone; a refusal is now `refused-write`. Readers: the test file and the
  run's own stdout line. The record's earlier run outputs under `verification/record-walk-harness/` keep the old value as history.
- `header.testGuild`: new; read by the test file.

### Finding 1, ruled in scope: the relative Node-side write

**Cause.** `api.fetch` judged a relative string target against `siteOrigin` (where the base landed) but handed Playwright the raw
string; the context has no `baseURL`, so `send('/api/rel', …)` threw `apiRequestContext.fetch: Invalid URL` and the result listed a
write that never left. **Instrument:** the tightened case below, run against `cb3c25f2`: the step observed `'apiRequestContext.fe'`
(its error, cut to 20 characters) where `200` was expected (`red/relative-send-at-cb3c25f2.stdout`).

**Consumers of the sent URL.** The send's response alone: its status and `location` feed the hop check, which resolves `location`
against `res.url()`, so the hop check sees the real response URL where before it saw none. Recorded `url`, the guard's verdict and the
refusal detail already used the judged URL and are unchanged. For an absolute string target the sent URL is now its `new URL(…).href`
form (scheme and host lower-cased, path normalised) rather than the raw string: the same request. A `Request` object target is sent as
before.

**Base against fix on the GET path.** Unchanged, deliberately: a relative GET is not a write, the guard judges nothing for it, and the
ruling names the write. At the base and at the fix a relative GET throws the same `Invalid URL` to the step; not a regression, and not
widened.

### Code review Round 1 (REJECTED at `5fe0955c`): CR-1 and CR-2, ruled in scope

Ruling: `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T10:11:36Z; review
`code-review/walk-harness-production-writes-code-review.md` at `fd0c8a14`.

**CR-1, cause.** The browser guard was Playwright's `context.route`, which pauses only what each page's own `Fetch` session sees. Two
paths miss it. A keepalive-class request a document sends while it unloads (a `sendBeacon` or a `keepalive` fetch on `pagehide`,
then a close or a navigation) is not paused for the page. A shared worker's request belongs to a target Playwright attaches to and
detaches from at once: the pinned `playwright-core` 1.65.1 bundle, `_onAttachedToTarget` at the browser level, keeps `page` and
`service_worker` targets and calls `session.detach()` for every other type. **Instrument:** `verification/walk-harness-production-writes/probes/unload.js`
(loopback, a context route aborting every non-GET). Every form was routed 0 and delivered 1, in both the clean context
(`chromium.launch`) and the persistent one (`launchPersistentContext`); a plain fetch was routed and not delivered
(`probes/out-unload-default-*.json`).

**Rejected: one merged `--disable-features` switch adding `KeepAliveInBrowserMigration` to Playwright's list.** It was the review's
candidate and the first round's `flag.js` result. Measured: the four forms stay routed 0 and delivered 1 in both contexts
(`probes/out-unload-merged-*.json`). Limit of that probe: `Browser.getBrowserCommandLine` refused, so the probe did not read back that
Chrome received the merged switch. It was passed through `ignoreDefaultArgs` and `args` as the review describes, with Playwright's
16-name list read from the pinned bundle.

**Chosen: one `Fetch` interception on the browser target itself** (`context.browser().newBrowserCDPSession()`, `Fetch.enable` with
`urlPattern: '*'`, `requestStage: 'Request'`), as the only browser guard. The context route is removed. `probes/bfetch.js`: the four
forms and a plain fetch were all paused and failed, and none was delivered, in both contexts (`probes/out-bfetch-browser-fetch-*.json`).
`context.browser()` answers for the persistent context too; the harness takes the session before it withholds `browser()` from steps.
With the context route kept beside it, a request the route let through was paused a second time and counted twice (the first suite
run: `counts and lists each non-GET…` 2 !== 1). So the route goes, and the first round's blank-page `Fetch` re-enable goes with it:
the browser target pauses the blank page's beacon too (the blank-page case stays green).

**What the move changes, each measured at the fix and stated in the usage:**
- A CORS preflight: with a route on, Playwright answers an intercepted preflight itself with a 204 (bundle, `isInterceptedOptionsPreflight`)
  and nothing reaches the server. Without a route, the browser's preflight is paused at the browser target. It is passed through
  uncounted when it is an `OPTIONS` carrying `Access-Control-Request-Method`, a header page script cannot set (a forbidden request
  header). The write it precedes is judged as before. A page's own `OPTIONS` is still counted. Base against fix: at the base the
  fixture's server never saw a preflight; now it does. Discord answers a preflight for a site Send, which the fixture's Discord
  now does too (Test, "Fixture").
- A browser write's 307 or 308 hop is paused again and judged and counted as its own write. The usage's "Not seen" line for the hop was
  falsified by this and is replaced. A hop to a webhook outside the test server is refused (case below).
- The reviewer's two popup forms (CR-3), which sent nothing at `5fe0955c`, now send and are counted and refused (`fix-attack/`).

**A lifetime: the paused browser request** (acquired at `Fetch.requestPaused`, released by `continueRequest` or `failRequest`):

| Exit | Disposition | Case (control) |
|---|---|---|
| a GET | continued, not counted | K49: 30 cases |
| a preflight | continued, not counted | edit/delete case (K41, K51) |
| a write the guard allows | counted, continued | the production and webhook cases (K40) |
| a write the guard refuses | counted, failed `BlockedByClient`, then the run halts (`finally`) | abort case (K43, K44) |
| a continue or fail whose request is already gone (a page closed, the browser gone) | the rejection is swallowed (`decide(...).catch`) | the late-decision case (K45) |

The one `await` between the pause and the decision is `guardWrite` (its `judge`, and for a Discord webhook the guild read). A request
whose page or browser goes in that window takes the last row.

**CR-2, cause.** `hideTokens` matched only `webhooks/<id>/<token>` with literal slashes. **Instrument:** the review's
`token-percent-encoded-in-recorded-url` attack (`verification/walk-harness-production-writes/code-review/attack-5fe0955c.json`, `tokenInResultFile: true`) and the extended unit
case, red at `5fe0955c`. Fix: each separator is a slash with any run of backslashes before it, or `%2F` percent-encoded at any depth
(`%252F`, `%25252F`, …), case-blind. The token alphabet `[A-Za-z0-9_-]` is unreserved, so `encodeURIComponent` leaves it as it is.
The usage now says what is hidden, and names screenshots and other spellings as not covered.

## Change

| File | Change |
|---|---|
| `tools/walk-harness/walk-harness.js` (`652cd9f2`) | The browser guard moves from the context `route` to one `Fetch` interception on the browser target (`decide`: a GET or a preflight continued uncounted; a write judged by `guardWrite`, continued or failed `BlockedByClient` and halted; a rejection from a request already gone swallowed). The first round's blank-page `Fetch` re-enable removed. `hideTokens` hides encoded and escaped spellings. The usage's Writes paragraph states the interception, the hop, the preflight, the teardown write and what token hiding covers. |
| `tools/walkHarness.test.js` (`652cd9f2`, `3970bd50`) | Cases below (Test, "Code review Round 1"). Fixture: `/shared.js` (a shared worker that POSTs what it is sent), a CORS preflight answer (204, every method and header) recorded in `state.preflights`, a held guild read (`state.holdReads`, `/reads-held`). |
| `tools/walk-harness/walk-harness.js` (`5fe0955c`) | `api.fetch` sends a string target's write to the URL the guard judged (`isUrl ? url : target`), so a relative write is sent against where the base landed; the GET path unchanged. |
| `tools/walk-harness/walk-harness.js` | Production writes counted with `production: true` and let through; the OQ-4 text gone. A Discord write leaves only as a webhook execute, message edit or message delete whose webhook a `GET https://discord.com/api/v10/webhooks/<id>/<token>`, made just before it and not following redirects, answers with the test guild's `guild_id`; every other Discord write is refused (`refused-write`) and fails the run. A Node-side 3xx toward a Discord write that would be refused fails the run. Webhook tokens hidden as `<token>` in every recorded URL, refusal detail, the whole `result.json` and the stdout lines. The blank-page Fetch re-enable. Usage "Writes:" paragraph rewritten. New exports `DISCORD_API`, `webhookWrite`, `hideTokens`, `testGuildOf`; internal seams `discordHosts`, `discordApi` beside the existing `productionHosts` and `estatePath`. `REVIEW` marker `pending review at 8545c8fc`. |
| `tools/walk-harness/steps/access-two-account.js` | The usage comment states the new rule (item 4); `review` marker `pending review at 8545c8fc`. No step changed. |
| `tools/walkHarness.test.js` | The write-counter block and new cases: below. Fixture additions: a test-estate fixture, a loopback Discord API for the guild read, a third loopback host (`127.0.0.3`) as a Discord host for Node-side writes. |
| `README.md` | The walk-harness row states the new rule (item 4). |

**Behaviours preserved or relied on**, each with its control in the Test section: GET requests are neither counted nor guarded; a
Node-side write does not follow redirects (K33); a refused Node-side write throws to the step (K36) and a refused browser write is
aborted (K37 at `cb3c25f2`; from `652cd9f2`, where the abort is a `Fetch.failRequest` at the browser target, K43); the run's production reading of the base, its landing and its root (the case "makes a production run of a base, a
landed URL or a root URL that alone is production", unchanged).

**Irreversible side effects this fix adds** (one line each):

| Effect | Route | Enforcing precondition | Test asserting each limb |
|---|---|---|---|
| A step's save, delete or send on production hooks.gg | browser: the browser-target interception → `Fetch.continueRequest` (from `652cd9f2`; the context `route` → `fallback` before it); Node-side `api.fetch` → `send` | None in the harness beyond counting: the owner's standing ruling bounds it to test accounts on test rows; the harness's profile modes are test accounts' (kept: test account 1; second-account: another test account; signed-out: none) | "counts a write to production, lets it leave the browser, and runs on to the next step"; "counts a step's Node-side writes to a production host, as production, and sends them" |
| A message sent, edited or deleted through a Discord webhook | the same two routes | the path is a webhook execute or message edit/delete (`webhookWrite`); a GET of the webhook just before answers 200 with the test guild's `guild_id` (`judge`) | the webhook-write case (path), "lets a production run's webhook execute through…, read first" (read before write, order asserted), "refuses, on any run, a webhook write whose webhook a read does not place in the test server" (guild, status, redirect, failed read), the Node-side and hop cases; from `652cd9f2`, the unseen-forms refusal case (both contexts) and the 307/308 hop case |

**Declined work.** A refused write is not retried and goes nowhere: the run stops (`stopped`, `refused-write`) and its result names
the write; a step that needs it is rewritten to a test-server webhook.

## Test

**Command** (both trees, every count below): `node --test tools/walkHarness.test.js` from the record root (an export of `tools/`
for the base), output to files; `WALK_HARNESS_TIMED=1` where marked "timed". Counts from the spec reporter's `ℹ` lines, exit code
beside them.

**Existing suite at the base** (`17fe01ba` tools, `verification/walk-harness-production-writes/counts/`): untimed 83 tests, 79 pass,
0 fail, 4 skipped, exit 0; timed 83 tests, 83 pass, exit 0.

**Red run**: the final test file (sha256 in `red/test-file.sha256`) against the released harness, in a `git archive` export of
`17fe01ba` `tools/` with the test file copied in: **90 tests, 64 pass, 22 fail, 4 skipped, exit 1** (`red/released-harness.stdout`).
The 22 failing are every changed and new case of item 1 to 3 and 5: the webhook-write and token-hiding unit cases; the production
cases (trailing dot, second host, landed host, local base, alias base, PUT/PATCH/DELETE, the closing case, Node-side, relative, the
route-refusal case's ending); the Discord cases (allowed execute with read-before-write, edit/delete and the webhook itself, the
foreign/401/404/302/403/unreachable reads, not-a-webhook and no test server, the path spellings, the Node-side pair, the hop pair,
300/399/400); the blank-page case; the token in a step's error. Each fails on its property: the blank-page case, for instance, on
`[]` writes counted where 2 are expected; the new unit cases on `harness.webhookWrite is not a function` and its `hideTokens`
counterpart, which is the property's absence at the base.

**Green run** at the fix: **90 tests, 86 pass, 0 fail, 4 skipped, exit 0** (`green/final-untimed.stdout`); three earlier runs of an
interim file 89/85/0/4, exit 0 each (`green/run-1..3`); timed, interim file: 90/90, exit 0 (`counts/fix-timed.stdout`).

**Item 5's two named targets.** The write-counter block: every case that asserted an abort is rewritten to the new property (titles
in the red list). The case at line 282 ("treats hooks.gg and its subdomains as production, and nothing else") asserts host
classification only (`isProduction`, `isDiscordHost`), which the new rule keeps unchanged; its Discord-path spelling lines fed the
abort, and the new rule's reading of them is the new case "reads a Discord webhook execute, message edit or message delete as a
webhook write, and no other Discord write", placed before it and red at the base (`harness.webhookWrite is not a function`). The
line-282 case is unchanged.

**Fixture notes.** Node-side Discord writes go to a loopback name only (`127.0.0.3` through the `discordHosts` seam; the hazard in
the rulings block); the guild read goes to a loopback Discord API through the `discordApi` seam, whose default is asserted to be
`https://discord.com/api/v10`. The fixture's read answers in the live shape (`discord-webhook-get-shape.txt`), `token` and `url`
included, so a harness that copied the body would be caught by the no-token assertions. The test estate is a fixture file
(`servers[0]` the test guild, `servers[1]` another), never the real `test-estate.json`, except in the two command-line cases, which
make no Discord write.

**Negative controls.** 37 hand-made changes (`controls/controls-mutants.json`, K01–K38, K26 withdrawn with its clause) and the 36
operator mutants `mutant-gen.js --range 8545c8fc..5d247eda` wrote for `walk-harness.js` (`mutant-gen/walk-harness-mutants.json`;
the range's other 343 are another session's security-audit scripts, not mutated here), run on `5d247eda` in three shards by
`verification/walk-harness-production-writes/controls-driver.py`: a copy of the released chain's driver whose one change is that it
passes the environment through, so the untimed suite runs (none of the change touches a time-based case). Each run is a
`git archive` export with the harness's `node_modules` linked in, its process group killed at 300 s. `mutation-run.py` was tried
first and cannot run this suite: Chrome does not start inside its bwrap sandbox (its control run failed every browser case; a trial
in the scratchpad, not kept). Every shard's unmutated control: 90 tests, 86 pass, 0 fail, exit 0.

| Control | Removes | Outcome (failing cases) |
|---|---|---|
| K01 | production writes let through (aborts them again) | KILLED (11) |
| K02 | the Discord guard | KILLED (9) |
| K03 | the guild read (any webhook allowed) | KILLED (7) |
| K04 | the guild comparison | KILLED (5) |
| K05 | the "no test server" refusal | KILLED (1) |
| K06 | `servers[0]` as the test server (reads `servers[1]`) | KILLED (7) |
| K07 | `|| null` after the estate's id | SURVIVED: equivalent for every input (a first server with no `id` is refused either way); the clause was removed at `cb3c25f2` |
| K08 | execute only by POST | KILLED (2) |
| K09 | edit by PATCH, delete by DELETE only | KILLED (1) |
| K10 | the verb read case-blind | KILLED (1) |
| K11, K12 | the webhook path anchored at start, at end | KILLED (2), KILLED (1) |
| K13, K14, K15 | the token alphabet, the numeric id, the numeric message id | KILLED (1) each |
| K16, K17, K18 | token hiding; case-blind; every occurrence | KILLED (5), (1), (1) |
| K19, K20, K21, K22 | the token hidden in an entry's URL, the result file, stdout, the refusal detail | KILLED (1), (1), (1), (2) |
| K23 | the read does not follow redirects | KILLED (1) |
| K24 | a failed read is a refusal, not an exception | KILLED (1) |
| K25 | only a 200 read's body is read | KILLED (1) |
| K27, K28, K29, K30 | the entry's `production`, `aborted`, `webhook`; `header.testGuild` | KILLED (9), (5), (2), (2) |
| K31 | the `discordHosts` seam honoured | KILLED (4) |
| K32 | a Node-side hop judged | KILLED (2) |
| K33 | Node-side writes not following redirects (preserved) | KILLED (2) |
| K34 | the blank-page Fetch re-enable | KILLED (1: the blank-page case) |
| K35 | the read goes to `discord.com` | KILLED (1) |
| K36 | a refused Node-side write throws to the step (preserved) | KILLED (1) |
| K37 | a refused browser write aborted (preserved) | SURVIVED on `5d247eda`: the halt closes the browser before a continued request lands, so no case told abort from continue. Closed by the case "aborts a refused browser write in the browser, as blocked by the client, before the run stops" (the browser's own failure reason, `net::ERR_BLOCKED_BY_CLIENT.Inspector`, recorded by the step), added at `cb3c25f2`; rerun there: KILLED (1, that case) (`controls/out-rerun-k37/`) |
| K38 | GETs neither counted nor guarded (preserved) | KILLED (24) |

Generated mutants on `5d247eda`: 35 KILLED, 1 SURVIVED, `walk-harness.js:17:num` (`GUILD_READ_TIMEOUT_MS` 15000 → 15001):
**residue**, not closed. Telling them apart needs a read that stalls for 15 s, a time-based test the standing suite does not admit;
the 15 s bound on the guild read is therefore stated, not tested. On `cb3c25f2`, `mutant-gen.js --range 5d247eda..cb3c25f2` wrote one
mutant (`walk-harness.js:155:num`, `servers[0]` → `servers[1]`): KILLED (7) (`mutant-gen/out-cb3c25f2/`).

**At the handoff tree** (`cb3c25f2`): 91 tests, 87 pass, 0 fail, 4 skipped, exit 0 (`green/handoff-untimed.stdout`); the new case
green 3 runs of 3 and red 2 of 2 under K37 before the commit.

**The relative write (finding 1, `5fe0955c`).** The existing case "judges a step's relative Node-side write against where the base
landed" is tightened, not duplicated (pattern-ladder rule), and retitled "…, and sends it there": it now also asserts the step observed
`200` and the loopback production host received `POST 127.0.0.2/api/rel`. Red against `cb3c25f2` (`git archive` export of `tools/`,
the tightened test file copied in, sha256 in `red/relative-send-test-file.sha256`, equal to the file at `5fe0955c`): **91 tests, 86
pass, 1 fail, 4 skipped, exit 1**, the one failure that case on `'apiRequestContext.fe' !== 200` (`red/relative-send-at-cb3c25f2.*`).
Green at the fix, 3 runs of 3: **91 tests, 87 pass, 0 fail, 4 skipped, exit 0** (`green/relative-send-run-1..3.*`). Negative control
K39 (the write sent as the raw `target` again), on `5fe0955c` through `controls-driver.py` (`controls/rerun-k39.json`,
`controls/out-rerun-k39/`): **KILLED** (1 failing, that case; exit 1); the driver's unmutated control 91 tests, 87 pass, 0 fail,
exit 0. Timed suite not rerun: the change touches no time-based case.

**Code review Round 1: CR-1 and CR-2 (`652cd9f2`, `3970bd50`).** Paths under `verification/walk-harness-production-writes/`.

*Cases.* New: "counts the writes a page's route never sees, a page's beacon or keepalive fetch as it unloads and a shared worker's
fetch, in a clean and a persistent context"; "refuses a write a page's route never sees to a webhook outside the test server, and it
does not leave, in a clean and a persistent context" (each form alone, each run on a fresh profile in kept mode); "counts a browser
write's 307 or 308 hop as its own write, and refuses a hop to a webhook outside the test server"; "runs on and rejects nothing when a
browser write it lets through is judged only after the browser has gone". Tightened, not duplicated: the `hideTokens` unit case (single, double and lower-case
percent-encoding, a JSON-escaped slash, an id with no token); the edit/delete case (its preflight reaches the server and is not
counted); the PUT/PATCH/DELETE case (now also a page's own `OPTIONS`, counted); the usage case (the hop statement, and no hop under
"Not seen"). Changed: the abort case drops its `requestfailed` reason log, retitled "aborts a refused browser write in the browser
before it leaves, and stops the run". At the browser target that event races the halt's context close: 1 failure in a full run, a
pass in isolation (Process facts). It keeps the server oracle, which kills a continue-instead-of-fail mutant 5 runs of 5
(`controls/abort-case-continue-mutant-run-1..5.txt`), and the recorded abort.

*Fixture.* The fixture's Discord answers a preflight 204 with every method and header allowed. That is invented, not read from Discord.
Its falsity would show as a site Send that passes here and is blocked by CORS against real Discord, which no stage sends to a foreign
webhook to check. The shared worker and the held guild read are fixtures of the forms under test.

*Red* at `5fe0955c` (a `git archive` export, the test file of `652cd9f2` copied in, sha256 equal, `red/browser-guard/test-file-652cd9f2.sha256`):
**94 tests, 84 pass, 6 fail, 4 skipped, exit 1** (`red/browser-guard/full-at-5fe0955c.*`). The failures are the usage case, the
`hideTokens` case (`…%2Ftok_A-b` unhidden), the edit/delete case (0 preflights where 1), the two unseen-forms cases and the hop case.
The unseen-forms pair, which gathers every context and form before it asserts (`red/browser-guard/unseen-forms-at-5fe0955c.*`), shows
0 writes counted in both contexts where 4 each, and 8 of 8 foreign webhook writes delivered (`+ 'POST discord.com/api/v10/webhooks/2/tok-SECRET-1'`,
`grep -c`: 8). The hop case alone: 1 fail (`red/browser-guard/hop-at-5fe0955c.txt`). Two cases pass at the red run, so each has a control: the
`OPTIONS` line (K42) and the late-decision case, added at `3970bd50` (K45).

*Green* at `3970bd50`, 3 runs of 3: **95 tests, 91 pass, 0 fail, 4 skipped, exit 0** (`green/browser-guard/untimed-3970bd50-run-1..3.*`).
Timed, at the `652cd9f2` tree: 94 of 94, exit 0 (`green/browser-guard/timed-652cd9f2-tree.*`). The late-decision case alone, before
its commit: green 3 of 3 at the fix, red 3 of 3 under K45 on the harness's own `cdpSession.send: Target page, context or browser has
been closed` (`controls/late-decision-under-k45-run-1..3.txt`).

*Controls* (`controls/browser-guard-mutants.json`, run on `652cd9f2` in two shards, `controls/out-browser-guard-1/`, `-2/`; each
shard's unmutated control 94 / 90 / 0, exit 0):

| Control | Removes | Outcome (failing cases) |
|---|---|---|
| K40 | the browser-target interception (`Fetch.enable`) | KILLED (21) |
| K41 | the preflight pass-through | KILLED (1, the edit/delete case) |
| K42 | the preflight's header test (any `OPTIONS` a preflight) | KILLED (1, the `OPTIONS` line) |
| K43 | the abort (`failRequest` → `continueRequest`) | KILLED (6) |
| K44 | the halt after a refusal | KILLED (8) |
| K45 | the swallowed rejection of a request already gone | SURVIVED on `652cd9f2`; closed by the late-decision case, committed `3970bd50`; rerun there KILLED (1, that case) (`controls/out-rerun-k45/`, control 95 / 91 / 0, exit 0) |
| K46, K47, K48 | the backslash-escaped slash; percent-encoding at depth; percent-encoding at all | KILLED (1) each |
| K49 | GETs not guarded at the browser target | KILLED (30) |
| K50 | the pause before the request leaves (`Response` stage) | KILLED (9) |
| K51 | the preflight header read case-blind | KILLED (1) |

Superseded at `652cd9f2`: K34 (the blank-page re-enable, removed; the blank-page case now rests on K40) and K37's mutant text (the
`route.abort` line, removed; K43 is its successor). Both outcomes stand for their SHAs.

*Generated mutants.* `mutant-gen.js --range 5fe0955c..652cd9f2`: 63 written, 9 in `walk-harness.js`, every one KILLED on `652cd9f2`
(`mutant-gen/walk-harness-mutants-652cd9f2.json`, `mutant-gen/out-652cd9f2/run/`). The other 54 are in the reviewer's `attack.js`
and the range's other non-source files, not mutated. `--range 652cd9f2..3970bd50`: 0 mutants (`mutant-gen/range-652cd9f2-3970bd50.*`).
The `GUILD_READ_TIMEOUT_MS` residue stands as before.

*The review's attack, re-run* unchanged at `652cd9f2` (`fix-attack/attack-652cd9f2.json`, exit 0). All 20 forms: no foreign
webhook write delivered, every write counted (1 each), no token in `result.json`. The test-guild control was delivered; the
percent-encoded form was recorded as `…%2F<token>`. Clean context only, as the probe is built. The persistent context is covered by
the unseen-forms cases above, which is the review's Assumption Not Checked, now run.

## Verification

| Gate | Result |
|---|---|
| Existing tests | the counts above: 83 cases at the base, 91 at `cb3c25f2` and at `5fe0955c`, 95 at `3970bd50`, exit 0 at each |
| Build | none: a Node script. `node --check` on the three changed `.js` files: ok |
| Lint | `convention-check.js /usr/local/bin/hooks/agent-output --since=8545c8fc`: exit 0, 0 files examined; the three changed `.js` files SKIP "under a record repository — exempt from every check" (`green/convention-check.txt`), so test naming, fixed-wait candidates and eslint are **unchecked** by it; the record has no eslint config. Run directly: `comment-gate.js . --tests --files` over the three files, "clean"; the new titles checked against the ID-token class by `grep`, 0 hits. At `5fe0955c`: `convention-check.js --since=cb3c25f2` exit 0,
the same SKIPs (`green/convention-check-5fe0955c.txt`); the change adds no comment; `node --check` ok. Fixed waits, by hand: the new cases add none; their waits are bounded condition polls (the server's write count, the `requestfailed` event), the pattern of the existing CDP case. At `3970bd50`: `convention-check.js --since=5fe0955c` exit 0, 0 FAIL, 0 CANDIDATE, the same SKIPs (`green/browser-guard/convention-check-3970bd50.txt`); `comment-gate.js` over the two files clean; new titles 0 ID-token hits; the new waits are bounded condition polls (the server's write and held-read counts, the entry's verdict), and two `setImmediate` turns, none a fixed sleep. |
| Package manager | none run; the lockfile is unchanged. |

## User-visible flows

None: the harness is a record tool run by agents; no product surface changes.

## Found on the way, outside the five items (not absorbed)

1. **A relative Node-side write is listed but never sent.** `api.fetch` judges a relative URL (`context.request.post('/api/rel')`)
   against where the base landed, then hands Playwright the raw relative string; the context has no `baseURL`, so Playwright throws
   `apiRequestContext.post: Invalid URL` (scratchpad probe `rel.js`). The result lists a write that did not leave. Present at the base:
   off production the same happened; on production the write was refused before it was sent. The case "judges a step's relative
   Node-side write against where the base landed" asserts the judgement only, never the send. One-line remedy if ruled in: send the
   URL the guard judged.
2. **The suite's Chrome runs without Playwright's own disabled features.** The fixture's
   `--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable` replaces Playwright's `--disable-features` list, because
   Chrome honours only the last such switch (`order.js`, Diagnosis). Playwright disables, among others,
   `AvoidCorsURLLoaderRestartOnRedirect` because Chromium aborts preflighted cross-origin redirects under Fetch interception. A
   production run passes no such switch, so this is the suite's fidelity, not the harness's. Present since `record-walk-harness`.

Both were steering's to scope (`BLOCKED:` sent with the handoff at `cb3c25f2`). **Ruled** (`steering/walk-harness-production-writes-rulings.md`,
block 2026-11-29T09:50:59Z): finding 1 in scope, built at `5fe0955c` (Diagnosis, "Finding 1"; Test, "The relative write"); finding 2
out of scope, routed to `handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md`.

3. **A write a page makes as the run closes the browser** (a `pagehide` beacon still armed on a page when the run ends), measured at the
   fix (`probes/teardown-and-hop-at-fix.txt`, one run each). Clean context: a site write was counted and not delivered (listed,
   `aborted: false`, never sent); a foreign webhook write was refused and not delivered (run `stopped`, `refused-write`). Persistent
   context: neither form was counted or delivered. At `5fe0955c` such a write is in CR-1's class: delivered and not counted, as the
   review measured for a page a step closes. Nothing leaves unjudged at the fix, but a write listed that never left is finding 1's
   class at a new site, so this is steering's to rule on, not absorbed. The usage states it: "judged but may not leave; in a profile
   mode it neither leaves nor is counted".
4. **A profile held after a halted kept-mode run** — observed once, not reproduced. In the first full run of the unseen-forms
   refusal case, which reused one kept profile across its four runs, the second run on it refused: "profile … is held by a running
   Chrome". A halted kept run followed by a second run on the same profile did not reproduce it at `5fe0955c` or at the fix (3 of 3
   each, scratchpad probe). The case now gives each run a fresh profile. Not tied to the change. Recorded for QA, not routed.

Items 3 and 4 were found in the code review round. **Ruled** (`steering/walk-harness-production-writes-rulings.md`, block
2026-11-29T11:04:42Z): item 3 is a stated limit, as the usage writes it (option b); item 4 needs no action, and QA may read it.

## Process facts

- No live production write was made. Live Discord traffic: the read-only shape probe (GETs, 08:52:20Z).
- A removal of three shard files I had just written (`rm -f $V/controls/shard-…`) ran with an unguarded `$V` expansion, against the
  lifecycle's `rm` form; the files were mine and the paths relative to the record root. Disclosed here.
- One background run was started with a trailing `&`, so its completion notice was the wrapper's; it was then waited on by pid
  (`wait-pid.py`).
- Scratch probes, exports and the instrumented Playwright copy lived in the first session's scratchpad. **Correction:** the
  Resumption State said they were kept until run end; after the `/clear` this session's scratchpad was empty, so the probe files the
  Diagnosis names (`beacon.js` … `rel.js`) no longer exist. Their outputs stand only as quoted in the Diagnosis.
- Code review round: the green runs ran the suite in the shared tree over my own uncommitted edits to the two chain files; reds,
  controls and the attack ran in `git archive` exports. The probes were copied from the scratchpad into `probes/`. The first full run
  of the abort case at the browser target failed once (`ENOENT` on its `requestfailed` log) and passed in isolation; that is the race
  the Test section names.
- At `5fe0955c` the green runs ran the suite in the shared tree (no source edit; the suite only reads it); the red run and K39 ran in
  `git archive` exports.

## Handoff

- **SHA**: `3970bd50` (record `master`; the source tip; this document's commit follows it). Commits: `5d247eda`, `cb3c25f2`,
  `5fe0955c`, `652cd9f2`, `3970bd50`. Code review Round 1's re-review is at `3970bd50` (CR-1 and CR-2, block 2026-11-29T10:11:36Z).
  Production lines added `5fe0955c..3970bd50` in `walk-harness.js`: 28 (`git diff --numstat`: 28 / 23); against the base, 111 / 37.
- **Reviews**: `code-reviewer-walk-harness-production-writes` (code review), then QA Phase 2 (`qa-walk-harness-production-writes`):
  the diff adds more than 20 production lines. Steering spawns both.
- **Merges**: no merge: the chain's work is on `master`. Steering pushes the record's `master` after QA's Phase 3 at its tip; the
  push deploys nothing. After QA Phase 2 this stage flips the two `pending review at 8545c8fc` markers to `reviewed`.
- **Held**: no. Found-on-the-way item 3 was ruled a stated limit (block 2026-11-29T11:04:42Z).
  Steering's earlier ruling (block 2026-11-29T09:50:59Z) acted on. Finding 2's handoff:
  `handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md`.

## Resumption State

Written 2026-11-29T11:25Z for a `/clear` steering asked for (309K prefix). The earlier Resumption State (09:51Z) was spent at 09:58Z and
is replaced by this one.

- **Next act:** `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T11:24:01Z (record `90bd1d53`), read whole, with
  `architecture/walk-harness-production-writes-architecture-findings.md` (`76f42930`) read whole, its hazards binding and its
  Instrument section the closing test. Scope, in `tools/walk-harness/`:
  - AR-2: interception first, then the step gets a fresh page, and pre-existing pages are closed.
  - (a) Chrome's Discord API hosts blocked by a resolver rule merged into Playwright's switches, with each write `judge` allows sent by
    the harness itself.
  - (b) Each run's count reconciled against a Chrome network log, an unseen non-GET failing the run. The log sits outside `<out>`, is
    private, has tokens hidden, and is deleted on every exit path.

  Then re-review at the new `Handoff-At`, the architect's read of the delta (AR-1, AR-3), and QA Phase 2. A third code-review rejection
  caps the chain.
- **CR-4** (code review sub-entry at `3970bd50`, REJECTED, `code-review/walk-harness-production-writes-code-review.md` at `001981df`,
  "Round 1 sub-entry"): in a persistent context the first page's initial `about:blank` exists before `Fetch.enable` on the browser
  target, so its beacon, its popups' and its iframe's leave uncounted; this round's removal of the per-page re-enable caused it.
  Probe: `verification/walk-harness-production-writes/code-review/re-review-3970bd50/attack2.js`, `ATTACK_PERSISTENT=1`.
- **Done this round, before the hold (11:11:18Z):**
  - **The red case, uncommitted** in `tools/walkHarness.test.js` (the only uncommitted chain file): "counts the writes of the step's
    first, blank page, a popup it opens and an iframe in it, and refuses each to a webhook outside the test server, in a clean and a
    persistent context" (`BLANK_FORMS`; `unseenWrites` gained a `table` argument). Against `3970bd50` it was red: 0 counted where 4,
    every foreign write delivered (`verification/walk-harness-production-writes/cr4-held/blank-forms-red-at-3970bd50.*`; that run
    stopped at the first context, as the case gathers per context; the full both-context red is owed at the round).
  - **The remedy, tried once:** variant (a), the step page opened after the interception (`const stale = context.pages(); const page =
    await context.newPage(); for (const p of stale) await p.close();` in place of `context.pages()[0] || newPage()`). It ran in a
    scratch export only, through `attack2.js` in a persistent context: 19 of 25 forms run before the hold, the blank, popup and iframe
    forms among them, each counted 1, none delivered (`cr4-held/attack2-variant-a-persistent-partial.stdout`). Variant (b), the old
    per-page re-enable after the browser-target enable, and both clean runs were not measured. The double-count question is open.
- **Tree:** record `master`, HEAD at this commit; source tip `3970bd50`. Uncommitted: `tools/walkHarness.test.js`, the red case above.
  Nothing locally mutated beyond it; no shared-tree file needs restoring.
- **Unrecorded evidence:** none outside `cr4-held/`. Scratchpad: nothing kept (the run driver `run.py` is a 12-line Popen with
  `start_new_session` and a `killpg` at 300 s, written to files; rewrite it if needed).
- **Questions out:** none. Steering's hold (11:11:18Z) was lifted by its selection block 11:24:01Z.
- **Not yet done at run end:** the two tool files' `pending review at 8545c8fc` markers go to `reviewed` after QA Phase 2.

## Changelog

| Date | Change |
|---|---|
| 2026-11-29T09:07 | Document opened; fix built and green in the working tree; red run against the released harness recorded under `verification/walk-harness-production-writes/red/`. |
| 2026-11-29T09:13 | Fix committed, `5d247eda`. |
| 2026-11-29T09:45 | Controls read (73 runs on `5d247eda`); K37's gap closed by a new case, K07's clause removed, committed `cb3c25f2`; K37 and the new range's mutant rerun there, both killed. |
| 2026-11-29T09:49 | Test, Verification, findings and Handoff written; Status `Blocked` on steering's ruling on the two findings; `Handoff-At: cb3c25f2`. |
| 2026-11-29T09:51 | Resumption State written for a `/clear`; next act: steering's ruling, block 2026-11-29T09:50:59Z. |
| 2026-11-29T09:58 | Resumed on the ruling: finding 1 built (case tightened, red at `cb3c25f2`, green 3 of 3, K39 killed), committed `5fe0955c`; finding 2 routed to `handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md`; `Handoff-At: 5fe0955c`, Status `Active`. Resumption State marked spent. |
| 2026-11-29T11:01 | Code review Round 1 REJECTED at `5fe0955c`; on steering's block 2026-11-29T10:11:36Z, CR-1 fixed by one browser-target interception (`652cd9f2`) and CR-2 by encoded-spelling hiding; K45's survivor closed by a case (`3970bd50`); 12 controls, 9 generated mutants and the review's 20 attacks recorded; one finding to steering. `Handoff-At: 3970bd50`. |
| 2026-11-29T11:05 | Steering's ruling recorded (block 2026-11-29T11:04:42Z): found-on-the-way item 3 a stated limit, item 4 no action. |
| 2026-11-29T11:25 | Code review sub-entry at `3970bd50` REJECTED on CR-4 (`001981df`); red case written (uncommitted), one remedy probed; held by steering 11:11:18Z, then the round widened by his selection (block 11:24:01Z); Resumption State written for a `/clear`. |
