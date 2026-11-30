---
UUID: 37e8ea0a
Status: Addressed
Status-Detail: "All three record-tool builds the owner chose on 2026-11-28 are built and released. Item 1: the walk harness, tools/walk-harness/, at the record's 45cff593 (fixer chain record-walk-harness). Item 2: the real-Postgres test driver, tools/pg-test-driver.js, at e693b242 (fixer chain pg-test-driver). Item 3: the local-stack extras (serve, images, the opt-in real-Docker case) at 69d015e8 (fixer chain local-stack-extras). Carried on: the order note on wiring the harness to serve, by handoff/walk-harness-serve-wiring-2026-11-30.md; B-1 and the unread serve points, by handoff/uat-local-stack-serve-unread-2026-11-30.md."
Owning-Stage: steering (scopes each build in turn; the stage set follows from its scoping)
Review-Trigger: "the owner's word starting the first build, or a hooks steering thread's next scoping of record-tool work, whichever comes first; thereafter the close of each build's chain starts the next"
---

# Handoff: record-tool builds the owner chose

## What is seeded

His selection (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:10:50Z, question "New tools", multi-select) chose three builds.
The option text he chose from said "each you pick becomes its own small fixer chain later, one at a time". Whether each fits the fixer route
(no specification uncertainty) is the scoping's to say; a build with a specification to settle goes to a plan, put to him as a re-scope.

1. **Walk runners.** A scripted runner for repeat browser walks, so a walk that recurs (a production look, a post-deploy check) is re-run by
   script rather than re-driven by hand through `browser-walker`; and a parameterised Save-flow runner, promoted from fix-website-save-gate-embeds'
   save-scenario walk script. Sources: `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` Recommendation 6 (the repeat walk
   `verification/access-defects/browser-check/README.md`, walked twice); pi batch 34 item (5) (that chain's R8, extended by chain 016's
   retrospective).
   **Done** (2026-11-29): his selection of the research's Option 2 (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:39:23Z) built
   the small shared harness `tools/walk-harness/` with its two first step files. The record's `master` was pushed at `45cff593`
   (`steering/record-walk-harness-rulings.md`; `implementation/closed/record-walk-harness-implementation.md` <!-- check-repo:ignore: closes in this closure -->). The Save-flow runner is not built, by that selection.
   The production-writes question below is answered and built (fixer chain `walk-harness-production-writes`, released at `f4dbd512`).
2. **Shared real-Postgres test driver.** **Done** (2026-11-29): built as fixer chain `pg-test-driver`, the record tool
   `tools/pg-test-driver.js` (its test `tools/pgTestDriver.test.js`), released with the record's `master` at `e693b242`; his placement
   selection is `steering/hooks-cleanup-rulings.md`, block 2026-11-29T18:12:29Z. Open assumptions of its first use:
   `handoff/pg-test-driver-first-use-assumptions-2026-11-29.md`. Original wording: One driver for tests of the website routers against a real Postgres, each stage keeping its own
   oracle; whether it lives in the record's `tools/` or website's `src/**/__tests__/helpers/` is the scoping's question. Source:
   `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` Recommendation 7 (chain `fix-personal-message-access`'s four stages each
   wrote their own: `verification/fix-personal-message-access/{pg,pg-read-race-983681c,qa,code-review}/`, `verification/access-defects/scoping/`).
3. **Local-stack extras.** `tools/uat-local-stack.sh` gains a `serve <sha>` verb (start `next dev` from a `git archive` export; R5 of
   fix-website-save-gate-embeds) and a fixture image server on loopback (h-fixer-11-23-3#4); `tools/uatLocalStack.test.js` gains an opt-in
   real-Docker case covering a fresh `up --seed` and a reuse with a low id (fix-uat-local-stack-id-sequence, recommendation 8). The open
   `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` and `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` fire on the
   same file edits and are read at that scoping.
   **Done** (2026-11-30): built as fixer chain `local-stack-extras` (`serve <sha>`, `images`, the opt-in real-Docker case), released
   with the record's `master` at `69d015e8` (`deployment/closed/local-stack-extras-deployment.md`). Both fired handoffs are Addressed in
   `handoff/closed/`.

## Evidence

- None of the three exists: `ls tools/` lists `build-index.js`, `check-repo.js`, `recordEntrypoints.test.js`, `uat-local-stack.sh`,
  `uatLocalStack.test.js`, `website-dependency-audit.js`, `websiteDependencyAudit.test.js` and two JSON files; the stack's usage header names
  `up [--seed]`, `down`, `status` only; the test's docker hits are its stub (a refutation helper's read, 2026-11-28T22:0xZ).

