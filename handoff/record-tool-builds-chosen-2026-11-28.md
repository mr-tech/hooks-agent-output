---
UUID: 37e8ea0a
Status: Open
Status-Detail: "Three record-tool builds the owner chose on 2026-11-28 (walk runners, a shared real-Postgres test driver, local-stack extras), each to be scoped and built as its own chain, one at a time. None is started; none blocks anything."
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
2. **Shared real-Postgres test driver.** One driver for tests of the website routers against a real Postgres, each stage keeping its own
   oracle; whether it lives in the record's `tools/` or website's `src/**/__tests__/helpers/` is the scoping's question. Source:
   `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` Recommendation 7 (chain `fix-personal-message-access`'s four stages each
   wrote their own: `verification/fix-personal-message-access/{pg,pg-read-race-983681c,qa,code-review}/`, `verification/access-defects/scoping/`).
3. **Local-stack extras.** `tools/uat-local-stack.sh` gains a `serve <sha>` verb (start `next dev` from a `git archive` export; R5 of
   fix-website-save-gate-embeds) and a fixture image server on loopback (h-fixer-11-23-3#4); `tools/uatLocalStack.test.js` gains an opt-in
   real-Docker case covering a fresh `up --seed` and a reuse with a low id (fix-uat-local-stack-id-sequence, recommendation 8). The open
   `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` and `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` fire on the
   same file edits and are read at that scoping.

## Evidence

- None of the three exists: `ls tools/` lists `build-index.js`, `check-repo.js`, `recordEntrypoints.test.js`, `uat-local-stack.sh`,
  `uatLocalStack.test.js`, `website-dependency-audit.js`, `websiteDependencyAudit.test.js` and two JSON files; the stack's usage header names
  `up [--seed]`, `down`, `status` only; the test's docker hits are its stub (a refutation helper's read, 2026-11-28T22:0xZ).

## Origin

The sixteen record decisions (`handoff/closed/record-decisions-carried-from-the-inbox-2026-11-25.md`), group 4, put to him by
`steering-hooks-cleanup` in the project cleanup of 2026-11-28.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-28T22:11 | steering-hooks-cleanup | Created from his group-4 selection. |
