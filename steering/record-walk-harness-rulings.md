# Rulings — fixer chain record-walk-harness (hooks record tool)

Steering: `steering-hooks-cleanup` (coordinator `steering-coordinator`). Carrier: `handoff/record-tool-builds-chosen-2026-11-28.md`, item 1.
Source: `research/hooks-walk-runner-2026-11-28.md` (Option 2) <!-- check-repo:ignore: the research document moves to research/closed/ when its researcher closes it -->.

## 2026-11-28T22:39:56Z — HIS SELECTION opening the chain, and the scoping determination

**His word.** "Agent: build a small shared harness (Recommended)", by selection — `steering/hooks-cleanup-rulings.md` block
2026-11-28T22:39:23Z; option text (this thread's): "One record tool that does the setup every chain rewrites: a pinned browser, signed-out
and signed-in profiles with a sign-in check, results as pass or fail per step. Each chain keeps its own steps. Similar record tools have
cost about $19 to $32 to build here." His earlier word put each chosen build to "its own small fixer chain" (block 2026-11-28T22:10:50Z).

**Shape.** A new record tool (feature, small), no dated outside event; no defect, so no cause to prove. Blast radius: one new tool directory
under the record's `tools/` with its own pinned dependency, its test and two first step files; nothing deploys; no product repository
changes. Specification: settled by the research's § Options row 2, its P-4 and P-6 (what recurs and what fails) and R-6 (patterns to copy);
the choices inside that shape are the fixer's, recorded in its document. **Route: fixer**, its stage set below. Reuse searched: the estate's
one browser runner is the statbot record's `tools/agent-run/`, which refuses any non-Statbot origin (run, research R-1) and admits no page
interaction (R-2); its small pieces are copied as patterns only (R-6), never imported.

**Stage set:** `fixer-record-walk-harness` → `code-reviewer-record-walk-harness` → `qa-record-walk-harness` (QA Phase 2: the tool will add
20 or more production lines) → the push of the record's `master` by this thread (no workflow directory, so nothing deploys). No plan,
critic, Phase 1, UAT, devops or security (nothing root executes; it drives a browser on this box as the test accounts). Retrospective: joins
this thread's fixer batch.

**Bounded scope statement.** A walk harness in `tools/walk-harness/` of the hooks record that:
1. runs one step file against a base URL in one launch mode and writes one result file — per step pass or fail, its evidence path, and the
   run's own header: the served commit or URL read, the profile's sign-in state read at start, the step file's hash;
2. pins its browser library in its own `package.json` and lockfile (not a cache path borrowed from another tool), and refuses to run when
   the installed version differs from the pin;
3. offers three launch modes — a clean signed-out context; the kept test-account profile, with a sign-in pre-check (the session read at
   start) that stops the run when the state is not the one the step file declares; a second-account profile where `test-estate.json`
   (`~/.claude/skills/discord-test-browser/`) names one, else that mode reports itself unavailable;
4. stops, never acts, on a Discord challenge or a login page it did not expect, with a stop reason in the result;
5. counts the requests a run makes that write (any non-GET to the site's API), records the count, and against production `hooks.gg` fails
   the run on the first write (his standing word on production writes by script is not given; research OQ-4);
6. ships two step files as its first users: the two-account access walk of `verification/access-defects/browser-check/README.md` and a
   signed-out editor walk of the kind `verification/fix-image-uploader-url/devops/walk/walk-signedout.js` scripts;
7. has a `node --test` file in `tools/` beside it (record-tool convention) and a usage header; the record's README names it.
**The chain's paths** (shared record repository, on `master`): `tools/walk-harness/**` (new), `tools/walkHarness.test.js` (new), <!-- check-repo:ignore: new paths the chain creates -->
`README.md` (one line in its tools list), the chain's stage documents and `verification/record-walk-harness/`. Standing tests naming these
paths: none (new names; `git grep -l -E 'walk-harness|walkHarness' -- tools README.md CLAUDE.md` at record `HEAD` returns nothing).
**Exclusions.** Any edit to the statbot record's `tools/agent-run/`; the Save-flow runner (not chosen); `serve <sha>` and the local stack
(carrier item 3); migrating existing chain-local walk scripts; any write to production; any Discord send outside the agents' test server.
**Hazards** (each a candidate to re-derive): the kept profile is shared — one Chrome holds it at a time and another session may hold it
(the skill, "While using it"); it is test account 1's and is never signed out or given another account; a local build obeys the workspace
`CLAUDE.md` local-build rules (ids out of production's range; never press Log out); a challenge is the owner's to answer.
**Not covered:** whether a second-account profile exists on this box today; whether the two first step files pass at today's production.
