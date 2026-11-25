---
UUID: 33d351d0
Status: Open
Status-Detail: "Five website test-hygiene findings (two files with comments outside the comment-gate allowlist, a test that mocks react, a load-sensitive timeout, a real-time sleep, a second load-sensitive timeout) and one seeded edge-import-graph suite test, lodged in INBOX.md and carried by no handoff. None blocks a chain."
Owning-Stage: steering
Review-Trigger: A steering thread's next scoping of fixer work in the named repositories, or the owner's word opening one.
---

# Handoff: website test-tree defects carried from the inbox

## What is seeded

Six items against `website`'s test tree, none in a file a released chain changed, none blocking. Five were
lodged by chain 017 and chain `fix-import-save-conflict` reviewers as "candidate for a later test-tree hygiene
pass" or "for the next website test-cleanup effort's planner"; no handoff named any of them. They are carried
verbatim below (each heading demoted one level). The sixth is item (8) of the 2026-11-21 `steering-hooks` entry
(the entry whole is in `handoff/record-decisions-carried-from-the-inbox-2026-11-25.md`, whose item (2) is a record
decision), written out here in full because it is website source work:

> QA's chain-local probe `verification/fix-api-secret-compare/qa/edge-import-graph.mjs` becomes a website suite
> test asserting the edge route's import graph reaches neither `node:crypto` nor `secretEquals`. Asked: seed (8)
> as a handoff or a test-only chain.

