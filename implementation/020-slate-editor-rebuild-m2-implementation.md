---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Handoff-At: "5bdb967 — repos=website; M2 handed to code review (chain/020-slate-editor-rebuild, from 48eb60a)"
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

M2, at website `e7034bc` (hand-off pending the re-run and the build below).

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
- **Fourth commit:** `e7034bc` (the sweep's test gaps closed; AC-2.8; the history selections; the test files' lint).
- **Done since:** the sweep at `3184bbb` read and dispositioned (§ Mutation); the whole suite at `e7034bc`'s tree 5,335 of 5,335,
  exit 0; convention check 0 FAIL; AC-2.17 and the blobs; an inbox entry on `mutant-gen.js`'s `if-false` precedence.
- **Fifth commit:** `5bdb967` (AC-2.7's controls; `stripCreated`'s redundant bound removed). Handed to code review at `5bdb967`.
- **Checkpoint (2026-11-27, at steering-020's ask, at the hand-off seam):** website on `chain/020-slate-editor-rebuild`, HEAD
  `5bdb967`, nothing uncommitted under `src` (one untracked `.playwright-mcp/`, not this chain's). Record committed. Nothing
  locally mutated; no process running; the scratchpad is empty and none of its entries is kept. Every run cited here is captured
  under `verification/020/implementation/`. Messages sent: the spawn cue to `steering-020` (msg `b41c47b7`), which spawned
  `code-reviewer-hooks-020` at 02:06Z. The tools-inbox FYI on `mutant-gen.js` is appended to `~/.claude/agents/INBOX.md`, left
  uncommitted for its owner per the inbox rule.
- **Next:** code review's verdict on `5bdb967`. On a fix round, read the review document. Each finding's fix starts red, with
  the Fix Round Class Sweep table. Re-run the named mutants whose guard the round touches, and the self-check over the round's
  diff (`mutant-gen.js --range 5bdb967..<tip>`, narrowed `tests` per file as in `mutation/generated-3184bbb.json`). Run the
  suite with `run-vitest.sh` (one heavy job at a time, its caps), then the convention check, then move `Handoff-At`.
- **Open for review, owed to QA Phase 2:** the timed limbs' full runs (`EDITOR_BENCH_BASE=verification/020/implementation/bench-base.json`);
  red for `withPasses.emoji-controls.test.ts`; AN-9's fence members in the history row; the link-URL, url-variant and 22 link
  emoji members.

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
| `index.tsx` lint fixes (handlers in `useMemo` with inline factories, `RenderLeaf` passed directly, the unused parameter) | the mounted suite | Not owed: a behaviour-preserving change, shown by both trees' runs over the mounted files: `green/suite-2.json` before (5,047 of 5,047) and `green/suite-3.json` after (every `SlateEditor.*` file passing) | — | — | Yes |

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
  - `302:<:2`. Structural: the bound `index < editor.children.length` is removed (`stripCreated` covers exactly the lines a split or
    a paste created, which exist), so the mutant has no site.
- **Red cells:** each test added for a survivor is seen red under the mutant named beside it above (Axiom A).

## Class Sweep

Not owed before a fix round.

## Test Execution Results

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
- **Assumption, unverified:** `withPasses`'s `known` set starts empty for the mounted editor (the `Slate` component sets
  `editor.children` after the plugin wraps it), so the first edit after a load parses every line once. The cost is inside AC-2.10's
  bound on the smoke cells; the bench's first keystroke of each round includes it.

## Next Steps

Code review (`code-reviewer-hooks-020`), then QA Phase 2, then UAT.
