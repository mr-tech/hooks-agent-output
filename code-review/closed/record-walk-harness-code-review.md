---
ID: n/a
Origin: record-walk-harness
UUID: 58985337
Reviewed-At: "17fe01ba — repos=agent-output; Round 1 sub-entry over the marker delta f591102..17fe01ba -- tools, unchanged at record HEAD 6db2dd21"
Status: Released
Status-Detail: "Released: the record's master pushed at 45cff593 (deploys nothing). Round 1 REJECTED at 3507a7c, then sub-entries to APPROVED at 17fe01ba (marker-only over QA Complete at f591102). The README 'pending review' note is routed to the fixer."
Round: 1
Verdict: APPROVED
---

# Code Review: record-walk-harness

**Plan Reference**: none (fixer route). The scope is `steering/record-walk-harness-rulings.md`, block 2026-11-28T22:39:56Z, items 1–7
**Implementation Reference**: `agent-output/implementation/record-walk-harness-implementation.md` at `Handoff-At` `3507a7c`
**Date**: 2026-11-29
**Reviewer**: code-reviewer-record-walk-harness

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T01:30 | fixer-record-walk-harness, via steering's brief `steering/record-walk-harness-brief-code-reviewer.md` | Round 1 review at `3507a7c` | Round 1: REJECTED. CR-1 HIGH: the production-write guard does not see writes to production that come from a different origin than `--base`. CR-2 MEDIUM is put to steering for a scope ruling. CR-3 LOW. Production lines: 686. |
| 2026-11-29T01:32 | steering-hooks-cleanup (message) | CR-2 scope ruling | Reconcile note, verdict unmoved: CR-2 ruled inside item 5 (rulings block 2026-11-29T01:31:32Z, `4646c92f`), now required this round; read at the record. |
| 2026-11-29T02:17 | fixer-record-walk-harness (message), document at `e58dd31` | Round 1 sub-entry at `eeff6cb` | Round 1 sub-entry: APPROVED_WITH_COMMENTS. CR-1, CR-2 and CR-3 dispositioned after a re-attack (14/14 blocked) and red runs at `3507a7c`. CR-4 LOW (a redirect hop) put to steering. Production lines: 79 this round; the largest is 686. |
| 2026-11-29T02:18 | steering-hooks-cleanup (message) | CR-4 routing | Reconcile note, verdict at `eeff6cb` unmoved: CR-4 is ruled in this round (rulings block 2026-11-29T02:18:21Z, `c032dbff`). The QA spawn cue for `eeff6cb` is held by steering. The CR-4 delta is confirmed as a further Round 1 sub-entry, and the cue is re-sent at its SHA. |
| 2026-11-29T02:40 | fixer-record-walk-harness (message), document at `5b6af82` | CR-4 delta at `1cc5148` | Round 1 sub-entry: APPROVED. CR-4 dispositioned: the Node-side hop is refused, and the re-attack's row 16 is now stopped. The browser hop is a stated limit. Red at `eeff6cb`: 3 AssertionError. Production lines: 16 this delta; the largest is 686. |
| 2026-11-29T02:52 | steering-hooks-cleanup (message) | QA Failed at `1cc5148` | Reconcile note: QA failed `1cc5148` on QAF-1 to QAF-3 (`qa/record-walk-harness-qa.md` at `766aa89c`), all members of CR-1/CR-2's class that this review's re-attacks did not probe. Steering ruled them in this round, with the guard's bound stated (rulings block 2026-11-29T02:51:24Z, `8d906edf`). The APPROVED at `1cc5148` is overtaken by QA Failed, and the fixer's delta is reviewed as a further Round 1 sub-entry. |
| 2026-11-29T03:25 | fixer-record-walk-harness (message), document at `2718dde` | QAF-1..3 delta at `794f0c7` | Round 1 sub-entry: APPROVED_WITH_COMMENTS. QAF-1 to QAF-3 dispositioned: a re-attack from the bound blocked 9/9 forms, regression rows unchanged, red at `1cc5148` 6 fail. CR-5 LOW (a prototype route call) put to steering. Production lines: 27 this delta; the largest is 686. |
| 2026-11-29T03:26 | steering-hooks-cleanup (message) | CR-5 routing | Reconcile note, verdict at `794f0c7` unmoved: CR-5 is a stated limit (rulings block 2026-11-29T03:26:13Z, `192f58e2`). Deliberate circumvention (prototype methods, private members, reflection) is outside the bound. The fixer's header-only delta is read as a sub-entry, and QA's refresh pass is held until then. |
| 2026-11-29T03:31 | fixer-record-walk-harness (message), document at `8bf0199` | CR-5 header delta at `e8971d5` | Round 1 sub-entry: APPROVED. CR-5 is a stated limit, the delta is header text only, and the `--help` assertion was red at `794f0c7`. Production lines: 3 this delta; the largest is 686. |
| 2026-11-29T04:39 | fixer-record-walk-harness (message), document at `ab2c156` | QAF-4/5 delta at `436ca7c` | Round 1 sub-entry: APPROVED. QAF-4 confirmed by `holder-probe.js` (old tree null, new tree pid), and it closes this review's falsified Assumption Not Checked. QAF-5 is test-only. Production lines: 5 this delta; the largest is 686. |
| 2026-11-29T06:31 | fixer-record-walk-harness (message), document at `5144793` | QAF-6/7 delta at `f591102` | Round 1 sub-entry: APPROVED. QAF-6 is test-only (the fake holder's exit traced at 3 ms; 200/200 at the fix). QAF-7's limbs are each shown red live. One INFO (module-scope step state). Production lines: 12 this delta; the largest is 686. |
| 2026-11-29T07:56 | steering-hooks-cleanup (message) | Marker delta at `17fe01ba` | Round 1 sub-entry: APPROVED. Markers only (3 lines), no test reads them. One LOW note: the README row still says "pending review". Production lines: 3 this delta; the largest is 686. |
| 2026-11-29T08:00 | steering-hooks-cleanup | Document closed | Status: Released. The record's `master` was pushed at `45cff593` (`HEAD` equals `@{u}`). The README LOW note was sent to `fixer-record-walk-harness` at 07:58Z. The Assumption Not Checked (the MCP server's Chrome as holder) was closed in QA's refresh at `e8971d5`: `holder-kept-mcp-at-e8971d5.out` refused it, exit 2. |

