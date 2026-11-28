---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Handoff-At: "8aa08a7 — repos=website; code review Round 3's CR-11 case (7345e2b..8aa08a7, one test-only commit) on the UAT fix round's UAT-1 limbs (5b06c2e..7345e2b: D-12, D-13, CR-9), handed to code review; UAT-2's limb was reviewed at 5b06c2e (chain/020-slate-editor-rebuild, from 48eb60a)"
---

# Implementation: 020 M2 — The Slate layer on Discord's model

## Plan Reference

`agent-output/planning/020-slate-editor-rebuild.md`, revision 8 (record `2db817c6`), milestone M2. Read per the plan's Reading
Order for the implementer (Decisions Register; Assumptions and open questions; M2, Design constraints first; Testing Strategy;
Exclusions). QA strategy: `qa/020-slate-editor-rebuild-qa.md` Phase 1 (record `489678f3`), § Test Strategy and § Named mutants.
Analysis: `analysis/020-slate-editor-rebuild-analysis.md` (record `a8ab8798`), read where the plan cites it; the prototype
`verification/020/analysis/prototype/src/passes.ts.txt` read whole as the measured model. Roadmap: `roadmap/` holds no document.
Architecture: `architecture/website.md` and `architecture/system-architecture.md`, cited through the plan's Header notes only, not
read whole by this stage.

## Date

