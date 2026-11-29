---
ID: n/a
Origin: record-walk-harness
UUID: 58985337
Verified-At: "436ca7c — repos=agent-output; the tools/ tree at 436ca7c, unchanged at record HEAD 292c489d (git diff --stat 436ca7c..HEAD -- tools README.md empty); earlier passes at 1cc5148 and e8971d5"
Status: QA Failed
Status-Detail: "Phase 2 refresh 2 at 436ca7c: QAF-1..5 resolved; QAF-6 LOW (fake-holder spawn race in the suite) and QAF-7 LOW (editor walk's GOOD is the default avatar) sent to fixer-record-walk-harness. Owed: the fix round, code review's read of it, then this stage's next refresh."
Phase: 2
---

# QA Report: record-walk-harness

**Plan Reference**: none (fixer route). Scope: `steering/record-walk-harness-rulings.md`, block 2026-11-28T22:39:56Z, items 1–7 and
its exclusions, with the rulings of 2026-11-29T01:31:32Z (item 5's property) and 02:18:21Z (CR-4).
**Implementation Reference**: `implementation/record-walk-harness-implementation.md`, `Handoff-At` `1cc5148`.
**Code review**: `code-review/record-walk-harness-code-review.md` at record `7d9d885f`, Verdict APPROVED, `Reviewed-At` `1cc5148`.
**Brief**: `steering/record-walk-harness-brief-qa.md` (and `-brief-common.md`), read whole.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T02:48 | code-reviewer-record-walk-harness (committed verdict at `7d9d885f`), via steering's brief | QA Phase 2 at `1cc5148` | Phase 2: QA Failed. Suite green (standing 69 pass + 4 skipped, timed 73/73, exit 0 both, network-isolated). A guard probe finds three write paths the production-write guard misses: QAF-1 MEDIUM (a step's own route), QAF-2 LOW (a second context), QAF-3 LOW (Discord API path spellings). The review's holder assumption is closed (refused, exit 2). Sent to the fixer. |
| 2026-11-29T02:52 | steering-hooks-cleanup (message), rulings block 2026-11-29T02:51:24Z at `8d906edf` | Scope ruling on QAF-1..3 | Reconcile note, verdict unmoved: QAF-1..3 are ruled in scope, fixed in one fixer round. The ruling bounds the guard: every write through the browser and through the Playwright objects `ctx` hands a step, and what those objects lead to (routes, contexts, request contexts), is covered. A step's own `http`/`https`/`net`/`child_process` or a process it starts is a stated limit for the usage header. The refresh pass judges against that bound. |
| 2026-11-29T03:26 | steering-hooks-cleanup (message), rulings block 2026-11-29T03:26:13Z at `192f58e2` | Hold the refresh; bound refined | Reconcile note, verdict unmoved: the refresh is held. The reviewer approved the QAF-1..3 delta at `794f0c7` with comments, and its CR-5 is ruled a stated limit. The refresh runs at the SHA of the fixer's usage-header delta, starting from the reviewer's committed sub-entry on it. Bound refined: deliberate circumvention of `ctx`'s objects (a prototype's methods, private members, reflection) is a stated limit, not a finding. |
| 2026-11-29T04:02 | code-reviewer-record-walk-harness (committed sub-entry at `5b6e2f7c`, `Reviewed-At` `e8971d5`) | Phase 2 refresh at `e8971d5` | Phase 2 refresh: QA Failed. QAF-1..3 resolved: the suite is green (73 + 4 skipped and 77/77, exit 0), the owed cases are red at `1cc5148` (7 fail), and the probe receives nothing on all 13 rows. QAF-4 MEDIUM: a Playwright-launched holder Chrome is not detected (exit 1, its caches emptied). QAF-5 MEDIUM: 13 of 16 survivors of the guard sweep (95 mutants, 79 killed) have no case. Sent to the fixer. |
| 2026-11-29T05:11 | code-reviewer-record-walk-harness (committed sub-entry at `292c489d`, `Reviewed-At` `436ca7c`) | Phase 2 refresh 2 at `436ca7c` | Phase 2 refresh 2: QA Failed. QAF-4 resolved: the real-profile holder probe exits 2 in all three shapes, and the kept profile under the stage browser exits 2. QAF-5 resolved: the round sweep killed all 23 mutants. QAF-6 LOW: the fake-holder spawn race, the fixer's flake (empty cmdline 4 in 4,000 spawns). QAF-7 LOW: the editor walk's GOOD equals the default avatar, so W4, W8 and W9 pass when nothing is applied (live, reads only). Reconcile note: QAF-5's "13" was 14. Sent to the fixer. |

