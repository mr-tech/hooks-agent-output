---
ID: n/a
Origin: record-walk-harness
UUID: 58985337
Status: Active
Status-Detail: "Handed off to code review at 3507a7c (record master). Owed: code review, QA Phase 2, steering's push. The tool's REVIEW marker stays 'pending review at cca9ef4b' until QA Phase 2's verdict."
Handoff-At: 3507a7c — repos=agent-output; source tip, this document and verification/record-walk-harness/ committed after it
Origin-Chain: none
---

# record-walk-harness — implementation

## Scope statement

The owner's selection, "Agent: build a small shared harness (Recommended)" (`steering/hooks-cleanup-rulings.md`, block
2026-11-28T22:39:23Z), routed to this fixer by steering's scoping determination, `steering/record-walk-harness-rulings.md`
block 2026-11-28T22:39:56Z. Route: fixer → code reviewer → QA Phase 2 → steering's push of the record's `master` (deploys
nothing). The bounded scope statement is that block's seven items, unwidened:

1. one step file, one base URL, one launch mode, one result file: per step pass or fail and its evidence path, under a header
   with the served commit or URL read, the sign-in state read at start and the step file's hash;
2. its browser library pinned in its own `package.json` and lockfile, refusing to run on a version that differs;
3. three launch modes: clean signed-out; the kept profile with a sign-in pre-check that stops on the wrong state; a
   second-account profile where `test-estate.json` names one, else reported unavailable;
4. a stop, never an act, on a Discord challenge or an unexpected login page, with the reason in the result;
5. a count of the run's writes (non-GET to the site), recorded, and against production `hooks.gg` a failed run at the first;
6. two first step files: the two-account access walk and a signed-out editor walk;
7. a `node --test` file in `tools/` and a usage header; the record's README names it.

Exclusions kept: no edit to the statbot record's `tools/agent-run/`; no Save-flow runner; no `serve <sha>` or local stack; no
migration of chain-local walk scripts; no write to production; no Discord send.

## Entry Conditions

| # | Condition | Held by | Read |
|---|---|---|---|
| 1 | Scoping determination naming this agent | `steering/record-walk-harness-rulings.md`, block 2026-11-28T22:39:56Z, relayed by the brief `steering/record-walk-harness-brief-fixer.md` with its route | read whole at start |
| 2 | Bounded scope statement | the same block, items 1–7, its paths and exclusions | above |
| 3 | Fix branch | **negated by the brief** (duty 1): the chain builds on the shared record repository's `master` over the block's paths: `tools/walk-harness/**`, `tools/walkHarness.test.js`, one `README.md` line, this chain's stage documents and `verification/record-walk-harness/` | `git -C agent-output branch --show-current` = `master` |
| 4 | Record on the mechanism | `architecture/` names no walk tooling (brief common). Specification: `research/hooks-walk-runner-2026-11-28.md` § Options row 2, P-4, P-6, R-6, System Weaknesses, read at the file. Browser rules: `~/.claude/skills/discord-test-browser/SKILL.md`, `~/.claude/agent-skills/stage-procedures/agent-browser.md`, `test-estate.json` | read |

Duty 2 is also negated by the brief: there is no defect, so no red test of one. Each behaviour lands with a case seen to fail
under a negative control (workspace `CLAUDE.md`, axiom A), Test below.

## Diagnosis

No defect, so no cause. What the specification fixes, and the choices inside it (the determination leaves them to this stage):

- **Language and home.** CommonJS JavaScript under `tools/walk-harness/`, beside the record's other Node tools; `node --test`
  per the record-tool convention (scope item 7). No shared code with the statbot runner (exclusion); R-6's pieces copied as
  patterns: the exact-version gate (`versionGate.js`), the non-empty evidence directory refusal (`runArgs.js`), the stop
  reasons for a challenge or a login page. Not copied: the socket-path length check (Playwright here talks over a pipe, no
  socket path exists) and the host allowlist passed to Chrome (a walk visits Discord's CDN and other origins; the write
  counter is the guard the scope names).
- **Browser.** `playwright-core` 1.65.1 (published 2026-11-13; `npm view playwright-core time`), exact pin in
  `tools/walk-harness/package.json` and `package-lock.json` (one package). It drives the box's `/usr/bin/google-chrome`
  (Chrome 157.0.8103.38), the same binary the kept profile was made with; `playwright-core` downloads no browser. Not the
  borrowed cache paths of the System Weaknesses section.
