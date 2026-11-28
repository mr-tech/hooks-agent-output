---
UUID: a877d6a4
Status: Active
Status-Detail: "Findings written. Reuse of Statbot's runner is determined: it cannot drive hooks.gg. Whether to build a hooks runner, and which of the options in § Options, is the owner's choice, put by steering-hooks-cleanup; this document closes Answered when that choice is recorded."
---

# Should the hooks record get a scripted runner for repeat browser walks of hooks.gg, and in what shape?

## Changelog

| Date (UTC) | Agent | Change | Notes |
|---|---|---|---|
| 2026-11-28T22:32 | researcher-hooks-walk-runner | Document created | Brief `steering/hooks-cleanup-briefs/researcher-walk-runner.md`; the owner's selection is rulings block "2026-11-28T22:17:00Z" (`steering/hooks-cleanup-rulings.md`), read at this write. Three helper tallies combined; one helper Bash call was not completed. Appendix A was appended with `record-edit.js`, which printed "edit 1: append at end after line 275 (+189)". |

## Question

The owner chose "Agent: research it first (Recommended)" for item 1 of `handoff/record-tool-builds-chosen-2026-11-28.md` (the walk
runners). The brief puts the question in two parts:

1. **Reuse.** Can the Statbot record's `tools/agent-run/`, or a part of it, drive hooks.gg walks, and at what change?
2. **Population.** Which hooks walks recur, how often, at what cost each time, and which would a runner replace?

The deliverable is a recommendation with the options the owner would choose between, each with its cost.

## Answer in short

- **Reuse: no.** Statbot's runner refuses a hooks.gg address, its walk scripts cannot click, type or press a key, and it blocks every
  WebSocket, which the hooks Save path uses. Changing those three things rewrites the parts that made it cost $1,485.73 to build.
- **Population: 182 browser walks in 23 chains**, 179 of them in the 21 days from 2026-11-08 to 2026-11-28. Almost none is the same
  step list run twice. What repeats in every chain is the scaffolding around the steps: starting the browser on the right profile,
  checking the sign-in state, serving a build, capturing the values, deciding pass or fail.
- **Cost: the walker helper itself is cheap.** The hooks workspace spent $36.45 at list price on 63 `browser-walker` runs in 18 days.
  The case for a runner is reliability and repeatability, and it holds only for a small build.
- **Recommendation: Option 2 in § Options**, a small shared harness in the hooks record, with the Save-flow runner left as an open
  question (OQ-2) until the `serve <sha>` build exists.

## Context

- **Product objective and roadmap.** `roadmap/` holds only `.gitkeep` (`ls -la roadmap`), and neither architecture document states a
  Master Product Objective (`grep -n -i "product objective" architecture/*.md`, no hit). Nothing is cited from either. The findings
  are aligned instead with the carrier's stated purpose: "a walk that recurs (a production look, a post-deploy check) is re-run by
  script rather than re-driven by hand through `browser-walker`".
- **Architecture record.** `architecture/system-architecture.md` and `architecture/website.md` were read by `grep` for hosting,
  authentication and transport only, not whole. What they gave: the website deploys on Vercel; it uses NextAuth 4 with Discord, tRPC
  on its own origin, and `pusher-js` in the browser for the cross-tab notice (`website.md` W-6). Neither names a beta or staging site
  (`grep -c -i -E "\bbeta\b|staging"` gives 0 for both).
- **What already says a runner should exist.** `~/.claude/agents/browser-walker.md` says "a repeated walk belongs in the record's
  scripted browser runner instead". The record's `tools/` holds none (`ls tools/`). `~/.claude/agents/TODO.md` item Y-4 reads "A pinned
  browser-walk runner for the hooks record (50 hand-testing rows in 18 retrospectives name it)"; that count is pi's and is not
  recomputed here.

## Methodology

- **Read, mine.** The four record documents the brief names; the Testing by Hand section of each of the 17 retrospectives that carry
  one (`grep -l "^## Testing by Hand"`); Statbot's runbook `runbooks/agent-run-validation.md` whole; in `tools/agent-run/` the modules
  `agent-run.js`, `runArgs.js`, `egress.js`, `commands.js`, `pageDrivers.js`, `constants.js`, `launchArgs.js`, `credentials.js`,
  `versionGate.js`, `driverConfine.sh`, `driverClient.js` and three drivers, and `runner.js` by `grep` for its browser calls; Statbot's
  retrospective for plan 064, its value, duration and cost passages. Statbot's tree was read only; `git status --porcelain --
  tools/agent-run` there is empty after the probes.
- **Run, mine.** Three runs of Statbot's argument parser (R-1). Counts over its modules. A search of this record's `verification/`
  for browser-driving scripts. A read-only query of `~/.claude/tools/economics.db` for `browser-walker` requests (C-1).
- **Tallied by helpers.** Three `general-purpose-sonnet` helpers classified record passages against a stated rule, one tally each:
  - **P**, every post-deploy look: a read of production hooks.gg made after a release push, or before it as a baseline for a later
    read, by any instrument. 179 rows.
  - **U**, every browser walk by a UAT session. 70 rows.
  - **Q**, every pre-release browser walk by any other stage. 77 rows.
  - A browser walk is one execution of one or more page interactions in a real browser against production hooks.gg, a locally served
    build, or Discord's own client, recorded with a time, a result or a capture. A re-run is its own row.
- **Combining rule.** P's rows whose instrument is a browser (62). U's rows, less the 16 whose name or source says post-deploy or
  "unfixed read" (they are in P), less the 11 from chains 012 and 013 (the owner's own walkthroughs and rows not run): 43. All of Q:
  77. Total 182. P counts each retry as a row and U groups some, so the total counts recorded runs, not distinct sittings.
- **Checked.** I read every row of U, Q and P's 62 browser rows, and read eight cited passages against their rows; all eight matched.
  The aggregates are computed by script over the helpers' files. Appendix A lists the 182 rows with their sources.
- **Not done.** No signed-out probe of hooks.gg was run: no question here turned on one. Nothing was saved, sent or signed out.
- **Process fact.** One helper Bash call was not completed. Nothing in the record was written by a helper (`git diff --quiet HEAD --
  handoff deployment qa uat verification`, exit 0).

## Findings

### Part 1: can Statbot's runner drive hooks.gg?

Read at the Statbot record's last commit on `tools/agent-run/`, `320c78339b` (2026-11-21).

**R-1 (Verified, run 2026-11-28T22:21Z). The runner refuses a hooks.gg target before a browser starts.**
`node tools/agent-run/agent-run.js --rung R1 --env production --target https://hooks.gg/ --driver … --out … --scratch …` printed
`error: target is outside https://statbot.net` and exited 1; no directory was created. `runArgs.js` `checkTarget` compares the
target's origin with `ENVIRONMENTS[env].site`, and `egress.js` `ENVIRONMENTS` holds two entries, both Statbot's. `--help` exits 0 on
this box, so the tool itself runs here.