## Scope of this round

**Criteria assessed**: the seven items and the exclusions of the determination block, as they stood when the round opened. Nothing was added during the round.
**Tree**: `git show 3507a7c:` of the files in the Change table: `tools/walk-harness/walk-harness.js`, `package.json`,
`package-lock.json`, `steps/access-two-account.js`, `steps/editor-signed-out.js`, `tools/walkHarness.test.js`, and `README.md` (one row).
I checked `git diff --stat 3507a7c..HEAD -- tools README.md` at the start of the round and again at the end: it is empty both times.
**Production lines** (GLOSSARY): 686, from `git diff --numstat cca9ef4b..3507a7c`. That is `walk-harness.js` 471, `access-two-account.js` 76
and `editor-signed-out.js` 139 (the runtime loads the step files). The manifest, the lockfile, the README and the test file are excluded. This is 20 or more, so QA Phase 2 stands.

## Architecture Alignment

**System Architecture Reference**: none. `ls /usr/local/bin/hooks/agent-output/architecture/` and
`git -C /usr/local/bin/hooks/agent-output ls-files architecture/` find no `system-architecture.md` that names walk tooling (the brief says the same, and I re-checked it). I assessed the change against the scope statement and the patterns it names instead.
**Alignment Status**: MINOR_DEVIATIONS. Item 5 is the deviation (CR-1).

What does match the scope:
- **Pin and refusal** (item 2): `checkPin` reads the pin from the file and checks its shape.
- **Modes and `unavailable`** (item 3): `resolveProfile`.
- **Pre-check**: the session is read through the browser.
- **Stops** (item 4): `classifyFrameUrl` and `watch`.
- **Result header** (item 1).
- **Step files** (item 6).
- **Suite and README row** (item 7).
- **Holder predicate**: `profileHolder` copies the predicate documented in `~/.claude/agent-skills/stage-procedures/agent-browser.md`, the `awk` one-liner: argv[0] basename `chrome` and an exact `--user-data-dir=<P>` entry.

No code is shared with the statbot runner (the exclusion is kept).

## TDD Compliance Check

**TDD Table Present**: No. The fixer route has none. Its Test section carries a negative-control table instead (fixer.md, "TDD for the fix").
**All Rows Complete**: Yes, for that form. I read `verification/record-walk-harness/controls-mutants.json` (43 hand controls) against `controls/table.json`. Every guard named in the Change section has a control, including C19–C23 on the write counter. The survivors are listed and dispositioned.
**Concerns**: The controls show that the guard behaves as built. They cannot show that the guard is shaped correctly. C23 replaces the origin predicate with `() => true`, and only the case "does not count a write to another origin" kills it. In other words, the suite specifies the blind spot that CR-1 describes. Expectations are independent of the code: there are literal statuses, the fixture server's own received-request log is the oracle, and there is no transcription of the formula. The comment gate, run with `--tests --files` over the four `.js` files at the export, is clean. The ID-token sweep (`grep -c -i -P` over the class regex of the workspace `CLAUDE.md`) finds 0 in each of the four files. `convention-check.js . --since=cca9ef4b` examined 0 files and SKIPPED all 1,364 ("under a record repository"). Test naming, fixed waits and eslint are therefore **unchecked** by that tool. I dispositioned the fixed waits by reading: the 8 s and 1.5 s windows are observation windows, and the suite's timed cases sit behind `WALK_HARNESS_TIMED`.

## Adversarial execution (item 5 is a guard on an irreversible act)

**Process whose output is the evidence**: `runWalk` at `3507a7c`, run from a `git archive` export. Its own `result.json` is one oracle. The second oracle is the received-request log of loopback fixtures, which stand in for `hooks.gg`, `www.hooks.gg`, `hooks.gg.` and `discord.com` through Chrome's `--host-resolver-rules`. I wrote the fixtures. I did not write the guard.
**Branches at module scope**: `ESTATE` (the home path), `CHROME = /usr/bin/google-chrome`, and `PRODUCTION_HOSTS = ['hooks.gg']`. No live-capable branch exists beyond what the CLI exposes.
**Input class**: a non-GET a production walk makes, by where it goes:
1. a cross-origin write the site itself makes;
2. the production host written with a trailing dot;
3. a production subdomain other than the base;
4. a Node-side request (`context.request`);
5. a control: a same-origin write.

**Oracle**: the fixture receives the method and path (a write that left the browser), compared with `writes.count`, `status` and `stopReason`.
**Instrument**: `verification/record-walk-harness/code-review/attack-write-counter.js`. The run is `attack-run-2.out`, with each case's `result.json` under `attack-run-2/`. It ran under `systemd-run --user --scope` with `RuntimeMaxSec=280` and exited 0.

| Case | production | status | writes.count | Reached the server |
|---|---|---|---|---|
| Site page POSTs `discord.com/api/v10/webhooks/1/tok` (the shape of `sendWebhook`) | true | pass | 0 | yes |
| `--base http://hooks.gg.` with a same-origin POST | **false** | pass | 1 (not aborted) | yes |
| `--base http://hooks.gg`, page POSTs `www.hooks.gg/api/thing` | true | pass | 0 | yes |
| A step's `context.request.post` (loopback base) | false | pass | 0 | yes |
| Control: same-origin POST on production | true | stopped `production-write` | 1 | no |

Header-only reads of production with `curl -sS -o /dev/null -D -` at about 2026-11-29T01:28Z:
- `http://hooks.gg/` returns `308 Location: https://hooks.gg/`.
- `https://www.hooks.gg/` returns `308 location: https://hooks.gg/`.
- `http://www.hooks.gg/` returns `308 Location: https://www.hooks.gg/`.

`verification/record-walk-harness/code-review/normalisation-probe.out`, from `node -e` over the export:
- `isProduction('https://hooks.gg.')` is false.
- `isProduction('https://HOOKS.GG')` is true.
- `classifyFrameUrl` returns null for `https://discord.com./login` and `https://hcaptcha.com./x`.