The items fall into one pass over the standing suite (a fixer or implementer chain scoped by steering, with the
website's `~/.claude/tools/convention-check.js` gate):

| Item | File | What is owed |
|---|---|---|
| 1 | `src/server/api/utils/__tests__/messageValidity.predicate.test.ts` (14 comments) and `src/providers/MessageProvider/__tests__/useApiMethods.json-editor-repair.test.ts` (7 comments) | Comments outside the comment-gate allowlist; the suite-wide population is not measured |
| 2 | `useApiMethods.json-editor-repair.test.ts` | `vi.mock('react')` invents what a framework context returns; mount the JSON-repair cases through the DOM harness |
| 3 | `messageValidity.predicate.test.ts`, "imports the gate directly, not via the `~/utils` barrel" | Timed out once at 5000 ms under load; give the barrel import its own timeout, or import it once at module scope |
| 4 | `src/app/message/_components/__tests__/NewMessageModal.persist-gate-wiring.test.tsx` | `waitForJsonEditor` polls with real `setTimeout(r, 25)` sleeps against a 5000 ms deadline: a time-based cell in the standing suite; gate it, or replace the deadline with an awaited import or fake timers |
| 5 | `src/server/api/__tests__/trpc.batch-refusal.test.ts`, "refuses two calls with a bad-request status before any call reaches the database" | Timed out at 5 s twice beside a mutation sweep; decide whether the timeout or the setup is load-sensitive |
| 6 | a new test under `src/server/api/__tests__/` | The edge route's import-graph assertion quoted above |

The five entries, verbatim:

### 2026-11-19 — code-reviewer-hooks-017 — FYI

`website` test files `src/server/api/utils/__tests__/messageValidity.predicate.test.ts` (14 comments) and `src/providers/MessageProvider/__tests__/useApiMethods.json-editor-repair.test.ts` (7 comments) carry comments outside the `~/.claude/tools/comment-gate.js` allowlist (CR-2 INFO, `code-review/017-existing-items-backlog-code-review.md`).
Read that established it: `node ~/.claude/tools/convention-check.js . --no-eslint --files <the four files chain 017 M1 moved>`, run from `website/` at `8147661`, gives 2 FAIL. Chain 017 M1 moved these files with their blob ids unchanged (M1-a's property), so the comments are not on any line the chain added, and the `--since` gate does not judge them. The whole suite's population is not measured. This is a candidate for a later test-tree hygiene pass.
**Done here**: recorded as CR-2, with no action owed by M1. **Not done**: no edit to `website`, because a reviewer writes no source and removing the comments would break M1-a's blob identity; the suite-wide population is not measured.

### 2026-11-19 — qa-hooks-017 — FYI

`website` `src/providers/MessageProvider/__tests__/useApiMethods.json-editor-repair.test.ts`: its `vi.mock('react')` replaces `useState` with a closure that holds one value per call site, and `useCallback` with the identity function. `loadAndSaveViaShippedProvider` then calls `useApiMethods` outside any render. That invents what a framework context returns (testing-patterns Iron Law 5), and it cannot represent a re-render after `setPendingSaveChoice`. The `react-hooks/rules-of-hooks` finding at its line 48 is one of the file's 42 base findings, so it is visible.
Read that established it: `git show ec984fe:<path>` (lines 5–23 and 40–48); `eslint --stdin` with the repository config gives `rules-of-hooks` at line 48 (`verification/017/qa-m2/cr3/as-is.json`). The stub predates website `c345db1` (`git log -S'useState: (initial'`). This chain's own cases in that file moved to a real render at `442059d` (QAF-16, `qa/017-existing-items-backlog-m2-qa.md`).
**Done here**: recorded as QAF-16's pre-existing part. **Not done**: no change to the cases, which predate chain 017 and are outside its scope. Candidate for a later test-tree hygiene pass: mount the JSON-repair cases through the DOM harness.

### 2026-11-19 — qa-hooks-017 — FYI

`website` `src/server/api/utils/__tests__/messageValidity.predicate.test.ts`, "parity by construction > imports the gate directly, not via the `~/utils` barrel: the exported symbol is identical either way", timed out at vitest's 5000 ms default in 1 of 56 whole-suite runs of QA's M4 sweep at website `a5dd76f`. That run was mutant-53, of `MessageProvider`, which this file does not import. The other 55 runs (the control and 54 mutants) passed it. The case's dynamic import of the `~/utils` barrel seems to be what exceeds the default timeout when the box is loaded.
Read that established it: `verification/017/qa-m4/sweep/a5dd76f642fb78fbd238d985c95189b5f9e59775-20261119T034857Z-p1405162-mutant-53.stderr` ("Error: Test timed out in 5000ms."); the count is over the sweep table's `failing_titles`.
**Done here**: recorded as residue in `qa/017-existing-items-backlog-m4-qa.md`. Mutant-53's kill rests on its 2 assertion failures, not on this one. **Not done**: no change to the case, which predates chain 017. Candidate for a test-tree hygiene pass: give the barrel import its own timeout, or import it once at module scope.

### 2026-11-19 — qa-hooks-017 — FYI
`website` standing suite: `src/app/message/_components/__tests__/NewMessageModal.persist-gate-wiring.test.tsx`'s `waitForJsonEditor` polls a dynamic import with real `setTimeout(r, 25)` sleeps against a 5000 ms wall-clock deadline — a time-based cell (GLOSSARY, "Time-based test") in the standing suite, which testing-patterns "Time-Based Tests" keeps out of it.
Finding: `git grep -n -E 'useRealTimers|setTimeout\(' 7293a35 -- '*__tests__*'` over website: 12 lines, 11 of them `vi.useRealTimers()` restores, 1 this real sleep. The file last changed at `beba354` (2026-08-27), outside chain 017's range (`git diff --name-only 1ad625e 7293a35`: 0 `NewMessageModal` paths), so it is no finding of the 017 release-tip pass. Chain 015's QA saw it time out under load (`qa/closed/015-bug-evaluation-fixes-effort-final-qa.md` line 104).
The ask: the next website test-cleanup effort's planner dispositions it (gate it, or replace the deadline with an awaited import or fake timers).
**Done here**: this entry; recorded as residue in `qa/website-7293a35-generator-8512a1d-release-tip-qa.md`. **Not done**: no test edit — outside this release's diff and not a release-tip act.

### 2026-11-21 — qa-fix-import-save-conflict — FYI
website `src/server/api/__tests__/trpc.batch-refusal.test.ts`, case "refuses two calls with a bad-request status before any call reaches the database".
It timed out at vitest's 5 s default in two full-suite runs, each run while a `mutation-run.py` sweep was running beside it: 5007 ms at website `f23568a` and 5014 ms at `b829314` (read from the JSON reports `verification/fix-import-save-conflict/qa/suite-f23568a.json` and `suite-b829314.json`). It passes alone (`batch-refusal-rerun.out`, 2/2, exit 0) and on quiet full runs (`suite-f23568a-run2.*`, `suite-b829314-run2.*`, exit 0). The file is unchanged by fix-import-save-conflict. Ask: a later website chain decides whether the case's timeout or its setup is load-sensitive, since a sweep running beside the suite is a normal QA condition.
**Done here**: recorded in `qa/fix-import-save-conflict-qa.md` (refresh pass) as not a finding against that chain. **Not done**: no change to the test, because it is not this chain's surface.

## Evidence

- The entries above, copied from `INBOX.md` as it stood uncommitted on HEAD `735ef9ea`, 2026-11-25 (78 entries,
  490 lines; the entry count and last heading re-read before processing).
- Absence of a carrier: `grep -l -E 'messageValidity.predicate|json-editor-repair|waitForJsonEditor|batch-refusal|persist-gate-wiring' handoff/*.md handoff/closed/*.md`
  (2026-11-25) names two closed handoffs only, `handoff/closed/newmessagemodal-persist-gate-choice-unreachable-2026-08-27.md`
  and `handoff/closed/website-tests-not-beside-their-module-2026-11-08.md`, and no open one.

## Origin

`steering-records-batch38` (a helper of that thread) processing this record's `INBOX.md` on the owner's words relayed by
`/usr/local/bin/statbot/agent-output/steering/steering-records-batch38-brief.md`, 2026-11-25. Each entry's own
`**Done here**` / `**Not done**` lines are kept in the entry text above.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-25T23:21 | steering-records-batch38 | Created from five inbox entries and item (8) of one more; the entries are deleted from `INBOX.md` in the same pass. |
