---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Handoff-At: "48eb60a — repos=website; no hand-off yet: M2 in progress, nothing committed on the chain branch"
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

## Implementation Summary

(Written at hand-off.)

## Milestones Completed

(None yet.)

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

- **Commits on `chain/020-slate-editor-rebuild`:** `8de3c54` (the layer and the moved tests), `3e92c58` (the mounted and headless
  edit-class tests; a span placed by its source points), `3184bbb` (lint at zero; the benches; the unavailable-engine mount). The
  offline suite at `3e92c58`'s parent state was 5,047 of 5,047, exit 0 (`green/suite-2.json`); at the lint-fixed tree 5,289 of
  5,290 (`green/suite-3.json`), the one failure the confinement guard my test tripped, fixed and re-run green
  (`green/unavailable.json`, 21 of 21 with the guard). A whole-suite run at `3184bbb` is owed before hand-off.
- **Running at this checkpoint:** a `general-purpose` helper runs the red evidence and the self-check sweep in exports of
  `3184bbb`: `verification/020/implementation/mutation/mutants-3184bbb.json` (31 hand-made mutants, each one guard, the stub tree
  first) and `generated-3184bbb.json` (259 operator mutants from `mutant-gen.js --range 48eb60a..3184bbb`), each run first against
  its narrowed `tests`, survivors then against the whole offline suite; kill tables under `mutation/run-*/`.
- **Next, in order:** (1) read the kill tables; fill the TDD rows' red cells from the named mutants; disposition each survivor of
  the full run (a fix with its red, or an equivalence call with the case that drives its input); (2) a whole-suite run at the tip,
  exit code beside the counters; (3) `convention-check.js` over `--since=48eb60a`; AC-2.17's `git diff --quiet` exit and the three
  blob identities; (4) AC-2.21: `next build` then `pnpm run typecheck` in one export with its own install; AC-2.22 read; (5) the
  owed tests below (Outstanding Items) or their stated deferral; (6) `Handoff-At`, then hand-off to `code-reviewer-hooks-020`.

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

## Files Modified

(At hand-off.)

## Files Created

(At hand-off.)

## Patterns Extended

(At hand-off.)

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
| `index.tsx` lint fixes (handlers in `useMemo` with inline factories, `RenderLeaf` passed directly, the unused parameter) | the mounted suite | Not owed: a behaviour-preserving change, shown by both trees' runs over the mounted files: `green/suite-2.json` before (5,047 of 5,047) and `green/suite-3.json` after (every `SlateEditor.*` file passing) | — | — | Yes |

## Class Sweep

Not owed before a fix round.

## Test Execution Results

(At hand-off.)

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
- **Owed tests, not yet written:** AC-2.6's undo and redo row (the selection literals frozen from AN-1's and AN-9's base captures);
  AC-2.8's property (a line holds code state exactly when the colouring styles it as code-block text, over the corpus and sized
  classes; its mutant, a second code-state reader, is in the mutants file); AC-2.7's controls carried from 019's AC-6.5 (each emoji
  form in bold, inline code, a code block and a link label; the side-by-side and escape members; the url-variant and the 22 link
  members) beyond the per-line live oracle and the divergence control now in place; AC-2.12's emoji forms typed, pasted and loaded
  (the mounted `SlateEditor.emoji-forms-reach-the-message.test.tsx` passes unchanged; its line-attribute limb is not added).
- **Not run in this round:** the timed limbs beyond smoke cells (QA Phase 2's, per the plan's Testing Strategy). Smoke readings:
  keystroke 0.68 ms (200 plain), 3.49 ms (1,000 `a🙂`), 6.48 ms (4,097 empty), each the median of five round medians at a 1-minute
  load of 4.5 to 4.7 (`bench/keystroke-smoke.log`); edits that change other lines on 200 plain lines, ratio to `48eb60a` 0.73 to
  1.05 against a bound of 1.25, load 1.6 to 1.8 (`bench/other-lines-plain200.log`). The base readings are
  `verification/020/implementation/bench-base.json`, built by `bench-base.py` from AN-7's and AN-9's summaries; a run sets
  `EDITOR_BENCH_BASE` to that file.
- **Assumption, unverified:** `withPasses`'s `known` set starts empty for the mounted editor (the `Slate` component sets
  `editor.children` after the plugin wraps it), so the first edit after a load parses every line once. The cost is inside AC-2.10's
  bound on the smoke cells; the bench's first keystroke of each round includes it.

## Next Steps

Code review (`code-reviewer-hooks-020`), then QA Phase 2, then UAT.