- **Modes.** `signed-out`: a fresh non-persistent context, headless by default. `kept`: `launchPersistentContext` on the
  `chrome_profile` test-estate.json gives `test account 1`. `second-account`: the first other account whose
  `chrome_profile` exists on disk; none → `status: unavailable`, exit 3. Profile modes run headed by default on `$DISPLAY`,
  `:0` when unset (the kept profile is the MCP server's headed profile, and the owner can watch).
- **One run, one mode, so the two-account walk is two runs.** Item 1 says one launch mode per run, and the access walk needs
  both accounts. Its step file declares both modes; each step names the mode it runs in; it is run second-account first,
  then kept, on the same params, and its usage says so.
- **Sign-in pre-check.** Before any step, `GET <base>/api/auth/session` (next-auth) is read in the browser; `200` with a
  `user` is signed in. The state, the status and `user.id` go in the header. A step file declares `signedIn` per mode; the
  wrong state stops the run with every step `NOT RUN`; a non-200 read stops it as `sign-in-unreadable`. The served URL is
  the final URL and status of a `fetch('/')` from the same tab. The served commit is recorded only from `--served-commit`:
  no agent can read the commit Vercel serves (`verification/fix-personal-message-access/post-deploy/README.md`).
- **Reads go through the browser.** The header reads and a step's `getJson` run as `fetch` from a second tab parked on
  `<base>/api/auth/session` (a JSON document, so no site script runs there), not Node-side requests: the browser's own
  network stack, cookies and host rules decide them, as they decide the walk.
- **Stops.** A `framenavigated` listener on every page of the context (the first page by a loop; later pages, the probe tab
  and popups by `context.on('page')`) classes each frame URL: `hcaptcha.com` or any subdomain, or
  `challenges.cloudflare.com` → `challenge`; `discord.com` or any subdomain at `/login`, `/register` or
  `[/api[/vN]]/oauth2/authorize` → `signin`. Either halts: the stop reason is set and the context is closed at once, so the
  step's next browser call fails; no later step runs; no screenshot is taken (the context's `shot()` refuses and the
  per-step capture is skipped once stopped). The owner answers a challenge by hand, per `agent-browser.md`; the harness
  does not wait or alert. No walk here expects a Discord sign-in page, so the step file has no "expected login" flag.
- **Writes.** `context.route` on the base origin sees every non-GET request to it, records method, URL and time, and counts
  it. "The site's API" is taken as the whole base origin: hooks.gg serves its API on its own origin (research R-4), and a
  Next server action posts to a page path, which is a write too. Against production (hostname `hooks.gg` or a subdomain)
  the first one is aborted (`blockedbyclient`) before it leaves the browser and halts the run as `production-write`. A
  request a service worker makes is routed too (probe below), so no `serviceWorkers` setting is needed.
- **Exit paths.** The browser is closed in a `finally`; for a profile mode the cache directories of `agent-browser.md` "On
  every exit path" have their regular files removed, unless a live Chrome holds the profile. A profile a live Chrome holds
  (its `SingletonLock` names a pid whose `/proc` cmdline is `chrome` with that `--user-data-dir`) is refused before launch,
  exit 2; a stale lock is not a holder. Nothing signs a profile out.
- **Step timeout.** Each step has `--step-timeout` (default 60 s); a step that outlives it is `FAIL` and halts the run,
  since its code may still be acting.

**Residue in production.** None: the change ships no product code, and its runs on production wrote nothing (Test, live runs:
`writes.count` 0 on each).

**Probe: service workers and `context.route`** (Chromium, playwright-core 1.65.1, run 2026-11-28 ~23:00Z, scratch driver
not kept; the suite case "counts a write a service worker makes for the page" now carries the property). With
`serviceWorkers: 'allow'`, a page controlled by a worker that re-fetches each POST: `context.route` saw the worker's POST
(`/api/w?via=sw`), the server received exactly that one. With `'block'`, `register` resolved and `serviceWorker.ready` never
did (the probe timed out). So `'block'` added nothing the counter relies on and was removed at `a605147`.

## Change