**R-2 (Verified, read). A walk script cannot click, type, press a key or read a value from the page.** A walk is a separate confined
process that may send the runner only the 14 commands of `commands.js` `SCHEMAS`: `navigate`, `step` (a screenshot and an aria
snapshot), `url`, four log and navigation marks, `hintCookie`, `record`, `login`, two fixed Statbot write flows, `get` and `mode`.
The runbook states the rule: "Runs no script in the page", enforced by the command set. Page interaction calls exist in two modules
only, `runner.js` and `pageDrivers.js` (`grep -c` over the 94 non-test modules), for the runner's own login form and snapshots. The
hooks walks are interaction: `verification/016/uat/steps/prod_b3_fixed.cjs` clicks five controls and reads error lines by page
evaluation; `verification/fix-website-save-gate-embeds/qa-phase2/walk/save-scenario.js` presses Ctrl+S and reads `localStorage`.

**R-3 (Verified, read). The runner aborts every WebSocket; the hooks Save path depends on one.** `runner.js` routes every WebSocket
to a handler (`context.routeWebSocket(/.*/, …)`) and `egress.js` `classify` returns `abort` for `kind === 'websocket'` on every rung.
The hooks editor learns of a save through Pusher, and `save-scenario.js` reads those frames (`page.on('websocket')`, payloads holding
`message-update`). Chain 017's walks counted Pusher sockets per tab.

**R-4 (Verified, read). The site model is Statbot's throughout.** Requests are classed by origin as site, API proxy, Discord, CDN or
fonts, with the API on a second origin (`proxy.statbot.net`); hooks.gg serves its API on its own origin. The pass and abort rules are
Statbot's API routes: `ALWAYS_ABORT` has 22 entries, all Statbot manage routes. Sign-in goes through the proxy's `/auth/login`
(`pageDrivers.js` `createLoginDriver`), by typing the test account's credentials from a file; hooks walks use the kept Chrome profile
and type no credential (`stage-procedures/agent-browser.md`). The signed-in rungs run "on beta only" (`runArgs.js` `checkRung`), and
the hooks architecture record names no beta site. The fixture rung serves a built static bundle from a directory (`--serve`); the hooks
website is a Next.js server that the tallies show being served with `next dev` or `next start` beside a database.
At least 39 of the 94 non-test modules hold a Statbot-specific literal (`grep -c -i -E "statbot|guild|proxy|supportMode|staff"` per
module, non-zero); modules that import those constants are not counted, so 39 is a floor.

**R-5 (Verified, read). What it cost.** Statbot's retrospective for plan 064 records $1,485.73 over 142 sessions, 98 plan revisions,
52 critique cycles and 183 QA findings, for 6,516 production lines, and says of the cost: "Most of it was spent closing
harness-internal guarantees". The tree today is 94 non-test modules (264,994 bytes), 94 test files (770,180 bytes) and self-tests
(224,833 bytes), over 166 commits from 2026-11-01 to 2026-11-21.

**R-6 (High-confidence inference). Some of its small pieces are worth copying as patterns, none as shared code.** Candidates: the
version pin check (`versionGate.js`), the refusal of a non-empty evidence directory (`runArgs.js` `parseArgs`), the socket-path length
check (`chromeEnv.js`), stop reasons for a captcha or login page, and the host allowlist passed to Chrome (`launchArgs.js`
`chromeArgs`). Each is under 2 KB. Not verified by building anything; the tool is the Statbot record's, so shared code would mean a
chain there.

**Determination.** Statbot's runner cannot drive hooks.gg walks, whole or in part, without a new site model, a new command set that
admits page interaction (which removes the guarantee the command set exists for), a WebSocket rule and a different sign-in model.

### Part 2: which hooks walks recur?

Line numbers in the helpers' citations are as of record commit `7ede478b`.

**P-1 (Observed, helper tally P). Most production looks are already not browser walks.** Of 179 post-deploy and baseline looks in 28
chains: Vercel CLI reads 47, scheduled headless readers 24, the owner's own looks 20, plain HTTP requests 14, other 12, and browser
walks 62 (walker helper 23, stage browser by hand 20, a script 19). The 62 are in 20 chains; 46 follow a push and 16 are baselines.
By stage: UAT 33, QA 17, devops 12.

**P-2 (Observed, combined tallies). 182 browser walks in 23 chains; 179 fall between 2026-11-08 and 2026-11-28.** Six planned chains
hold 133 (020: 31, 019: 29, 015: 26, 017: 18, 018: 15, 016: 14); 17 fixer and other chains hold 49. By stage: UAT 76, QA 54, analysis
20, implementer 16, devops 12, steering's helpers 4.

**P-3 (Observed). Half the walks need a locally served build.** Shape by a rule over each row's target, account and writes:

| Shape | Rows | Chains | What it needs |
|---|---|---|---|
| S1: production, signed out | 20 | 8 | A clean headless browser; no account |
| S2: production, signed in or account not stated (3 rows), nothing written | 20 | 13 | The kept profile, signed in |
| S3: production, signed in, with a save, delete, send or other state change | 25 | 8 | The kept profile, and the owner's word for the write |
| S4: production, second test account involved | 7 | 4 | Two profiles |
| S5: a locally served build (7 of these also touch production in the same sitting) | 94 | 13 | A build of a commit served, usually the local stack; 71 of the 94 rows state setup done by hand; 25 name a tip and a base build |
| S6: Discord's own client | 15 | 3 | Not hooks.gg |
| Target not stated | 1 | 1 | |

**P-4 (Verified by search, Observed in the tallies). Step lists are per chain; what recurs is the scaffolding.**
- **Scripts already exist, chain by chain.** 61 browser-driving scripts sit under `verification/` in 9 chains (`grep -rlE` for
  Playwright, puppeteer and CDP markers). In the tallies, 64 rows were a script run directly by the stage and 25 a walker helper
  running a script; 28 were a walker helper stepping through a brief, 23 a walker helper in a form tally P did not split, 34 the
  stage browser by hand, and 8 not stated.
- **No harness script was used by a second chain.** `kept_profile_run.cjs` (016), `looks/lib.mjs` (017), `walk-signedout.js`
  (fix-image-uploader-url) and `save-scenario.js` (fix-website-save-gate-embeds) each exist once, in one chain (`find verification
  -name`). Each re-implements the same things: launch on a profile, stop on a challenge or login page, screenshot, log, write a JSON
  result.
- **Walk scripts carried forward only inside one effort.** `gt-caret-walk.js` has 4 copies in 2 versions, `run-paste.js` 3 in 2,
  `run-drag.js` 3 in 3 and `b1-firefox.js` 3 identical copies, all between chains 019 and 020.