**Process fact, disclosed in this round.** The probe's first run (`attack-run-1.out`, `attack-run-1/`) had its `context.request` case on `--base http://hooks.gg`. `APIRequestContext` sends from Node, which does not use Chrome's resolver map. So **one `POST http://hooks.gg/api/thing` with the body `{}` reached production `hooks.gg`** and got 404. The site has no such route: `src/pages/api/` holds `auth/`, `messages/`, `trpc/`, `v1/`, `interactions-edge.ts` and `interactions-server.ts`, and `src/app/api/` does not exist. No state changed. I re-pointed the case at the loopback base before the second run. I am reporting this to steering as an owner item (the owner's word on scripted production requests has not been given, research OQ-4). The same run is also measured evidence for CR-2: a step's Node-side write leaves the box with no count and no abort.

## Findings

### Critical
None.

### High

CR-1 HIGH Round 1
**Security**: The production-write guard keys on the exact `--base` origin, so a production walk can write to production without the guard counting or aborting the write
- **Location**: `tools/walk-harness/walk-harness.js` at `3507a7c`: `runWalk`'s `context.route` predicate `(u) => u.origin === origin`, and `isProduction`.
- **Class**: The run decides whether a write is a production write from the `--base` string, which the run normalises only to its origin. It does not decide from each request's own destination host. A request to a production host under any other origin spelling or redirect target is therefore neither counted nor aborted, and the run reports `pass` with `writes.count` at 0 or with the write let through.
- **Enumeration**: `grep -c -E "origin ===|isProduction\(|hostname|PRODUCTION_HOSTS|context\.route" tools/walk-harness/walk-harness.js` returns 9 lines. There are three deciding sites: the route predicate (`u.origin === origin`), `isProduction` (`host === h || host.endsWith('.'+h)` on `new URL(base).hostname`), and `classifyFrameUrl`'s host tests, which share the trailing-dot blind spot. The members found, each measured or read:
  - (a) `--base http://hooks.gg`. Production 308s every page to `https://hooks.gg` (curl above), so **every** write of the walk has an origin other than the base. This is read from the mechanism: my fixtures could not separate schemes on one mapped host.
  - (b) `--base https://www.hooks.gg`, which 308s to `https://hooks.gg`. This is the same mechanism, measured as probe row 3 (a production subdomain other than the base).
  - (c) `--base http://hooks.gg.`, where `isProduction` is false and the write is let through. Measured as row 2.
  - (d) A page write to another `*.hooks.gg` host. Measured as row 3.

  The predicate cannot see production reached under a name outside `hooks.gg`: an IP address, or a Vercel deployment alias serving production. Vercel's alias set is not readable by an agent, so that part is **cannot enumerate**.
- **Issue**: Scope item 5 and the exclusion "any write to production" are the one guard between a step file and a production mutation. `--base http://hooks.gg` is an ordinary input, and on it the guard is silently off. The result then reads `production: true` with `writes.count: 0`, which is what a read-only run looks like. The implementation document already reads `writes.count 0` as "wrote nothing" (Diagnosis, "Residue in production"). Magnitude: on (a) and (b), 100% of the site's same-site writes in a walk pass unguarded. This was measured offline on Chrome 157.0.8103.38 with playwright-core 1.65.1 (rows 2 and 3) and read for the scheme case.
- **Required Action**: eliminate the class. Production is decided per request, from that request's destination.
  - **Preferred (structural)**: route every URL (`'**/*'`). For each non-GET, compute production from **that request's** `URL.hostname`, lowercased with a trailing dot stripped, against `PRODUCTION_HOSTS`. Count every non-GET whose host is a production host or whose origin is the base origin. On a production run (any production host seen at the pre-check's landed URL, or the base itself), abort the first such write. Feed the base's `isProduction` the landed origin of the pre-check's `probe.goto` (after redirects) as well as `--base`. Apply the same hostname normalisation in `classifyFrameUrl`, so one helper owns "the host of a URL". Callers: `isProduction` has one production caller (`runWalk`: `header.production` and the abort decision). Both forms change only that caller, plus the `isProduction` test's inputs. Remedy cost: the case "does not count a write to another origin" changes meaning. A write to a **non-production** other origin stays uncounted (or becomes counted under CR-2's ruling). That case's fixture host must then be a non-production name.
  - **Minimum**: strip a trailing dot in `isProduction`, and make the route predicate `u.origin === origin || isProduction(u.href)`. Reject `--base` whose scheme is `http:` on a production host, or adopt the redirect's landed origin.
  - **Cases owed**: each case must be seen red at `3507a7c` as an assertion outcome, never a runner timeout. Base `http://hooks.gg.` must assert `header.production === true`; at `3507a7c` that comes out `false`. A production base whose page writes to a second production host (the fixture already maps `hooks.gg`; add `www.hooks.gg`) must assert `stopReason.kind === 'production-write'` and that the fixture received no write; at `3507a7c` the result is `status 'pass'` and the fixture logs the POST. A base whose GET is redirected to another production origin must assert the same. For the redirect case, the redirect target is not the first production host the fixture map lists.

### Medium