| File | What |
|---|---|
| `tools/walk-harness/walk-harness.js` | The harness: CLI (`--help` is the usage header), `runWalk`, the pin check, modes, pre-check, stops, write counter, result file. `REVIEW = 'pending review at cca9ef4b'` heads it (the base it was built on; the comment gate admits no marker comment, as `fix-hooks-record-shared-engine` found). |
| `tools/walk-harness/package.json`, `package-lock.json` | `playwright-core` pinned to `1.65.1`; `node_modules/` is ignored by the record's `.gitignore` (line 12); `npm ci` there installs it. |
| `tools/walk-harness/steps/access-two-account.js` | The two-account access walk of `verification/access-defects/browser-check/README.md` and B-1 (`handoff/closed/fix-personal-message-access-post-deploy-2026-11-20.md`), read-only: `--param message=<n> --param marker=<text>`; second-account: owner `getOne` 200 with the marker, owner editor shows it; kept: `getOne` 404 without it, editor 8 s with no marker and every page `getOne` 404. Creating and deleting the message are writes and are left out (OQ-4; exclusion "any write to production"). |
| `tools/walk-harness/steps/editor-signed-out.js` | The signed-out editor walk of `verification/fix-image-uploader-url/devops/walk/walk-signedout.js`, W1–W4 and W6–W9 (its W5 was a `RECORD` side read, no verdict), fixed sleeps replaced by waits on the page state except W8's 1.5 s, which observes that the dialog stays open. |
| `tools/walkHarness.test.js` | The suite (Test). |
| `README.md` | One row in the `tools/` table. |

Behaviours relied on, each with a case (Test): the pin and its refusals; the out-directory refusal; mode resolution and
`unavailable`; the pre-check both ways and unreadable; the unreachable base; profile use, close and cache emptying; holder
detection; the challenge and sign-in stops on the first page and on a later page; no screenshot after a stop; the step
timeout; pass only on `pass === true`; the write counter on and off production and per origin; a worker's write counted;
evidence names kept inside `<out>`; the result written after each step; exit codes 0, 1, 2, 3.

**Removed during the build** (each had no case that could fail without it): a whole-run timeout and a bring-to-front call
(`a605147`); a 300-character URL cap, a filename length cap, a `credentials`/`redirect` pair on the in-browser fetch, a
`waitUntil` on the probe, a `typeof` check equivalent to the `Array.isArray` beside it, a `try/catch` around close, and a
`Promise.resolve()` wrapper whose sync throw the surrounding `try` already caught (`0525de5`).

**Irreversible side effects.** None added. The one deletion the harness makes is of regular files under a profile's cache
directories, as `agent-browser.md` prescribes on every exit path; it never touches cookies, sign-in state or the profile
itself.

## Test