## Carried from the walk-runner research (2026-11-28)

`research/closed/hooks-walk-runner-2026-11-28.md` closed Answered on his selection of a small shared harness
(`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:39:23Z). By that block the Save-flow runner named in item 1 is not built. The
research leaves these items for item 1's scoping, each written here in full:

- **Production writes: answered 2026-11-29, standing.** His words: "a test step may file save, delete or send on production hooks.gg as
  a test account as a standing rule" (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:18:23Z). **Built 2026-11-29**: fixer
  chain `walk-harness-production-writes` (his selection, block 2026-11-29T08:24:24Z), released with the record's `master` at
  `f4dbd512`. A test step's write to production is counted and the run goes on. A Discord write leaves only as a test-server webhook
  write, which the harness sends itself, and every run is reconciled against Chrome's network log
  (`implementation/closed/walk-harness-production-writes-implementation.md`).
- **Order against item 3.** 94 of the 182 tallied walks need a locally served build, and 71 of those state setup done by hand. Until
  `serve <sha>` exists the harness reaches the shapes of the 72 production rows only. Which build goes first is the scoping's to set.
- **Borrowed Playwright.** At least 33 of the 61 browser-driving scripts under `verification/` load Playwright from a hard-coded cache
  path: `~/.cache/qa-083-harness`, and two `~/.npm/_npx/` folders that are the `@playwright/mcp` server's own installs. The harness's
  pinned install covers new scripts. The existing ones stay exposed to a cache clean or a change of the walker's pin.
- **Not verified by the research.** That the small pieces of Statbot's runner it names (its finding R-6) copy cleanly. That a sign-in
  pre-check and a result file written by the script prevent the profile-state and transcription failures (its hypothesis H-2, 28 rows
  in its Appendix B).

## Origin

The sixteen record decisions (`handoff/closed/record-decisions-carried-from-the-inbox-2026-11-25.md`), group 4, put to him by
`steering-hooks-cleanup` in the project cleanup of 2026-11-28.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-28T22:11 | steering-hooks-cleanup | Created from his group-4 selection. |
| 2026-11-28T22:41 | researcher-hooks-walk-runner | Added the section 'Carried from the walk-runner research': the items that research leaves for item 1's scoping, written at its closure. No other line changed. |
| 2026-11-29T08:00 | steering-hooks-cleanup | Item 1 recorded done: the walk harness released at the record's `45cff593` (fixer chain `record-walk-harness`). Status-Detail updated. Items 2 and 3 remain, scoped next in turn (this handoff's trigger: the close of each build's chain starts the next). |
| 2026-11-29T08:18 | steering-hooks-cleanup | The production-writes question answered by his standing ruling (rulings block 2026-11-29T08:18:23Z). |
| 2026-11-29T16:09 | steering-hooks-cleanup | The production-writes change released: fixer chain `walk-harness-production-writes` closed, the record's `master` pushed at `f4dbd512`. Items 2 and 3 remain; by this handoff's trigger, that chain's close starts the next scoping. |
| 2026-11-29T22:50 | steering-hooks-cleanup | Item 2 recorded done: the shared real-Postgres test driver `tools/pg-test-driver.js`, fixer chain `pg-test-driver`, released with the record's `master` at `e693b242`. Status-Detail updated; item 3 remains. Stays Open. |
| 2026-11-30T02:58 | steering-hooks-cleanup | Document closed. Status: Addressed. Item 3 recorded done: fixer chain `local-stack-extras` released with the record's `master` at `69d015e8`. All three builds are done. The order note and the chain's unread points are carried by the two handoffs named in Status-Detail. |