2026-11-26

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-26T17:25 | implementer-hooks-020 | Opened: entry conditions, flows, design decisions. Plan Status set to In Progress (R-25, record `0ad1c85f`). Disclosed: the record's stamp gate refused this row's first, typed stamp; it was replaced by the `date -u` minute. |
| 2026-11-26T18:55 | implementer-hooks-020 | Checkpoint at website `3184bbb` (commits `8de3c54`, `3e92c58`, `3184bbb`): TDD rows to date, test-file dispositions, the driver's correction, two deviations for code review (AC-2.19's instrument; the line shape), owed tests named. Red evidence and the self-check sweep handed to a helper (mutants files under `verification/020/implementation/mutation/`). |
| 2026-11-27T00:50 | implementer-hooks-020 | The sweep at `3184bbb` read: named 28 of 31 killed narrowed; generated 186 of 259; 76 survivors against the whole suite, 24 killed, 52 survived, each dispositioned (§ Mutation). Tests for the real gaps and AC-2.8 and AC-2.6's history row added at website `e7034bc`; suite 5,335 of 5,335, exit 0; convention check 0 FAIL; AC-2.17 held. Re-run of 18 mutants and AC-2.21's build handed to a helper. |
| 2026-11-27T02:04 | implementer-hooks-020 | Re-run at `e7034bc`: 9 of 18 killed; the NM-21 family is an equivalence carried by its run, and `302:<:2` is removed structurally. AC-2.21's build exits 0 with env validation skipped (1 without, on env alone); typecheck 0. AC-2.7 controls added. Website `5bdb967`: suite 5,357 of 5,357, exit 0; typecheck, eslint and convention check clean. `Handoff-At` set; handed to code review. |
| 2026-11-27T03:07 | implementer-hooks-020 | Resumed after a `/clear`, from the Resumption State at `386b1c33`; re-verified the tree (chain branch, HEAD `5bdb967`, clean but `.playwright-mcp/`), the review, and that the plan stays at revision 8. Round 1's fix for code review REJECTED (CR-1 to CR-6), test files only: website `6d30cf3` and `e75fb7c`. Mutants at the tip: 14 of 14 killed. Suite at `e75fb7c`: 5,368 of 5,368, exit 0. `6d30cf3` alone exited 1, two files not loading, and `e75fb7c` fixes it (self-diagnosis in Outstanding Items). Class Sweep, TDD rows and a reconcile note on NM-21 written. `Handoff-At` moved to `e75fb7c`. Disclosed: the Resumption State was replaced by an ad-hoc python write, against the rule that a record document is written with the file-editing tools or `record-edit.js`. Its text was read back whole after the write (§ Resumption State) and is as intended. Every other write this round used the Edit tool. |
| 2026-11-27T23:09 | implementer-hooks-020 | The UAT fix round (a fresh session on Opus), first limb. UAT-2 (React #185) was reproduced on a development build of `e97cc3b` and the loop named: effect-scheduled updates per keystroke, with keys one per task. Fixed in `SlateEditor/index.tsx` at website `1879fb1`, with tests at `dfaec3c` and `5b06c2e`. Red 4 of 4 at the base and green 4 of 4 at the fix; browser 0 warnings in 6 of 6 dev runs at the fix, against 8 of 8 at the base; suite 5,560 of 5,560, exit 0. The desktop path's `usePassedProp` hop is a stated limit (steering 22:07Z). UAT-1 was held, then re-aimed by D-12 and D-13 (revision 13); its limbs open the next unit. Two gate refusals are disclosed in § The UAT fix round. `Handoff-At` set to `5b06c2e`. |
| 2026-11-28T00:17 | implementer-hooks-020 | Disclosed first: the record's stamp gate refused this row's typed stamp, and it was replaced by the `date -u` minute. Resumed after a `/clear`, from the Resumption State at `276b01d8`. UAT-1's click and arrow limbs (D-12, D-13) on revision 13 are at website `7345e2b`. A click on a picture selects the range over its element (`utils/onClick.ts`), and emoji elements are not selectable (`withLineModel`). Code review's CR-9 is fixed: the dead `utils/onChange.ts` is deleted. The reds fail on assertions, 25 of 47 at `5b06c2e` and at `e97cc3b`; they pass 47 of 47 at the fix. Suite 5,607 of 5,607, exit 0. In the dev browser walk, 30 of 30 rows pass at the fix and 15 of 30 at `5b06c2e`. Mutants: named 9 of 11, generated 8 of 9; the 3 survivors each get an equivalence or a residue. CR-10 corrected in § The UAT fix round (it said "the same texts in the same order"; that was stated from the mechanism, one report per text change, and the reviewer's differential refutes it). The class of neutrality claims in this document was swept with `grep -n -i -E "changes no \|unchanged\|the same (text\|order\|behaviour\|write)\|identical"`: 10 hits. CR-10 is the one corrected; the others are structural or carried by a run. CR-8 is parked under the cap, pending steering. Repaired: the M2 test-execution table had lost its heading and header row; both are restored as § Test Execution Results (M2). Disclosed: three replacements in this document (`Handoff-At`, Milestones Completed, Next Steps) were made by an ad-hoc python write, against the rule that a record document is written with the file-editing tools. Each anchor was asserted unique before the write, and the results were read back in the committed diff. `Handoff-At` moved to `7345e2b`. |
| 2026-11-28T00:29 | implementer-hooks-020 | Code review Round 3 REJECTED on CR-11 (record `5287d580`, plan R-41). The fix is test-only, at website `8aa08a7`: "a click that lands on no emoji leaves the caret where it was" gains the case "on a line's text with an emoji on each side" (`a🙂b🙂c`, the middle text). Under the named mutant "the emoji guard dropped" it fails on its `toBe` (`expected 'a🙂b🙂c' to be 'a🙂b🙂cv'`) in 4.4 s, with no timeout. The TDD row now cites that red. Class sweep: kills with no assertion failure in the 7345e2b mutation runs, 3 hits. 2 are fixed (the guard's named mutant and `onClick.ts:12:\|\|`, each now killed by that `toBe`) and 1 is not applicable with its reason (`withPasses.ts:314:not`). Suite 5,608 of 5,608, exit 0, in an export of `8aa08a7`. Another session's uncommitted edits to two test files appeared in the shared tree during the round; they are left untouched and kept out of every run (§ CR-11). `Handoff-At` moved to `8aa08a7`. |

## Implementation Summary

The editor's Slate layer now follows Discord's model.
- The document is a flat list of lines: a code line carries `code`, a quote line is `blockQuote` with its marker stored in
  `quotePrefix`, and emoji are inline void elements decided from each line's own text.
- Structure is kept up by the passes in `utils/withPasses.ts`: code state from the fence count, the quote marker, the carried
  marker, and emoji per line. They run from the plugin's `editor.onChange`, before the inner `onChange`, so one flush carries the
  edit and its passes. They never run inside Slate's `normalizeNode`, which the editor no longer overrides.
- A line whose code state or emoji set changes is written as one replacement, marking no dirty path. The selection lines and quote
  lines are written in place.
- After an undo or a redo the passes apply nothing.
- The carry, and the strip of a split line's marker, sit on the input path: the two break wrappers and the paste wrapper.
- Every paste and drop goes through `insertTextData`; a drag writes the site's copy text.
- A loaded message is split into plain lines and built by the same passes (`getInitialValue.ts`, one builder).
- Curly quotes are kept on every route. Select-all then Delete leaves one plain line.

This delivers the value statement. The designs behind the iteration error and the fresh-load differences are gone: no structure
upkeep runs in normalisation, and a load and a typed text are built by one path, compared attribute for attribute on six surfaces.

## Milestones Completed

M2, at website `5bdb967`, with Round 1's fix at `e75fb7c` (test files only). The UAT fix round's UAT-2 limb is at `5b06c2e`
(code review Round 2 APPROVED_WITH_COMMENTS). Its UAT-1 limbs (D-12, D-13) with CR-9 are at `7345e2b` (Round 3 REJECTED on CR-11).
CR-11's test-only case is at `8aa08a7`, with code review pending.

## Entry Conditions

| Condition | Where satisfied | Pinned by |
|---|---|---|
| Stage start | `steering/020-rulings.md` block 2026-11-26T13:45Z (start on revision 8), 13:46Z (chain branch cut), 17:19Z (this session's launch) | not owed (a record fact) |
| QA document at Phase 1 covering M2 | `qa/020-slate-editor-rebuild-qa.md`, `Phase: 1`, Status Awaiting Implementation, committed at record `489678f3` | not owed |
| No open question | Plan § Assumptions and open questions: OQ-1 to OQ-9 each `[RESOLVED]` or `[CLOSED]` (read this run) | not owed |
| No `PREMISE-STALE` on M2 | Plan M2 carries no such marking (M3 is marked once M2 ships) | not owed |
| Tree on the chain branch | `git -C website branch --show-current` read `chain/020-slate-editor-rebuild` at `48eb60a`, one untracked `.playwright-mcp/` (17:2xZ) | not owed |
| Base unmoved | The branch was cut from `48eb60a` = `origin/master` (block 13:46Z); the Header notes' `diff --stat` is owed only if `master` moved before the cut, and it did not | not owed |
| Scope fence | Scope statement (block 02:15Z): only `src/components/SlateEditor/**` and `src/@types/slate.d.ts` are edited | AC-2.17's `git diff --quiet` predicate, run at hand-off |

## User-visible flows (derive the design, then ask)

M2 changes the message editor, a user-visible surface. Every flow below is stated by the plan (its Objective's behaviour changes and
M2's criteria) or carried from 019's released editor (D-1), on the editor's own surface, the rung "this surface". None holds a
decision the plan leaves open, so no flow question goes to the owner.

| Flow | Surface | Trigger | What happens next | Rung |
|---|---|---|---|---|
| Typing structure (fence, `> `, `>>> `, emoji) | message editor | a keystroke | the line's code, quote and emoji state is re-derived after the change, as a fresh load of the text would build it (AC-2.1, AC-2.2) | this surface (019's editor) |
| Opening a stored message | message editor | the edit page mounts the editor | the text is split into lines and the same passes build them (one builder) | this surface |
| Emoji per line | message editor | typing or loading an emoji | the emoji picture appears from the line's own text; across a line break in inline code the editor may show a picture the preview shows as code (D-2, D-6) | this surface |
| Quote marker | message editor | typing `> ` | the marker hides and is stored beside the text (D-3); Enter or Shift+Enter carries it per AC-2.9's table | this surface |
| Curly quotes | message editor | typing, pasting or loading `‘ ’ “ ”` | the character is kept (D-7); `48eb60a` straightened it | this surface |
| Delete of a `\` before a leading emoji | message editor | Delete | the caret stays where the `\` was (plan § Objective, planner's choice) | this surface |
| Drag and drop inside the editor | message editor | a drop | the text a copy of the range would write is inserted, as a paste would (plan § Objective; Design constraints, Fragments) | this surface (`onCopy.ts`) |
| Select-all then Delete over a quote line | message editor | Delete | one empty plain line; the message saves empty (AC-2.9) | this surface |

Minimal change: the editor's own modules under `src/components/SlateEditor/**` and the line type in `src/@types/slate.d.ts`; no
mount, no dependency.

Round 1's fix touches no user-visible surface: it changes test files only.

## Design decisions inside the plan's constraints

- **Line shape.** `type: 'div' | 'blockQuote'`, `code: boolean`, `lang`, `startCodeBlock`, `quotePrefix?`, `carried?`. The plan's
  Objective: "a code line is a line with a code-state attribute; a quote line is a line of quote type", as the prototype measured
  it. The element type `codeBlock` is retired; the class name `codeBlock` is kept (Design constraints, The class contract). `empty`
  is dropped: it is derived from the text, and its one reader (`onKeyDown.ts`) never acts on it (the branch it guards prevents
  nothing for a collapsed caret on a non-quote line; read at `48eb60a`).
- **The strip on the input path.** The two break wrappers and the paste wrapper set the lines a split creates to plain by an
  explicit `set_node` (or to the carried form), never by rewriting an operation in `editor.apply`.
- **Select-all then Delete** (AC-2.9's cell): the plugin's `deleteFragment` wrapper leaves one plain line when the deleted range
  covered the whole document. A paste over a select-all does not pass through `deleteFragment`, so its cell keeps the quote line.

## Resumption State

Kept current at each checkpoint; the latest only.

Written 2026-11-28T00:29Z, at the CR-11 hand-off seam.

- **Done:** the UAT fix round, both limbs. UAT-2 is at website `5b06c2e` (code review Round 2 APPROVED_WITH_COMMENTS, record
  `45b7bfb`, plan R-39; handed to QA by the reviewer). UAT-1's click and arrow limbs (D-12, D-13) with CR-9 are at `7345e2b`, and
  Round 3 REJECTED them on CR-11 alone (record `5287d580`). CR-11's test-only case is at `8aa08a7` (§ CR-11). HEAD is `8aa08a7` on
  `chain/020-slate-editor-rebuild`. The tree also holds the carried `.playwright-mcp/` and two foreign test-file hunks, held (§ CR-11).
  The work is handed to `code-reviewer-hooks-020`, naming this document at its committed record SHA. Plan Status is In Progress
  (R-35).
- **Next:** code review's verdict on the sub-entry `7345e2b..8aa08a7`. Nothing else is mine on M2 unless QA or UAT routes it back.
- **CR-8 ruled:** parked as a stated limit under the cap (steering, rulings block 2026-11-28T00:18Z), answering my question of
  23:2xZ (msg `73ebc820`). No question of mine is open. The hand-off went to `code-reviewer-hooks-020` (msg `2ccf5bd7`) and to
  steering (msg `7f6c2649`).
- **Nothing running, no evidence unrecorded.** Every run cited is under `verification/020/implementation/fix-uat/` (CR-11's under
  `fix-uat/cr11/`), committed with this record. The dev units `impl020-dev-fix` and `impl020-dev-base` are stopped. The scratchpad is emptied at this checkpoint,
  and nothing in it is kept. A fix round re-creates its exports with `git archive` (§ UAT-1's limbs, Browser check).
- **Approach notes for a fix round:** the walk is `fix-uat/scripts/walk-click-arrows.js <base-url> <run> <out.json>`, run against
  a dev unit started as in § The UAT fix round, Test execution. The mutants files are `fix-uat/mutation/mutants-7345e2b.json` and
  `generated-7345e2b-narrowed.json`, with the driver `fix1/run-mutants.sh`.
- **Still owed to QA Phase 2 from M2:** the timed limbs' full runs; AN-9's fence members in the history row; AC-2.7's link-URL,
  url-variant and 22 link emoji members (not added).

## Test files: dispositions

| File at `48eb60a` | Disposition | Covering test (for a deletion) |
|---|---|---|
| `utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx` | Moved to `withPasses.quote-continues-on-enter.test.tsx`; awaits the passes' flush; gains AC-2.9's Shift+Enter, paste and Backspace columns, the conjunct fixtures, select-all and the merge undo | not owed |
| `utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx` | Moved to `withPasses.…`; awaits the flush; gains the "passes run again apply nothing" limb (AC-2.4); the typographic case now asserts D-7 (every curly quote kept) | not owed |
| `utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx` | Moved to `withPasses.…`; the loaded corpus case gains the passes-again fixed point | not owed |
| `utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx` | Moved to `withPasses.…`; the two cross-line cases now assert D-2 (the other line keeps its element) | not owed |
| `utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx` | Moved to `withPasses.…`; the oracle is `nativeEmojiSpans` per line, live (M2 Mirrors) | not owed |
| `utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx` | Moved to `withPasses.…`; three cases | not owed |
| `utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx` | Deleted: Superseded implementation (it counts `spansInLine` calls of the run-unit emoji decision, which D-2 replaces) | `withPasses.operation-counts.test.ts` (AC-2.10, AC-2.11); mutation evidence owed (AC-2.20) |
| `utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts` | Kept; the frozen whole-text spans replaced by the per-line live oracle (M2 Mirrors) | not owed |
| `utils/__tests__/emojiLift.layout.test.ts` | Kept; the `holdsSpan` and `spansInLine` cases and the two code-start cases deleted with the functions (Superseded implementation) | `withPasses.emoji-set-equals-the-engines.test.tsx` |
| `utils/__tests__/decorator.preview-equals.test.tsx` | Kept; inputs whose per-line emoji set differs from the whole-text one (the oracle's reading: D-2's divergence class) are left out by that property and counted, never listed | not owed |
| `utils/__tests__/withNormalizeNode.keystroke-time.bench.ts`, `withNormalizeNode.fence-and-quote-time.bench.ts` | To be replaced by `withPasses.*.bench.ts` | owed |

## Runs and the box

- 17:33:55Z: the kernel killed a 0.9 GB `MainThread` box-wide (kern.log line 2617, `CONSTRAINT_NONE`), while this stage's
  whole-suite run `red/suite-after-builder` was the heaviest job on the box (steering-020 message, rulings block 17:35Z;
  coordinator block 2026-11-26T17:35:01Z). That run was capped at 6 GB with no worker limit. It was not cut short: it wrote its
  report and exit code (exit 1, 237 files). Its 10 failures outside `src/components/SlateEditor` are timeouts
  (`STACK_TRACE_ERROR`), read as skewed by load (1-minute load 75 on 18 cores, swap 4,086 of 4,095 MB), so that run is evidence
  only for the editor files' reds and is not used as an offline-suite reading.
- From 17:38Z the driver (`verification/020/implementation/run-vitest.sh`) waits for a 1-minute load under 18 and 256 MB of free
  swap, sizes `MemoryMax` to `available` less 1 GB (at most 6 GB), limits vitest to 4 workers, and records the box state in each
  run's `.box` file.
- Correction, 18:2xZ: the wait was my misreading. Steering's message names the load and swap condition as the time the caps
  apply, not as a gate. Swap stayed near full (111 MB free) at a 1-minute load of 4.9, so the driver's gate refused the probe
  `probe/typed` after 20 minutes (exit 75; no run took place). The driver now runs one job at a time with the caps and no wait.

- Round 1's fix, 02:41Z on: under rulings block 17:35Z's caps, restated by steering-020 at 02:54Z (swap full, 9 MB free).
  - Runs: one heavy job at a time; `--maxWorkers` set on every vitest run (4 under `run-vitest.sh`, 2 under
    `fix1/run-mutants.sh`); `MemoryMax` sized at launch to `free -m` available less 1 GB, each run's `.box` or `box.txt` recording
    it.
  - Results so far: every run wrote its report and exit code, and none was cut short by the kernel.

## Files Modified

Counts by `git diff --numstat 48eb60a e7034bc` (added/removed).

| Path | Change |
|---|---|
| `src/@types/slate.d.ts` | `CustomElement`: `type: 'div' \| 'blockQuote'`, `code` added, `empty` removed |
| `src/components/SlateEditor/index.tsx` | composes `withPasses`; the backtick-count effect (P-8) removed; the handlers' lint errors fixed |
| `utils/getInitialValue.ts` | the one builder: split into plain lines, `runPasses` over all |
| `utils/emojiLift.ts` | `emojiLayout(surface, text)` parses the line as it is; the run-unit lifting removed |
| `utils/onKeyDown.ts` | Backspace per AC-2.9's last column |
| `utils/runUnit.ts`, `utils/decorator.tsx`, `utils/renderElementFactory.tsx` | read `code` |
| `utils/onChange.ts` | one line wrapped (the `max-len` warning) |
| `utils/index.tsx` | exports `withPasses`; `withEmojis` and the commented debugging removed |
| Tests and helpers under `__tests__/` | per the dispositions table above |

## Files Created

| Path | Purpose |
|---|---|
| `src/components/SlateEditor/utils/withPasses.ts` | the passes, the plugin, `withLineModel` |
| `utils/__tests__/getInitialValue.line-shape.test.ts` | the loaded line shape |
| `utils/__tests__/withPasses.operation-counts.test.ts` | AC-2.10's count, AC-2.11's work per line and operations per changed line, AC-2.24's history |
| `utils/__tests__/withPasses.caret-after-edit.test.ts` | AC-2.6's rows |
| `utils/__tests__/withPasses.named-members-fresh-load.test.ts` | AC-2.2's named members; AC-2.15's typographic texts |
| `utils/__tests__/withPasses.history-selection.test.ts` | AC-2.6's undo and redo row (AN-1's 28 cells) |
| `utils/__tests__/withPasses.code-state-reading.test.ts` | AC-2.8 |
| `__tests__/SlateEditor.curly-quotes-kept.test.tsx` | AC-2.15 |
| `__tests__/SlateEditor.engine-unavailable.test.tsx` | AC-2.19 (the deviation in Outstanding Items) |
| `__tests__/SlateEditor.class-contract.test.tsx` | AC-2.23 |
| `__tests__/SlateEditor.drag-drop-and-copy.test.tsx` | the drag, the drop, a foreign fragment, the caret copy and cut, a mounted cut |
| `__tests__/helpers/namedMembers.ts`, `__tests__/helpers/data/historySelections.json` | literals (QAF-5); AN-1's base selections |
| `utils/__tests__/withPasses.keystroke-time.bench.ts`, `withPasses.fence-and-quote-time.bench.ts` | the timed limbs, outside `pnpm test` |
| `__tests__/helpers/backspace.ts` (Round 1's fix, `e75fb7c`) | the headless Backspace driver: the key handler, then Slate's own delete where the handler leaves the key unhandled (CR-6's lift) |

Round 1's fix modifies, in `5bdb967..e75fb7c` (test files only): `helpers/mountedEditor.tsx` (`pressKey`; `typeText` through it),
`helpers/keystrokes.ts` (re-exports `backspace`), `helpers/fenceAndQuoteKeystrokes.ts`, `SlateEditor.typed-text-reaches-the-message`,
`SlateEditor.drag-drop-and-copy`, `SlateEditor.curly-quotes-kept`, `withPasses.emoji-controls`, `decorator.preview-equals`,
`withPasses.caret-after-edit`, `withPasses.operation-counts`, `withPasses.quote-and-fence-lines-settle`,
`withPasses.quote-continues-on-enter` and `withPasses.fence-and-quote-time.bench`.

## Patterns Extended

| Surface | Pattern extended |
|---|---|
| the editor plugin | 48eb60a's wrapper-composition (`withNormalizeNode(withEmojis(withHistory(withReact(…))))`), now `withPasses(withHistory(withReact(…)))`; the `rebuilding` + `getDirtyPaths` clean write and the `splitCarrying` carry, kept in form |
| the line model | 48eb60a's `CustomElement` stored attributes (`type`, `lang`, `startCodeBlock`, `quotePrefix`, `carried`) |
| the builder | `getInitialValue`'s signature and default export, unchanged |
| tests | 019's helpers (`keystrokes.ts`, `mountedEditor.tsx`, `fenceAndQuoteKeystrokes.ts`) extended rather than duplicated; the mount through `createRoot` and `act` |
| user-visible flows | the lines in § User-visible flows: every flow on this surface's own rung |

## TDD Compliance

| Function/Class | Test File | Test Written First? | Failure Verified? | Failure Reason | Pass After Impl? |
|----------------|-----------|---------------------|-------------------|----------------|------------------|
| `getInitialValue` (the one builder: split, then `runPasses` over every line; with `codePass`, `quotePass`, `emojiPass`, `plainLine`, `withLineModel`) | `utils/__tests__/getInitialValue.line-shape.test.ts` | Yes | Yes, 9 of 9, at `48eb60a`'s builder (`verification/020/implementation/red/builder-line-shape.json`, exit 1) | AssertionError: the loaded line has no `code` attribute and carries `empty` (e.g. "expected [ { type: 'div', …(4) } ] to deeply equal [ { type: 'div', code: false, …(3) } ]") | Yes, 9 of 9 (`green/builder-line-shape.json`, exit 0) |
| `withPasses` (the plugin: the `onChange` hook, `splitting` (the carry and the strip on the two break wrappers), the `insertTextData` strip, `insertFragmentData` refusing, the `setFragmentData` wrapper, the `deleteFragment` select-all wrapper, the `undo`/`redo` flag) | `utils/__tests__/withPasses.quote-continues-on-enter.test.tsx` (65 cases), `withPasses.fence-and-quote-keystrokes-settle.test.tsx` (1,087), `withPasses.quote-and-fence-lines-settle.test.tsx` (54), `withPasses.emoji-keeps-line-text.test.tsx` (24), `withPasses.emoji-set-equals-the-engines.test.tsx`, `withPasses.engine-not-ready.test.tsx` | **No**: the module was written before these cases were moved onto it | Owed: an assertion-level red against a stub-tree copy whose `withPasses` holds no body beyond `withLineModel`, plus one named mutant per guard (the mutants file, below), run in an isolated export by a helper | — | Yes: 65 of 65, 1,161 of 1,161 with the builder file (`green/quote-table.json`, `green/fence-quote-settle-2.json`, exit 0), 54 of 54, 24 of 24 |
| `emojiPass`: the line holding the selection placed after the batch, normalised | `withPasses.fence-and-quote-keystrokes-settle.test.tsx`, "a paste of lines of a🙂 … puts the next typed character where the edit leaves the caret" (200 and 1,000 lines) | Yes (the case existed; the code was wrong) | Yes, 2 of 1,087 (`green/fence-quote-settle.json`, exit 1) | AssertionError: `'line 199: a🙂 but expected a🙂z'`: the caret was left inside the emoji void that `insertWanted` placed while normalisation was deferred | Yes (`green/fence-quote-settle-2.json`, exit 0) |
| `emojiLayout`: the line parsed as it is (no closing fence appended) | `getInitialValue.emoji-spans-equal-the-engines.test.ts` (moved to the per-line live oracle) | Yes (the oracle comparison existed before the change) | Yes, 6 of 6 surfaces (`green/suite-1.json`, exit 1) | AssertionError: inputs such as `gen:358`, `gen:469` differed: a line with an odd fence count was parsed with a closing fence appended (the run-unit form), so its emoji after the fence were not made | Yes (`green/counts-2.json` with the file, `green/suite-2.json`) |
| `insertWanted`: a span placed by two source points | `SlateEditor.typed-text-reaches-the-message.test.tsx`, the corpus on six surfaces (the drive tightened to compare every line attribute with a load) | Yes (the tightened case came first) | Yes, 3 texts on each of 6 surfaces (`green/mounted-1.json`, exit 1; probe `probe-typed.json`) | AssertionError: `👍🏽`, `:thumbsup::skin-tone-3:`, `<:a:1><:b:2>` typed character by character kept their emoji as text: the span crossed two text nodes (Slate's plain `{ text: '' }` beside the `span`-typed one), and the single-node search found none | Yes (`green/mounted-2.json`, exit 0) |
| `onKeyDown` `normalizeBackspace` (AC-2.9's Backspace column) | `withPasses.quote-continues-on-enter.test.tsx` "Backspace at the start of a line's text" | **No** | Owed: named mutants "a line inside a multi-line quote unquoted (48eb60a form)" and "a quote line not unquoted" | — | Yes (65 of 65) |
| `runUnit.unitAround`, `decorator`, `renderElementFactory` reading `code` | `decorator.native-box-classes.test.ts`, `decorator.preview-equals.test.tsx`, `SlateEditor.class-contract.test.tsx` | Yes for the decorator files (red at the builder-only state); No for the class contract | Yes for the decorator (`red/suite-after-builder.json`: `decorator.native-box-classes` 1, `decorator.preview-equals` 5); the class contract owed under NM-19's two mutants | AssertionError: code lines coloured as run text while `type: 'codeBlock'` no longer existed | Yes (`green/suite-2.json`) |
| The two benches (`withPasses.keystroke-time.bench.ts`, `withPasses.fence-and-quote-time.bench.ts`) | themselves (timed, outside `pnpm test`) | Not owed (an instrument) | The miss path seen: an assertion in `teardown` idled the run to its cap (`bench/other-lines-smoke3.log`), so misses are now collected and asserted in `afterAll` | — | Smoke cells below |
| The self-check sweep's gaps (Enter before a quote line; a split with no selection; an edit and a selection change in one change; a deletion inside a one-line quote; Backspace over a range from a quote line's text; a mounted cut; AN-1's undo, type, undo and redo sequence) | `withPasses.quote-continues-on-enter.test.tsx`, `withPasses.fence-and-quote-keystrokes-settle.test.tsx`, `withPasses.operation-counts.test.ts`, `SlateEditor.drag-drop-and-copy.test.tsx` | Not owed as new code: these test the code above | Red owed under each survivor mutant (re-run `mutation/run-rerun-e7034bc`) | — | Yes (`green/survivor-tests-2.json`, `green/wrapped.json`, `green/suite-4.json`) |
| AC-2.7's controls as literals | `withPasses.emoji-controls.test.ts` (22 cases, loaded and typed) | Not owed as new code | **Owed**: no named mutant was run against this file; it passed on its first run (`green/suite-5.json`). Its red rests on QA Phase 2's sweep over the emoji pass | — | Yes |
| AC-2.8 property and the history selections | `withPasses.code-state-reading.test.ts`, `withPasses.history-selection.test.ts` | Not owed as new code | Red owed: the second-reader mutant and NM-15 (re-run) | — | Yes (`green/survivor-tests-2.json`, `green/history-sel.json`) |
| `index.tsx` lint fixes (handlers in `useMemo` with inline factories, `RenderLeaf` passed directly, the unused parameter) | the mounted suite | Not owed as new code. **Corrected in Round 1's fix (CR-1):** the evidence first named here (`green/suite-2.json` before, `green/suite-3.json` after) could not fail for `onKeyDown` or a range `onCopy`. The review's probe left the whole suite green with either handler unwired. The wiring rows below now carry it. | Yes, through the rows below | — | Yes |
| `index.tsx` `onKeyDown` wired into `Editable` (AC-2.9's Backspace column; the carried marker; partial mode's Enter refusal, AC-2.3's P-7) | `SlateEditor.typed-text-reaches-the-message.test.tsx`, describe "keys pressed on the mounted editable": five Backspace rows, the carried marker, Enter and Shift+Enter in a single-line editor, Enter in a full-markdown one. The corpus drives and "typing back to the loaded text" now press their keys through `pressKey` | Not owed as new code (the cases test the wiring at `5bdb967`) | Yes, at website `6d30cf3` in an export (`fix1/run-narrowed-6d30cf3/`, mutation table `…T024619Z-p3176980.json`, control 25 of 25). Under the review's first mutant (`onKeyDown={propsOnKeyDown}`), KILLED 9 of 25: the corpus on four full-markdown surfaces, Backspace rows 1 and 2, the carried marker, and both single-line Enter refusals. Under "the `quotePrefix` conjunct dropped", KILLED 1: row 3. Under "the handler marks every Backspace handled", KILLED 7: rows 3, 4 and 5 and the four typing-back cases. "Enter in a full-markdown editor" is red under "every Enter refused" (the `partialMarkdown` conjunct dropped; `fix1/run-b-6d30cf3/`, KILLED 7 of 25) | AssertionError on `toEqual` (an assertion outcome; no run timed out, each count checked) | Yes, 25 of 25 (`fix1/changed-2.json`, exit 0) |
| `index.tsx` `onCopy` wired for a range | `SlateEditor.drag-drop-and-copy.test.tsx`, "a copy of a selected range": a range holding an emoji element; a range across two lines | Not owed as new code | Yes, `fix1/run-narrowed-6d30cf3/`: under the review's second mutant (`onCopy={undefined}`), KILLED 2 of 13, exactly those two | AssertionError: the `copy-to-clipboard` call list is empty where the range's text is expected | Yes, 13 of 13 (`fix1/changed-2.json`) |
| AC-2.7's controls with ranges and line text (CR-4) | `withPasses.emoji-controls.test.ts`: 11 controls, loaded and typed (22 cases), each line's `{ text, elements: [start, end, source][] }` by hand | Not owed as new code | Yes, `fix1/run-narrowed-6d30cf3/`, control 22 of 22, one KILLED mutant per member: first span only, 6 (the three side-by-side members); backslashes dropped, 6 (`\*a😄`, `a\_b😄` and the escaped emoji: the review's falsity signature); asterisks dropped, 4 (bold, `\*a😄`); the line read inside a bold run opened before it, 19 (the bold run across lines among them); backticks dropped, 2 (inline code); a code line's emoji decided as on any line, 2 (the code block); an emoji past the site's table dropped, 2 (the newer emoji) | AssertionError on `toEqual` | Yes, 22 of 22 (`fix1/changed-1.json`) |
| AC-2.19, `SlateEditor.engine-unavailable.test.tsx` (CR-3) | itself (16 cases) | Not owed as new code | Yes: the review's run (`code-review/round1/run-red-evidence/`, its first mutant, 13 cases), re-run at `6d30cf3` (`fix1/run-narrowed-6d30cf3/`, "the engine called with no check of its state", KILLED 13 of 16) | AssertionError (read in `mutant-3.stdout`/`.stderr`): the parse returns a tree where `undefined` is expected (`[ false, { …(3) } ]` against `[ false, undefined ]`), and emoji elements are built where none are expected (`[ 'a🙂b', [ { type: 'emoji', … } ] ]` against `[ 'a🙂b', [] ]`) | Yes, 16 of 16 |
| AC-2.24, no pass after an undo or redo (CR-2) | `withPasses.operation-counts.test.ts`, `withPasses.history-selection.test.ts` | Not owed as new code | Yes: the review's run (`code-review/round1/run-red-evidence/`, the second mutant: one pass write applied only after an undo or redo), re-run at `6d30cf3` (`fix1/run-narrowed-6d30cf3/`, KILLED 86 of 186). This replaces the NM-21 line in § Mutation, which cited the `afterHistory` flag's removal (that survived and could not redden the case) | AssertionError (read in `mutant-4.stdout`/`.stderr`): an undo applies a pass operation (`{ undoPasses: 1, redoPasses: +0 }` against `{ undoPasses: +0, redoPasses: +0 }`), and 19 history members' compared states differ | Yes |
| The preview comparison's per-line exclusion read from the engine (CR-5) | `decorator.preview-equals.test.tsx`: `codeBlockSpans`, `engineCodeLines`, `emojiDivergesPerLine`; the left-out count a per-surface literal | Not owed as new code (the comparison's filter, not production) | Yes. Mutant "the builder marks a line holding an emoji as code", run at both trees (`fix1/run-cr5b-5bdb967/`, `fix1/run-cr5b-6d30cf3/`, controls 5 of 5 each). At `5bdb967` it was KILLED only by the loose bound: the old filter moved the affected inputs out of the comparison, and `expected 673 to be less than 157` was its one failure. At `6d30cf3` it is KILLED by the comparison: `differing` holds more than 1,000 inputs on `embedDescription`, `fieldValue` and `v2Text`. That is the class closed. The partial-mode surfaces run no code pass, so the mutant does not reach them. A first probe, the second code-state reader for indented lines, SURVIVED at both trees (`fix1/run-b-6d30cf3/`, `fix1/run-cr5-5bdb967/`): no input in the comparison has an indented line whose colouring the comparison reads | AssertionError on `toEqual([])` over `differing` | Yes, 5 of 5 (`fix1/changed-2.json`) |
| The headless Backspace stub lifted to `helpers/backspace.ts` (re-exported by `keystrokes.ts`); the copy test's clipboard dispatch lifted to `clipboardEvent` (CR-6) | the six headless sites; `SlateEditor.drag-drop-and-copy.test.tsx` | Not owed: a pure lift. Evidence, by both trees' runs: the per-file case count and pass set before (`green/suite-5.json` at `5bdb967`) and after (`fix1/suite-e75fb7c.json`) are identical for every lifted file (`fix1/pass-set-5bdb967-e75fb7c.txt`; the copy test moved only by its two added cases) | — | — | Yes |

## Mutation: red evidence and the self-check sweep at `3184bbb`

Runs by a `general-purpose` helper with `mutation-run.py` in exports of `3184bbb` (bwrap inside `unshare -rn`, 2 vitest workers,
`MemoryMax` from `free -m`); kill tables under `verification/020/implementation/mutation/run-*/`, every control passing (the
whole-suite control: 245 files, 5,290 of 5,290). Counts read from each table's `mutants[].outcome`:
- **Named** (`mutants-3184bbb.json`, 31 hand-made, one guard each, the stub tree first), narrowed: 28 KILLED, 3 SURVIVED.
- **Generated** (`generated-3184bbb.json`, 259 operator mutants from `mutant-gen.js --range 48eb60a..3184bbb` over the production
  files the range changed; test files excluded by the tool), narrowed: 186 KILLED, 73 SURVIVED.
- **Survivors against the whole offline suite** (76): 24 KILLED (among them the AC-2.5 hook-order mutant), 52 SURVIVED.

The stub tree reddened every row whose "Test Written First?" is No (the `withPasses` row; the class-contract row through NM-19's
two mutants; `normalizeBackspace` through the two Backspace-column mutants), so those rows' red cells are filled by the named
mutants' KILLED rows, each mutant naming its guard.

**Instrument finding (to the tools' owner):** `mutant-gen.js`'s `if-false` operator writes `if (false && A || B)` for `if (A || B)`,
which parses as `if (B)`: the mutant drops the first disjunct rather than the branch. Four survivors are of that form (128, 235, 254,
354 below), and each is dispositioned as the mutant it is.

| Survivor (id at `3184bbb`) | What the mutant does | Disposition |
|---|---|---|
| NM-21; `withPasses.ts:334:&&`, `:342:if-false`, `:342:>`, `:342:true`, `:347:if-false`, `:347:>`, `:347:true` | the passes run after an undo or redo | Test added: AN-1's AF-1 sequence 2 (fence keystroke, undo, `z` typed on line 100, undo, redo) in `withPasses.operation-counts.test.ts`; to be re-run |
| codeFence second reader (indented lines) | code state from a second reader | Test added: `withPasses.code-state-reading.test.ts` (the engine's whole-text reading as the oracle, over corpus texts whose fences pair on their own lines; an indented-text control); to be re-run |
| `withPasses.ts:302:<`, `:302:<:2`, `:356:num:2` | the strip reaches one line past those a split created | Test added: Enter before a quote line, and in the middle of a line before two quote lines; to be re-run |
| `withPasses.ts:354:if-false` (drops `lineIndex < 0`) | a split with no selection strips line 0 | Test added: a split with no selection changes no line; to be re-run |
| `withPasses.ts:331:walk-last` | the hook reads only the flush's last operation | Test added: an edit and a selection change in one change; to be re-run |
| `withPasses.ts:382:&&` | "whole message" read as start or end | Test added: a deletion inside a one-line quote from the message's start keeps the marker; to be re-run |
| `onKeyDown.ts:50:if-false` | Backspace over a range from a quote line's text start unquotes without deleting | Test added; to be re-run |
| `index.tsx:126:true` | cut wired as copy | Test added: a mounted cut of a range; to be re-run |
| `withPasses.ts:39:if-false` | `writeLines`'s empty-list return removed | Structural: the return is removed (an empty list writes nothing) |
| `withPasses.ts:104:if-false`, `:106:>`, `:106:num` | `setMarker`'s first branch skipped, or its zero- or one-character delete | Residue (argument, not run): the general branch yields the same text when `desired` extends `current`; an extension of 0 or 1 does not arise (`setMarker` runs only when `desired !== current`, and the markers `splitQuote` returns differ by `> ` or `>> ` or leading spaces) |
| `withPasses.ts:128:if-false` (drops the type clause) | the quote pass writes on a marker change only | Residue (argument): every write path that changes a line's type changes its `quotePrefix` with it (the quote pass, `PLAIN`, `CARRIED`, `normalizeBackspace`) |
| `withPasses.ts:235:if-false` (drops `!editor.selection`) | | Residue (argument): with no selection, `anchor` and `focus` are both undefined, so the second clause returns |
| `withPasses.ts:254:if-false` (drops `line.type !== 'div'`) | quote lines rebuilt in the batch | Residue: the resulting lines are equal; the plan's form keeps quote lines in place (X-18, a cost limit); no test reads the operation form on a quote line |
| `withPasses.ts:282:false`, `:295:false` | `carriesMarker`'s initial `fenceQuoted`; its unreachable final return | Residue (argument): `fenceQuoted` is assigned on entering a fence before any line inside it is read; the loop returns at `i === lineIndex` |
| `withPasses.ts:351:num:2`, `:367:num:2`, `:369:false`, `:372:&&`, `:384:num:3` | a no-selection sentinel of -2; `inserted` starting true; the select-all strip over two lines | Residue (argument): every use is behind `lineIndex >= 0` or `< 0`; a paste with no text has no line break to strip; the select-all strip runs only on a one-line message |
| `withPasses.ts:159:num:2`, `:166:<` | offsets of a point inside a void; one loop step past the children | Residue: a point inside a void with the void not first on its line, and a source offset past the line's width, are not driven by any case |
| `withPasses.ts:196:*`, `:198:*`, `:201:*`, `:215:*`, `:237:*` | the in-place emoji writer's span lookup and loop bounds | Residue: the outcomes match on every driven case (a reverted wanted element is re-inserted; the first and last children of a normal line are text); they differ in operations, not in the lines or the text |

Residues are named, not dismissed: none is removed or called equivalent on the strength of these arguments, and each goes to code
review as stated.

**Re-run at `e7034bc`** (`mutation/run-rerun-e7034bc/`, 18 mutants, the whole offline suite each, controls passing): 9 KILLED, 9
SURVIVED.
- **Killed by the added tests:** the second code-state reader (`withPasses.code-state-reading.test.ts`), `302:<`, `356:num:2`,
  `354:if-false`, `331:walk-last`, `382:&&`, `onKeyDown.ts:50:if-false` and `index.tsx:126:true`, each by the case written for it.
  NM-15 was also killed, by the typed corpus (`SlateEditor.typed-text-reaches-the-message.test.tsx`).
- **Survived:**
  - NM-21, `334:&&`, `342:*` and `347:*`. Equivalence call, carried by the run: on AN-1's sequence 2 (fence keystroke, undo, `z` on
    line 100, undo, redo; `withPasses.operation-counts.test.ts`) and the 28 history cells, the passes run after an undo or redo and
    apply 0 operations, which the case asserts (`undone.passes === 0`). Every state the history restores was saved as the passes'
    fixed point. The guard stays as the plan's constraint (Design constraints, Undo), so the property holds by construction and not
    only by that fixed point.
    - **Reconcile note, 2026-11-27, Round 1's fix (CR-2).** The bullet above recorded the flag's removal as AC-2.24's mutant, with
      the equivalence "carried by the run". It was defensible when written: the run did show 0 pass operations after every driven
      undo and redo. But the bullet answered the wrong question. The plan's NM-21 is "a pass that applies an operation after an undo
      or redo". The flag's removal cannot redden AC-2.24's assertion, because the passes find the fixed point and apply nothing. So
      that survival says nothing about whether the assertion discriminates. AC-2.24's red is now the review's mutant, one pass write
      applied only after an undo or redo. It KILLED 86 cases at `5bdb967` (`code-review/round1/run-red-evidence/`) and 86 of 186 at
      `6d30cf3` (`fix1/run-narrowed-6d30cf3/`); see its TDD row. `afterHistory` is defence with no driven effect: no history state
      this suite reaches is outside the passes' fixed point. It stays as the plan's Undo constraint written by construction, never as
      evidence. The flag mutants' survival is recorded as that, and is not an equivalence.
  - `302:<:2`. Structural: the bound `index < editor.children.length` is removed (`stripCreated` covers exactly the lines a split or
    a paste created, which exist), so the mutant has no site.
- **Red cells:** each test added for a survivor is seen red under the mutant named beside it above (Axiom A).

## Round 1 fix: mutation and the self-check

Code review Round 1 REJECTED `5bdb967` (`code-review/020-slate-editor-rebuild-code-review.md`, record `6b835738`). The fix is
website `6d30cf3`: test files only, 13 paths, 0 production lines (`git diff --name-only 5bdb967 6d30cf3 -- src`, every path under
`__tests__/`).

- **The review's six mutants and seven of this round's**, at `6d30cf3`, each narrowed to the files exercising its guard
  (`fix1/mutants-fix1.json`; run `fix1/run-narrowed-6d30cf3/`, 02:46:19Z to 02:49:53Z, by a `general-purpose` helper, runner exit
  0). "13 of 13 mutants killed", the runner's denominator (mutants whose suite started under a passing control; stillborn 0,
  aborted 0). The kills by case are in the TDD rows. No survivor, so no whole-suite re-run is owed.
- **Second batch** (`fix1/mutants-fix1-b.json`, run `fix1/run-b-6d30cf3/`): "every Enter refused" KILLED 7 of 25. Among them is
  "Enter in a full-markdown editor adds a line", that case's red, plus the corpus drives and the carried marker. The indented-lines
  code reader SURVIVED against the preview comparison (CR-5's row). CR-5's mutants at `5bdb967`: `fix1/run-cr5-5bdb967/` and
  `fix1/run-cr5b-5bdb967/`. At `6d30cf3`: `fix1/run-cr5b-6d30cf3/`.
- **Re-run at the hand-off tip `e75fb7c`**, after the helper move (`fix1/mutants-fix1-tip.json`: the 13 above plus "every Enter
  refused"; run `fix1/run-tip-e75fb7c/`, 03:03:10Z to 03:07:13Z, runner exit 0). "14 of 14 mutants killed", the runner's
  denominator (stillborn 0, aborted 0, every control passing). The per-mutant kill counts equal those at `6d30cf3` (9, 2, 13, 86,
  6, 6, 4, 19, 2, 2, 2, 1, 7, 7), read from the table. The red cells above therefore stand at the tip.
- **Self-check over the round's diff**: `mutant-gen.js --repo <clone of the tip> --range 5bdb967..e75fb7c` wrote 0 mutants: all 14
  changed files are test files (`fix1/mutant-gen-e75fb7c.log`). The same over `5bdb967..6d30cf3`, before the move, also wrote 0. All 13
  changed files are test files (`fix1/mutant-gen.log`, `fix1/generated-5bdb967..6d30cf3.json`).
- **QA's named-mutant lines whose guard this round touches**: none. The round changes no production guard.

## Class Sweep

Round 1's fix (code review `code-review/020-slate-editor-rebuild-code-review.md`, record `6b835738`). Outputs under
`verification/020/implementation/fix1/`. Each enumeration ran at `5bdb967` (before) and `6d30cf3` (after).

| Finding | Enumeration command | Hit count and the output's path under `verification/020/` | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| CR-1: a handler `index.tsx` wires into `Editable` that no test reaches through the mounted editable's DOM event | The reviewer's. Handler props: `git show <sha>:src/components/SlateEditor/index.tsx \| grep -n -E '^\s+(on[A-Z]\w+\|renderElement\|renderLeaf\|decorate)='`. Events the editor's tests build: `git grep -n -E "new [A-Za-z]*Event\(" <sha> -- 'src/components/SlateEditor/**'` | 11 handler props at both SHAs. Events: 4 sites at `5bdb967` (`dragstart`, `cut`, caret `copy`/`cut`, `paste`), no `keydown`. 4 at `6d30cf3`: `dragstart`, one clipboard dispatcher (`copy` and `cut`), `keydown` (`pressKey`) and `paste`. `implementation/fix1/class-sweep-cr1.txt` | `onValueChange`, `renderElement`, `renderLeaf`, `decorate`, `onCut` and `onPaste`: reached at `5bdb967`, as the review reads them; unchanged. **`onKeyDown`: fixed.** `pressKey` dispatches a `keydown` on the editable, so `Editable`'s handler runs the editor's key handler first and Slate's own delete or break only where the event is left unhandled (slate-react 0.123.0's no-`beforeinput` branch, live in jsdom). `typeText`'s breaks and carried-marker Backspace use it. So do the mounted Backspace in "typing back to the loaded text" and the one in `SlateEditor.curly-quotes-kept.test.tsx`. New cases: AC-2.9's Backspace column, five rows; the carried marker; Enter and Shift+Enter refused in a single-line editor; Enter adding a line in a full-markdown one. **`onCopy`: fixed for a range**: two range copies whose `copy-to-clipboard` call is asserted. `onTouchStart`, `onTouchMove`, `onTouchEnd`: not applicable, a stated limit (Outstanding Items). Residual at `6d30cf3`: the three touch props. |
| CR-1, the same class over mounted key drives: a keystroke on a mounted editor sent to the editor's method, not through the editable | `git grep -n -E "\.(insertBreak\|insertSoftBreak\|deleteBackward\|deleteForward\|deleteFragment)\(\|onKeyDown\(" -- 'src/components/SlateEditor/__tests__/*.tsx' 'src/components/SlateEditor/__tests__/helpers/*' 'src/components/SlateEditor/utils/__tests__/*.tsx'` (derived; the review gives none), read in the working tree before the commit | 16 hits; 1 on a mount (`SlateEditor.curly-quotes-kept.test.tsx`, a mounted `deleteBackward`) | The mounted hit: fixed (`pressKey`). `keystrokes.ts` (`press`, `backspace`) and every `utils/__tests__/*.tsx` hit drive a headless editor (`editorHolding`; no mount exists), so they keep the direct call, as the review's structural form states. `SlateEditor.fence-and-quote-keystrokes-reach-the-message.test.tsx` and `SlateEditor.inline-code-keystrokes-reach-the-message.test.tsx` call `keystroke.press(mounted.editor, …)`, the headless fixtures shared with the settle tests. Not applicable: the class is a handler no DOM event reaches, and `onKeyDown` is now reached by the cases above; those files test the passes' output on the mount, not the wiring. |
| CR-4: an emoji control whose expected value records which sources became elements but not where | Derived from the class: `git grep -n -E '\.source\b' 6d30cf3 -- ':(glob)src/components/SlateEditor/**/__tests__/**'`. A first form without `:(glob)` missed `src/components/SlateEditor/__tests__/` (plain-pathspec `**/` needs a directory between) and is superseded | 15 hits, `implementation/fix1/class-sweep-cr4.txt` | `withPasses.emoji-controls.test.ts:25-26`: **fixed.** `elementsOf` returns each element's `[start, end, source]` and the line's text, and all 11 `CONTROLS` rows are hand-written literals. Not applicable, each holding position: `decorator.native-box-classes:76`, `withPasses.emoji-set-equals-the-engines:37,66`, `emojiInputs.ts:38-39` and `keystrokes.ts:37` compute ranges or widths. `getInitialValue.line-shape:31`, `getInitialValue.stored-text-loads-unchanged:22`, `withPasses.emoji-keeps-line-text:33` and `withPasses.engine-not-ready:14` assert the children in order with the text between, so a shifted range changes the text beside it. `getInitialValue.stored-text-loads-unchanged:82` asserts the line's text equal to the form and one element of that source, which fixes the range at the whole line. `fenceAndQuoteKeystrokes.ts:196` (`lineShapes`) and `keystrokes.ts:95` (`signatureOf`) compare two editor states, typed against loaded and before against after: they are differentials, not oracle expectations. Residual: 0 controls without ranges. |
| CR-2: a criterion's "seen red under mutant M" line backed by a mutant that cannot redden it | The reviewer's (the M2 red lines against `mutation/run-named-3184bbb`, `run-rerun-e7034bc`, `run-survivors-full-3184bbb`) | 1 hit, AC-2.24 | Fixed in the record: AC-2.24's red is the review's run (`code-review/round1/run-red-evidence/`, its second mutant), re-run at `6d30cf3` (§ Round 1 fix). `afterHistory` is described as what it is (Outstanding Items). Residual: 0. |
| CR-3: a test file added for a criterion with no recorded red | The reviewer's, `git diff --name-only --diff-filter=A 48eb60a <tip> -- 'src/**/__tests__/**'` | 17 paths (13 test files) at both SHAs: this round adds no file | `SlateEditor.engine-unavailable.test.tsx`: fixed, a TDD row citing the review's kill and this round's re-run. `withPasses.emoji-controls.test.ts`: fixed, under CR-4's mutants. `withPasses.named-members-fresh-load.test.ts`: QA Phase 2's, as the review routes it. The other 10 have reds, as the review reads them. Residual: 0 without a red or a route. |
| CR-5: an exclusion from an oracle comparison whose membership is computed by the production code it would catch | The reviewer's three filters. After the fix: `git show <sha>:…/decorator.preview-equals.test.tsx \| awk '/^function (codeBlockSpans\|engineCodeLines\|emojiDivergesPerLine)/,/^}/' \| grep -c -E 'getInitialValue\|withPasses\|editorHolding\|decorator\|flattenNodeText'` | 3 filters; of them, `emojiDivergesPerLine` read production. Editor reads in the exclusion: 2 at `5bdb967` (control), 0 at `6d30cf3`. `implementation/fix1/class-sweep-cr5.txt` | `emojiDivergesPerLine`: **fixed.** Code state comes from the engine's whole-text parse (`engineCodeLines`, the form `withPasses.code-state-reading.test.ts` uses) and lines from the raw text. The count left out is a per-surface literal from the run `fix1/changed-1` (12, 12, 39, 66 and 12), its sources in the failure message. `withPasses.code-state-reading.test.ts` and `roundTripInputs.ts` `mountedInputs`: not applicable, filtering by a text or mode property, as the review reads them. |
| CR-6: a test helper duplicated past the Helper policy's third copy | The reviewer's, `git grep -c -F "key: 'Backspace', defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }" <sha> -- src`. Variant for reformatted copies: `git grep -n -E 'defaultPrevented *: *false' <sha> -- src`. Clipboard dispatch in the copy test: `git grep -c -F "Object.defineProperty(event, 'clipboardData'"` | Stub: 7 files at `5bdb967`, 1 at `6d30cf3` (`keystrokes.ts` `backspace`). At `e75fb7c`, 1 (`helpers/backspace.ts`, by both predicates, read 03:03Z). The variant: the same 7, then 1. Clipboard dispatch: 2 sites (three cases) at `5bdb967`, 1 (`clipboardEvent`) at `6d30cf3`. `implementation/fix1/class-sweep-cr6.txt` | Fixed. One `backspace` in `__tests__/helpers/backspace.ts` (moved there from `keystrokes.ts` in `e75fb7c`, which re-exports it; Outstanding Items) serves the six headless sites. The mounted one is `pressKey`. The copy test's three dispatches, plus the new range copy, use one local `clipboardEvent`. Residual: 1, the helper itself. |

## The UAT fix round: UAT-2 (React #185), with UAT-1 held

Brief `steering/020-brief-implementer-uat1.md`; plan revision 12 (`fe796902`, critic R-33, QA re-key R-34, `94ad70b1`), then
revision 13 (`223080f5`; D-12, D-13) for UAT-1's limbs. Captures under `verification/020/implementation/fix-uat/`.

### Entry conditions (this round)

| Condition | Where satisfied | Pinned by |
|---|---|---|
| Stage start | Rulings blocks 2026-11-27T16:32Z (UAT-1, his selection) and 17:21Z (UAT-2 joins, his selection); this session's brief; plan R-35 (`f0ff33ec`) sets In Progress | not owed (a record fact) |
| Revision 12 passed every pre-code gate | Critic cycle 6 APPROVED (R-33, `0adaea16`); QA Phase 1 re-key on revision 12 (`94ad70b1`, R-34), no `OPEN QUESTION` open | not owed |
| Tree | `git -C website branch --show-current` read `chain/020-slate-editor-rebuild` at `e97cc3b`, only the carried `.playwright-mcp/` untracked (21:27Z) | not owed |
| UAT-1's click and arrow limbs | Held by steering at 21:4xZ (Discord's box selects the emoji on click), then his 21:59Z selections (D-12, D-13), revision 13, critic APPROVED (`7f64be47`), QA re-key (`d9a52874`); steering's go at 22:07Z. Not coded this round: they open the next unit | `held-uat1-click-limb.patch` (uncommitted, superseded by D-13) |
| M2's cap | Rulings block 14:09Z; the out-of-fence residue below is a stated limit under it (steering, block 22:07Z) | not owed |

User-visible flows: UAT-2's fix changes no flow. The message receives a supersequence of the base's writes, in the same order,
with the same last text. They differ only where one React batch holds more than one Slate flush: the fix reports each
intermediate text, and the base reported only the last. This is code review CR-10's two-tree differential
(`verification/020/code-review/round2/write-diff/`): 150 seeded sequences, the final text equal in 150, the writes equal in the 88
without a batched step. An earlier wording here, "the same texts in the same order", was stated from the mechanism and is withdrawn.
UAT-1's flows are D-12 and D-13, decided by him and held for the next unit.

### UAT-2: the loop, named on a development build

- **Reproduction.** I took an isolated export of `e97cc3b` with its own install and served it with `next dev` on 127.0.0.1:3120
  (user unit `impl020-dev-base`, `MemoryMax=3G`, `DATABASE_URL` set to a dead port, `.env.local` symlinked and never read, nothing
  saved). On it I ran 019's caret walk in headless Chromium (`scripts/walk-dev*.js`, UAT's `gt-caret-walk.js` logic with page-error,
  console and stack capture). In 8 of 8 runs at the base, React raised "Maximum update depth exceeded. This can happen when a
  component calls setState inside useEffect…" during the build phase, typing and Enter (`base/walk-*.json`, 2 to 7 per run). The
  walk's Control+Home rows also failed in every base run. No page error occurred: development counts passive nested updates and
  warns, where production throws #185.
- **The setter is not the loop.** The deep stacks (`base/walk-deep-1.json`) show three setters tripping the same warning: the
  editor's own update (`Slate onContextChange` under the passes' `editor.onChange`, UAT's production frames), Floating UI's
  `useFloating` `update`, and react-aria's hover. Each is whichever update arrives while React's counter is high.
- **Not a runaway effect.** Instrumented (`fx/walk-1.json`), the editor's `useEffect(() => onChange(string), [string])` fired
  1,126 times for 1,125 value changes, with no A-B-A alternation.
- **Named.** React increments its nested-update counters on each passive flush or commit that leaves an update scheduled, and
  resets them only on a clean one (read in `react-dom-client.development.js` 19.2.4, `getRootForUpdatedFiber` and the two bookkeeping
  sites). The editor reported its text from a passive effect, so each keystroke reached the message through effect-scheduled
  updates. With keys arriving one per task, the next key comes before a clean flush, and the counter climbs past 50. A further
  effect hop sits on the desktop path: `DiscordContentEditor/Desktop.tsx` stores the value through the shared `usePassedProp`
  effect.
- **Elimination, browser** (dev build, the walk as above):

  | Editor | `usePassedProp` effect | Runs | Update-depth | Walk rows |
  |---|---|---|---|---|
  | `e97cc3b` | kept | 8 | in 8 of 8 | fail (Control+Home) |
  | the fix (E1, then the tree's file) | kept | 6 (`e1/`, `fix-only/`) | 0 in 6 | all pass |
  | `e97cc3b` | removed in the export (diagnostic) | 2 (`passed-prop-only/`) | 0 in 2 | fail |

- **Elimination, jsdom** (200 key events, one task per key, act environment off; probe `red/SlateEditor.probe-update-depth.test.tsx.txt`,
  diagnostic `red/SlateEditor.diag-no-passed-prop-effect.test.tsx.txt`), mounted in the real desktop content editor:

  | Editor | `usePassedProp` effect | Update-depth messages |
  |---|---|---|
  | `e97cc3b` | kept | 3 |
  | `e97cc3b` | removed (a test double) | 3 |
  | the fix | kept | 3 |
  | the fix | removed (a test double) | 0 |

  jsdom is stricter than the browser here: either hop alone sustains the climb. The red is therefore mounted with the editor under a
  message that stores each report directly, the mobile content editor's wiring (`Mobile.tsx` passes `onChange` straight through),
  which carries the editor's hop alone.
- **The fix** (website `1879fb1`, `SlateEditor/index.tsx`): the text is reported from the editor's own value-change handler
  (`changeValue`), with `react-use`'s `useLatest` for the latest `onChange`, the codebase's existing pattern (rung "anywhere":
  `WebhookMenu`, `ActionRowEditor`, `ComponentEditor`). Kept: the one report at mount and one report per change of the text (the
  effect's `[string]` rule). This is not a deferral: no timer, microtask or transition is added, so the report runs in the same
  change handling as the editor's own state update.

### TDD (this round)

| Function/Class | Test File | Test Written First? | Failure Verified? | Failure Reason | Pass After Impl? |
|----------------|-----------|---------------------|-------------------|----------------|------------------|
| `SlateEditor` `changeValue` (the text reported from the value-change handler; the mount report and one report per text change kept) | `__tests__/SlateEditor.typed-keys-settle.test.tsx` (200 letters; 100 Enter-and-letter pairs; one key per task; limb (a) no update-depth message, limb (b) zero `onChange` calls and zero commits over 20 further task turns; the message's last text) | Yes | Yes, at `e97cc3b` in the isolated export, 4 of 4 runs (`red/uat2-keys-settle-base-1..3.json`, `red/uat2-typed-keys-settle-base-final.json`, exit 1 each) | AssertionError: `expected { updateDepth: 3, …(2) } to deeply equal { updateDepth: +0, …(2) }` (2 or 3 per case) | Yes, 4 of 4 (`green/uat2-keys-settle-fix-1..3.json`, `green/uat2-typed-keys-settle-fix-final.json`, exit 0) |
| UAT-1's click and arrow limbs | the mounted red (`held-uat1-click-limb.patch`: a DOM caret slate-react maps from the void's zero-width text to `[0,1,0]@0`, then a key; red at `e97cc3b` on `content` and `embedDescription`, write `a🙂b`, control green, `red/uat1-caret-on-picture-e97cc3b-3.json`) | Yes | Yes, for the revision 12 row | AssertionError: write `a🙂b` where `a🙂zb` was expected | not owed this round: held, then re-aimed by D-13 (the click selects the emoji) and D-12 (arrows cross in one press; base probe `red/probe-arrows-e97cc3b.txt`). The next unit re-writes it against QA's revision 13 obligations |

The covering test for the mount report and one report per change is `SlateEditor.typed-text-reaches-the-message.test.tsx`, "hands
the message one write per typed character, each the text so far" (`['', 'a', 'ab']`), green at the fix.

### Class Sweep (this round)

| Finding | Enumeration command | Hit count and the output's path under `verification/020/` | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| UAT-2: a state change the editor hands its parent through a passive effect, so each keystroke reaches the message through effect-scheduled updates (derived; UAT gives none). Text predicate | `git grep -n -E 'use(Layout)?Effect\(' <sha> -- 'src/components/SlateEditor/**' ':(exclude)src/components/SlateEditor/**/__tests__/**'` at `e97cc3b` and `dfaec3c` | 3 at each tree, `implementation/fix-uat/class-sweep-uat2.txt` | `onChange(string)` on `[string]`: **fixed** (moved to `changeValue`); the residual hit at `dfaec3c` is the mount report on `[]`, which runs once and never per keystroke. `handleFocus` on `[mounted]`: not applicable, it runs once when the mount flag turns true and sets a timer, not state. The picker's `setOnInsert` on `[setOnInsert]`: not applicable, a context setter whose identity is stable, so it runs once. Residual: 0 per-keystroke effects |
| The same class, reference instrument: the consumers of `SlateEditor`'s `onChange` | `git grep -n 'dynamics/SlateEditor\|usePassedProp(' -- src ':(exclude)**/__tests__/**'` (references; Serena not used) | the two mounts (`DiscordContentEditor/Desktop.tsx`, `Mobile.tsx`); `usePassedProp` at 4 call sites in 4 files | `Mobile.tsx`: passes `onChange` straight through, no hop. `Desktop.tsx`: a second hop through the shared `usePassedProp` effect, outside the scope fence. **Stated limit** (steering, rulings block 22:07Z, under M2's cap): in jsdom that hop alone still drives 3 update-depth messages per 200 keys at the fix; in the browser at the fix, 0 in 6 of 6 runs. The shared hook is not touched; the planner's batch carries it and QA's ten-run read (B-15) is the check |

### Gate refusals this round (disclosed)

- **secret-file-gate-hook** refused a `cat -n …; grep -rn … src/components/SlateEditor/utils/*.tsx` run from `website/`, naming
  `preview-image-generator/.github/workflows/prod.yml`, a file the call never aimed at. I re-issued it as a `cat -n` of the one
  literal absolute path. That is the form that shows the gate its true target (his ruling on workflow-file refusals, block
  2026-11-27T11:48Z).
- **record-write-gate-hook** refused a python in-place write of the plan's Status lines. It was re-issued with the Edit tool (the
  gate's stated standard) and committed through `plan-row-commit.js` (`f0ff33ec`).

### Mutation self-check over `e97cc3b..5b06c2e`

The runs used a `general-purpose` helper with `fix1/run-mutants.sh` (`mutation-run.py`, exports with `node_modules` bound
read-only, `unshare -rn`, 2 workers, capped). Kill tables are under `fix-uat/mutation/`, and every control passed. Counts below are
read from each table's `mutants[].outcome`.
- **Named** (`mutants-1879fb1.json`, 6 hand-made, one guard each), narrowed to `SlateEditor.typed-keys-settle` and
  `SlateEditor.typed-text-reaches-the-message`, at `dfaec3c` (`run-named-dfaec3c/`): "4 of 6 killed".
  - "the text reported from a passive effect, as at `e97cc3b`": KILLED (both settle cases, and two write cases).
  - "the report deferred to a timer": KILLED (11 cases).
  - "the loaded text not reported at mount": KILLED (4).
  - "the reported text not remembered": KILLED (4).
  - "the report deferred to a microtask": SURVIVED.
  - "a change that leaves the text as reported is reported again": SURVIVED.
- **Generated** (`mutant-gen.js --range e97cc3b..dfaec3c`, 2 operator mutants, both in `index.tsx`, test files excluded by the
  tool), narrowed (`run-generated-dfaec3c/`): "1 of 2 killed". `68:===` was KILLED and `68:if-false` SURVIVED.
- **Survivors against the whole offline suite at `dfaec3c`** (`run-survivors-dfaec3c/`, control 5,559): "0 of 3 killed". A case
  was added for the dedupe guard (website `5b06c2e`): "hands the message no further write when a paste over the whole text leaves
  the text as it was". Re-run at `5b06c2e`, narrowed (`run-survivors-narrowed-5b06c2e/`, control 28) and against the whole suite
  (`run-survivors-full-5b06c2e/`, control 5,560): "2 of 3 killed" each. Both dedupe mutants are killed by that case alone.

| Survivor (at `5b06c2e`) | What the mutant does | Disposition |
|---|---|---|
| "the report deferred to a microtask" | the text is handed to the message one microtask after the editor's change handling | Equivalence for AC-2.4's update-depth member, carried by the run. The red, the input this member is about (200 keys and 100 Enter-and-letter pairs, one per task), passes under the mutant (`run-named-dfaec3c/`, the settle cases green). It adds no effect hop, so React's nested-update counters see the same clean flushes as at the fix. It is not QA's hiding form ("deferring the update out of React's nested-update count … while the loop keeps scheduling"): that form is the effect restored and then deferred. Its effect half is the killed named mutant "the text reported from a passive effect". Residue: the two forms differ in timing alone, which no criterion names. QA's own deferral mutants run in its Phase 2 sweep |

QA's `Named mutants` lines whose guard this round builds: the revision 12 re-key names a "mutation of the fix that restores the
loop under a deferral" for QA's sweep. Its parts are this round's "passive effect" mutant (KILLED) and the timer and microtask
deferrals above. QA's own construction is not run here.

### Test execution (this round)

| Command | Result | Exit | Capture |
|---|---|---|---|
| offline suite at `1879fb1` (`run-vitest.sh`, 4 workers, capped, offline) | 249 files, 5,559 of 5,559, 0 pending, 0 failed suites | 0 | `fix-uat/green/suite-1879fb1.json`, `.exit` |
| offline suite at `5b06c2e`, as the mutation runner's control (2 workers) | 5,560 of 5,560 (one case added since `1879fb1`) | 0 | `fix-uat/mutation/run-survivors-full-5b06c2e/*control*` |
| `pnpm run typecheck` (both programs) at `1879fb1` and at `5b06c2e` | no error | 0, 0 | `green/typecheck-1879fb1.log`, `green/typecheck-5b06c2e.log` |
| `eslint --max-warnings=0` (no `--fix`) over `index.tsx` and the two test files | after a `react-hooks/refs` error (the ref-reading callback passed into a function run during render; restructured) and two `max-len` warnings, wrapped: 0 | 0 | `green/eslint-uat2-fix-2.log`, `green/eslint-test-2.log`, `green/eslint-same-text-2.log` |
| `convention-check.js website --since=48eb60a` at `5b06c2e` | 48 files examined, 0 FAIL, 1 CANDIDATE, 27 SKIP | 0 | `green/convention-5b06c2e.txt` |
| AC-2.17: `git diff --quiet 48eb60a 5b06c2e -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` | no path outside the scope changed. The round's diff, `e97cc3b..5b06c2e`, is `index.tsx` +13 −3 and two test files | 0 | this row |
| the red's cases, 4 runs at the base export and 4 at the fix | as the TDD row | 1 / 0 | `red/`, `green/` |
| 019's caret walk on the dev build, base and fix | as the elimination table | — | `base/`, `e1/`, `fix-only/`, `passed-prop-only/` |

**The CANDIDATE, dispositioned:** `SlateEditor.typed-keys-settle.test.tsx:52`, `setTimeout(resolve, 0)`. It is the task boundary the
drive exists to express: a browser delivers one key per task, and the defect needs that interleaving. No duration is waited on or
asserted. The idle window that was a 100 ms wait is now 20 task turns (`dfaec3c`). The SKIPs are the classes recorded above
(images, deleted files, JSON data), unchecked.

**Infrastructure this round set up and removed:** the export `scratchpad/ex-base` of `e97cc3b` with its own install. The user
unit `impl020-dev-base` (`next dev -H 127.0.0.1 -p 3120`) was stopped at 22:2xZ: `is-active` reads inactive, and no listener is on
3120. The export is removed at the checkpoint. Restart for the next unit: a fresh `git archive` export, `pnpm install
--frozen-lockfile --prefer-offline`, then `systemd-run --user --unit=impl020-dev-base -p MemoryMax=3G …
--setenv=DATABASE_URL=postgres://none:none@127.0.0.1:1/none … next dev -H 127.0.0.1 -p 3120`.

## The UAT fix round: UAT-1's click and arrow limbs (D-12, D-13)

Resumed after a `/clear`, by steering-020's message (23:1xZ), from the Resumption State at record `276b01d8`. Plan revision 13
(`223080f5`) governs, read as its diff from revision 12 and its AC-2.6 rows. QA's § Phase 1 re-key on revision 13 (`d9a52874`) was
read before the reds. Website `5b06c2e..7345e2b`, one commit. Captures are under `verification/020/implementation/fix-uat/`.

### Entry conditions (this unit)

| Condition | Where satisfied | Pinned by |
|---|---|---|
| Stage start | Rulings blocks 2026-11-27T21:59Z (his selections, D-12 and D-13) and 22:07Z (the limbs released); steering-020's resume message (23:1xZ, "Go for both limbs") | not owed (a record fact) |
| Revision 13 passed every pre-code gate that reads AC-2.6's rows | Critic cycle 7 pass 1 APPROVED (`7f64be47`, plan R-37); QA Phase 1 re-key on revision 13 (`d9a52874`, R-36); no `OPEN QUESTION` open | not owed |
| Tree | `git -C website branch --show-current` read `chain/020-slate-editor-rebuild` at `5b06c2e`, with only the carried `.playwright-mcp/` untracked (23:1xZ) | not owed |
| QA's red obligations: drive the real handlers, never `Transforms.select` for the click; read each arrow press; the listed controls | `SlateEditor.click-selects-emoji.test.tsx` dispatches `mousedown`, `mouseup` and `click` on the rendered picture. `SlateEditor.arrows-cross-emoji.test.tsx` dispatches `keydown` per press, with one mount per press count. Only the start caret is set by selection (End and Home, as QA allows) | the two files (TDD rows) |
| QA's Assumption Not Checked: jsdom routes a dispatched click on the picture to a selection | Closed: the click is routed. At `5b06c2e` the click sets slate-react's own void selection, the next key is dropped, and the case fails on its assertion. At the fix it passes. The browser walk reads the same members failing and passing (§ Browser check) | the red runs |

### User-visible flows

| Flow | Surface | Trigger | What happens next | Rung |
|---|---|---|---|---|
| Clicking an emoji picture | message editor | a single or double click (or tap) on the picture | the emoji is selected, as a range over its element, so the browser shows it highlighted. A typed key replaces it, and Backspace or Delete removes it. A triple click still selects the whole line (slate-react's own) | this surface: the editor's handler factories (`utils/onCopy.ts`, `utils/onKeyDown.ts`), wired as `Editable` props; slate-react's own void-click handler, which it replaces for an emoji alone |
| An arrow key beside an emoji | message editor | ArrowLeft or ArrowRight | one press crosses the emoji | this surface: `withLineModel`'s `isInline` and `isVoid` overrides, now with `isSelectable`; Slate 0.123 reads it in `Editor.positions` |

Neither flow holds a decision: both are his selections, and AC-2.6 leaves the selection's form to the implementer. The form
chosen, a range over the element rather than a caret collapsed inside it, follows from two points. First, the browser's selection
then runs from one editable text node to the next, across the picture. A caret inside the void sits in the element's
`contentEditable={false}` spacer, and that is where the base drops the key. Second, the highlight shows the emoji selected, as
Discord's box does. Minimal change: one new file of 17 lines (`utils/onClick.ts`), one `Editable` prop, and 3 lines in
`withLineModel`. No dependency is added; `slate-dom` is already a dependency of the site.

### TDD (this unit)

| Function/Class | Test File | Test Written First? | Failure Verified? | Failure Reason | Pass After Impl? |
|----------------|-----------|---------------------|-------------------|----------------|------------------|
| `withLineModel` `isSelectable` (an emoji element is not selectable, so an arrow crosses it in one press) | `__tests__/SlateEditor.arrows-cross-emoji.test.tsx`: `a🙂b` read press by press on `content`, `embedDescription` and `embedTitle` (End or Home by selection, then 1 or 2 presses, then a key); the controls (`ab` one Left; `a🙂🙂b` two and three presses each way; a line break each way); Backspace after and Delete before an emoji in one press | Yes | Yes. At `5b06c2e` and at `e97cc3b`, in exports with only the test files copied in: 15 arrow cases fail at each, exit 1 (`red/uat1-click-arrows-5b06c2e-final.json`, `red/uat1-click-arrows-e97cc3b-final.json`) | AssertionError: `expected 'a🙂b' to be 'ay🙂b'`, and the same for every second press (the key typed with the caret inside the void is dropped) | Yes, 47 of 47 across both files (`green/uat1-click-arrows-fix-1.json`); suite at `7345e2b` |
| `onClick` (a click on an emoji picture selects the range over its element) | `__tests__/SlateEditor.click-selects-emoji.test.tsx`: click then `v` then `z` on three surfaces; click then Backspace and click then Delete, then `z`; the first and the second of two side by side; at the line start, at the line end, on a second line; four emoji forms drawn as pictures (Unicode, a name, custom, animated); a double click | Yes | Yes, the same two runs: 10 click cases fail at each | AssertionError: `expected [ 'a🙂b', 'a🙂b' ] to deeply equal [ 'avb', 'avzb' ]` (the typed key dropped) | Yes |
| `onClick`'s detail guard (`event.detail >= TRIPLE_CLICK`): a triple click keeps slate-react's line selection | the same file: "a triple click on the picture selects its whole line" (detail 3, just outside) and "a double click on the picture selects the emoji" (detail 2, just inside) | Yes | At the pre-change code, a triple click is slate-react's own and passes, so the red is the stand-in mutant "a triple click handled as a single click (the detail guard dropped)", KILLED at `7345e2b` (`mutation/run-named-7345e2b/`). The boundary pair's mutants, `>` for `>=` and `TRIPLE_CLICK - 1`, are KILLED by the triple-click and the double-click case respectively | AssertionError under the mutant (the triple click selects the emoji alone) | Yes |
| `onClick`'s emoji conjunct (`!isEmojiElement(node)`): a click on text is left to slate-react | the same file: "a click that lands on no emoji leaves the caret where it was", "on a line's text with an emoji on each side" (`a🙂b🙂c`, the middle text; added at `8aa08a7` for CR-11), beside "on a line's text" (the first text) | Yes | Stand-in mutant "the emoji guard dropped", KILLED at `8aa08a7` on an assertion: 1 failed, 24 passed, no timeout (`fix-uat/cr11/run-named-8aa08a7/`). The first-text case still passes its assertion under the mutant, because the handler throws there (`Path.previous` of `[0,0]`). At `7345e2b` that throw, an unhandled error, was the only red, as Round 3's CR-11 records | AssertionError: `expected 'a🙂b🙂c' to be 'a🙂b🙂cv'` (the click selected the text, and the typed key was dropped) | Yes, 25 of 25 in the file; suite at `8aa08a7` |
| `onClick`'s editor conjunct (`Editor.isEditor(node)`) and target guard (`event.target instanceof Node`) | the same file: "on the editor box itself" drives a click whose node is the editor | Yes | Both survive. They are dispositioned in § Mutation self-check below | not owed (equivalence and residue below) | Yes |
| The click and arrow controls (no click and a key beside the emoji; a click on no emoji; Backspace and Delete after a click) | both files | Yes | They pass at the base, as controls should. The Backspace and Delete limbs after a click also pass at the base: Slate removes a void whose start holds the caret. QA's "every click and arrow member is seen red" therefore holds for them only by mutation. "The click puts a collapsed caret after the element" is KILLED by the Delete limb, and "before the element" by the Backspace limb | AssertionError under each mutant | Yes |

### CR-9 (code review Round 2): the dead selection branch deleted

`utils/onChange.ts` carried a selection branch that only `onValueChange` reached, and slate-react 0.123.0 calls `onValueChange` only
when some operation is not `set_selection` (the reviewer's read). The file is deleted, and `changeValue` calls `setDescendants`
directly. This is claimed as behaviour-preserving, on two runs:
- The branch was written for one input: an arrow press moving the caret beside an emoji. The base probe drove exactly that input
  (`red/probe-arrows-e97cc3b.txt`). After one ArrowLeft from after the emoji, the caret read `[0,1,0]@0`. Had the branch run, it
  would have selected path `[0,0]`.
- The whole offline suite at both trees, compared file by file (`green/pass-set-1879fb1-7345e2b.txt`, `fix1/pass-set-compare.js`):
  248 files have an identical count and pass set. One file moved by the case `5b06c2e` added, and the two new files are only
  after. The `!editor.operations.length` return goes with the file; it is unreachable from the same call.

CR-8 (`setDescendants` runs on every change and nothing reads it) is parked under M2's cap, as a finding below HIGH. I asked
steering at 23:2xZ (msg `73ebc820`) and proceed on that reading until it rules. CR-10 is corrected in § The UAT fix round, User-visible flows.

### Class Sweep (this unit)

| Finding | Enumeration command | Hit count and the output's path under `verification/020/` | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| UAT-1 (B-14): a route that leaves the caret collapsed inside an emoji element, so the next key is dropped. Derived (UAT gives none). Text predicate over the editor's selection-setting code | `git grep -n -E 'Transforms\.(select\|move\|collapse\|deselect)\|isSelectable\|onClick\|onSelectionChange\|selectionchange\|set_selection' <sha> -- src/components/SlateEditor` at `5b06c2e` and `7345e2b`. The `:(exclude)` of `__tests__` did not apply under a tree-ish, so test hits are listed too and set aside | production hits 5 at `5b06c2e`, 9 at `7345e2b` (`implementation/fix-uat/class-sweep-uat1.txt`) | `index.tsx` `handleFocus`'s select of the document end: not applicable, an end point is never inside a void. `onChange.ts`' two hits: the dead branch, **deleted** (CR-9). `withPasses.ts` `Transforms.select(editor, next)`: the passes' re-aim after an edit, AC-2.6's other-route row, kept (`withPasses.caret-after-edit`). `withPasses.ts` `edited`: not a selection setter. New at the tip: `onClick` and its wiring (**fixed**: the click route) and `isSelectable` (**fixed**: the arrow route). Residual: 0 in the editor's code |
| The same class, reference instrument: the routes slate-react 0.123.0 itself places a selection by (read in `node_modules/slate-react/dist/index.js`, `Editable`) | `onClick` (a void: `Editor.range(editor, start)`, the start inside the void); `onKeyDown` `isMoveBackward` and `isMoveForward` (`Transforms.move`); word and line moves; `onDOMSelectionChange` (the browser's own caret, mapped) | 4 route kinds | The void click: **replaced** for an emoji by `onClick`. Left and Right: **fixed** by `isSelectable`. Word moves and Shift+Arrow go through `Transforms.move` and the same `Editor.positions`, so the same skip applies; they are not walked (QA's residue). The browser's own caret, through `onDOMSelectionChange` (Up and Down, or a caret dropped inside the spacer): **residue**, outside AC-2.6's click and arrow rows (QA § re-key, "What stays outside the rows"). It is named in Outstanding Items, not probed |
| CR-9: logic wired to a Slate change callback whose firing condition excludes its input (the reviewer's enumeration) | `git grep -n 'onValueChange=\|onSelectionChange=' <sha> -- src ':(exclude)**/__tests__/**'` | 1 at each tree (`class-sweep-uat1.txt`) | `onValueChange={changeValue}`: its selection branch deleted. At `7345e2b` the handler holds no selection logic. Residual 0 |

### Mutation self-check over `5b06c2e..7345e2b`

Run by a `general-purpose` helper with `fix1/run-mutants.sh` at `7345e2b`, narrowed to the two new files. The driver uses
`mutation-run.py`, exports with `node_modules` bound read-only, `unshare -rn`, 2 workers and a 1,200 s per-run timeout. Each control
passed, with 47 cases. Counts are read from each table's `mutants[].outcome`.
- **Named** (`mutation/mutants-7345e2b.json`, 11, one per guard; `run-named-7345e2b/`): "9 of 11 mutants killed". The failing
  titles per mutant are in the table.
- **Generated** (`mutant-gen.js --range 5b06c2e..7345e2b`, 9 operator mutants in `onClick.ts` and `withPasses.ts`; test files and
  the deleted `onChange.ts` named as skipped; `run-generated-7345e2b/`): "8 of 9 mutants killed". `withPasses.ts:314:not` (every
  element but an emoji unselectable) was killed by the timeout, which counts as a kill.
- **Survivors against the whole offline suite** (`mutation/survivors-7345e2b-full.json`, `run-survivors-full-7345e2b/`, control
  5,607 of 5,607): "0 of 3 mutants killed". Each mutant's run read 251 files and 5,607 of 5,607 passed.

| Survivor | What the mutant does | Disposition |
|---|---|---|
| "the editor-node guard dropped", and `onClick.ts:12:if-false` (`false && Editor.isEditor(node) \|\| …`, the same predicate) | a click whose node is the editor reaches `isEmojiElement` | Equivalence, carried by the case "a click that lands on no emoji … on the editor box itself", which drives exactly that input: the node is the editor, `isEmojiElement` reads no `type` on it and returns false, and the handler returns as before. The conjunct is a type narrowing for TypeScript (`toSlateNode` returns `Node`, the guard's parameter takes a descendant) |
| "the target-is-a-node guard dropped" | a click whose target is not a DOM node reaches `toSlateNode` | Residue, an argument without a run. React's delegated listener on the editable delivers only events whose target is inside the editable's DOM, so no case can drive a non-node target through `Editable`'s `onClick`. The guard is TypeScript's narrowing of `EventTarget`, as slate-react's own handler has it (`isDOMNode(event.target)`) |

QA's `Named mutants` lines whose guard this unit builds: none. NM-15 ("the caret is left inside an emoji element after the passes
make one") is the passes' re-aim, unchanged here. The revision 13 re-key names no mutant.

### Browser check (development build, headless Chromium)

The walk is `scripts/walk-click-arrows.js`: B-14's five cases (i) to (v), each followed by its `z` read; End-Left and Home-Right
single presses; a click on the second of two emoji; three Lefts over two; and a no-click control. Each runs 3 times, from a cleared
box whose emptiness is verified, and each row is read from the editor's DOM (text plus each picture's `alt`). This is a dev check,
not UAT's JSON-view walk. Served by `next dev` from an export with its own install, as a capped user unit (`MemoryMax=3G`,
`DATABASE_URL` on a dead port, `.env.local` symlinked and never read, nothing saved).

| Tree | Rows passing | Update-depth or page errors | Capture |
|---|---|---|---|
| the fix (the tree committed as `7345e2b`) | 30 of 30 | 0 | `walk-uat1/fix-2.json` |
| `5b06c2e` | 15 of 30. Failing: (i) the `v` dropped; (iv) and (v) the second press's key dropped; the second of two not replaced; three Lefts reaching `a🙂y🙂b`. Passing: (ii) and (iii), the single presses, the control | 0 | `walk-uat1/base-5b06c2e.json` |

The first run at the fix, `walk-uat1/fix-1.json`, read 29 of 30. Its one failing row started from `a🙂zba🙂b`, so the box's clear
had failed: the same residue the arrow-oracle walk reported. The script now repeats the clear until the box reads empty (at most 5
times; at most 4 were needed) and counts a row whose start is not the case's text as failed. `fix-2` is that script.

### Test execution (this unit)

| Command | Result | Exit | Capture |
|---|---|---|---|
| the two new files at `5b06c2e` and at `e97cc3b` (exports, `run-vitest.sh`) | 47 cases, 22 passed and 25 failed at each | 1, 1 | `red/uat1-click-arrows-*-final.*` |
| the two new files at the fix (working tree) | 47 of 47 | 0 | `green/uat1-click-arrows-fix-1.*` |
| offline suite at `7345e2b` (`run-vitest.sh`, 4 workers, capped, offline) | 251 files, 5,607 of 5,607, 0 pending, 0 failed suites (5,560 + 47) | 0 | `green/suite-7345e2b.json`, `.exit` |
| `pnpm run typecheck` (both programs), at the tree committed as `7345e2b` | no error | 0 | `green/typecheck-uat1-worktree.log`, `.exit` |
| `eslint --max-warnings=0` (no `--fix`) over the 7 changed files | after two `object-curly-newline` errors (the test imports) and one `max-len` warning (`onClick.ts`), fixed: 0 | 1, 0, 0 | `green/eslint-uat1-1.log`, `-2.log`, `-3.log` |
| `convention-check.js website --since=48eb60a` at `7345e2b` | 50 files examined, 0 FAIL, 1 CANDIDATE, 28 SKIP | 0 | `green/convention-7345e2b.txt` |
| ID-token and basename checks (`fix1/id-token-check.sh 5b06c2e 7345e2b`) | 3 files; no hit; the control fires on `QAF-8` and `020` | 0 | `green/id-token-check-7345e2b.txt` |
| AC-2.17: `git diff --quiet 48eb60a 7345e2b -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` | no path outside the scope changed. The unit's diff (`--numstat`) touches only `src/components/SlateEditor/**`: `onClick.ts` +17, `withPasses.ts` +4 −1, `index.tsx` +4 −4, `utils/index.tsx` +1 −1, `onChange.ts` −40, and three test files | 0 | this row |
| M3's premise for the fix round (plan, M3): the fix stays inside the editor's directory and adds no storage call | the AC-2.17 row above; no storage call in the diff | — | this row |

The CANDIDATE is the one dispositioned in the UAT-2 limb (`SlateEditor.typed-keys-settle.test.tsx:52`, the task boundary), unchanged
here. The SKIPs are the same classes as before (images, deleted files, JSON data) plus `onChange.ts`, deleted. The ID-token and
basename checks are covered by the row above.

**Infrastructure this unit set up and removed:** exports `ex-5b06c2e`, `ex-e97cc3b`, `ex-fix`, a clone `ex-tip-git` (for
`mutant-gen.js --range`), and the helper's mutation work directories, all under this session's scratchpad. The user units
`impl020-dev-fix` and `impl020-dev-base` (port 3120) were stopped after their walks, and each `is-active` reads inactive.

### CR-11 (code review Round 3): the emoji guard's assertion red

This section answers code review Round 3 (record `5287d580`, § Round 3, CR-11 MEDIUM), which is routed back as a sub-entry of
that round. Website `7345e2b..8aa08a7` is one commit, test-only:
`SlateEditor.click-selects-emoji.test.tsx`, +8 −5. Its captures are under `verification/020/implementation/fix-uat/cr11/`.

- **The covering test, tightened instead of a sibling added.** The describe "a click that lands on no emoji leaves the caret where
  it was" now takes each row's text and expected value. It gains "on a line's text with an emoji on each side": the middle text of
  `a🙂b🙂c`, neither the first nor the last on its line. That is the reviewer's probe's middle row. The first text and the editor
  box stay as they were. The expected values are literals: the mount puts the caret at the end, so the key lands after the text.
- **The red.** The named mutant is "the emoji guard dropped", run by a helper with `fix1/run-mutants.sh` in an export of `8aa08a7`,
  narrowed to the file (`mutants-8aa08a7.json`, `run-named-8aa08a7/`).
  - Control: 25 of 25.
  - Mutant: KILLED, with 1 failed and 24 passed, exit 1, in 4.4 s. `timedOut` is false.
  - The failing case is the new one. It fails on `AssertionError: expected 'a🙂b🙂c' to be 'a🙂b🙂cv'`.
  - The first-text case's throw still shows as one unhandled error beside it. The kill no longer rests on that throw.
- **Who ran what, checked at the tree.** The helper ran the two mutant runs and `mutant-gen.js`. Its reports were read against the
  tables, using `kill-kinds.py` (below) and the stderr's `AssertionError` lines. After each report, `git -C website status` and
  `HEAD` were read: HEAD stayed at `8aa08a7`, and the helper wrote nothing to the tree.

**Class Sweep (CR-11)**

The class is a guard the change relies on whose recorded red is a process exit or a runner kill, not an assertion outcome. The
surface is every mutant kill recorded for the UAT-1 limbs. The reviewer's enumeration covers the 4 guards of `onClick.ts`, read
whole. Mine is derived, because the finding names the class over guards and the kill tables are where a red is recorded.
`kill-kinds.py <run dir>` reads each mutant's outcome from the mutation table, then counts `AssertionError` and `Unhandled` in that
mutant's stdout and stderr.

| Finding | Enumeration command | Hit count and the output's path under `verification/020/` | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| CR-11, the reviewer's enumeration: `onClick.ts`'s guards | read whole at `7345e2b` (unchanged at `8aa08a7`) | 4 guards (the review's list) | `event.detail >= TRIPLE_CLICK`: assertion reds (triple-click and double-click cases), not applicable. `event.target instanceof Node`: the named residue, unchanged (§ Mutation self-check). `Editor.isEditor(node)`: the equivalence on a run, unchanged. `!isEmojiElement(node)`: **fixed**, with the assertion red above. Residual: 0 guards whose only red is a process exit |
| CR-11, derived: every KILLED mutant over `5b06c2e..7345e2b` whose output holds no `AssertionError` | `python3 fix-uat/cr11/kill-kinds.py fix-uat/mutation/run-named-7345e2b fix-uat/mutation/run-generated-7345e2b` | 20 mutants. 3 hits (`implementation/fix-uat/cr11/kill-kinds-7345e2b.txt`): named "the emoji guard dropped" (unhandled 1), generated `onClick.ts:12:\|\|` (`\|\|` to `&&`, unhandled 1), generated `withPasses.ts:314:not` (the 1,200 s timeout) | "The emoji guard dropped": **fixed**, killed on the assertion above. `onClick.ts:12:\|\|`: **fixed**. On a text node it behaves as the dropped guard, and re-run at `8aa08a7` (`class-8aa08a7.json`, `run-class-8aa08a7/`) it is KILLED in 3.9 s with no timeout, on the same `toBe`. `withPasses.ts:314:not`: **not applicable**. Its guard, `isSelectable`'s emoji conjunct, carries assertion reds from two other mutants in the same runs: named "emoji elements selectable again" (8 `AssertionError`) and generated `withPasses.ts:314:&&` (8). The `not` mutant makes every line unselectable, and the timeout is the runner's kill of that mutant, which the review routes to QA as a note |
| The same class in this document's text: kills recorded as an exit or a timeout | `grep -n -i -E "process exit\|unhandled\|killed by the timeout\|by a timeout\|by timeout\|runner kill"` over this document, before the edit | 8 lines (`implementation/fix-uat/cr11/class-sweep-cr11-doc.txt`) | 201, 338, 687 and 688: not applicable, since "unhandled" there names a key the handler leaves to Slate, not a kill. 530, the TDD row, and 744 and 745, the outstanding item: **corrected** to the assertion red. 566, the `withPasses.ts:314:not` timeout: as the row above |

Residual, re-run after the fix: `kill-kinds.py` over `run-named-8aa08a7` and `run-class-8aa08a7` reads `assertion=1` for each of the
2 mutants, so 0 kills without an assertion. Over the 4 guards, 0 rest on a process exit.

**Mutation self-check over `7345e2b..8aa08a7`.** `mutant-gen.js --range 7345e2b..8aa08a7`, run in a clone at `8aa08a7`, writes 0
mutants and logs `skipped …click-selects-emoji.test.tsx (test file)` (`mutant-gen-8aa08a7.log`, exit 0). The diff has no production
line to mutate. QA's `Named mutants` lines: the diff touches no guard, so none is re-run. The review names one mutant, and it is run
above.

**Test execution (CR-11)**

| Command | Result | Exit | Capture |
|---|---|---|---|
| the click file, working tree before the commit (`run-vitest.sh`) | 25 of 25 | 0 | `cr11/green-file-worktree.*` |
| named mutant and class mutant at `8aa08a7` (`fix1/run-mutants.sh`, narrowed) | control 25 of 25 each; 1 of 1 killed each, on an assertion | 0, 0 (runner) | `cr11/run-named-8aa08a7/`, `cr11/run-class-8aa08a7/` |
| offline suite at `8aa08a7`, in a `git archive` export with `node_modules` linked (`run-vitest.sh`, 4 workers, capped, offline), run while no sweep was running | 251 files, 5,608 of 5,608, 0 pending, 0 failed suites (5,607 at `7345e2b`, plus the 1 case) | 0 | `cr11/suite-8aa08a7.json`, `.exit`, `.box` |
| `pnpm run typecheck` (both programs), at the tree committed as `8aa08a7` (run at 00:24Z, before the foreign hunks below) | no error | 0 | `cr11/typecheck-worktree.log`, `.exit` |
| `eslint --max-warnings=0` (no `--fix`) over the changed test file | 0 errors, 0 warnings | 0 | `cr11/eslint-1.log`, `.exit` |
| `convention-check.js website --since=7345e2b`, and `--since=48eb60a` | 1 file examined, 0 FAIL, 0 CANDIDATE, 18 SKIP; and 50 files examined, 0 FAIL, 1 CANDIDATE, 28 SKIP | 0, 0 | `cr11/convention-8aa08a7.txt`, `cr11/convention-48eb60a-8aa08a7.txt` |
| ID-token and basename checks (`fix1/id-token-check.sh 7345e2b 8aa08a7`) | 1 file, no hit; the control fires on `QAF-8` and `020` | 0 | `cr11/id-token-check-8aa08a7.txt` |

- **The CANDIDATE** is the one already dispositioned: the task boundary in `SlateEditor.typed-keys-settle.test.tsx`, which has no
  wall-clock wait. It reads at line 50 here, not 52. The checker reads the working tree, and that file carries another session's
  uncommitted hunk (below).
- **The SKIPs**: the 17 images under the untracked `.playwright-mcp/`, and the ID-token and basename checks, which the row above
  covers. From the chain base they also cover 3 JSON data files and 7 deleted files.
- **Not claimed.** A per-file pass-set comparison against `7345e2b` was attempted with `fix1/pass-set-compare.js`. It keys on
  absolute paths, so an export's run and a working-tree run share no key. Its output was discarded. The suite claim rests on the
  file count and the case count above.

**Foreign hunks in the shared tree, held.** At 00:26Z, during this round, `git -C website status` began to show two modified test
files I did not write: `SlateEditor.typed-keys-settle.test.tsx` (+1 −3) and `helpers/mountedEditor.tsx` (`closedPicker` exported).
Their mtimes are 00:26:05 and 00:26:08. The one busy 020 session listed then was `qa-hooks-020`. Neither file is in my commit, and
I have not staged, reverted or investigated either. The suite ran in an export of `8aa08a7`, so neither hunk is in any result above.
The convention check from the chain base did read them (the CANDIDATE's line).

## Test Execution Results (M2)

| Command | Result | Exit | Capture |
|---|---|---|---|
| offline suite, `vitest run --project node --project dom` (driver `run-vitest.sh`: `unshare -rn`, 4 workers, capped) at the tree committed as `e7034bc` | 247 files, 5,335 of 5,335 passed, 0 pending, 0 todo | 0 | `green/suite-4.json`, `.exit` |
| the same suite as the mutation runner's control at `3184bbb` (2 workers, bwrap) | 245 files, 5,290 of 5,290 | passed | `mutation/run-survivors-full-3184bbb/*control-1.stdout` |
| `pnpm run typecheck` (both programs) at the tree committed as `e7034bc` | no error | 0 | `typecheck-4.log` |
| `eslint --max-warnings=0` (no `--fix`) over the 19 production files under `src/components/SlateEditor/` | 0 errors, 0 warnings | 0 | `eslint-3.json` |
| `convention-check.js website --since=48eb60a` | 45 files examined, 0 FAIL, 0 CANDIDATE, 25 SKIP | 0 | `convention-6.txt` |
| AC-2.17: `git diff --quiet 48eb60a e7034bc -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` | no path outside the scope changed; the same predicate over the editor's directory exits 1 (control) | 0 | this row |
| AC-2.17 blob identity, `git rev-parse 48eb60a:<p>` against `e7034bc:<p>` | `emojiInputs.ts` `845189e9…`, `data/emojiSpans.json` `f90998b5…`, `discordEmojiSpans.frozen-literals.test.ts` `c0948ff3…`, `roundTripInputs.ts` `53fa535b…`: each equal (the first three match QA Phase 1's anchors) | — | this row |
| AC-2.20: `grep -rn "catch(() => undefined)\|\.fails\|\.skip\|\.todo\|it\.only"` over the editor's test folders | no hit; the swallowed `settle().catch` is absent at `48eb60a` too (`grep -c catch` 0 at both) | — | this row |
| AC-2.22 | `simpleMarkdown.absent-from-product.test.ts` passes in the suite above | 0 | `green/suite-4.json` |
| AC-2.21, in one export of `e7034bc` with its own install: `pnpm install --frozen-lockfile --prefer-offline`, then `next build`, then `pnpm run typecheck` | install 0. `next build` exits 1 on environment validation alone (`src/env.mjs:115`, 23 required variables absent from a bare export), after compile (9.7 s) and TypeScript (11.0 s) passed. `SKIP_ENV_VALIDATION=1 next build` exits 0. Typecheck 0. For review: the build is green only with env validation skipped, which no editor file touches. `e7034bc` to `5bdb967` changes one test file and one loop bound | 0 / 1 / 0 / 0 | `build/*.log`, `*.exit` |
| offline suite at the tree committed as `5bdb967` | 248 files, 5,357 of 5,357, 0 pending, 0 todo | 0 | `green/suite-5.json` |
| `pnpm run typecheck`, eslint over production, convention check at `5bdb967` | no error; 0 errors and 0 warnings; 46 files, 0 FAIL, 0 CANDIDATE | 0 / 0 / 0 | `typecheck-5.log`, `eslint-4.log`, `convention-7.txt` |

**Round 1's fix** (captures under `verification/020/implementation/fix1/`):

| Command | Result | Exit | Capture |
|---|---|---|---|
| the changed test files, `run-vitest.sh` (4 workers, capped, offline), working tree before the first commit | 373 cases, 353 passed. 14 failures in the typed-text file: the key driver's first form, `key` without `which`, which slate-dom's hotkeys do not match. 5 failures in the preview comparison: the `-1` placeholder literals, which printed the left-out counts. 1 in the drag test (the same driver cause) | 1 | `changed-1.json`, `.exit`, `.box` |
| the three files re-run after the driver's key codes and the frozen counts | 43 of 43 | 0 | `changed-2.json` |
| `pnpm run typecheck` (both programs) | no error, at the tree committed as `6d30cf3`, and again at `e75fb7c` | 0, 0 | `typecheck-2.log`, `typecheck-3.log` |
| `eslint --max-warnings=0` (no `--fix`) over the 13 changed files, then over the three helpers `e75fb7c` touches | 3 `max-len` warnings in lines this round wrote, wrapped, then 0 and 0 | 1, 0, 0 | `eslint-1.log`, `eslint-2.log`, `eslint-3.log` |
| offline suite at `6d30cf3` | 5,270 of 5,270 cases passed, 248 files. **Exit 1**: two files did not load ("Invalid environment variables"), `SlateEditor.fence-and-quote-keystrokes-reach-the-message` and `SlateEditor.inline-code-keystrokes-reach-the-message`. Fixed in `e75fb7c` (Outstanding Items) | 1 | `suite-6d30cf3.json`, `.exit` |
| offline suite at `e75fb7c` | 248 files, 5,368 of 5,368, 0 pending, 0 todo, 0 failed suites | 0 | `suite-e75fb7c.json`, `.exit`, `.box` |
| per-file case count and pass set, `pass-set-compare.js green/suite-5.json suite-e75fb7c.json` (controls: a self-comparison moves 0 files; a planted failure moves 1) | 245 files identical, the pure-lift files among them (`caret-after-edit`, `operation-counts`, `quote-and-fence-lines-settle`, `quote-continues-on-enter`, the fence and inline-code keystroke files). 3 moved, as intended: the copy test +2 (the range copies), the typed-text file +9 (the key cases), the controls 22 to 22 (the describe retitled, the same 22 members). 5,357 + 11 = 5,368 | 0 | `pass-set-5bdb967-e75fb7c.txt` |
| `convention-check.js website --since=48eb60a` at `e75fb7c` | 47 files examined, 0 FAIL, 0 CANDIDATE, 25 SKIP (the same classes as below) | 0 | `convention-2.txt` |
| ID-token and basename checks (`id-token-check.sh`, the review's instrument copied with the range as arguments), `5bdb967..e75fb7c` and `48eb60a..6d30cf3` | no basename hit, every basename of the positive form, and 3 title hits, each the `000` of "1,000", as the review read them. The control fires on `QAF-8` and `020` | — | `id-token-check-round-e75fb7c.txt`, `id-token-check-chain.txt` |
| AC-2.17's scope: `git diff --name-only 5bdb967 e75fb7c` | 14 paths, every one under `src/components/SlateEditor/**/__tests__/`; 0 production lines | — | this row |

**The convention check's SKIPs, unchecked:** 17 images under the untracked `.playwright-mcp/` (not this chain's); 6 files deleted
in the range (`withNormalizeNode.*`); and the ID-token and basename checks, which the checker did not run. Those last two were
run instead by `verification/020/implementation/id-token-check.txt` over the 32 changed test files: no hit. Its controls fire on
a planted `QAF-8` title, a `020` token and a basename carrying `m2`, and stay quiet on plain wording.

## Outstanding Items

- **Deviation for code review: AC-2.19's instrument.** The plan's instrument is "the mounted editor with the engine module's state
  `rejected`". The only route to that state from a test is a double of the wasm package, and naming the package trips the
  out-of-scope guard `src/utils/markdown/__tests__/engine.import-confinement.test.ts` ("at most one test oracle helper"; red at
  `green/suite-3.json`). `SlateEditor.engine-unavailable.test.tsx` therefore leaves `startEngine` unstarted, a partial double of
  one export of the adapter, so the real adapter stays `pending` and its real `parseLossless` returns `undefined`. The plan's
  engine-rejected table names this as "the same editor path as `rejected`". The test asserts that path (the parse returns nothing).
  Falsity signature: if `rejected` took a branch of the adapter that `pending` does not, such as a throw from `parseLossless`, this
  test would not see it.
- **Deviation for code review: the line shape.** The element type `codeBlock` is retired for a `code` attribute on `div` and
  `blockQuote` lines (plan § Objective's words). `empty` is dropped (its one reader acted on it nowhere).
- **AC-2.6's undo and redo row** covers AN-1's 28 cells (`withPasses.history-selection.test.ts`, the base selections frozen in
  `helpers/data/historySelections.json` from `verification/020/analysis/prototype/an1.jsonl`'s `base` rows). AN-9's four fence
  members at 30 points are not frozen yet.
- **AC-2.8** is read against the engine's whole-message parse over corpus texts whose fences pair on their own lines; an unclosed
  fence is code to the fence count and to the colouring (`parseUnit` closes it) but not to the engine. That stated class is outside
  the comparison by its property, not by a list.
- **AC-2.7's controls now in the suite** (`withPasses.emoji-controls.test.ts`): the side-by-side and escape members, the newer emoji,
  bold, inline code, a code block, an escaped emoji, and a bold run across lines. Their values are the oracle test's frozen
  literals (`src/utils/markdown/__tests__/discordOracle.emoji-spans.test.ts`) and the editor's established cases. Still not added:
  each form in a link URL, the url-variant mask members (019's QAF-24) and the 22 link members.
- **AC-2.12's emoji forms**, typed, pasted and loaded: the mounted `SlateEditor.emoji-forms-reach-the-message.test.tsx` passes
  unchanged on the text. Its line-attribute limb is not added; the typed and pasted corpus drives carry that limb for the corpus's
  own emoji.
- **Not run in this round:** the timed limbs beyond smoke cells (QA Phase 2's, per the plan's Testing Strategy). Smoke readings:
  keystroke 0.68 ms (200 plain), 3.49 ms (1,000 `a🙂`), 6.48 ms (4,097 empty), each the median of five round medians at a 1-minute
  load of 4.5 to 4.7 (`bench/keystroke-smoke.log`); edits that change other lines on 200 plain lines, ratio to `48eb60a` 0.73 to
  1.05 against a bound of 1.25, load 1.6 to 1.8 (`bench/other-lines-plain200.log`). The base readings are
  `verification/020/implementation/bench-base.json`, built by `bench-base.py` from AN-7's and AN-9's summaries; a run sets
  `EDITOR_BENCH_BASE` to that file.
- **Round 1's fix: the key cases run slate-react's no-`beforeinput` branch.** jsdom has no `InputEvent.prototype.getTargetRanges`
  (read at jsdom 30.0.1), so slate-dom's `HAS_BEFORE_INPUT_SUPPORT` is false in the DOM project. A dispatched keydown that the
  editor's handler leaves unhandled therefore reaches Slate's keydown fallback (`Editor.deleteBackward`, `insertBreak`,
  `insertSoftBreak`). In Chrome, the same Backspace or Enter reaches Slate through the `beforeinput` that follows the unhandled
  keydown. The cases show the handler is wired and that its `preventDefault` decides whether Slate acts; they do not drive the
  `beforeinput` route. Falsity signature: a defect only on that route, such as a `beforeinput` path that ignores the keydown's
  prevent, passes here. Its walk is UAT's, at AC-2.9's Backspace and the single-line Enter in the browser. The driver sets
  `keyCode` and `which` (8 for Backspace, 13 for Enter), as a real keystroke carries them: slate-dom's hotkeys match by `which`
  (`is-hotkey`), and the first form, `key` alone, matched none (`fix1/changed-1.json`, 14 failures in the typed-text file).
- **Round 1's fix: a load failure I shipped in `6d30cf3` and fixed in `e75fb7c`. Self-diagnosis, at the level of method: I
  re-ran the files I edited, not the files that import the modules I edited.** Lifting `backspace` into `keystrokes.ts` gave
  `fenceAndQuoteKeystrokes.ts` an import of `withPasses` and the emoji modules. Through them came `~/env.mjs`, ahead of the mount
  helper's `vi.mock('~/env.mjs')` in the two mounted files that import the fixture first, and both failed to load. Their cases
  never ran, and the JSON counters showed no failed case (5,270 of 5,270); only the exit code and `numFailedTestSuites` showed it.
  The fix is `__tests__/helpers/backspace.ts`, which imports only `onKeyDown`; `keystrokes.ts` re-exports it. The whole suite is now
  the gate for any helper change, and a run is read by its exit code beside its counters.
- **Round 1's fix: CR-5's falsity signature, as built.** The review asked for the count assertion to fail under a builder
  code-state mutant. Once the exclusion reads only the engine and the raw text, no editor mutant can move the count: it is fixed by
  the inputs and the pinned engine. So the comparison itself fails instead (`differing`; TDD row). The count literals (12, 12, 39,
  66 and 12) are read from the run `fix1/changed-1`. They move only with the inputs or the `@discord/markdown-wasm` pin, and a pin
  change re-derives frozen counts by the workspace's rule. Unmeasured: how many inputs the old filter removed at `5bdb967` unmutated.
  The new filter's set is the one frozen.
- **Round 1's fix: the touch handlers stay unreached** (`onTouchStart`, `onTouchMove`, `onTouchEnd`). This is a stated limit, not
  a test owed (the review's ruling). Their only behaviour is closing the emoji picker and focusing, and jsdom's touch events drive
  no focus a test can read. Their only change in this chain is `handleFocus`'s dropped unused parameter.
- **Assumption, unverified:** `withPasses`'s `known` set starts empty for the mounted editor (the `Slate` component sets
  `editor.children` after the plugin wraps it), so the first edit after a load parses every line once. The cost is inside AC-2.10's
  bound on the smoke cells; the bench's first keystroke of each round includes it.

- **The UAT fix round: the desktop path's second effect hop is a stated limit** (steering, rulings block 22:07Z, under M2's cap).
  `DiscordContentEditor/Desktop.tsx` stores the value through the shared `usePassedProp` effect (`src/utils/hooks`, 4 call sites
  in 4 files), outside the scope fence. In jsdom at the fix, that hop alone still drives 3 update-depth messages per 200 keys
  delivered one per task. With the hook's effect also removed (a test double, never production), the count is 0. In the browser at
  the fix it did not reproduce: 0 in 6 of 6 dev runs. The hook is not touched. QA's ten-run read (B-15) is the check, and a #185
  there goes back to steering.
- **The UAT fix round: the browser evidence is a development build, not the production build.** The elimination reads React's
  development warning, the passive-update counter. Production throws #185 on the commit counter. Both count consecutive
  effect-scheduled updates, but the production build was not walked at the fix by this stage. AC-2.4's ten-run read on UAT's local
  build is QA's and UAT's.
- **The UAT fix round: the red's environment.** jsdom has no `beforeinput` support. The keys enter through keydown and keypress
  (React's `onBeforeInput` fallback, discrete priority), with `setTimeout(0)` between keys to give one key per task. The red mounts
  the editor under a message that stores each report, the mobile content editor's wiring, not the desktop mount (whose second hop is
  the stated limit above). Falsity signature: a loop that needs the desktop's `usePassedProp` hop, or a browser-only scheduler
  ordering, passes this red.
- **The UAT fix round: the walk's Control+Home rows.** On the development build they failed in every base run, with the caret left
  on the last line. They passed in every run at the fix. They are a symptom of the same update chain, read on a development build
  only.
- **The UAT fix round: UAT-1 was not delivered in the UAT-2 hand-off** (superseded: delivered at `7345e2b`, § UAT-1's click and
  arrow limbs). `held-uat1-click-limb.patch` was the revision 12 form (caret after the element). It was not applied: only its
  helper `pressCharacter` was taken, into `mountedEditor.tsx`.
- **UAT-1's limbs: a caret the browser itself drops inside an emoji is a residue.** This covers Up and Down, and any DOM caret that
  lands in the void's spacer without a click; `onDOMSelectionChange` maps it inside the element. The other-route row of AC-2.6
  ("after the element") binds it, while QA's re-key puts Up and Down outside the click and arrow rows. It was not probed: Up and
  Down are the browser's own moves, which jsdom does not perform, and the dev walk did not include them. Validation: UAT's or QA's
  browser read of Up and Down across a line with an emoji. Risk: a key typed after such a move may be dropped, as at the base.
- **UAT-1's limbs: Shift+Arrow and Ctrl+Arrow across an emoji, and the undo of a click replacement, are not walked** (QA's residue).
  The first two go through `Transforms.move` and so through the same `isSelectable` skip; that is read from code, not run.
- **UAT-1's limbs: the Backspace and Delete limbs after a click have no Discord reading** (QAF-24, B-14's oracle limb). Their
  expected values are D-13's wording. They pass at the base and at the fix in jsdom and in the browser.
- **UAT-1's limbs: the emoji-guard kill was a process exit, not an assertion** (closed at `8aa08a7`, § CR-11). "A click that lands
  on no emoji … on a line's text" passes its own assertion under that mutant, because the handler throws inside the event. Code
  review's CR-11 found that a lost guard silently mis-handles a click on a text between two emoji. The case "with an emoji on each
  side" now fails there on its `toBe`. **Self-diagnosis, at the level of method:** I took the mutant's KILLED outcome as the red
  without reading how it was killed. I then wrote down the process exit as a known limit, instead of asking which input the guard
  decides and fixing a case to that input. A kill is evidence for an assertion only when the failing case's message shows it.
- **UAT-1's limbs: the browser evidence is a development build** read from the editor's DOM, not UAT's JSON view on a production
  build. B-14's walk is UAT's.
- **Self-diagnosis, the walk's first run.** I read a row's keys without first checking that its start state was the case's text,
  so a failed clear surfaced as a FAIL of the editor. The method fault: an instrument whose precondition was not read is not a
  reading. The script now asserts the start.
- **Self-diagnosis, the first red's control.** I first wrote it placing the caret where the mount already held it, so it could not
  discriminate. The method fault: I tested that the control passed, not that it could fail. It was caught by reading the selection
  before placement, and rewritten to start the caret elsewhere.

## Next Steps

Code review (`code-reviewer-hooks-020`) of CR-11's case, `7345e2b..8aa08a7`, as a sub-entry of Round 3. Then QA Phase 2's refresh
over the fix round, and UAT's B-14 and B-15.