**Suite.** `tools/walkHarness.test.js`, 60 cases (`ℹ tests 60`). The standing run, `node --test tools/walkHarness.test.js`, runs
57 and skips 3 time-based cases by name ("time-based: … set WALK_HARNESS_TIMED=1"; GLOSSARY "Time-based test": the step-timeout
case, the kept-mode access cases whose editor step reads for 8 s, the owner-editor case that waits 20 s). With
`WALK_HARNESS_TIMED=1` all 60 run. It is offline: a node `http` fixture on 127.0.0.1, plus an `https` one with a throwaway
`openssl` certificate for `discord.com` (Chrome's HSTS preload forces it to HTTPS). Chrome's `--host-resolver-rules` maps
`hooks.gg`, `discord.com` and `*.hcaptcha.com` onto them, so the production predicate under test is the real `hooks.gg`
one. Seams the suite uses and the CLI does not expose (`runWalk`'s second argument): `chromeArgs` (the resolver map),
`profile` (a temp profile dir, never the kept one), `estatePath`, `harnessDir` (a fake pin), `chrome` (a missing binary). Every
case drives the real `playwright-core` and Chrome; no browser double exists.

**Red under negative controls** (each behaviour seen failing before it was relied on; axiom A). `mutation-run.py` refused
this record: "tree tracks bytecode: verification/019/…/mods.cpython-310.pyc" (its E-9), exit 2, nothing run. The
definition's alternative is used: `verification/record-walk-harness/controls-driver.py` makes a `git archive` export of
`tools/` per run, links the installed `node_modules`, applies one exact replacement, runs the suite with
`WALK_HARNESS_TIMED=1` in a new session with output to files, and kills the process group at the timeout. A clean control
run goes first. Tables and per-run output sit beside the mutant files, under `verification/record-walk-harness/`.

| Run | At | Control | Result | Table |
|---|---|---|---|---|
| Hand controls C01–C43 (one per behaviour or guard of Change) | `0525de5` | 49/49 | 42 KILLED, 1 SURVIVED (C42) | `controls/table.json` |
| Access-file controls C42, C44–C47 | `0d82a87` | 52/52 | 3 KILLED, C44 and C47 SURVIVED | `controls-access/table.json` |
| `mutant-gen.js --range cca9ef4b..0d82a87`: 323 mutants in 3 shards | `0d82a87` | 52/52 each | 222 KILLED, 101 SURVIVED | `mutant-gen-{1,2,3}/table.json` |
| The 38 non-editor survivors plus C44 and C47, after the cases below | `6e8af11` | 60/60 each | 31 KILLED, 9 SURVIVED | `survivor-rerun-{1,2,3}/table.json` |
| C47 and access line 41 after the owner-editor case's timeout fix | `3507a7c` | 60/60 | 2 KILLED ("fails the owner run when its editor never shows the marker") | `survivor-rerun-owner-editor/table.json` |

C26 (holder refusal removed) KILLED by timeout: with the guard gone, Chrome launched on the profile the fake holder
"held" and the suite hung until the driver killed it at 180 s. A timeout counts as a kill. It also shows what the guard
prevents: a held profile hangs a launch instead of refusing it.

Cases added to close survivors: C42 by fixture runs of the access step file; then at `6e8af11` the step-timeout default and
the one-letter param, the required-argument message, a part-second timeout, nested out parents, test account 1 listed
second, the first existing other account, every missing profile named, every missing param named, a bare-profile cache
emptying with nested files, the profile and account in the header, two tabs in a profile run, the 2,000-character body cap,
the 300-character error cap, a capture failure off a stop, a run failed by its last step, the launch error's detail, C44 (a
200 without the marker), and the page-read order and absence cases. At `3507a7c` the owner-editor case got a 40 s step
timeout, since the harness's 20 s step timeout had fired first and the case failed on the timeout, not on the marker.

**Survivors dispositioned** (each named; none is called equivalent without the case that drives its input):

| Survivor | Disposition |
|---|---|
| `walk-harness.js:99` walk-first and walk-last over `PRODUCTION_HOSTS` | Equivalent: the list has one entry, so first, last and all are the same; the `isProduction` cases drive it with `hooks.gg`, a subdomain, `nothooks.gg` and a loopback host |
| `walk-harness.js:171` `{ force: true }` → `false` on `rmSync` | Equivalent on the cases that drive it: each removes a file that exists. `force` only matters when Chrome deletes the file between listing and removal, which no case can schedule. Residue |
| `walk-harness.js:274` `opts.headed && !env.DISPLAY` → `||` | Equivalent on the headless cases, which run with `DISPLAY` unset: a headless Chrome given `DISPLAY=:0` behaves the same. Residue |
| `walk-harness.js:217` 1000 → 1001 ms in the timeout | Residue: 1 ms on a timeout is below any case's resolution |
| `walk-harness.js:418` 300 → 301 in the harness-error detail | Residue: the cap's input is Playwright's launch message, under 300 characters on its first line here; the step-error cap of the same form is cased |
| `access-two-account.js:68` 8000 → 8001 | Residue: the observation window's length, from B-1's walk |
| `access-two-account.js` C47, `:41` | KILLED at `3507a7c` after the case's timeout fix (no longer survivors) |
| `editor-signed-out.js`, 63 survivors | Not reached by the offline suite: the step file's oracle is the live site, and a fixture of the editor would be a copy of it. Shown instead on production: two full passes (`prod-editor-signed-out-1`, `-2`), and a live negative control, the step file with the good and bad addresses swapped (`editor-swapped-control-steps.js`): W3, W4, W6, W7, W8 and W9 FAIL, W1 and W2 PASS, as the swap predicts (`prod-editor-swapped-control`). Each step's own predicate under mutation is QA's sweep to rule on |

**Live runs on production `hooks.gg`** (reads only; each `result.json` beside its `.out`; screenshots stay untracked under the
owner's media rule):

| Run | Mode | Status | Header read |
|---|---|---|---|
| `prod-editor-signed-out-1` (pre-`a605147` tree), `-2` (`0d82a87`) | signed-out | pass, 8/8 | signed-out, served `https://hooks.gg/` 200, writes 0 |
| `prod-access-second-account-absent`, `-2`, message 99999999 | second-account | fail (owner-getOne 404) as an absent message must | signed in `1219222937962283038` (account 2's id in the B-1 record), caches emptied |
| `prod-access-kept-absent`, `-2`, message 99999999 | kept | pass (404, no marker) | signed in `1219217003659788418` (account 1's), caches emptied |
| `prod-precheck-control` (`precheck-control-steps.js` declares kept signed out) | kept | stopped `sign-in-state`, step NOT RUN | signed in |
| `prod-editor-swapped-control` | signed-out | fail at W3, W4, W6–W9 | writes 0 |

Not run, and not covered (scope): the access walk against a message account 2 owns. None is known, and making one is a
production write (OQ-4).

## Verification

| Check | Result |
|---|---|
| Suite, standing | `node --test tools/walkHarness.test.js` at `3507a7c`: tests 60, pass 57, skipped 3, fail 0, exit 0; repeated twice at `6e8af11` with the same counts |
| Suite, timed | `WALK_HARNESS_TIMED=1`: tests 60, pass 60, exit 0 (105 s) |
| The record's other tool tests | `recordEntrypoints.test.js` 15/15, `uatLocalStack.test.js` 111/111, `websiteDependencyAudit.test.js` 27/27, each exit 0. None of their files or subjects changed in this chain (last changed `fdab24b`, `b77bea8`, `b77bea8`) |
| Build | None: a Node script, no build step. `node --check` on all four `.js` files: ok |
| Lint | No eslint config in the record. `convention-check.js --since=cca9ef4b`: 0 files examined, every file SKIP "under a record repository — exempt from every check". **Unchecked** by that tool: test naming, fixed-wait candidates, eslint. Run directly instead: `comment-gate.js . --tests --files` over the four files, "clean". Fixed waits, dispositioned by hand: `access-two-account.js` 8 s (B-1's observation window) and `editor-signed-out.js` W8 1.5 s (observes that the dialog stays open); the step-timeout case's 1 s is behind the timed flag |
| Lockfile | New, one package, `playwright-core` 1.65.1, `npm install --ignore-scripts` under npm 11.9.0 on this box. No deploy host: the tool runs here only |
| Record check | `node tools/check-repo.js`: PASS, no new failures (256 baselined) |

Process facts: the first controls run, through `mutation-run.py`, was refused (above), and the driver was written in its
place. One read-only `git stash list` ran in a compound line while I checked test history. It changed nothing, and it is
disclosed because the definition admits no `stash` over the shared tree.

## User-visible flows

None: a record tool. No product surface changes.

## Handoff

- **SHA:** `3507a7c` on the record's `master` (source: `tools/walk-harness/**`, `tools/walkHarness.test.js`, `README.md`; diff `cca9ef4b..3507a7c -- tools README.md`). This document and `verification/record-walk-harness/` are committed after it and change no source.
- **Reviews:** `code-reviewer-record-walk-harness` (no session live yet: the spawn cue goes to `steering-hooks-cleanup`, per the brief), then `qa-record-walk-harness` at QA Phase 2. The tool adds well over 20 production lines.
- **Merges:** nothing to merge. The chain builds on `master` (brief, duty 1 negated). The release act is steering's push of the record's `master`, which deploys nothing (no workflow directory; rulings block 22:39:56Z).
- **After QA Phase 2 passes:** a one-commit change of `REVIEW` in `walk-harness.js` and the `review` fields of both step files to `reviewed`, the record's precedent (`fix-hooks-record-shared-engine`, `05a4a05`).
- **Not mine to settle:** OQ-4, the owner's word on scripted production writes. Until he gives it, the harness fails any production run at its first write, and the access walk can only be run on a message account 2 already owns.

## Changelog

| Date (UTC) | Who | What |
|---|---|---|
| 2026-11-28T23:04 | fixer-record-walk-harness | Created. Harness, step files, suite and README row committed on `master` at `1f2751d`, `a605147`, `0525de5`; negative controls running at `0525de5`. |
| 2026-11-29T01:22 | fixer-record-walk-harness | Controls, mutant-gen and survivor re-runs done; cases added at `0d82a87`, `6e8af11`, `3507a7c`; Test, Verification and Handoff written; live production runs recorded. Handed off at `3507a7c`. |