CR-2 MEDIUM Round 1
**Security / scope**: The write counter does not see the product's own browser-side write to Discord, or a step's Node-side writes. **Ruled inside scope item 5 by steering** (`steering/record-walk-harness-rulings.md`, block 2026-11-29T01:31:32Z "RULING", commit `4646c92f`): every non-GET a run makes, browser-side to any origin or through `context.request`/`page.request`, is counted with its host, and on a production run none reaches a production host or Discord's API. It is the fixer's to fix in this round with CR-1.
- **Location**: `tools/walk-harness/walk-harness.js` at `3507a7c`: the `context.route` predicate in `runWalk`, and `ctx` in `runWalk`, which exposes `context` and `page` and so `context.request` and `page.request`. On the website side, the default export of `src/utils/sendWebhook.ts` (`fetch(url, { method: oldMessage ? 'PATCH' : 'POST' })` to `constructWebhookUrl` → `https://discord.com/api/v10/webhooks/<id>/<token>`), at website `4dcbf7d`.
- **Class**: A write that a walk causes but that does not go from Chrome to the base origin leaves the box with no count and no abort. That covers the site's cross-origin writes and the harness's own Node-side request API.
- **Enumeration**: Over the website's client code, `grep -rn -E "fetch\((url|\`https?:|'https?:|\"https?:)" src --include=*.ts --include=*.tsx`, excluding `__tests__`, `src/server`, `src/pages/api` and `src/utils/redis`, returns 3 hits:
  - `sendWebhook.ts` `fetch(url, fetchOptions)`: POST or PATCH. **In the class.**
  - `WebhookProvider.tsx` `fetch(url)`: GET.
  - `useValidateWebhook.ts` `fetch(url)`: GET.

  On the harness side, `ctx.context.request` and `ctx.page.request` are 1 surface: probe row 4, plus the one production POST in the process-fact paragraph. Neither first step file uses them (`grep -c "request\." tools/walk-harness/steps/*.js` returns 0 each). The text predicate does not match a fetch whose URL is built into a differently named variable, XHR, `sendBeacon`, a form `action`, or WebSocket frames (Pusher). None of those is measured.
- **Issue**: Scope item 5's parenthesis defines the count as "any non-GET to the site's API", and the build matches that letter. The property the item and the exclusions serve is no production write and no Discord send outside the agents' test server. A step that presses Send on a production page delivers a real message to whatever webhook the walk typed, and the result reads `pass, writes 0` (probe row 1). Whether that is in scope is steering's ruling, not mine (steering.md, Scoping determination). If steering rules it inside, it is the fixer's to fix in this round together with CR-1, which it shares the route predicate with.
- **Required Action** (if ruled in scope): eliminate the class.
  - **Preferred (structural)**: route `'**/*'`, as in CR-1, and count every non-GET to any origin, listing its host. On a production run, abort any non-GET whose host is a production host or `discord.com` (or a subdomain) at a `/api/` path. For Node-side requests, wrap `context.request` (the object `page.request` returns too) so its non-GET methods throw on a production run and count otherwise.
  - **Minimum**: the counting part of the Preferred form, and the usage header saying plainly which writes are not counted.
  - **Cases owed**: a production page POSTing `discord.com/api/v10/webhooks/...` must assert `stopReason.kind === 'production-write'` and that the fixture received nothing. At `3507a7c` that case gives `pass` and the fixture logs the POST.

### Low/Info