- **One step list has run twice as written.** The two-account access walk of `verification/access-defects/browser-check/README.md`
  ran on 2026-11-19 and again as B-1 on 2026-11-20. The other five S4 rows use the second account for different steps.
- **Repeats inside a chain are the common kind.** 89 of 182 rows state that they re-ran or were ported from an earlier walk: tip
  against base, unfixed against fixed, a re-walk after a fix round, or N timed runs of one script.

**P-5 (Verified by search). After the Save-flow runner was proposed, no later chain used the script it was to be promoted from.**
`save-scenario.js` is cited only by its own chain's documents and the carriers (`grep -rl save-scenario`). Its one re-use was a
production copy in the same chain on the same day. Chains 016, 017, 018 and fix-image-uploader-url then walked Save paths with new
scripts that read other things: a send gate, the timing of the saver's own Pusher notice over 15 runs, a capped save's refusal, a
second tab's update.

**P-6 (Observed, keyword rule over the tallies' trouble cells). The recorded failures are scaffolding failures.** 134 of 182 rows
state some trouble. By keyword, a row counting in each class it matches: typed text, a click or a key that did not land, 27; the
profile signed in when signed out was wanted, or the reverse, or held by another session, 17; a result transcribed, lost or not
writable by the walk itself, 15; a wrong selector or predicate, 9; browser tools absent or disconnected, 4; 70 match no class. 21 rows
produced no evidence (4 discarded, 4 not run, 13 post-push looks left undecided). One transcription reported the inverse of the
truth (`uat/closed/016-send-check-validity-uat.md`, "Superseded walk read, disclosed").

### Part 3: what does a walk cost?

**C-1 (Verified, query run 2026-11-28). Walker cost is recorded and countable.** `~/.claude/tools/economics.db` table `requests` has
an `agent` column; joined to `sources.path` it gives the project folder. For folders under `-usr-local-bin-hooks*`: 63
`browser-walker` runs, 2,422 requests, **$36.45** at list price, from 2026-11-11 to 2026-11-28T03:26Z (the database's last request is
04:23Z that day). Per run: median $0.43, largest $2.53; median 3.6 minutes from first to last request, 391 minutes in all. The price
formula is `cc-usage.py` `cost`. Statbot's folders hold 81 runs and $51.25 over the same table. This answers the brief's unchecked
item: the costs are countable, per run and per project.

**C-2 (Observed, retrospectives). The larger cost sits in the session around the walk and is not separable.** A UAT-role session
started only to hold a browser for a production look cost $2.64 and $2.62 in the 2026-11-20 batch, of which the walker was $0.65 and
$0.30. Hand setup of a served build recurs in 71 rows and is billed inside the stage's own row.

**C-3 (Observed, retrospectives). What builds of this kind have cost here.** Record-tool fixer chains: $20.50
(`fix-uat-local-stack-id-sequence`), $32.12 (`fix-hooks-record-shared-engine`), $18.56 in stage sessions
(`fix-website-dependency-audit`). A planned chain: $216.25 (016, 122 production lines). Statbot's runner: $1,485.73.

### Hypotheses

**H-1. A Save-flow runner parameterised by tree, stored shape, act and expected values would not have served chains 016 to 018
without new code.** Confidence: medium. Basis: P-5. Fastest disconfirming test: write chain 017's walk 6 and chain 018's walk B1 as
parameter rows of `save-scenario.js`'s four acts (`save`, `classic`, `v2`, `fail`); if both fit, the hypothesis is wrong. Missing
telemetry: none; the test is a desk exercise over committed scripts.

**H-2. A session pre-check and a result file written by the script would have prevented most of the 28 rows in P-6's second and third
classes** (17 and 15, four in both). Confidence: medium. Fastest disconfirming test: read those 28 rows' passages and mark each as prevented or not by those two
features. Missing telemetry: walks do not record the profile's sign-in state at start.

## System Weaknesses

- **Borrowed Playwright.** At least 33 of the 61 scripts load Playwright from a hard-coded cache path: 16 from
  `~/.cache/qa-083-harness` (a Statbot QA harness, version 1.57.0) and 17 from two `~/.npm/_npx/` folders that are the
  `@playwright/mcp` server's own installs (1.65.0-alpha). A cache clean, or a change of the walker's MCP pin, breaks re-running them.
  Detect: `node -e "require('<path>')"` per distinct path.
- **One kept profile, two opposite needs.** Signed-out walks found it signed in and signed-in walks found it signed out (P-6); it is
  also shared across steering threads. Detect: read `/api/auth/session` as a walk's first step.
- **A deciding value can pass through a helper's transcription.** Detect: a row whose evidence file is a table typed by the walker.
- **Local builds are stood up by hand each time** (71 rows). This is item 3 of the carrier, `serve <sha>`.

## Instrumentation Gaps

- **Normal:** a walk's result file does not record the profile's sign-in state, the served commit or the script's own hash. With
  those, a re-run is comparable to its first run.
- **Normal:** the economics database carries no chain or walk label on a `browser-walker` run, so cost per walk shape needs the
  parent session's name.
- **Debug:** none needed.

## Options

Each names who acts. Costs rest on C-1 to C-3. Steering puts the choice; under `references/escalation.md` the session that puts it
has a helper try to refute the conclusions the options rest on (R-1 to R-3, P-4, C-1) first.

| # | Option | What it changes | Cost, from the record |
|---|---|---|---|
| 1 | **Agent: build nothing.** Close item 1 of the carrier. | Nothing. Walks stay chain-local scripts and walker briefs. | No build cost. The walker spend continues at about $36 per 18 days, with the failures of P-6 and the borrowed Playwright. |
| 2 | **Agent: build a small shared harness in the hooks record's `tools/`.** A pinned Playwright, three launch modes (clean signed-out, the kept profile with a sign-in pre-check, a second-account profile), the challenge stop, a write counter, and a result file with pass or fail per step. Step files stay with each chain. The two-account access walk and the signed-out editor walk become its first two step files. | Replaces the scaffolding every chain rewrites (P-4) and addresses the profile-state and transcription classes (P-6). Covers the 72 production rows' shapes at once; the 94 local-build rows only once a build can be served by script. | A fixer-scale record-tool build has cost $18.56 to $32.12 here; a planned chain $216.25. Which route is steering's scoping. |
| 3 | **Agent: Option 2, then a parameterised Save-flow runner.** | As 2, plus one call per Save-path row on tip and base trees. | As 2, plus a second build that needs `serve <sha>` (carrier item 3) first. Its fit to later chains is hypothesis H-1. |
| 4 | **Agent: adapt Statbot's runner to hooks.gg.** | A second site model, a wider command set, a WebSocket rule and another sign-in model inside the Statbot record's tool. | A chain in the Statbot record. The comparable is $1,485.73. |

**Recommendation: Option 2.** It is the smallest build that removes what actually repeats, its cost class is known from this record,
and it does not depend on the other two builds. Option 4 is ruled out by Part 1. Option 3's second half is OQ-2.

## Open Questions

| # | Question | Whose | What would close it |
|---|---|---|---|
| OQ-1 | Which option? | Owner | His selection, recorded in `steering/hooks-cleanup-rulings.md`. |
| OQ-2 | **OPEN QUESTION: does the Save-flow runner he chose need building at all, now or later?** His selection named it beside the walk runner. Its sibling capabilities in this research are the shared harness (Option 2), `serve <sha>` and the local stack (carrier item 3). P-5 shows no later chain used its seed script, and H-1 says its parameters may be too narrow; neither is a determination that it needs nothing. | Owner, after H-1 | H-1's desk test, then his word: build after `serve <sha>`, defer to the next Save-path chain, or drop. |
| OQ-3 | Where does a runner live? This record's retrospective of 2026-11-20 says "a new runner under `agent-output/tools/`"; the batch retrospective `fixes-2026-11-23-steering-hooks-fixer` says "A pinned runner under `~/.claude/tools/` would take a step file and a base URL and write per-step JSON". The carrier and TODO Y-4 say the hooks record. Statbot's folders hold 81 walker runs of their own (C-1). | Owner, through steering or pi | His word on one home. |
| OQ-4 | May a scripted walk save, delete or send on production as a test account on a standing basis, or on his word per chain as now? 29 production rows in 10 chains state a save, delete, send or other state change. | Owner | His word; until then a runner's production step files write nothing by default. |
| OQ-5 | Does `serve <sha>` (carrier item 3) go before the runner? 94 of 182 walks need a served build. | Steering's scoping | The order set when the carrier's next build is scoped. |

## Remaining Gaps

| # | Unknown | Blocker | Required action | Owner |
|---|---|---|---|---|
| 1 | Whether the tallies are complete. Helper P said it may have missed looks; it read the 016 and 017 deployment records by headings and `grep` only. | Classification by helpers over about 5 MB of documents; eight rows checked by me. | A second pass over those two records, or a cross-check of every `walk*` folder under `verification/` (42) against Appendix A. | Researcher, if the count is disputed |
| 2 | Cost of the stage's own share of a walk. | Not separable in the economics database (C-2). | A label on walk turns, or timing a walk done both ways. | Unassigned |
| 3 | Whether R-6's pieces copy cleanly. | Nothing was built. | The build's own first step, if Option 2 is chosen. | The stage that builds |
| 4 | H-1 and H-2. | Desk tests not run. | The tests named under each. | Researcher, on steering's word |
| 5 | Walker runs after 2026-11-28T04:23Z. | The database's last collection. | Re-run C-1's query after `econ.py collect`. | Anyone |
| 6 | The 11 owner-driven rows of chains 012 and 013 are outside the 182. | Excluded by the combining rule. | None needed for the choice. | Deferred |
| 7 | 70 of 134 troubled rows match no keyword class in P-6. | A keyword rule over helper-written cells. | Read and class them by hand. | Researcher, if P-6 is disputed |

## Recommendations (investigation only)

1. Put OQ-1 to the owner with OQ-2 beside it; OQ-3 to OQ-5 do not block his choice.
2. If Option 2 or 3 is chosen, run H-1's desk test before the Save-flow runner is scoped.
3. Whatever is chosen, the borrowed Playwright paths (System Weaknesses) are a standing risk to the scheduled post-deploy kits'
   re-runs and are worth an `INBOX.md` entry from steering.

## Handoff

No stage consumes this document. `steering-hooks-cleanup` reads it and puts the choice to the owner. If he chooses a build, steering's
scoping decides the route; a planner would mint its own ID and cite this document by name.

## Appendix A: the 182 browser-walk rows

Generated from the three helper tallies by the combining rule in § Methodology. `T` is the tally (P post-deploy and baseline looks, U UAT walks, Q other stages' pre-release walks). `Shape` is the rule of finding P-3. The source cell is the helper's citation into this record; rows 1 to 62 were classified by one helper, 63 to 105 by a second, 106 to 182 by a third.

| # | T | Chain | Stage | Date (UTC) | Shape | Driver | Outcome | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | P | 018 | qa | 2026-11-20 04:09 | S2 | by hand | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:40` |
| 2 | P | 018 | qa | 2026-11-20 04:09 | S2 | by hand | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:58` |
| 3 | P | 018 | qa | 2026-11-20 05:22 | S1 | by hand | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:68` |
| 4 | P | 018 | uat | 2026-11-20 13:38 | S1 | by hand | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:43` |
| 5 | P | 018 | uat | 2026-11-20 13:45 | S2 | by hand | PASS | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:43` |
| 6 | P | 018 | uat | 2026-11-20 13:45 | S2 | by hand | PASS | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:70` |
| 7 | P | 018 | qa | 2026-11-20 13:42 | S1 | walker | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:61` |
| 8 | P | 018 | qa | 2026-11-20 13:45 | S3 | walker | UNDECIDED | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:61` |
| 9 | P | 018 | qa | 2026-11-20 13:47 | S2 | walker | PASS | `handoff/closed/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md:61` |
| 10 | P | 020 | qa | 2026-11-27 14:08 | S2 | by hand | UNDECIDED | `handoff/closed/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md:71` |
| 11 | P | 020 | devops | 2026-11-28 03:37 | S1 | script | UNDECIDED | `handoff/closed/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md:76` |
| 12 | P | 020 | devops | 2026-11-28 03:38 | S1 | script | UNDECIDED | `handoff/closed/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md:73` |
| 13 | P | fix-api-secret-compare | qa | 2026-11-21 18:43 | S3 | by hand | PASS | `handoff/closed/fix-api-secret-compare-post-deploy-2026-11-21.md:35` |
| 14 | P | fix-decorator-offsets | devops | 2026-11-22 ~22:4 | S1 | walker | PASS | `handoff/closed/fix-decorator-offsets-post-deploy-browser-look-2026-11-22.md:37` |
| 15 | P | fix-desktop-draft-as-typed | qa | 2026-11-21 11:28 | S3 | by hand | UNDECIDED | `handoff/closed/fix-desktop-draft-as-typed-post-deploy-2026-11-21.md:57` |
| 16 | P | fix-desktop-draft-as-typed | qa | 2026-11-21 11:36 | S3 | by hand | PASS | `handoff/closed/fix-desktop-draft-as-typed-post-deploy-2026-11-21.md:76` |
| 17 | P | fix-emoji-pretransform-widths | devops | 2026-11-23 ~08:2 | S1 | walker | PASS | `handoff/closed/fix-emoji-pretransform-widths-post-deploy-2026-11-23.md:47` |
| 18 | P | fix-emoji-pretransform-widths | devops | 2026-11-23 ~08:2 | S1 | walker | UNDECIDED | `handoff/closed/fix-emoji-pretransform-widths-post-deploy-2026-11-23.md:52` |
| 19 | P | fix-get-one-absent-not-found | qa | 2026-11-21 10:01 | S2 | by hand | UNDECIDED | `handoff/closed/fix-get-one-absent-not-found-post-deploy-2026-11-21.md:55` |
| 20 | P | fix-get-one-absent-not-found | qa | 2026-11-21 10:13 | S2 | by hand | PASS | `handoff/closed/fix-get-one-absent-not-found-post-deploy-2026-11-21.md:69` |
| 21 | P | fix-import-save-conflict | qa | 2026-11-21 08:57 | S2 | by hand | FAIL | `handoff/closed/fix-import-save-conflict-post-deploy-2026-11-21.md:68` |
| 22 | P | fix-message-not-found | qa | 2026-11-21 07:35 | S2 | by hand | UNDECIDED | `handoff/closed/fix-message-not-found-post-deploy-2026-11-21.md:45` |
| 23 | P | fix-message-not-found | qa | 2026-11-21 07:53 | S2 | by hand | FAIL | `handoff/closed/fix-message-not-found-post-deploy-2026-11-21.md:61` |
| 24 | P | fix-personal-message-access | qa | 2026-11-19 23:45 | S1 | by hand | UNDECIDED | `handoff/closed/fix-personal-message-access-post-deploy-2026-11-20.md:49` |
| 25 | P | fix-personal-message-access | uat | 2026-11-19 08:58 | S4 | walker | UNDECIDED | `handoff/closed/fix-personal-message-access-post-deploy-2026-11-20.md:63` |
| 26 | P | fix-personal-message-access | uat | 2026-11-20 01:37 | S2 | by hand | PASS | `handoff/closed/fix-personal-message-access-post-deploy-2026-11-20.md:51` |
| 27 | P | fix-personal-message-access | uat | 2026-11-20 01:41 | S4 | walker | PASS | `handoff/closed/fix-personal-message-access-post-deploy-2026-11-20.md:65` |
| 28 | P | fix-recent-message-ids | uat | 2026-11-21 06:46 | S2 | by hand | UNDECIDED | `handoff/closed/fix-recent-message-ids-post-deploy-2026-11-21.md:55` |
| 29 | P | fix-recent-message-ids | uat | 2026-11-21 06:48 | S3 | by hand | PASS | `handoff/closed/fix-recent-message-ids-post-deploy-2026-11-21.md:59` |
| 30 | P | fix-recent-message-ids | uat | 2026-11-21 06:49 | S4 | walker | PASS | `handoff/closed/fix-recent-message-ids-post-deploy-2026-11-21.md:63` |
| 31 | P | 016 | uat | 2026-11-11 14:07 | S2 | script | UNDECIDED | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:20` |
| 32 | P | 016 | uat | 2026-11-11 14:11 | S3 | script | UNDECIDED | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:37` |
| 33 | P | 016 | uat | 2026-11-11 18:35 | S2 | script | PASS | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:56` |
| 34 | P | 016 | uat | 2026-11-11 18:36 | S3 | script | UNDECIDED | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:57` |
| 35 | P | 016 | uat | 2026-11-11 18:36 | S3 | script | UNDECIDED | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:57` |
| 36 | P | 016 | uat | 2026-11-11 18:40 | S3 | script | UNDECIDED | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:57` |
| 37 | P | 016 | uat | 2026-11-11 18:42 | S3 | script | PASS | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:57` |
| 38 | P | 016 | uat | 2026-11-11 18:43 | S3 | script | PASS | `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:58` |
| 39 | P | 019 | qa | 2026-11-23 | S2 | by hand | UNDECIDED | `handoff/closed/slate-formatting-link-targets-post-deploy-2026-11-25.md:36` |
| 40 | P | 019 | devops | 2026-11-25 16:41 | S1 | script | UNDECIDED | `handoff/closed/slate-formatting-link-targets-post-deploy-2026-11-25.md:61` |
| 41 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | UNDECIDED | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 42 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | UNDECIDED | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 43 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | PASS | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 44 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | PASS | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 45 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | PASS | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 46 | P | fix-website-save-gate-embeds | uat | 2026-11-11 21:04 | S3 | walker | UNDECIDED | `handoff/closed/save-gate-embeds-owner-checks-on-hooks-gg-2026-11-11.md:51` |
| 47 | P | 017 | uat | 2026-11-20 02:47 | S3 | script | PASS | `handoff/017-existing-items-backlog-post-deploy-2026-11-19.md:58` |
| 48 | P | 017 | uat | 2026-11-20 ~02:5 | S3 | script | UNDECIDED | `handoff/017-existing-items-backlog-post-deploy-2026-11-19.md:80` |
| 49 | P | 017 | uat | 2026-11-20 02:55 | S3 | script | PASS | `handoff/017-existing-items-backlog-post-deploy-2026-11-19.md:80` |
| 50 | P | 017 | uat | 2026-11-20 02:56 | S3 | script | PASS | `handoff/017-existing-items-backlog-post-deploy-2026-11-19.md:89` |
| 51 | P | fix-image-uploader-url | devops | 2026-11-23 18:39 | S2 | walker | UNDECIDED | `deployment/closed/fix-image-uploader-url-deployment.md:90` |
| 52 | P | fix-image-uploader-url | devops | 2026-11-23 18:42 | S1 | script | PASS | `deployment/closed/fix-image-uploader-url-deployment.md:90` |
| 53 | P | fix-cut-collapsed-caret | devops | 2026-11-22 20:16 | S2 | walker | NOT-RUN | `deployment/closed/fix-cut-collapsed-caret-deployment.md:77` |
| 54 | P | fix-cut-collapsed-caret | devops | 2026-11-22 20:17 | S1 | walker | PASS | `deployment/closed/fix-cut-collapsed-caret-deployment.md:77` |
| 55 | P | fix-normalize-fence-loop | devops | 2026-11-23 ~15:2 | S2 | walker | PASS | `deployment/closed/fix-normalize-fence-loop-deployment.md:76` |
| 56 | P | fix-dialog-closes-on-first-portal-load | uat | 2026-11-18 ~22:5 | S3 | walker | PASS | `handoff/closed/upload-message-dialog-closes-on-first-portal-load-2026-11-08.md:67` |
| 57 | P | fix-dialog-closes-on-first-portal-load | uat | 2026-11-18 ~22:5 | S3 | walker | PASS | `handoff/closed/upload-message-dialog-closes-on-first-portal-load-2026-11-08.md:70` |
| 58 | P | fix-dialog-closes-on-first-portal-load | uat | 2026-11-18 ~22:5 | S3 | walker | PASS | `handoff/closed/upload-message-dialog-closes-on-first-portal-load-2026-11-08.md:70` |
| 59 | P | fix-dialog-closes-on-first-portal-load | uat | 2026-11-18 ~22:5 | S3 | walker | PASS | `handoff/closed/upload-message-dialog-closes-on-first-portal-load-2026-11-08.md:70` |
| 60 | P | 019 | devops | 2026-11-25 17:07 | S1 | script | UNDECIDED | `verification/019/devops/stage1-prod-editor-loads.txt:1` |
| 61 | P | 015 | uat | 2026-11-08 22:37 | S4 | script | PASS | `handoff/closed/bug-evaluation-fixes-post-deploy-2026-11-08.md:35` |
| 62 | P | 015 | uat | 2026-11-08 23:02 | S4 | script | PASS | `handoff/closed/bug-evaluation-fixes-post-deploy-2026-11-08.md:36` |
| 63 | U | 014 | uat | 2026-08-27 04:46 | S5 | not stated | NOT-RUN | `uat/closed/014-test-suite-cleanup-uat.md:43-78` |
| 64 | U | 014 | uat | 2026-08-27 ~05:3 | S5 | by hand | MIXED | `uat/closed/014-test-suite-cleanup-uat.md:332-383` |
| 65 | U | 014 | uat | 2026-08-27 06:16 | S5 | by hand | PASS | `uat/closed/014-test-suite-cleanup-uat.md:387-440` |
| 66 | U | 015 | uat | 2026-11-08 14:45 | S5 | script | MIXED | `uat/closed/015-bug-evaluation-fixes-uat.md:39-67; verification/015/uat/README.md` |
| 67 | U | 015 | uat | 2026-11-08 19:49 | S5 | script | MIXED | `uat/closed/015-bug-evaluation-fixes-uat.md:69-77` |
| 68 | U | 015 | uat | 2026-11-08 20:10 | S5m | script | PASS | `uat/closed/015-bug-evaluation-fixes-uat.md:79-85,105` |
| 69 | U | 015 | uat | 2026-11-08 20:38 | S5 | script | FAIL | `uat/closed/015-bug-evaluation-fixes-uat.md:86` |
| 70 | U | 015 | uat | 2026-11-08 20:51 | S5 | script | PASS | `uat/closed/015-bug-evaluation-fixes-uat.md:88-92` |
| 71 | U | 015 | uat | 2026-11-08 21:14 | S5m | script | MIXED | `uat/closed/015-bug-evaluation-fixes-uat.md:94-103` |
| 72 | U | 015 | uat | 2026-11-08 befor | S6 | script | FAIL | `uat/closed/015-bug-evaluation-fixes-uat.md:217` |
| 73 | U | 015 | uat | 2026-11-08 22:56 | S6 | script | PASS | `uat/closed/015-bug-evaluation-fixes-uat.md:215-217` |
| 74 | U | 015 | uat | 2026-11-08 23:02 | S4 | script | PASS | `uat/closed/015-bug-evaluation-fixes-uat.md:214` |
| 75 | U | 016 | uat | 2026-11-11 ~13:5 | S5 | walker steps | MIXED | `uat/closed/016-send-check-validity-uat.md:29-56` |
| 76 | U | 016 | uat | 2026-11-11 | S5 | walker steps | PASS | `uat/closed/016-send-check-validity-uat.md:44-45` |
| 77 | U | 016 | uat | 2026-11-11 | S5 | walker steps | DISCARDED | `uat/closed/016-send-check-validity-uat.md:56` |
| 78 | U | 016 | uat | 2026-11-11 13:58 | S5 | script | PASS | `uat/closed/016-send-check-validity-uat.md:33-42,114-122` |
| 79 | U | 016 | uat | 2026-11-11 | S5 | script | PASS | `uat/closed/016-send-check-validity-uat.md:33,46-50` |
| 80 | U | 017 | uat | 2026-11-19 09:22 | S5 | walker steps | MIXED | `uat/closed/017-existing-items-backlog-uat.md:35-50; verification/017/uat/walk-1` |
| 81 | U | 017 | uat | 2026-11-19 ~09:3 | S5 | walker steps | PASS | `uat/closed/017-existing-items-backlog-uat.md:46-49; verification/017/uat/walk-2` |
| 82 | U | 017 | uat | 2026-11-19 10:02 | S5 | walker steps | FAIL | `uat/closed/017-existing-items-backlog-uat.md:43,51-61,83` |
| 83 | U | 017 | uat | 2026-11-19 10:15 | S5 | walker steps | PASS | `uat/closed/017-existing-items-backlog-uat.md:43,61; verification/017/uat/walk-4/part1-results.md` |
| 84 | U | 017 | uat | 2026-11-19 10:23 | S5 | walker steps | PASS | `uat/closed/017-existing-items-backlog-uat.md:52,61; verification/017/uat/walk-5` |
| 85 | U | 017 | uat | 2026-11-19 10:33 | S5 | walker+script | FAIL | `uat/closed/017-existing-items-backlog-uat.md:22,85-93` |
| 86 | U | 017 | uat | 2026-11-19 18:44 | S5 | walker+script | PASS | `uat/closed/017-existing-items-backlog-uat.md:97-135` |
| 87 | U | 017 | uat | 2026-11-19 18:57 | S5 | walker steps | PASS | `uat/closed/017-existing-items-backlog-uat.md:124-132; verification/017/uat/walk-8/results.md` |
| 88 | U | 018 | uat | 2026-11-20 (befo | S5 | walker steps | PASS | `uat/closed/018-next-upgrade-save-size-cap-uat.md:37-65` |
| 89 | U | 018 | uat | 2026-11-20 | S5 | walker steps | PASS | `uat/closed/018-next-upgrade-save-size-cap-uat.md:58-65,146` |
| 90 | U | 018 | uat | 2026-11-20 | S5 | walker steps | PASS | `uat/closed/018-next-upgrade-save-size-cap-uat.md:70-73,88` |
| 91 | U | 018 | uat | 2026-11-20 | S5 | walker+script | PASS | `uat/closed/018-next-upgrade-save-size-cap-uat.md:66-67,74-75,88` |
| 92 | U | 018 | uat | 2026-11-20 | S5m | walker+script | PASS | `uat/closed/018-next-upgrade-save-size-cap-uat.md:68-69,74` |
| 93 | U | 018 | uat | 2026-11-20 | S5 | walker+script | MIXED | `uat/closed/018-next-upgrade-save-size-cap-uat.md:47,74,86` |
| 94 | U | 019 | uat | 2026-11-25 | S5 | walker steps | PASS | `uat/closed/019-slate-formatting-discord-engine-uat.md:46-88` |
| 95 | U | 019 | uat | 2026-11-25 | S5 | script | PASS | `uat/closed/019-slate-formatting-discord-engine-uat.md:48-56` |
| 96 | U | 019 | uat | 2026-11-25 | S5m | by hand | PASS | `uat/closed/019-slate-formatting-discord-engine-uat.md:44,97-103` |
| 97 | U | 020 | uat | 2026-11-27 | S5 | walker+script | MIXED | `uat/closed/020-slate-editor-rebuild-uat.md:174-228` |
| 98 | U | 020 | uat | 2026-11-27 | S5 | walker+script | MIXED | `uat/closed/020-slate-editor-rebuild-uat.md:198-228` |
| 99 | U | 020 | uat | 2026-11-27 13:55 | S5 | walker+script | MIXED | `uat/closed/020-slate-editor-rebuild-uat.md:214-220` |
| 100 | U | 020 | uat | 2026-11-27 13:30 | S5m | by hand | FAIL | `uat/closed/020-slate-editor-rebuild-uat.md:197-201,263` |
| 101 | U | 020 | uat | 2026-11-28 02:50 | S5 | walker+script | PASS | `uat/closed/020-slate-editor-rebuild-uat.md:29-90` |
| 102 | U | 020 | uat | 2026-11-28 03:05 | S5 | walker+script | PASS | `uat/closed/020-slate-editor-rebuild-uat.md:76-90,115-117` |
| 103 | U | 020 | uat | 2026-11-28 03:23 | S5m | walker+script | PASS | `uat/closed/020-slate-editor-rebuild-uat.md:86,110-113` |
| 104 | U | 020 | uat | 2026-11-28 03:26 | S5m | by hand | PASS | `uat/closed/020-slate-editor-rebuild-uat.md:71` |
| 105 | U | access-defects | uat | 2026-11-19 08:56 | S4 | walker+script | FAIL | `verification/access-defects/browser-check/README.md` |
| 106 | Q | 015 | implementer | 2026-11-08 07:25 | S5 | script | PASS | `verification/015/m3-chrome-read/README.md:1-24` |
| 107 | Q | 015 | implementer | 2026-11-08 07:2x | S5 | script | DISCARDED | `verification/015/m3-chrome-read/README.md:8` |
| 108 | Q | 015 | implementer | 2026-11-08 07:2x | S5 | script | DISCARDED | `verification/015/m3-chrome-read/README.md:35 (files run-others-attempt1/2)` |
| 109 | Q | 015 | implementer | 2026-11-08 07:25 | S5 | script | PASS | `verification/015/m3-chrome-read/README.md:19-33` |
| 110 | Q | 015 | implementer | 2026-11-08 08:1x | S5 | script | MIXED | `verification/015/d28-folder-switch/README.md:10-13` |
| 111 | Q | 015 | implementer | 2026-11-08 08:19 | S5 | script | FAIL | `verification/015/d28-folder-switch/README.md:14` |
| 112 | Q | 015 | implementer | 2026-11-08 08:19 | S5 | script | FAIL | `verification/015/d28-folder-switch/README.md:15` |
| 113 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | FAIL | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:79-85` |
| 114 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | FAIL | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:81-82` |
| 115 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | FAIL | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:82` |
| 116 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | FAIL | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:82-83` |
| 117 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | FAIL | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:86-102` |
| 118 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | PASS | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:103-118` |
| 119 | Q | 015 | analysis | 2026-11-08 21:1x | S5 | script | PASS | `analysis/closed/015-bug-evaluation-fixes-upload-dialog-analysis.md:119-126` |
| 120 | Q | 015 | qa-phase1 | 2026-11-08 07:27 | S6 | by hand | PASS | `verification/015/qa-m4-offline-instrument-run1.txt:1-8` |
| 121 | Q | 016 | qa-phase1 | 2026-11-11 | S? | walker steps | unknown | `qa/closed/016-send-check-validity-qa.md:404` |
| 122 | Q | 017 | qa-phase1 | 2026-11-18 | S5 | by hand | PASS | `qa/closed/017-existing-items-backlog-qa.md:67` |
| 123 | Q | 017 | qa-phase1 | 2026-11-18 | S5 | walker steps | FAIL | `qa/closed/017-existing-items-backlog-qa.md:69,142` |
| 124 | Q | 017 | qa-phase2 | 2026-11-19 | S5 | walker+script | MIXED | `qa/closed/017-existing-items-backlog-m2-qa.md:340-348` |
| 125 | Q | 017 | qa-phase2 | 2026-11-19 | S5 | walker+script | MIXED | `qa/closed/017-existing-items-backlog-m2-qa.md:347-348` |
| 126 | Q | 017 | qa-phase2 | 2026-11-19 | S5 | walker+script | FAIL | `qa/closed/017-existing-items-backlog-m2-qa.md:348-358` |
| 127 | Q | 017 | qa-phase2 | 2026-11-19 | S5 | walker+script | PASS | `qa/closed/017-existing-items-backlog-m2-qa.md:350-358` |
| 128 | Q | 019 | analysis | 2026-11-23 | S5 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:74-90` |
| 129 | Q | 019 | analysis | 2026-11-23 | S5 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:74-90` |
| 130 | Q | 019 | analysis | 2026-11-23 | S5 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:106-132` |
| 131 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:153-155` |
| 132 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:300` |
| 133 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:307` |
| 134 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:310` |
| 135 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:337` |
| 136 | Q | 019 | analysis | 2026-11-23 | S6 | not stated | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:375-384` |
| 137 | Q | 019 | analysis | 2026-11-23 17:26 | S1 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:437-440` |
| 138 | Q | 019 | analysis | 2026-11-23 17:2x | S1 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:441-442` |
| 139 | Q | 019 | analysis | 2026-11-23 18:00 | S5 | script | PASS | `analysis/closed/019-slate-formatting-discord-engine-analysis.md:448-466` |
| 140 | Q | 019 | qa-phase1 | 2026-11-24 03:56 | S6 | walker steps | PASS | `verification/019/qa/discord-quote-probe/walk.md:1-30` |
| 141 | Q | 019 | qa-phase1 | 2026-11-24 | S5 | walker+script | FAIL | `qa/closed/019-slate-formatting-discord-engine-qa.md:1494-1503` |
| 142 | Q | 019 | qa-phase1 | 2026-11-24 | S5 | walker+script | FAIL | `qa/closed/019-slate-formatting-discord-engine-qa.md:1494-1503` |
| 143 | Q | 019 | qa-phase1 | 2026-11-24 | S5 | walker+script | FAIL | `qa/closed/019-slate-formatting-discord-engine-qa.md:1494-1503` |
| 144 | Q | 019 | qa-phase1 | 2026-11-24 | S5 | walker+script | NOT-RUN | `qa/closed/019-slate-formatting-discord-engine-qa.md:1566-1573` |
| 145 | Q | 019 | qa-phase1 | 2026-11-25 | S5 | walker+script | FAIL | `qa/closed/019-slate-formatting-discord-engine-qa.md:1803-1818` |
| 146 | Q | 019 | qa-phase2 | 2026-11-24 | S5 | not stated | MIXED | `qa/closed/019-slate-formatting-discord-engine-m6-qa.md:325` |
| 147 | Q | 019 | qa-phase2 | 2026-11-25 | S5 | walker+script | PASS | `qa/closed/019-slate-formatting-discord-engine-m6-qa.md:452,456` |
| 148 | Q | 019 | qa-phase2 | 2026-11-25 | S5 | walker+script | MIXED | `qa/closed/019-slate-formatting-discord-engine-m6-qa.md:453` |
| 149 | Q | 019 | qa-phase2 | 2026-11-25 | S5 | walker+script | PASS | `qa/closed/019-slate-formatting-discord-engine-m6-qa.md:453,456` |
| 150 | Q | 019 | qa-phase3 | 2026-11-25 16:56 | S6 | by hand | PASS | `qa/closed/website-48eb60a-release-tip-qa.md:98-125` |
| 151 | Q | 020 | analysis | 2026-11-26 | S6 | walker steps | PASS | `analysis/closed/020-slate-editor-rebuild-analysis.md:67,295,419-440` |
| 152 | Q | 020 | qa-phase1 | 2026-11-26 02:38 | S1 | by hand | PASS | `qa/closed/020-slate-editor-rebuild-qa.md:241-246` |
| 153 | Q | 020 | qa-phase1 | 2026-11-26 03:08 | S1 | by hand | PASS | `qa/closed/020-slate-editor-rebuild-qa.md:373` |
| 154 | Q | 020 | qa-phase1 | 2026-11-26 10:13 | S6 | by hand | PASS | `verification/020/qa/phase1/rev5/discord-box-copy-types.md:1-14` |
| 155 | Q | 020 | qa-phase2 | 2026-11-28 00:23 | S5 | script | PASS | `qa/closed/020-slate-editor-rebuild-qa.md:1248-1262` |
| 156 | Q | 020 | qa-phase2 | 2026-11-28 02:13 | S5 | script | PASS | `qa/closed/020-slate-editor-rebuild-qa.md:1263` |
| 157 | Q | 020 | qa-phase2 | 2026-11-28 | S5 | script | PASS | `qa/closed/020-slate-editor-rebuild-qa.md:1264-1268` |
| 158 | Q | 020 | implementer | 2026-11-27 | S5 | script | FAIL | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:355-361` |
| 159 | Q | 020 | implementer | 2026-11-27 | S5 | script | FAIL | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:362-364` |
| 160 | Q | 020 | implementer | 2026-11-27 | S5 | script | PASS | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:365-366` |
| 161 | Q | 020 | implementer | 2026-11-27 | S5 | script | unknown | `verification/020/implementation/fix-uat/base/walk-stack-1.json (no prose)` |
| 162 | Q | 020 | implementer | 2026-11-27 | S5 | script | PASS | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:373-379` |
| 163 | Q | 020 | implementer | 2026-11-27 | S5 | script | FAIL | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:373-379` |
| 164 | Q | 020 | implementer | 2026-11-28 | S5 | script | FAIL | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:563-574` |
| 165 | Q | 020 | implementer | 2026-11-28 | S5 | script | MIXED | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:576-578` |
| 166 | Q | 020 | implementer | 2026-11-28 | S5 | script | PASS | `implementation/closed/020-slate-editor-rebuild-m2-implementation.md:573-578` |
| 167 | Q | 020 | steering-helper | 2026-11-27 16:4x | S1 | script | FAIL | `steering/020-rulings.md:830-841` |
| 168 | Q | 020 | steering-helper | 2026-11-27 21:4x | S6 | walker steps | PASS | `verification/020/steering/arrow-oracle/README.md:1-12` |
| 169 | Q | 020 | steering-helper | 2026-11-27 21:4x | S1 | walker steps | FAIL | `verification/020/steering/arrow-oracle/README.md:13-20` |
| 170 | Q | 020 | steering-helper | 2026-11-27 | S6 | walker steps | NOT-RUN | `verification/020/steering/arrow-oracle/repeat/README.md:3` |
| 171 | Q | fix-desktop-draft-as-typed | qa-phase2 | 2026-11-21 | S5 | walker steps | PASS | `qa/closed/fix-desktop-draft-as-typed-qa.md:41-74` |
| 172 | Q | fix-desktop-draft-as-typed | qa-phase2 | 2026-11-21 11:22 | S5 | by hand | PASS | `verification/fix-desktop-draft-as-typed/qa/leave-prompt-and-field-results.md:1-12` |
| 173 | Q | fix-emoji-pretransform-widths | qa-phase2 | 2026-11-22 | S5 | walker steps | DISCARDED | `qa/closed/fix-emoji-pretransform-widths-qa.md:89` |
| 174 | Q | fix-emoji-pretransform-widths | qa-phase2 | 2026-11-23 08:xx | S5 | walker steps | PASS | `qa/closed/fix-emoji-pretransform-widths-qa.md:22,89-113` |
| 175 | Q | fix-image-uploader-url | qa-phase2 | 2026-11-23 17:0x | S5 | walker steps | MIXED | `qa/closed/fix-image-uploader-url-qa.md:116-139` |
| 176 | Q | fix-image-uploader-url | qa-phase2 | 2026-11-23 18:1x | S5 | walker steps | PASS | `qa/closed/fix-image-uploader-url-qa.md:318-340` |
| 177 | Q | fix-image-uploader-url | qa-phase2 | 2026-11-23 18:2x | S5 | walker steps | PASS | `qa/closed/fix-image-uploader-url-qa.md:423-440` |
| 178 | Q | fix-website-save-gate-embeds | qa-phase2 | 2026-11-11 10:0x | S5 | walker+script | PASS | `qa/closed/fix-website-save-gate-embeds-qa.md:112-130` |
| 179 | Q | fix-normalize-fence-loop | qa-phase2 | 2026-11-23 09:xx | S5 | walker steps | PASS | `qa/closed/fix-normalize-fence-loop-qa.md:108-125` |
| 180 | Q | fix-import-save-conflict | qa-phase2 | 2026-11-21 08:xx | S5 | walker steps | PASS | `qa/closed/fix-import-save-conflict-qa.md:89-110` |
| 181 | Q | fix-message-link-import-empty | qa-phase2 | 2026-11-21 10:34 | S2 | by hand | PASS | `qa/closed/fix-message-link-import-empty-production-read.md:39-58` |
| 182 | Q | fix-personal-message-access | qa-phase2 | 2026-11-19 | S1 | by hand | unknown | `qa/closed/fix-personal-message-access-qa.md:339-340` |