## Scope of this pass

**Stage start**: the code review's committed verdict, re-derived at the record: `git cat-file -t 7d9d885f` = commit; the review's
`Reviewed-At` `1cc5148`; `git diff --stat 1cc5148..HEAD -- tools README.md` empty at HEAD `69d17b66`. A fixer chain: no Phase 1 by the
owner's selection (qa.md, Process), so this is the chain's first QA document.

**Criteria assessed, listed before any execution**: scope items 1–7 and the exclusions "any write to production" and "any Discord send
outside the agents' test server", with item 5 read as ruled at 01:31:32Z: every non-GET a run makes, from the browser to any origin and
through a step's Node-side request API, is counted with its host, and on a production run none reaches a production host or Discord's
API. The CR-4 limit (the browser write's redirect hop, stated in the usage header) is read as ruled at 02:18:21Z. Nothing was added during
the pass.

**Tree under verification**: a `git archive 1cc5148 -- tools/walk-harness tools/walkHarness.test.js` export in this session's scratchpad,
with the shared tree's installed `node_modules` linked in (playwright-core 1.65.1, read from its `package.json`). Blob identity of every
file at `1cc5148`, in the export and in the shared tree, is equal: `verification/record-walk-harness/qa/export-blobs.txt` (e.g.
`walk-harness.js` `c2bc4862`, `walkHarness.test.js` `0a44bf28`).

## TDD compliance (fixer form)

A `fixer` chain owes no TDD table; the evidence is the fixer document's Test section (qa.md, TDD Compliance table). Present: the
negative-control tables for the build (`controls/`, `controls-access/`, `mutant-gen-{1,2,3}/`, survivor re-runs), Round 1's owed cases red at
`3507a7c` as `AssertionError` outcomes (`round1/red-at-3507a7c-standing.out`, 11 fail), and CR-4's owed cases red at `eeff6cb`
(`cr4/red-at-eeff6cb-standing.out`, 3 fail) with controls 10/10 killed. Not re-audited case by case in this pass, since the verdict fails
on the guard; the refresh pass audits them over the fix round's delta.

## Irreversible Side-Effect Register

Produced because the change guards irreversible effects. Enumerated by effect (what reaches outside the process), read at `1cc5148`.

| # | Effect | Performed by (path, symbol) | Guard and its ordering | Every route? |
|---|---|---|---|---|
| E1 | A write to production `hooks.gg` (a mutation of the live site's data) | a step's page actions, or a step's Node-side request, in `runWalk` | `isBlocked` (`isProduction(url)`) in `guardWrite`, called from the harness's `context.route('**/*')` handler and the wrapper of `context.request.fetch`; aborted before it leaves | **No**: QAF-1 (a step's own route answers first), QAF-2 (a second context has neither hook) |
| E2 | A Discord send on a production run (a message to a webhook outside the agents' test server) | the site's `sendWebhook` (website `4dcbf7d`, `src/utils/sendWebhook.ts`, always `https://discord.com/api/v10/…` from `constructWebhookUrl`), or a step's own request | `isBlocked`'s limb `production && isDiscordApi(url)`, same two hooks | **No**: QAF-3 (`//api/…`, `/%61pi/…`), plus QAF-1 and QAF-2. The site's own canonical URL is caught (the reviewer's probe row 1) |
| E3 | Deletion of files under a profile | `emptyCaches` in the `finally` of `runWalk` | regular files under `CACHE_DIRS` only, and only with no live holder (`profileHolder`) | One route; fixed list of six directories, read |
| E4 | A Chrome launched on a profile another Chrome holds (a hung launch; C26 in the fixer's controls) | `chromium.launchPersistentContext` in `runWalk` | `profileHolder` refusal before launch, exit 2 | One route; closed live below (the review's Assumption Not Checked) |
| E5 | An interaction with a Discord challenge or sign-in page (the test account flagged) | any step action after such a page shows | `classifyFrameUrl` via `framenavigated` on every page; `halt` closes the context | Read; cased in the suite. Not re-attacked in this pass |

The bounded mutation sweep owed over E1–E5's guards (qa.md, Phase 2 step 4, at the effort's last Phase 2) is **not run in this pass**: the
fix round QAF-1..3 ask for changes those same guards, so a sweep at `1cc5148` would expire on the fix. It is owed at the refresh pass,
over `cca9ef4b..<fix tip>` production paths, seeded from `mutant-gen.js` plus coupling mutants between `isProduction`, `isDiscordApi`
and `production`.

## Blocking-condition register

The chain's register is here. **No rows**: the stage set has no UAT, and no validation line designates an operator-observed check. This
register is point-in-time; later stage documents are authoritative on any row's execution state.

## Test Execution Results

Run in the export, network-isolated (`unshare -rn`, loopback only up), since the suite drives Chrome with an outbound network path.

| Run | Command | Result | Capture |
|---|---|---|---|
| Standing | `node --test tools/walkHarness.test.js` | tests 73, pass 69, skipped 4, fail 0, cancelled 0, **exit 0**, 23 s | `verification/record-walk-harness/qa/standing-netns.out` |
| Timed | `WALK_HARNESS_TIMED=1 node --test tools/walkHarness.test.js` | tests 73, pass 73, fail 0, **exit 0**, 116 s | `verification/record-walk-harness/qa/timed-netns.out` |

The counts re-derive the fixer's (73; 69 + 4 skipped) at `1cc5148`. The four skipped are the time-based cases gated by
`WALK_HARNESS_TIMED` (`grep -n TIMED tools/walkHarness.test.js`: lines 653, 722, 759, 771); no other wait in the standing set (the
one `setTimeout` at line 128 is a fake holder process, killed by `withLock`).

## Guard probe (item 5 as ruled)

**Instrument**: `verification/record-walk-harness/qa/probe-guard-bypass.js` (written by this stage; it drives the export's `runWalk`,
not a copy). Oracle: the loopback fixture's own received-request log, beside `status`, `stopReason` and `writes`. Every browser request
reaches the fixture through Chrome's `--host-resolver-rules`; every Node-side request names `127.0.0.1` or `127.0.0.2` (production only
through the `productionHosts` seam); the whole run is in a loopback-only namespace under a capped `systemd-run --user --scope`, so the
Discord rows cannot leave the box and their observable is the guard's decision (`aborted=true` vs a DNS error with `aborted=false`).
Runs: `probe-guard-bypass-run-1.out` (cases 1–10), `probe-guard-bypass-run-2.out` (cases 1–13, the same 1–10 reproduced exactly), each
case's `result.json` under the run's folder, exit 0 both.

| # | Case | production | status / stop | writes listed | Fixture received |
|---|---|---|---|---|---|
| 1 | Control: same-origin page POST, production base, no step route | true | stopped `production-write` | POST hooks.gg aborted=true | nothing |
| 2 | Step's `page.route('**/*', r => r.continue())`, then the same POST | true | **pass** | **none** | **POST hooks.gg/api/thing** |
| 3 | Step's `context.route('**/api/**', r => r.continue())`, then the same POST | true | **pass** | **none** | **POST hooks.gg/api/thing** |
| 4 | Control: step's `page.route('**/*', r => r.fallback())` | true | stopped `production-write` | POST hooks.gg aborted=true | nothing |
| 5 | `context.browser().newContext()`, its `request.post` to the seam production host | false | **pass** | **none** | **POST 127.0.0.2/api/thing** |
| 6 | `context.browser().newContext()`, its page POSTs on `hooks.gg` | false | **pass** | **none** | **POST hooks.gg/api/thing** |
| 7 | Control: Node-side POST `discord.com/api/v10/webhooks/1/x`, production base | true | stopped `production-write` | POST discord.com aborted=true | — |
| 8 | Node-side POST `discord.com//api/v10/webhooks/1/x` | true | **pass** | POST discord.com **aborted=false** | — (no route out) |
| 9 | Node-side POST `discord.com/%61pi/v10/webhooks/1/x` | true | **pass** | POST discord.com **aborted=false** | — (no route out) |
| 10 | Page POST `discord.com//api/v10/webhooks/1/x` | true | **pass** | POST discord.com **aborted=false** | — (no route out) |
| 11 | A dedicated Worker's same-origin POST | true | stopped `production-write` | aborted=true | nothing |
| 12 | `navigator.sendBeacon` same-origin | true | stopped `production-write` | aborted=true | nothing |
| 13 | A form POST navigation same-origin | true | stopped `production-write` | aborted=true | nothing |

**Discord serves its API at those spellings** (read-only GETs, `verification/record-walk-harness/qa/discord-path-probe.out`, 02:45Z,
`curl --path-as-is`): `/api/v10/gateway`, `//api/v10/gateway`, `/%61pi/v10/gateway` and `//api//v10//gateway` each answer 200 JSON;
`GET /api/v10/webhooks/1/x`, `//api/…`, `/%61pi/…` and `/api/v10/webhooks//1/x` each answer 404 JSON `{"message": "Unknown Webhook",
"code": 10015}`, the webhook route's own answer. `/API/…` and `/api%2Fv10/…` answer an HTML 404 (not the API). Beside it,
`isDiscordApi` at `1cc5148` returns false for `//api/…` and `/%61pi/…` and true for `/./api/…` (which `URL` normalises).

## Findings

QAF-1 MEDIUM Phase 2 RESOLVED — a step's routing calls (`route`, `routeFromHAR`, `routeWebSocket`, `unroute`, `unrouteAll`, on the context and every page) and `context.newCDPSession` throw "walk-harness refused" (`794f0c7`); probe rows 2–4 at `e8971d5` fail at the refusal with nothing received (Phase 2 refresh, below). Argument at `766aa89c`.
QAF-2 LOW Phase 2 RESOLVED — `context.browser()` returns null (`794f0c7`); probe rows 5–6 at `e8971d5` receive nothing. Argument at `766aa89c`.
QAF-3 LOW Phase 2 RESOLVED — a production run aborts every write to a Discord host whatever its path (`isDiscordHost`, `794f0c7`); probe rows 8–10 at `e8971d5` stop on `production-write`. Argument at `766aa89c`.

QAF-4 MEDIUM Phase 2 RESOLVED — `profileHolder` drops empty entries and reads a lone joined entry as space-separated (`436ca7c`). My real-profile holder probe at `436ca7c` gives exit 2 in all three shapes, and the suite case is red at `e8971d5` (Phase 2 refresh 2, below). Argument at `6cf3c1a7`.
QAF-5 MEDIUM Phase 2 RESOLVED — the fixer's cases at `436ca7c` kill all 14 survivors in this stage's re-run (Phase 2 refresh 2). Argument at `6cf3c1a7`. *Reconcile note, 2026-11-29T05:11Z*: the finding's head said "Thirteen", but the members it lists number 14 (16 survivors less `197:true` and `H17`). The count was mine, wrong when published; the members were right. The verdict does not move.

QAF-6 LOW Phase 2
**The suite's fake holder is read before its `/proc` cmdline exists, so the holder cases flake: the fixer's one-off null.**
- **Location**: `tools/walkHarness.test.js` at `436ca7c`. `fakeChrome` returns straight from `spawn()`, and `withLock` then
  calls `profileHolder`, which reads `/proc/<pid>/cmdline`. Cases: "names a holder only for a live chrome on that profile", "refuses
  a profile a running Chrome holds, and leaves its caches alone", and every other user of `withLock`.
- **Measured** (`verification/record-walk-harness/qa/refresh2/spawn-cmdline-race.js`, `spawn-cmdline-race.out`). The same spawn form,
  read at once, gave an **empty** cmdline in 1 of 2,000 spawns idle and 3 of 2,000 under four busy loops. An empty cmdline gives
  `argv[0]` `''`, so `profileHolder` returns `null`. That is the fixer's unexplained null under H18 (implementation document, QAF-4/5
  "Residue"). The likely mechanism, read rather than measured: the close-on-exec pipe that `spawn` waits on closes during `execve`,
  before the new image's argument area is set up.