CR-3 LOW Round 1
**Robustness**: The header reads before the first step have no time bound
- **Location**: `tools/walk-harness/walk-harness.js` at `3507a7c`: in `runWalk`, `fetchIn('/')` and `getJson('/api/auth/session')` (`probe.evaluate` around `fetch`).
- **Class**: A browser call outside a step's `withTimeout` can wait forever. A run against a base that accepts a connection and never answers then holds the profile's Chrome open indefinitely. For the kept profile, that blocks every other session that needs it, and no `result.json` is written (`write()` runs first in `finally`).
- **Enumeration**: In `runWalk` there are 5 awaited browser calls outside `withTimeout`: `probe.goto` (bounded by Playwright's 30 s navigation default), the two `fetchIn` and `getJson` reads (unbounded), `cdp.send('Browser.getVersion')`, and `context.newPage`. The list was made by reading `runWalk`. It does not see a call added inside a step-file helper.
- **Magnitude**: this is an unmeasured hypothesis, derived by reading. The fixer removed a whole-run timeout because no case could fail without it (`a605147`).
- **Required Action**: put the header reads under `withTimeout(…, opts.stepTimeout, 'the header read')`, ending in the existing `harness-error`/stopped path. The case: a fixture `/` that never ends its response must assert `status === 'stopped'` within the step timeout. At `3507a7c` that case hangs, so the red is the runner's kill. That is the one place a timeout red is unavoidable, and the case is time-based, so it goes behind `WALK_HARNESS_TIMED`.

Gate satisfied during this round: `stamp-gate-hook` refused my first write of the changelog row, because I had typed the stamp. I re-stamped it with `record-edit.js` `{now}`.

The fixer disclosed a read-only `git stash list`. It changed nothing, and I raise no finding on it.

## Round 1 sub-entry: fix confirmation at `eeff6cb`

**Stage start**: `implementation/record-walk-harness-implementation.md`, committed at `e58dd31` with `Handoff-At` `eeff6cb`. The fixer's handoff message names the same SHA. The fix diff `3507a7c..eeff6cb -- tools README.md` adds 79 and removes 38 lines in `walk-harness.js`, and adds 128 and removes 7 in `walkHarness.test.js`. The step files and the README are untouched. `git diff --stat eeff6cb..HEAD -- tools README.md` is empty at the start and at the end (HEAD `e58dd31`). The fix stays within the findings' scope, so this is a sub-entry and not a new round. **Production lines**: 79 added this round. The largest of any round is 686 (Round 1), so QA Phase 2 stands.

**Re-attack from first principles**, not by reading the fix. The new probe is `verification/record-walk-harness/code-review/attack-write-guard-r1.js`. It ran against a `git archive` export of `eeff6cb`, in a capped scope, and exited 0. The run is `attack-r1-run-1.out`, with `attack.json` and each case's `result.json` under `attack-r1-run-1/`. Browser requests reach the fixtures through Chrome's resolver map. **Every Node-side request names `127.0.0.1` or `localhost` only**, which become "production" through the `productionHosts` seam (steering's hazard of 01:31:32Z). Nothing left the box.

The input class covers the four Round 1 members of CR-1, the CR-2 members, and the forms of the Node-side API:
- a production page POSTing a Discord webhook;
- the base `hooks.gg.`;
- a write to a second production subdomain;
- the base `www.hooks.gg`, which 308s to `hooks.gg`, with a same-site write;
- an off-production page writing to `hooks.gg`;
- `context.request` `post`, `put`, `patch`, `delete`, `fetch` with a lowercase `method`, and a relative URL;
- `page.request.post`.

The oracle is that the fixture receives nothing, with `status: stopped` and `stopReason: production-write`. **All 14 are blocked.** The two "counted and let through" controls give `pass` with the write counted and received: an off-production Discord write, and an off-production Node-side POST.

**Sweep re-run.** `grep -n -E "origin ===|\.hostname|new URL\(|hostOf\(" tools/walk-harness/walk-harness.js` at `eeff6cb` finds no `origin ===` predicate left. Every host decision (`isProduction`, `isDiscordApi`, `classifyFrameUrl`, the write entry) goes through the one helper, `hostOf`, which lowercases (through `URL`) and strips a trailing dot. The route is `'**/*'`. The predicate does not see two things, both named in the usage header: WebSocket frames, and a request a step makes outside Playwright (for example its own `require('playwright-core').request`).

**Owed cases red at `3507a7c`.** I read `verification/record-walk-harness/round1/red-at-3507a7c-standing.out`: `tests 69`, `pass 54`, `fail 11`, with 11 `AssertionError` lines (`grep -c`). `red-at-3507a7c-alias.out` shows `fail 1`. CR-3's header-hang case is red by the runner's timeout, the one form the finding admits. Control R15 (production decided from `--base` alone) survived until the alias case closed it, and was KILLED at `eeff6cb` (`round1/controls-round1-r15/`). The cases' Node-side targets are `127.0.0.1` or `127.0.0.2` (`grep -n -E "\.request\.(post|put|patch|delete|fetch|get)\("` gives 2 lines, both inside `nodeWrites`, with targets built from loopback bases). The comment gate is clean over `walk-harness.js` and `walkHarness.test.js` at the export. The ID-token sweep finds 0 in each file.

**Dispositions**:
- **CR-1**: the class is gone (probe rows 2–5). The checks that fail if it returns are in `tools/walkHarness.test.js`: the trailing-dot unit cases, "a write to a second production host", the redirect and alias cases, and "a production-host write from a local base". All were red at `3507a7c`.
- **CR-2**: the class is gone as steering ruled it (probe rows 1 and 7–13). The checks are in `tools/walkHarness.test.js`: "the site's Discord webhook POST on a production run aborted" and "refuses a step's Node-side write to a production host before it is sent". Both were red at `3507a7c`.
- **CR-3**: the class is gone. The header read is under `withTimeout`, and the check is the time-based header-hang case behind `WALK_HARNESS_TIMED`.

CR-4 LOW Round 1
**Security / residue**: A write that a redirect carries onward to production is not blocked.
- **Location**: `tools/walk-harness/walk-harness.js` at `eeff6cb`: `runWalk`'s `context.route('**/*', …)` handler and the wrapper around `api.fetch`.
- **Class**: A guard that judges a write by its first URL lets a 307 or 308 redirect hop carry the write to a production host. Playwright's route handler sees only a request's first URL, and the Node-side wrapper checks `url` before `send` follows redirects.
- **Enumeration**: 2 sites, the browser route and the Node-side wrapper. Measured as probe rows 15 and 16: a browser POST to a loopback `/redir307-hooks` reached `hooks.gg` (mapped), and a Node-side POST redirected to `localhost` (production through the seam) reached it. Both runs passed, with the write logged as `127.0.0.1`, `aborted=false`. The redirector set that leads to production cannot be enumerated: every production name 308s only to another production name (curl in Round 1), and both are blocked at their first hop. No non-production name that redirects a POST to `hooks.gg` is known.
- **Magnitude**: no known instance, so this is an unmeasured hypothesis about reachability. The mechanism itself is measured (rows 15 and 16).
- **Required Action**:
  - **Preferred**: on the Node-side wrapper, pass `maxRedirects: 0` for every non-GET and treat a 3xx to a production host as a refused write. On the browser side, Playwright's route API does not see redirect hops. A remedy there means CDP `Fetch` interception of redirects or a residue line in the usage header.
  - **Minimum**: the Node-side `maxRedirects: 0`, and the usage header naming the browser-side hop as not seen.
  - **Cases owed**: a Node-side POST to a loopback redirector pointing at a seam production host must assert that the fixture received nothing; at `eeff6cb` it receives the POST.

  This finding is at another site of the property steering ruled on (01:31:32Z), so it is **put to steering** to choose between this round and a handoff. It does not hold this verdict.

## Round 1 sub-entry: CR-4 confirmation at `1cc5148`

**Stage start**: `implementation/record-walk-harness-implementation.md` at `5b6af82`, `Handoff-At` `1cc5148`. The delta `eeff6cb..1cc5148 -- tools` adds 16 and removes 3 lines in `walk-harness.js` and adds 39 to `walkHarness.test.js`. `git diff --stat 1cc5148..HEAD -- tools README.md` is empty (HEAD `5b6af82`). The delta stays within CR-4's scope, so this is a sub-entry. **Production lines**: 16 this delta. The largest of any round is 686, so QA Phase 2 stands.

**Re-attack**: the same probe, `attack-write-guard-r1.js`, was run against a `git archive` export of `1cc5148`, in a capped scope, and exited 0. The run is `verification/record-walk-harness/code-review/attack-cr4-run-1.out`, with each case under `attack-cr4-run-1/`. Node-side requests go to loopback names only.
- Rows 1–14 are unchanged: every write case is blocked, and both "counted" controls let their write through.
- **Row 16** (a Node-side POST redirected by a 307 to a seam production host) is now `stopped production-write`. The fixture received nothing, and the write list is `POST 127.0.0.1 node aborted=false` followed by `POST localhost node aborted=true`.
- Row 15 (the browser POST's 307 hop) still reaches the server. It is now a **stated limit**: the usage header's "Not seen:" names it, as steering's ruling of 02:18:21Z allows at minimum.

**Read of the delta**: `isBlocked` is the guard's one predicate, used for both the first URL and the hop. A non-GET is sent with `maxRedirects: 0`. A 3xx `Location` is resolved against `res.url()`. GETs still follow redirects. The fixer's cases (`git diff eeff6cb..1cc5148 -- tools/walkHarness.test.js`) send Node-side requests to `127.0.0.1` and `127.0.0.2` only. `cr4/red-at-eeff6cb-standing.out` shows `tests 72`, `pass 65`, `fail 3`, with 3 `AssertionError` lines (`grep -c`). The comment gate is clean over both files, and the ID-token sweep finds 0 in each.

**Disposition, CR-4**: the class is gone on the Node side. The check that fails if it returns is the owed case in `tools/walkHarness.test.js`, a one-POST step to a loopback 307 pointing at the seam's `127.0.0.2`, which was red at `eeff6cb`. The browser-side hop remains residue, a stated limit in the usage header, with `no test` (Playwright's route sees only a request's first URL).

## Missed by this review (QA Phase 2 at `766aa89c`)

The input class of my re-attacks at `eeff6cb` and `1cc5148` was writes the page or the step sends directly. It omitted three members of the property:
- requests a step's own route handler answers before the guard's (QAF-1);
- a second context a step opens from `context.browser()` (QAF-2);
- Discord API paths spelled with a doubled slash or percent-encoding (QAF-3). `adversarial-execution.md` step 2 names "encodings, separators, dot segments" explicitly, and I did not enumerate them for `isDiscordApi`.

So the sweeps passed their own rows and missed the rest of the class. The next sub-entry's probe adds these three forms, and also host-side encodings (`%2E`, IDNA, a userinfo `@`) and dot segments, on the bound steering stated at 02:51:24Z. Method observation for the retrospective: on a fixer route, the review's input class for a guard is derived from the guard's ruled property and the Playwright surface that `ctx` exposes, not from the fix's own cases.

## Round 1 sub-entry: QAF-1 to QAF-3 confirmation at `794f0c7`

**Stage start**: `implementation/record-walk-harness-implementation.md` at `2718dde`, `Handoff-At` `794f0c7`. The delta `1cc5148..794f0c7 -- tools` adds 27 and removes 12 lines in `walk-harness.js` and adds 81 and removes 7 in `walkHarness.test.js`. `git diff --stat 794f0c7..HEAD -- tools README.md` is empty at the start and at the end (HEAD `2718dde`). **Production lines**: 27 this delta. The largest of any round is 686, so QA Phase 2 stands. The bound judged is steering's of 02:51:24Z: every write through the browser or through the Playwright objects `ctx` hands a step, and what those objects lead to.

**What the delta does**, read at `794f0c7`:
- After the header read, `withhold` replaces `route`, `routeFromHAR`, `routeWebSocket`, `unroute`, `unrouteAll` and `newCDPSession` on the context with a throwing function. It does the same for the routing methods on every current page, and on every later page through `context.on('page')`.
- `context.browser` returns null.
- `isDiscordHost` (`isProduction(url, DISCORD_HOSTS)`) replaces the path test, so on a production run every non-GET to a Discord host is aborted.
- The harness's own `newPage` and `newCDPSession` calls run before the withholding.

**Re-attack**, this time with the input class derived from the bound rather than from the fix's cases (see "Missed by this review"). The new probe is `verification/record-walk-harness/code-review/attack-qaf.js`. It ran against a `git archive` export of `794f0c7`, in a capped scope, and exited 0. The run is `attack-qaf-run-1.out`, with each case under `attack-qaf-run-1/`. It makes browser requests only, and Chrome's resolver map sends every name (`MAP *`) to loopback fixtures.
- **9 forms are blocked.** In each the fixture received nothing, with `stopped production-write` or the browser refusing the URL:
  - a form POST navigation;
  - `navigator.sendBeacon`;
  - a `keepalive` fetch followed by navigating away;
  - `route` on a page the step opens (it throws "walk-harness refused");
  - `route` on a popup that `window.open` makes (it throws);
  - the host `hooks%2Egg`;
  - the fullwidth host `ｈooks.gg`;
  - `user@hooks.gg` (Chrome's fetch refuses a URL with credentials, so no request is sent);
  - `discord.com//api/…` on a production run.
- **Regression**: `attack-write-guard-r1.js` re-run at `794f0c7` (`attack-qaf-regress-1.out`) matches its `1cc5148` run row for row. Rows 1–5 and 7–13 are blocked, the controls (rows 6 and 14) let their write through, row 15 is the stated browser-hop limit, and row 16 is blocked.

**The fixer's evidence**: `qaf/red-at-1cc5148-standing.out` shows `tests 77`, `pass 67`, `fail 6`, with 6 `AssertionError` or `TypeError` lines (`grep -c`). The `TypeError` is the `isDiscordHost` unit case, a new export that does not exist at `1cc5148`. The four property cases fail on assertions, with the fixture receiving the write. The new cases' Node-side targets are `127.0.0.1` or `127.0.0.2`, or built from those bases. The comment gate is clean over both files, the ID-token sweep finds 0, and neither step file calls `browser()` (`grep -c` gives 0 each).

**Dispositions**:
- **QAF-1**: the class is gone for the routing API reached through the instance. The checks are in `tools/walkHarness.test.js`: the step-route refusal cases, which were red at `1cc5148`.
- **QAF-2**: gone, because `context.browser()` is null. The second-context case in the same file was red at `1cc5148`.
- **QAF-3**: gone, because every Discord host is blocked on a production run whatever the path. The doubled-slash and encoded-path cases there were red at `1cc5148`.
- **`newCDPSession`**: the fixer's own site, withheld, with its case.

CR-5 LOW Round 1
**Security / residue**: Routing methods withheld on the instance are still reachable through the class prototype.
- **Location**: `runWalk`'s `withhold` at `794f0c7`.
- **Class**: A guard that removes a capability by overwriting instance properties leaves the same public method reachable as `Object.getPrototypeOf(x).<name>.call(x, …)`. It is also reachable through a page's prototype, since `withhold` acts on instances.
- **Enumeration**: 2 prototypes (`BrowserContext` and `Page`) × 6 names. Measured once: `attack-qaf-run-1` row 10. `proto.route.call(c.context, '**/*', r => r.continue())` installed a route, the POST to `hooks.gg` reached the fixture, `writes` was empty, and the run gave `pass`. Not measured: the `Page` prototype and the other names, which follow from the same mechanism by reading. The predicate does not see a capability reached through `_`-named members, which the usage header already names.
- **Magnitude**: an unmeasured hypothesis about reach. No step would do this by accident; it is deliberate circumvention, using public members only.
- **Required Action**:
  - **Preferred (structural)**: withhold the methods on the prototypes, `Object.getPrototypeOf(context)` and `Object.getPrototypeOf(page)`, once the harness's own route is in place. A prototype call then throws for every instance in the process. This is safe because the harness makes no further routing calls.
  - **Minimum**: the usage header's "Not seen:" names deliberate circumvention through the classes' prototypes.
  - **Case owed** (Preferred): a step calling `Object.getPrototypeOf(c.context).route.call(...)` must assert that the call throws "walk-harness refused" and that the fixture received nothing. At `794f0c7` the run passes and the fixture logs the POST.

  The bound, as steering ruled it, admits "routes a step installs" and excludes only code outside the objects. This is another site of that property, so it is **put to steering** to choose between this round and a stated limit. It does not hold this verdict.

## Round 1 sub-entry: CR-5 confirmation at `e8971d5`

**Stage start**: `implementation/record-walk-harness-implementation.md` at `8bf0199`, `Handoff-At` `e8971d5`. The delta `794f0c7..e8971d5 -- tools` adds 3 and removes 2 lines in `walk-harness.js`, all inside the `USAGE` template literal's "Not seen:" sentence, which has no interpolation. It adds 1 line to `walkHarness.test.js`, an assertion in the `--help` case. No code path changes, so a re-attack has nothing new to reach: the `794f0c7` probe rows hold, and the source outside `USAGE` is byte-identical. `git diff --stat e8971d5..HEAD -- tools README.md` is empty (HEAD `8bf0199`). **Production lines**: 3 this delta. The largest is 686.

**Evidence**:
- `cr5/red-at-794f0c7-standing.out` shows `tests 77`, `pass 72`, `fail 1`, with 1 `AssertionError`.
- `node walk-harness.js --help`, from a `git archive` export of `e8971d5`, exits 0 (`verification/record-walk-harness/code-review/cr5-help-at-e8971d5.out`). `grep -c "a method called through their prototype"` on its output gives 1.
- The delta adds no comments, so the comment gate's clean result at `794f0c7` carries over.

**Disposition, CR-5**: a stated limit, per steering's ruling (rulings block 2026-11-29T03:26:13Z, `192f58e2`). The usage header names private members and prototype calls as not seen. The check that fails if the statement is dropped is the `--help` case's added assertion in `tools/walkHarness.test.js`. The behaviour itself has `no test`, by the ruling.

## Round 1 sub-entry: QAF-4 and QAF-5 confirmation at `436ca7c`

**Stage start**: `implementation/record-walk-harness-implementation.md` at `ab2c156`, `Handoff-At` `436ca7c`. The delta `e8971d5..436ca7c -- tools` adds 5 and removes 2 lines in `walk-harness.js`: `profileHolder` plus one usage-header sentence. It adds 103 and removes 4 lines in `walkHarness.test.js`. `git diff --stat 436ca7c..HEAD -- tools README.md` is empty (HEAD `ab2c156`). **Production lines**: 5 this delta. The largest is 686.

**QAF-4 falsifies this review's Round 1 Assumption Not Checked.** I assumed the holder's command line carries `--user-data-dir=<P>` as one entry. It does not: a Playwright-launched Chrome rewrites it into one joined string.

**Re-attack from first principles**: `verification/record-walk-harness/code-review/holder-probe.js` launches a real headless `launchPersistentContext` Chrome (`/usr/bin/google-chrome`, resolver `MAP * 0.0.0.0`, so it makes no network use) on a temporary profile. It then asks each tree's `profileHolder` whether that Chrome holds the profile. The run is `holder-probe.out` and `holder-probe.json`, in a capped scope, exit 0.
- The holder's `/proc/<pid>/cmdline` has 2 NUL-separated entries, 1 of them non-empty, beginning `/opt/google/chrome/chrome --disable-fiel…`.
- **At `e8971d5` `profileHolder` returns `null`** (the miss).
- **At `436ca7c` it returns the holder's pid**, 741716.
- After `ctx.close()` it returns `null` again (no false holder).

The MCP server that holds the kept profile also launches through Playwright (`~/.claude.json` names `/home/dev/.cache/ms-playwright-mcp/mcp-chrome-313b550`). Neither profile path in `test-estate.json` contains a space, so the stated limit (a path with a space is not matched in the joined form) does not apply to this box's profiles.

**The fixer's evidence**: `qaf45/red-at-e8971d5-standing.out` shows `tests 83`, `pass 78`, `fail 1`, with 1 "Missing expected rejection". The new holder case uses a temporary profile: `grep -c -E "mcp-chrome|chrome-test-account|ms-playwright-mcp"` over the test file gives 0. The QAF-5 cases are test-only. They are reviewed beside the production code they cover, and their adequacy is QA's gate. Their Node-side targets are loopback fixtures or relative to a seam base. The comment gate is clean over both files, and the ID-token sweep finds 0.

**Dispositions**:
- **QAF-4**: the class is gone for the measured Playwright form. The check is the real-holder case in `tools/walkHarness.test.js` (kept-mode `runWalk` rejects, `emptyCaches` answers 'held', and a seeded cache file survives), which was red at `e8971d5`.
- **Residue**: still unmatched are a path containing a space in the joined form (stated in the header) and a holder launched with `--user-data-dir <P>` as two entries. The second is not produced by Playwright and is unmeasured; `agent-browser.md` documents the `=` form. A fail-closed form, where a live `chrome` at the lock's pid counts as the holder without the flag match, would remove both. I record it as a method note for the retrospective, not a finding: it does not change a decision on this box.
- **QAF-5**: test-only, and QA's to judge.
- The fixer's one-off null on the fake-holder case in a parallel shard is a suite flake. It is QA's, and is recorded in the fixer's document.

## Round 1 sub-entry: QAF-6 and QAF-7 confirmation at `f591102`

**Stage start**: `implementation/record-walk-harness-implementation.md` at `5144793`, `Handoff-At` `f591102`. The delta `436ca7c..f591102 -- tools` arrives in three commits. It adds 12 and removes 9 lines in `steps/editor-signed-out.js` and adds 17 and removes 1 in `walkHarness.test.js`. `walk-harness.js` is untouched. `git diff --stat f591102..HEAD -- tools README.md` is empty (HEAD `5144793`). **Production lines**: 12 this delta (the step file loads at runtime). The largest is 686.

**QAF-6 (test-only)**: `fakeChrome` now puts its flag after `--` and waits until `/proc/<pid>/cmdline` shows its own `argv0` and flag. I read the fixer's traces:
- `qaf67/fake-holder-trace-old.out`: node exited with code 9, "bad option: --user-data-dir=/x", at 3 ms. So every fake-holder case, its negative limbs included, held only when the `/proc` read landed inside those 3 ms.
- `fake-holder-trace-fixed.out`: the fake lives until SIGTERM at 2005 ms.
- `holder-repeat-at-f591102.json`: 200 runs, 0 non-zero, 0 null, 0 killed.
- `holder-mutants-run.log`: H25–H27 KILLED.

No production code changes. The case's adequacy is QA's gate.

**QAF-7 (step file)**: I read the diff at `f591102`:
- `GOOD` moves to `avatars/1.png`.
- `GOOD_MARK` replaces the literal in every predicate, the browser-side template strings included. It is a constant with no quote characters, so interpolating it is safe.
- W2 records `startAvatar` and fails if the start avatar already shows `GOOD_MARK`. This makes the walk check itself: if the site's default ever becomes the good address, W2 fails instead of the walk passing vacuously.
- W4 requires the avatar to differ from `startAvatar`.

Live captures (`qaf67/live-*`, signed out on `https://hooks.gg`, production `true`, `writes` 0 on each):
- **Shipped**: 8/8 pass. W2's avatar is `avatars/0.png` and W4's is `avatars/1.png`.
- **QA's cancel-at-W4 transform**: W4, W6, W8 and W9 FAIL.
- **Each new limb removed alone**: W2 then W4 fail, or W4 then W6 fail.

The oracle is the live site, as in Round 1.

**INFO** (no finding, no action owed): `startAvatar` lives at module scope. `require` caches the step file, so in one process a second run whose W2 fails before assigning it would read the previous run's value at W4. The CLI runs one walk per process, and the suite only loads this file, never runs it. So nothing reads a stale value today. State shared between steps would sit better on `ctx`.

**Dispositions**:
- **QAF-6**: the class (a fake holder that dies before it is read) is gone. The check is `holder-repeat.py` at `f591102`, 200/200, and H25–H27 KILLED.
- **QAF-7**: the class (an address walk that passes when the default already shows the good address) is gone. The checks are W2's start-avatar limb and W4's change limb, each shown red by its own live control.

## Round 1 sub-entry: review markers at `17fe01ba`

**Stage start**: steering's message naming the delta `f591102..17fe01ba -- tools`. The fixer's account is in `implementation/record-walk-harness-implementation.md` at `6db2dd21`, whose `Handoff-At` still reads `f591102`, since the marker commit carries no handoff of its own. QA Complete at `f591102` is in `qa/record-walk-harness-qa.md` at `b7859e1e`. `git diff --numstat f591102..17fe01ba -- tools README.md` gives 1/1 in each of `walk-harness.js`, `steps/access-two-account.js` and `steps/editor-signed-out.js`. `git diff -U0` shows exactly the three marker lines: `REVIEW` and both step files' `review` fields, from `'pending review at cca9ef4b'` to `'reviewed'`. No other line changes. No test reads the marker's value: `git grep -n -E "pending review|REVIEW|review:" 17fe01ba -- tools/walkHarness.test.js` gives 0 hits, and the `--help` case matches only `/^Review state: /`. `git diff --stat 17fe01ba..HEAD -- tools README.md` is empty (HEAD `6db2dd21`). This follows the precedent `05a4a05`, which changed markers only. **Production lines**: 3 this delta. The largest is 686.

LOW Round 1 note (README text, no finding ID; it holds nothing): `README.md` at `17fe01ba`, the `walk-harness/walk-harness.js` row in the tools table, still reads "(pending review; skip it until its `REVIEW` constant reads `reviewed`)". The constant now reads `reviewed`, so the conditional still sends a reader the right way, but the parenthesis states a state that is no longer true. The enumeration, `git grep -n "pending review" 17fe01ba -- tools README.md`, gives 1 hit, this row. Its blind spot is other wordings of an unreviewed state. It is a one-line change in the chain's own `README.md` path, and steering's push may carry it or leave it. It does not move this verdict.

## Verdict

**Status**: APPROVED (Round 1 sub-entry at `17fe01ba`). Earlier verdicts: APPROVED at `f591102`; APPROVED at `436ca7c`; APPROVED at `e8971d5`; APPROVED_WITH_COMMENTS at `794f0c7`; APPROVED at `1cc5148`, overtaken by QA Failed at `766aa89c`; APPROVED_WITH_COMMENTS at `eeff6cb`; REJECTED at `3507a7c`.
**Rationale**: every finding is dispositioned. CR-1 to CR-3, QAF-1 to QAF-4 and QAF-6 to QAF-7 are eliminated, and CR-4 is fixed on the Node side. CR-5 and the browser redirect hop are stated limits, as steering ruled. QAF-5 is test-only and QA's. No finding remains open.

## Required Actions

None. Every finding is dispositioned (sub-entries above).

## Assumption Not Checked

- **Round 1.** This review assumes that the MCP server's Chrome on the kept profile carries `--user-data-dir=/home/dev/.cache/ms-playwright-mcp/mcp-chrome-313b550` as one exact argv entry, the form `profileHolder` and `agent-browser.md` match. It does not test this, because no holder was live during the round (no `SingletonLock` on either profile).
  - **Falsity signature**: a kept-mode run started while the MCP browser is open launches instead of refusing with exit 2, and hangs, as C26 showed.
  - **Owner**: QA Phase 2, by one kept-mode run with the MCP browser open.
  - **Closed**: falsified by QA as QAF-4, fixed at `436ca7c`, and closed by `holder-probe.js` (a real Playwright holder is found at `436ca7c` and missed at `e8971d5`). A run against the MCP server's own Chrome remains QA's to confirm.

## Next Steps

- **QA**: QA Complete at `f591102` (`qa/record-walk-harness-qa.md` at `b7859e1e`). The marker delta over it is reviewed above.
- **Steering**: the push of the record's `master` at or after `17fe01ba` is steering's. Per its routing, this committed sub-entry is the receipt and no message is sent. The README note above is optional.
- **QA Phase 2**: closes the Assumption Not Checked above (the kept-profile holder form, with the MCP browser open).
- **Fixer**: nothing owed.
