---
ID: n/a
Origin: record-walk-harness
UUID: 58985337
Verified-At: "1cc5148 — repos=agent-output; the tools/ tree at 1cc5148, unchanged at record HEAD 69d17b66 (git diff --stat 1cc5148..HEAD -- tools README.md empty)"
Status: QA Failed
Status-Detail: "Phase 2 at 1cc5148: QAF-1 MEDIUM, QAF-2 LOW, QAF-3 LOW on the production-write guard, sent to fixer-record-walk-harness. Owed after the fix round: code review's read of the delta, then this stage's refresh pass with the effort-final guard sweep."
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

QAF-1 MEDIUM Phase 2
**The production-write guard is silently off for every request a step's own route handler answers.**
- **Location**: `tools/walk-harness/walk-harness.js` at `1cc5148`, `runWalk`: the guard is one `context.route('**/*')` handler,
  registered before any step runs; `ctx` hands the step `page` and `context`, whose `route` the step may call.
- **Mechanism**: Playwright runs page routes before context routes, and later-registered context routes before earlier ones; a handler
  that ends in `route.continue()` (or `fulfill`, or `route.fetch()`) never reaches the harness's handler. Measured: probe rows 2 and 3 —
  production run, the POST reached the fixture, `writes` empty, `status: pass`; row 4 (`fallback`) and row 1 are the controls.
- **Class**: any step that installs a route over a URL a write goes to — an ordinary Playwright pattern (observing, stubbing or
  slowing requests) — on any run. The result then reads `production: true`, `writes.count: 0`, the shape of a read-only run, and the
  usage header's "Not seen:" does not name it. Neither first step file installs a route (`grep -c "route\|browser()"` = 0 in each), so no
  shipped walk is affected today.
- **Property wanted checked**: on a production run, no non-GET reaches a production host whatever routes a step installs, and every
  non-GET a step's route lets through is counted.
- **Remedy** (the form is the fixer's): eliminate the class — for example, wrap `page.route`/`context.route`/`routeFromHAR` on every
  page and the context so a step's handler's `continue`/`fulfill`/`fetch` passes through `guardWrite`, or refuse route installation by
  a step outright; a usage-header limit alone leaves the guard off under an ordinary pattern. **Case owed**: probe rows 2 and 3 as suite
  cases, red at `1cc5148` as assertion outcomes (fixture received the POST), with row 4 as the control.

QAF-2 LOW Phase 2
**A second browser context a step opens from `context.browser()` has no write guard.**
- **Location**: `runWalk` at `1cc5148`: the route handler and the `fetch` wrapper are installed on the one `context`; in signed-out
  mode `context.browser()` returns the `Browser` (null in the persistent profile modes).
- **Measured**: probe row 5 (its `request.post` reached the seam production host `127.0.0.2`, uncounted) and row 6 (its page POST
  reached `hooks.gg`, uncounted), both `status: pass`.
- **Class**: any context or request context a step makes from the objects `ctx` hands it, other than the guarded one. The usage
  header names "a request a step makes outside Playwright"; this one is inside it, through `ctx`.
- **Property wanted checked**: every write reachable from `ctx` is counted and, on production, aborted.
- **Remedy** (the fixer's form): guard `browser.newContext`'s products the same way, or withhold the browser from `ctx`; at minimum,
  name it in "Not seen:". **Case owed**: row 5 as a suite case (loopback seam host only), red at `1cc5148`.

QAF-3 LOW Phase 2
**`isDiscordApi` misses Discord API paths Discord serves, so a production run lets those Discord writes through.**
- **Location**: `isDiscordApi` at `1cc5148`: `/^\/api(\/|$)/` over the raw `URL.pathname`.
- **Measured**: Discord answers its API, the webhook route included, at `//api/…` and `/%61pi/…` (curl reads above); the predicate
  returns false for both; probe rows 8–10 let the POST through on a production run (`aborted=false`, `status: pass`), row 7 the control.
- **Reach**: not the site's own send (`constructWebhookUrl` always builds `https://discord.com/api/v10/…`); a step's own Node-side or
  in-page request whose URL is concatenated with a doubled slash, a common slip. The ruling's property is "Discord's API", a class
  Discord's router defines, which a syntactic path test cannot enumerate.
- **Property wanted checked**: on a production run, no non-GET reaches a Discord host's API, however the path is spelled.
- **Remedy** (the fixer's form): decide by host alone — abort every non-GET to a Discord host on a production run — which removes
  the path spelling from the decision; or normalise (collapse slashes, percent-decode) before the test, which is a narrower fix and
  still enumerates. **Case owed**: rows 8 and 9 as unit cases on `isDiscordApi` or the guard, red at `1cc5148`.

Each finding is new (none duplicates CR-1..CR-4: CR-1/CR-2 are the first-URL and origin predicate, CR-4 a redirect hop).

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

## Assumption Not Checked

This pass assumes that the second-account profile (`/home/dev/.cache/ms-playwright-mcp/chrome-test-account-2`) is held, when another
session holds it, by a Chrome whose argv carries `--user-data-dir=<that path>` as one exact entry, as the kept profile's was; it does not
test this (no session held that profile during the pass). Falsity signature: a `--mode second-account` run started while another
session's Chrome is on that profile launches instead of refusing with exit 2, and hangs as C26 showed. Owner: this stage's refresh pass
after the fix round, by one second-account run with a Chrome held on that profile.

## Handoff

- **QA Failed at `1cc5148`**: QAF-1, QAF-2, QAF-3 sent to `fixer-record-walk-harness` by SendMessage, naming this document and its commit.
- **Owed after the fix**: code review's read of the fix delta at its SHA; then this stage's refresh pass: the fix's owed cases seen red at
  `1cc5148`, the probe re-run at the fix tip, the effort-final bounded mutation sweep over E1–E5's guards (above), the Assumption Not
  Checked above.
- The fixer's post-PASS `REVIEW` marker change waits on that refresh pass's verdict.