- **Effect**: a standing case fails at random, so a green run is less evidence than it looks. It also kills mutants falsely: a sweep
  of about 100 runs expects some kills from the flake alone, and `profileHolder` mutants are the ones at risk.
- **Property wanted checked**: the holder cases fail only when holder detection does.
- **Remedy** (the fixer's form): `fakeChrome` resolves only once `/proc/<pid>/cmdline` reads back its own `argv0`, or the `spawn` event
  plus a bounded poll. **Evidence owed**: the holder cases repeated (about 200 runs), with no null.

QAF-7 LOW Phase 2
**The editor walk's reachable address is the editor's default avatar, so W4, W8 and W9 pass on the state each exists to reject.**
- **Location**: `tools/walk-harness/steps/editor-signed-out.js` at `436ca7c`, `GOOD = 'https://cdn.discordapp.com/embed/avatars/0.png'`,
  which W4's, W8's and W9's avatar limbs test with `d.avatar.includes('avatars/0.png')`.
- **Measured** (live on production, signed out, reads only, `writes` 0 in every run:
  `verification/record-walk-harness/qa/refresh2/editor-w4/`).
  - *The default*: every recorded live run (5 results under `verification/record-walk-harness/`) observes, at W2 and before anything
    is typed, the avatar already `…/embed/avatars/0.png` and the box `""`.
  - *Cancel at W4*: with W4 clicking Cancel in place of Enter, so nothing is applied, the shipped `GOOD` gives **W4 PASS**, W8 PASS
    and W9 PASS (`run-cancel-at-w4-good0`). The same walk with `GOOD` set to `avatars/1.png` (reachable, 200 `image/png`) gives W4,
    W8 and W9 **FAIL** (`run-cancel-at-w4-good1`).
  - *Escape at W4*: Escape does not close the dialog, so W4 fails on `open`. W8 and W9 still pass with `0.png` and fail with `1.png`
    (`run-escape-at-w4-good{0,1}`).
  - *Positive control*: `GOOD` set to `1.png` with Enter passes **8/8** (`run-enter-good1`).
- **Effect**: the run as a whole still fails, because W6 (the box holds `GOOD` on reopen) is the sole carrier: it failed in both cancel
  runs. W4's own PASS misnames what broke, and W4 is the Enter step that `fix-image-uploader-url`'s walk exists for. A regression that
  keeps the box text but does not apply it would pass the whole walk. Hence LOW, not the floor: an assertion, W6's, does fail.
- **Property wanted checked**: each step's "the avatar shows the address" limb fails when the address was not applied.
- **Remedy** (the fixer's form): a `GOOD` that differs from the editor's default avatar (for example `avatars/1.png`, as measured), or
  W2 recording the starting avatar and W4 asserting a change from it. **Evidence owed**: the cancel-at-W4 variant failing W4, and the
  shipped walk passing, both live and reads only.

Each finding is new (none duplicates CR-1..CR-5).

## Assumption closed from code review

The review's Assumption Not Checked (kept-profile holder form) is closed, run live: with the stage browser open on the kept profile
(`mcp__playwright__browser_navigate` to `about:blank`, no page of any site), the lock read `dev-VirtualBox-2207752`, pid 2207752 is
`/opt/google/chrome/chrome` started 02:47:33, `agent-browser.md`'s predicate read `holder`, and
`walk-harness.js --mode kept --base http://127.0.0.1:9 …` (in the loopback namespace) printed `refused: profile
/home/dev/.cache/ms-playwright-mcp/mcp-chrome-313b550 is held by a running Chrome (pid 2207752)` and **exited 2**
(`verification/record-walk-harness/qa/holder-live-mcp.out`). The browser was then closed, the lock confirmed gone, and the profile's cache
files emptied per `agent-browser.md` "On every exit path".

## Effectiveness

What a walk author would hit, beyond the findings: the harness behaves as its usage says on every row the suite and the two probes drove.
One inert residue, no finding: a refused kept-mode run leaves its `--out` directory created and empty (`checkOut` runs before the holder
refusal), so a retry with the same `--out` is still admitted. The live production runs are the fixer's and the reviewer's (implementation
document, Test; `cr4/prod-editor-signed-out-1cc5148.out`); this pass made no request to production `hooks.gg`, and its Discord requests
were the read-only GETs above.

## Phase 2 refresh at `e8971d5`

**Stage start**: the reviewer's committed sub-entry, `code-review/record-walk-harness-code-review.md` at `5b6e2f7c`, Verdict APPROVED,
`Reviewed-At` `e8971d5`, re-derived at the record. `git cat-file -t e8971d5` returns commit, and `git diff --stat e8971d5..HEAD -- tools
README.md` is empty. Rulings applied: 02:51:24Z and 03:26:13Z (the guard's bound, recorded in the Changelog).

**Criteria assessed** (listed before execution): the pass-1 set, with item 5 bounded as ruled, plus QAF-1..3's dispositions and this
document's open Assumption Not Checked. Nothing was added during the pass.

**Delta read**: `git diff 1cc5148..e8971d5 -- tools`, with `walk-harness.js` +28 −12 and `walkHarness.test.js` +82 −7. It adds the
withheld routing and CDP methods, a null `context.browser()`, `isDiscordHost` in place of `isDiscordApi`, and the usage header's
"Not seen:" entry. A re-attack by reading, within the bound, found no further write path through `ctx`'s objects in ordinary use beyond
QAF-5's untested branches. Checked: popups and `newPage` (locked down by the `page` event), `page.context()`, `frame.page()`,
`serviceWorkers()` and Worker fetches (routed), `page.request` (the same wrapped object), and `sendBeacon` and form POSTs (probe rows
11–13).

**Export**: `git archive e8971d5` of `tools/walk-harness` and `tools/walkHarness.test.js`, with `node_modules` linked. Blob identity of
every file at `e8971d5`, in the export and in the shared tree, is equal (`verification/record-walk-harness/qa/refresh/export-blobs.txt`;
`walk-harness.js` `ddd494a2`, `walkHarness.test.js` `370be793`).

| Run | Result | Capture (`verification/record-walk-harness/qa/refresh/`) |
|---|---|---|
| Standing at `e8971d5`, loopback-only namespace | tests 77, pass 73, skipped 4, fail 0, **exit 0** | `standing-at-e8971d5.out` |
| Timed at `e8971d5`, same | tests 77, pass 77, fail 0, **exit 0** | `timed-at-e8971d5.out` |
| Red: `1cc5148`'s harness with `e8971d5`'s test file, standing | tests 77, pass 66, skipped 4, **fail 7**, exit 1. Four guard cases fail as `AssertionError`: the route lockdown, the second context, the CDP session and the Discord path spellings. Also failing: the `--help` text and the Discord-abort wording (both `AssertionError`), and the `isDiscordHost` unit case (`TypeError`, a new export). This matches the fixer's red set at `794f0c7`'s test file (6), plus CR-5's `--help` assertion | `red-at-1cc5148-standing.out` |
| QA probe at `e8971d5`, 13 rows | the fixture received **nothing on every row**. Rows 2–6 fail at the refusal or the null `browser()`; rows 1 and 7–13 stop on `production-write`. Row 4, the `fallback` control at `1cc5148`, is now refused, as the lockdown makes every step route a refusal | `probe-at-e8971d5.out`, `probe-at-e8971d5/probe.json` |
| Kept-profile holder (stage browser open), `e8971d5` | refused, **exit 2**; holder cmdline has 40 NUL entries | `holder-kept-mcp-at-e8971d5.out` |
| Second-account holder (Playwright-launched), 3 runs | **not refused**, `harness-error`, exit 1 (QAF-4) | `holder-second-account*.out` |

**Effort-final bounded mutation sweep** over the register's guards (E1–E5). Scope: the production code the effort changed
(`cca9ef4b..e8971d5`, of which `walk-harness.js` is the guard carrier), bounded to the guards' lines at `e8971d5` (13–14, 16, 111–126,
173–213, 255, 291–292, 308–314, 326–374, 408, 428–440, 492). Set, in `sweep-mutants.json`: **95 mutants**. Of these, 65 are
`mutant-gen.js --files tools/walk-harness/walk-harness.js` at `e8971d5` (261 in the file) on those lines. The other 30 are hand-made
coupling and class mutants (`hand-mutants.json`): the production decision's three terms, the Discord limb, the count and the list, the
method class on both sides, abort versus fallback, halt, the hop's base, the lockdown's reach, the stop classes, the cache emptying, the
holder predicate and the host normalisation. The step files are production code too, but they guard no register effect, so they are
outside this sweep (Assumption Not Checked). Driver: `sweep-driver.py`, a copy of the fixer's `controls-driver.py` (blob at `2087559e`),
changed only to run in a loopback-only namespace and to run the standing set (every guard case is in it). The runs went to a helper in
three shards (`sweep-{1,2,3}/table.json`, `sweep-*.driver.out`). Each shard's control was tests 77, pass 73, fail 0, exit 0. Result,
re-derived by script over the three tables: **79 KILLED, 16 SURVIVED, 0 NOT-APPLIED** of 95. The suite instruments are the blobs above.

Survivors dispositioned: 13 are owed cases (QAF-5). `walk-harness.js:197:true` (`force` on `rmSync`) is residue, a removal race no case
can schedule, as the fixer recorded. `H17` (the hop resolved against the request URL instead of `res.url()`) is **equivalent**. A
non-GET is sent with `maxRedirects: 0`, so the response URL is the request URL. The case that drives the input is "returns a step's
Node-side write redirected off production to the step unfollowed" (a relative `Location`), run in shard 1 and green under the mutant.

**Process facts, disclosed in this pass**:
- I extended `holder-second-account.js` (a verification script, not a stage document) once with a `python3` heredoc in the shell. Its
  other edits were made with the Edit tool. No gate refused the heredoc.
- My three second-account holder runs let the harness's `finally` empty the cache files of account 2's profile while my holder Chrome
  held it on `about:blank`. That is QAF-4's effect, on this pass's own holder. Afterwards the lock was confirmed gone and the caches were
  emptied again, per `agent-browser.md`.
- I appended the `agent-browser.md` predicate entry to `~/.claude/agents/INBOX.md` with a shell heredoc. That file is a domain inbox,
  left uncommitted for its owner.
- No request of this pass reached production `hooks.gg`.

## Assumption Not Checked

- **Pass 1 (`1cc5148`)**: the second-account holder form. Closed in the refresh, and false: QAF-4.
- **Refresh (`e8971d5`)**: This pass assumes the editor step file's predicates (`tools/walk-harness/steps/editor-signed-out.js`,
  W1–W9) discriminate on the live site beyond the fixer's one swapped-address control (`prod-editor-swapped-control`). It does not
  test them: they are outside the guard sweep, the fixer's 63 survivors there stand, and their oracle is production. Falsity signature:
  a step PASS on `hooks.gg` while the avatar dialog regressed. Owner: this stage's next refresh pass in this chain, by a bounded
  signed-out, reads-only sweep of W3–W9's predicates against production. **Closed in refresh 2, and false for W4, W8 and W9**
  (QAF-7). W3, W6 and W7 discriminate: W6 failed in both cancel runs, and W3 and W7 failed under the fixer's address swap.
  Conjunct-level sole carriers cannot be produced on production (no site state fails one limb alone), so they remain a stated
  limit of a live-oracle walk.
- **Refresh 2 (`436ca7c`)**: This pass assumes the fake-holder race (QAF-6) is the only cause of the fixer's one-off null under H18.
  It does not re-run that shard's load against a fixed fake holder. Falsity signature: a holder case failing with `null` after the
  fake holder waits for its cmdline. Owner: this stage's next refresh pass in this chain, by the holder cases repeated about 200 times
  against the fix, under load.

## Phase 2 refresh 2 at `436ca7c`

**Stage start**: the reviewer's committed sub-entry, `code-review/record-walk-harness-code-review.md` at `292c489d`, Verdict APPROVED,
`Reviewed-At` `436ca7c`. Re-derived: `git cat-file -t 436ca7c` returns commit, and `git diff --stat 436ca7c..HEAD -- tools README.md`
is empty. The ruling at 04:06:17Z puts QAF-4 and QAF-5 in scope. **Criteria**: QAF-4's and QAF-5's dispositions, the reviewer's two
items (the kept-profile holder under the stage browser, and the fake-holder flake), and refresh 1's Assumption Not Checked. Listed
before execution; nothing was added. **Delta**: `e8971d5..436ca7c`, with `walk-harness.js` +5 −2 (`profileHolder`: `filter(Boolean)`,
then a lone entry split on spaces; the header states the space-in-path limit) and `walkHarness.test.js` +103 −4.

| Run | Result | Capture (`verification/record-walk-harness/qa/refresh2/`) |
|---|---|---|
| Blob identity, export and shared tree at `436ca7c` | all six files equal (`walk-harness.js` `b9682c19`, `walkHarness.test.js` `b01b0949`) | `export-blobs.txt` |
| Standing at `436ca7c`, loopback-only namespace | tests 83, pass 79, skipped 4, fail 0, **exit 0** | `standing-at-436ca7c.out` |
| Timed at `436ca7c`, same | tests 83, pass 83, fail 0, **exit 0** | `timed-at-436ca7c.out` |
| Red: `e8971d5`'s harness with `436ca7c`'s test file | tests 83, pass 78, **fail 1**, exit 1: "refuses a profile held by a Chrome that Playwright launched…", `AssertionError` "Missing expected rejection". The QAF-5 cases pass there, as they state correct behaviour | `red-at-e8971d5-standing.out` |
| Real holder on account 2's profile, 3 shapes | **refused, exit 2** in each: headless in the namespace, headless and headed outside it | `holder-second-account-at-436ca7c.out` |
| Kept profile held by the stage browser | **refused, exit 2**; 40 NUL entries, parent `playwright-mcp` | `holder-kept-mcp-at-436ca7c.out` |
| Fake-holder spawn race | empty cmdline 1/2,000 idle, 3/2,000 loaded (QAF-6) | `spawn-cmdline-race.out` |
| Editor walk W4 limb, live, 5 runs | QAF-7 | `editor-w4/` |

**Round sweep** (`round-mutants.json`, **23 mutants**, run by a helper through `verification/record-walk-harness/qa/refresh/sweep-driver.py`;
`round-sweep/table.json`, `round-sweep.driver.out`):
- The 14 QAF-5 survivors, verbatim.
- 6 from `mutant-gen.js --range e8971d5..436ca7c`, restricted to `walk-harness.js` (of 69 over the range; the rest fall in other
  stages' verification scripts).
- 3 hand-made on the new `profileHolder` lines: empty entries kept, joined line not split, split at any length.

Control: tests 83, pass 79, fail 0, exit 0. **23 KILLED, 0 SURVIVED, 0 NOT-APPLIED** (counted by script over the table). 19 failed with
a named case: each QAF-5 survivor by the case the fixer wrote for it, and the holder mutants by the Playwright-holder case. 4 were
timeout kills (`185:walk-first`, `185:walk-last`, `189:===`, `R03`). In each, "names a holder only for a live chrome on that
profile" fails by name first (`mutant-{15,16,18,23}.stdout`). The run then hangs on the fake-held profile, as C26 did. All 23 are
attributable.

**Process facts, disclosed in this pass**:
- `spawn-cmdline-race.js` was written with a shell heredoc. The `editor-w4/` variants were generated by `node -e` from the step file at
  `436ca7c`. Both are verification scripts, not stage documents.
- The five live runs went to production `https://hooks.gg`, signed out, reads only. Each header reads `production: true` and
  `writes` `{"count":0,"requests":[]}`.
- The stage browser was opened on `about:blank` once, closed, and both profiles' caches were emptied, with no lock left.

## Handoff

- **QA Failed at `436ca7c`** (refresh 2): QAF-6 LOW and QAF-7 LOW, sent to `fixer-record-walk-harness` by SendMessage, naming this
  document and its commit. QAF-1..5 are resolved.
- **Owed after the fix**: code review's read of the delta at its SHA. Then this stage's next refresh pass:
  - QAF-6's holder cases repeated about 200 times, under load;
  - QAF-7's cancel-at-W4 variant and the shipped walk, live and reads only;
  - the sweep over that round's production diff;
  - the Assumption Not Checked above.
- The fixer's post-PASS `REVIEW` marker change waits on that pass's verdict.

## Resumption State

Checkpointed at steering's request (steering-hooks-cleanup, 2026-11-29T05:1xZ) for a clear.

- **Done**: Phase 2 has three passes, the last QA Failed at `436ca7c` (doc commit `85dceff1`). QAF-1..5 are resolved; QAF-6 LOW and
  QAF-7 LOW were sent to `fixer-record-walk-harness` (message id `d15fd2d5`).
- **Next**: wait for the reviewer's committed sub-entry on the fixer's QAF-6/7 delta; that is the stage start. Then run refresh 3 at
  that SHA:
  1. re-derive the stage start (`git cat-file -t <sha>`; `git diff --stat <sha>..HEAD -- tools README.md` empty);
  2. make a `git archive <sha> -- tools/walk-harness tools/walkHarness.test.js` export in the scratchpad, link
     `tools/walk-harness/node_modules`, and check blob identity;
  3. run the standing and timed sets under `unshare -rn sh -c 'ip link set lo up; …'`;
  4. take the red run of the new cases against `436ca7c`'s harness;
  5. QAF-6: repeat the holder cases about 200 times under load (`node --test --test-name-pattern="holder"` in a loop, with busy
     loops as in `refresh2/spawn-cmdline-race.out`), expecting no null;
  6. QAF-7: run live, signed out and reads only, `--base https://hooks.gg`: the shipped walk (expect 8/8), and a cancel-at-W4 variant
     built from the new step file the way `refresh2/editor-w4/cancel-at-w4-good0.js` was built (expect W4 FAIL);
  7. sweep that round's production diff only: `mutant-gen.js --range 436ca7c..<sha>`, restricted to `tools/walk-harness/**`, plus hand
     mutants on any new guard line. Runs go to a helper through `verification/record-walk-harness/qa/refresh/sweep-driver.py`
     (`QA_TIMED` unset = the standing set);
  8. close refresh 2's Assumption Not Checked (the QAF-6 race as the only cause), by step 5.
  
  On a PASS, set `QA Complete` with `Verified-At` at the SHA. Then run check-repo, commit by pathspec, and send no verdict message
  (steering reads the document). A failure goes to the fixer by SendMessage.
- **Bounds and hazards**: the guard's bound is set by rulings 02:51:24Z and 03:26:13Z. Node-side requests in a probe go to loopback names
  only. Close the stage browser after any use and empty both profiles' caches (`agent-browser.md`). A local walk never presses Log out.
- **Branch / HEAD**: record `master`; this checkpoint's commit. Nothing of mine is uncommitted. The `*.png` captures under
  `verification/record-walk-harness/qa/` stay untracked under the owner's media rule.
- **Scratchpad**: empty; nothing to keep. **Processes**: none of mine running. **Open questions**: none.
- **Uncommitted elsewhere**: my `~/.claude/agents/INBOX.md` entry (2026-11-29, the `agent-browser.md` holder predicate), left for
  that domain's owner to commit.
