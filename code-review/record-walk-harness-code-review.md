---
ID: n/a
Origin: record-walk-harness
UUID: 58985337
Reviewed-At: "3507a7c — repos=agent-output; source diff cca9ef4b..3507a7c -- tools README.md, unchanged at record HEAD 0512848"
Status: In Review
Round: 1
Verdict: REJECTED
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

## Verdict

**Status**: REJECTED
**Rationale**: CR-1 is HIGH. It is a guard on an irreversible act (a production write) that is off on ordinary input (`--base http://hooks.gg`) and reports the run as clean. Everything else is in good order: the controls are thorough, expectations are independent, there is no browser double, and the comment gate and ID-token sweep are clean.

## Required Actions

1. CR-1, the class fix, with its owed cases seen red at `3507a7c` and recorded in the implementation document's control table.
2. CR-2, ruled in scope (block 2026-11-29T01:31:32Z): fixed in this round, judged against the ruling's property. Its cases point every Node-side request at loopback names only (the hazard that block adds).
3. CR-3, recommended.

The fix confirmation will be a sub-entry of Round 1, re-attacked with `attack-write-counter.js` and the cases above rather than by reading the fix.

## Assumption Not Checked

- **Round 1.** This review assumes that the MCP server's Chrome on the kept profile carries `--user-data-dir=/home/dev/.cache/ms-playwright-mcp/mcp-chrome-313b550` as one exact argv entry, the form `profileHolder` and `agent-browser.md` match. It does not test this, because no holder was live during the round (no `SingletonLock` on either profile).
  - **Falsity signature**: a kept-mode run started while the MCP browser is open launches instead of refusing with exit 2, and hangs, as C26 showed.
  - **Owner**: QA Phase 2, by one kept-mode run with the MCP browser open.

## Next Steps

- **Fixer**: `fixer-record-walk-harness` fixes CR-1 (and CR-2 on steering's ruling, and CR-3). The fix is confirmed as a Round 1 sub-entry.
- **Steering**: `steering-hooks-cleanup` ruled CR-2 in scope at 01:31:32Z and carries the process fact (one production 404 POST) to the owner.
- **QA Phase 2**: after approval, QA closes the Assumption Not Checked above (the kept-profile holder form, with the MCP browser open).
