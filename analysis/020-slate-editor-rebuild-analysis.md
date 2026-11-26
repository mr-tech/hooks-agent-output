---
ID: 020
Origin: 020
UUID: 4b7e19c2
Parent: slate-editor-design-2026-11-25
Status: Active
Status-Detail: "M1 of plan 020. AN-1 to AN-8 determined (folded at revision 4). AN-9 (a) determined: the fence-member and redo costs are the prototype's; rebuild-clean-sel-fold (48eb60a's whole-line, dirty-path-free form with code state carried in the replacement, the selection line excepted) matches 48eb60a's selection 30 of 30 and is within base plus a quarter on edits (8 of 8), undo and redo (4 of 4 each). Point 9: on the `a` and empty fills at 200, -fold reads 2.00/1.99 pass operations a changed line and -sel (NM-26's stand-in) 1.00, not 3. AN-9 (b) and (c) held by planner-hooks-020 (F-19). Handed to planner-hooks-020."
---

# 020 — Analysis before code: the editor rebuild (plan 020 M1)

## Changelog
| 2026-11-26T07:17 | analyst-hooks-020 | AN-9 (a) answered on plan revision 4's commission (`b544dabc`); (b) and (c) held by the planner after F-19 and recorded as held. AN-1 point 5's "released defect" and the Analysis Recommendations line corrected with reconcile notes (core-editor reading, unreachable in production). The "profile the fence members" recommendation is discharged by AN-9 (a). |
| 2026-11-26T09:05 | analyst-hooks-020 | AN-9 (a) point 7, on the planner's follow-up: `rebuild-clean-sel` checked (30 of 30 selection points; fresh load; settled) and timed in ABBA order after a load-void first run. Edits and undo within base plus a quarter; redo misses on 2 of 4 members at 1,000. Gap 8 closed. A construction fix to the exception (first build kept under an9/sel-v1/) disclosed. |
| 2026-11-26T10:07 | analyst-hooks-020 | AN-9 (a) point 8, on the planner's redo follow-up: the redo misses are the prototype's (code state written as a separate set_node replayed by history); rebuild-clean-sel-fold carries it in the line replacement, keeps 30 of 30 and 0, and is within base plus a quarter on edits, undo and redo (ABBA). |
| 2026-11-26T13:39 | analyst-hooks-020 | AN-9 (a) point 9, on the planner's ask for AC-2.11's operations-per-changed-line registration (revision 7): `-fold` reads 2.00 and 1.99 a line on the `a` and empty fills. `-sel` (NM-26's stand-in) reads 1.00 there, not 3, so on those fills that mutation does not go red against the limb. The `a🙂` supplement reads 3.00 and 2.98. |

| Date | Author | Change |
|---|---|---|
| 2026-11-26T03:47 | analyst-hooks-020 | Written on plan 020 revision 3's M1 (`planning/020-slate-editor-rebuild.md` § M1; brief `steering/020-brief-analyst.md`). AN-1 to AN-6 and AN-8 answered with captures under `verification/020/analysis/`; AN-7 running. |
| 2026-11-26T03:54 | analyst-hooks-020 | Checkpoint at steering-020's ask: Resumption State written; two owner items with steering (its rulings block 03:53Z). |
| 2026-11-26T03:56 | analyst-hooks-020 | Steering's rulings 03:55Z (`379adf04`) received: AN-8 point 3 revised (the iPhone route read from Apple's docs, re-fetched here, and WebKit; inference, not run on a device); AN-6 point 4's `> > pq` routed to the planner; gap 3 closed. |
| 2026-11-26T06:09 | analyst-hooks-020 | AN-7 written (base, `changed`, `all`, a base supplement for the six rows its cap cut, and the engine-reading form with a paired fence control); AN-3 point 4 determined; AN-7's stop fires; gaps 1 and 2 closed (2 narrowed). Handed to the planner; the stop to steering. |

## Value Statement and Business Objective

Plan 020 rebuilds the website editor's Slate layer on Discord's model so that a long message is as safe to edit as a short one. M1
turns the plan's open design questions into measured answers before any production code is written: whether undo stays correct
when the structure is kept up by passes after each change (AN-1), whether the Slate version matters (AN-2), which reading of "this
line is code" and which colouring run to use (AN-3, AN-4), how large the per-line emoji divergence is (AN-5), what the released
editor does in the cases the criteria rest on (AN-6), what Discord's box does with curly quotes (AN-8), and the cost baselines the
timed criteria need (AN-7). The Master Product Objective: the record holds no roadmap document (`roadmap/` is empty, the plan's
Epic-Alignment says so), so it is not cited here.

## Context

- Commission: plan 020 M1, revision 3 (agent-output `13acaa44`; the plan's later commits to `d379be0e` add register rows R-3 to R-5
  and a Planner batch, and leave M1's text unchanged, read by `git diff 13acaa44 HEAD -- planning/020-slate-editor-rebuild.md`).
- Decisions Register rows read at their quote column: D-1 to D-7. D-7 registers his words "In all cases, do what Discord does, if
  able." for the curly-quote question; steering's wider reading is marked in the row as not his words, and this document keeps it
  apart wherever a finding leans on it.
- Architecture read: `architecture/website.md` A-11, A-12 and W-3 as the plan cites them; not re-derived here.

## Methodology

- **Base.** One export of website `48eb60a` (`git archive 48eb60a | tar -x`) in this session's scratchpad, with its own
  `pnpm install --frozen-lockfile --prefer-offline` (exit 0). Nothing ran in the shared tree. Every run was under
  `systemd-run --user --scope` with `RuntimeMaxSec` and `MemoryMax` caps, and under `unshare -rn` (network-isolated) from its first
  run.
- **The prototype** (M1's price): `src/components/SlateEditor/proto/passes.ts` in the export, **298 lines** (`wc -l < passes.ts`).
  It holds the three passes (code state by the fence count, quotes with the marker hidden and stored beside the text, emoji per
  line), the hook (the passes run in the passes wrapper's `editor.onChange`, then the inner `onChange`), the carry on
  `insertBreak`/`insertSoftBreak`, and the loader (split into plain lines, then the same passes). It has no other input-path
  wrapper, no React render and no tests of its own. Line shape: `{ type: 'line' | 'blockQuote', code, lang, startCodeBlock,
  quotePrefix?, carried? }`. It is not reviewed and not M2's starting code. Source of it and of every harness:
  `verification/020/analysis/prototype/src/*.txt`.
- **Comparison forms** used throughout: `proto-history` (the prototype under `slate-history` 0.113.1), `proto-snapshot` (the
  prototype under a snapshot history written in the harness after research P1-8, merged by kind of edit; Discord's four-second
  window is **not modelled**), and `base` (48eb60a's own core editor, `__tests__/helpers/keystrokes.ts` `editorHolding`, the
  released benches' probe: core editor, no React render, `embedDescription`).
- **Fresh-load comparison** ("lines a fresh load gives"): every stored line attribute (type, code state, lang, startCodeBlock,
  stored marker, emoji element sources), the carried marker exempt; on `base`, against `getInitialValue`; on the prototype,
  against its loader (`harness.ts` `freshLoadDiff`).
- **Helpers.** Three, in parallel: a `general-purpose` helper extracted the Slate changelogs (AN-2); a `general-purpose-sonnet`
  helper read Discord's served client as text (AN-8); a `browser-walker` drove Discord's box as test account 1 on the test server
  (AN-8, AN-6). Each wrote its raw output under `verification/020/analysis/`; the numbers below were read in those files by this
  session.
- **Provenance labels** on every finding: **[run]** executed here; **[observed]** seen on Discord as the test account; **[read]**
  read from code, not run; **[inference]**; **[hypothesis]**.

## Findings

### AN-1 — Undo under passes (OQ-4; research G-3; AF-1, AF-7)

Captures: `verification/020/analysis/prototype/an1.jsonl` (the final run), `an1.vitest.log.txt`; harness `src/an1.test.ts.txt`,
`src/an1-engine.test.ts.txt`.

1. **[run] Every member, under `slate-history`, restores correctly and the passes apply nothing after an undo or redo.** The seven
   members (a character typed; Backspace; Enter on a `> ` line; the fence keystroke on line 2; `>` making `>>> ` on line 0; a
   multi-line paste; select-all then Delete), at N 5 and 200, plain `a` and `a🙂`: 28 cells per form, 84 in all. On every cell of
   every form, undo returns the text before the edit and redo the text after it, and no line differs from a fresh load after the
   edit, the undo or the redo. On `proto-history` the pass operations applied after an undo or a redo are 0 on all 28 cells
   (pass-through count on `editor.apply` while the passes run). The selection after the edit, after the undo and after the redo
   equals `base`'s on all 28 cells (84 selection pairs compared, 0 differ). So the Undo constraint holds on the prototype without
   any pass running unsaved: the hook puts every pass operation in the edit's batch, because `slate-history`'s `apply` merges
   while `editor.operations` is non-empty (`slate-history@0.113.1 dist/index.js` `withHistory` `e.apply`).
2. **[run] AF-1's two sequences** (200 lines, both fills, all forms): the line-2 fence keystroke, undo, redo restores both ways
   with fresh-load lines and 0 pass operations after the undo; the fence keystroke, undo, a typed `z` on line 100, undo, redo:
   every text as expected, no throw.
3. **[run] A precondition the prototype found: the carry's strip must sit on the input path, not on `apply`.** 48eb60a's
   `withNormalizeNode.ts` `editor.apply` strips `quotePrefix` from every `split_node`. History's inverse of a `merge_node` is a
   `split_node`, so undoing a merge of two quote lines drops the restored line's marker:
   - at 48eb60a itself (`prototype/merge-undo.jsonl`, form `base`): `> a⏎> b⏎> c`, Delete at the end of line 0, gives `> ab⏎> c`,
     and undo gives `> a⏎b⏎> c`; `>>> ab⏎> cd` with the selection from the middle of line 0 to the middle of line 1, Delete, then
     undo, gives `>>> ab⏎cd`. **This is a defect of the released editor** (48eb60a is 019's released tree), not seen by any
     record this session read;
   - the prototype with the same `apply`-level strip reproduces both (`an1-apply-strip.jsonl`, `merge-undo.jsonl`); with the strip
     moved inside the `insertBreak`/`insertSoftBreak` wrappers and the paste path (`passes.ts` `withInputSplit`), all three
     merge-undo cases restore (`merge-undo-input-strip.jsonl`), and every AN-1 figure above is from that form;
   - under the snapshot form the case does not arise (undo puts the value back).
4. **[run] How much one undo takes back.** Sequence at 200 `a🙂` lines: `xyz` typed one by one at the end of line 100, Enter, `p`
   `q` `🙂` typed, Backspace, then ` ``` ` typed at the end of line 2. `proto-history` and `base` take **5** undos to the start, with
   the same text after each (`an1.jsonl`, row "AN-1 granularity"). The harness's snapshot form takes 6 (its kind-merge splits `pq`
   from the emoji the pass made); with Discord's four-second window, typing within four seconds would merge further. So under
   `slate-history` the rebuild's undo granularity equals 48eb60a's on this sequence. **[inference]** A snapshot history would change
   it for every user on every edit, in a direction not measured here (the window is unmodelled).
5. **[run] The engine-ready member** (AF-7: `b🙂` typed at the end of line 2 of 5 `a🙂` lines while the engine is pending; the
   engine becomes ready; undo; redo). What the user sees at the first undo after the settle:

   | Rule | After the settle | After undo | After redo |
   |---|---|---|---|
   | `slate-history`, clear the history at the settle | 6 emoji elements, fresh-load lines | nothing happens: the typing before the engine was ready cannot be undone | nothing happens |
   | `slate-history`, the settle saved as its own entry, passes skipped after undo and redo (the Undo constraint) | as above | the text is unchanged and **every emoji shows as text** (0 elements; 5 lines differ from a fresh load) until each line is next edited | elements back, fresh-load lines |
   | `slate-history`, own entry, passes **not** skipped | as above | looks unchanged (passes re-make the elements) but the passes applied 19 operations after the undo, saved into the typing's batch, and the redo stack was cleared (`history.redos = []` on a save) | redo does nothing |
   | snapshot, the settle replaces the current snapshot, passes not run on a restored value | as above | text back to before the typing, emoji as text (5 lines differ) | typed text, elements back |
   | snapshot, the passes run over a restored value | as above | text back to before the typing, **emoji elements made**, fresh-load lines | typed text, fresh-load lines |
   | 48eb60a (no settle) | 0 elements, 5 lines differ from a fresh load | text before the typing, elements made by normalisation | **`a🙂b🙂` becomes `ab🙂🙂`**: redo replays the insert at an offset the undo's normalisation moved |

   The last row is a defect of 48eb60a's core editor **[run]** (core editor, one run): type an emoji while the engine loads, let it
   load, undo, redo, and the text is corrupted. **It is not reachable in production:** no production mount renders the editor
   while the engine is pending (website `48eb60a` `src/components/DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` render null on
   `engine === 'pending'`, and they are the only non-test importers of `components/dynamics/SlateEditor`; `src/utils/markdown/engine.ts`
   `startEngine` settles once, and nothing resets it, read with `git grep` at `48eb60a`). *Reconcile note, 2026-11-26T06:4xZ:* this
   line said "a second **released defect**" until this revision. That was written from a run on the core editor, which has no
   mount gate, before critique F-19 (`critiques/020-slate-editor-rebuild-critique.md`, record `1d6c5802`) pointed to the gate. The
   planner checked the gate, and so did this session. The run stays as a core-editor reading; whether any of it bears on the
   engine's `rejected` state is revision 5's to say. The third row shows why the Undo constraint's "passes after an undo or redo apply
   nothing" is load-bearing: without it, history is silently rewritten.
6. **Discord's form [read, from the research only].** Snapshot history, code state kept out of undo, quote and inline objects
   folded into the edit's entry (research P1-3, P1-8). Discord's settle rule is **not read**: whether Discord's native formatter
   loads asynchronously and re-runs its passes when it is ready was not part of any read this session made.
7. **Determination.** `slate-history` works under the passes on every member measured, with undo steps and selections equal to
   48eb60a's, provided (a) the carry's strip is on the input path, and (b) the passes skip the flush after an undo or redo. The
   snapshot form avoids both AF-7 cases (row 5 of the table), at the cost of a history rewrite and a granularity change not
   measured against Discord's window. The settle's rule is a behaviour change either way; the table is what the user sees under
   each. The choice is the planner's fold and goes to him (the plan says so); this document does not choose.

### AN-2 — Slate 0.123.0 to 0.147.4 (OQ-5; research G-10)

Captures: `verification/020/analysis/an2/` (the four changelogs' range sections, verbatim, from `raw.githubusercontent.com`
`ianstormtaylor/slate` `main`, fetched 2026-11-26T03:17Z, sha256 in `source.txt`; `keyword-hits.txt`). Read whole here: the
`slate` and `slate-history` range files; the `slate-react` and `slate-dom` files at the keyword hits.

- **[read] Nothing in the range is needed by the rebuild.** The prototype's passes, hook and history behaviour above run on 0.123.0
  and 0.113.1 as installed. No entry changes `normalize`'s iteration limit, `shouldNormalize`, `getDirtyPaths` semantics,
  `onChange`'s flush, `insertSoftBreak` or decorations in a way the design depends on (`slate` 0.134.0 only adds the next dirty path
  to the loop error's message; 0.146.0 only speeds `withoutNormalizing` bookkeeping).
- **Entries that bear on it, if an upgrade is ever taken:**
  - `slate-history` 0.144.0: "Undo and redo now account for changes applied with `HistoryEditor.withoutSaving`. Saved steps are
    moved past each unsaved operation". This removes the hazard behind AF-7's constraint at the library level, so under 0.144 an
    unsaved settle would no longer aim later undos at stale paths. It also adds `Transforms.setChildren`, recorded as one undo step.
  - `slate-history` 0.140.0: "Undo steps now start only when the document is normalized"; changes where batches split.
  - `slate-react` 0.145.0: a controlled `value` prop applies outside values through `setChildren` "so the selection and history
    stay valid" (the form P-8's assignment would take, were it live; AN-6 finds it is not).
  - `slate-react` 0.128.0: "Ignore input, paste and drop events dispatched by script rather than by the user ... This breaks tests
    that simulate a paste by dispatching an event". The suite's `__tests__/helpers/mountedEditor.tsx` `pasteText` dispatches a
    `paste` event, so an upgrade past 0.128 breaks that helper.
  - `slate` 0.130.0 to 0.138.0: changes to deleting an emptied editor, `deleteFragment` of whole blocks, and `insertText`'s
    selection; each would move the caret and select-all rows of AC-2.6 if taken.
- **Determination.** The rebuild does not need the upgrade. No scope delta arises from AN-2.

### AN-3 — Which reading of "this line is code" (handoff b8d8f875; CF-36 of 019)

Captures: `verification/020/analysis/prototype/an3.jsonl`, `an3.vitest.log.txt`; harness `src/an3.test.ts.txt`. The engine reading
takes each `code_block`'s `code_content` span from the pinned engine's lossless parse (`parseLossless`, `embedDescription`); where
the text holds a fence, a second parse with a closing fence appended is used if its code block runs to the end (research P1-5's
native rule). The fence count is 48eb60a's `codeFence.ts` (`isCodeLine`, `afterLine`).

1. **[run] Agreement, per line, by text:**

   | Class | Texts | Texts where the two readings differ |
   |---|---|---|
   | AN-9 B1's 12 texts of 019 | 12 | **12** |
   | unclosed fences (5 hand-written) | 5 | 0 |
   | corpus (272) | 272 | 0 |
   | generator, seed 20261123 | 400 | 0 |
   | probe | 1,662 | 0 |
   | block-layer texts (`blockLayerTexts(300)`) | 300 | **22** |
   | atom joins (`atomJoins(2)`) | 420 | 0 |

   The B1 differences: an escaped fence (`` \``` ``) the fence count counts and the engine does not, and triple backticks inside
   line-crossing inline code. In 4 of the 12 the engine reading marks a later line code that the fence count does not (for
   example `` \```⏎``a 🙂⏎```⏎b 🙂 ``: fence count `0100`, engine `0001`), because the appended-fence rule opens a block at the
   unescaped ` ``` `. The block-layer differences are fence lines the engine does not take as fences (for example ` ```js* `).
2. **[run] Cost of one full reading, per keystroke** (median of 50, median of 5 rounds; load 1.4 to 1.6 on 18 cores):

   | Lines | Fill | Fence present | Engine reading (ms) | Fence count (ms) |
   |---|---|---|---|---|
   | 200 | `a` | no / yes | 1.22 / 1.25 | 0.03 / 0.03 |
   | 1,000 | `a` | no / yes | 6.83 / 6.77 | 0.14 / 0.14 |
   | 2,048 | `a` | no / yes | 15.10 / 14.26 | 0.29 / 0.27 |
   | 200 | `a🙂` | no / yes | 1.94 / 1.92 | 0.04 / 0.04 |
   | 1,000 | `a🙂` | no / yes | 11.02 / 10.69 | 0.21 / 0.21 |
   | 2,048 | `a🙂` | no / yes | 25.09 / 23.12 | 0.42 / 0.43 |

   Without a fence the engine reading needs no parse (no line can be code), so the "no" column is the cost of a reading that does
   not take that shortcut.
3. **[inference] The reading is coupled to AN-4's run.** At 48eb60a the colouring styles a line as code-block text exactly when
   its element is a code block (the decorator skips `codeBlock` lines; units stop at them), so AC-2.8 holds by construction under the
   fence count with 019's run. Under Discord's native run (one run over every line), code lines are styled from the parse, so
   AC-2.8 holds only under the engine reading. Two self-consistent pairs:
   - **fence count + 019's run**: per-keystroke cost of the reading about 0.3 ms at 2,048 lines; AC-2.8 holds; handoff b8d8f875's
     12 members stay as they are (the editor shows code where the preview does not), so b8d8f875 is not discharged;
   - **engine reading + native run**: one full-document parse per keystroke when the text holds a fence (the figures above), which
     the native colouring pays anyway if the pass and the colouring share one parse per document version (AN-4's figures are the
     same order: 16 ms at 4,096 characters); AC-2.8 holds and b8d8f875 is discharged; at 2,048 lines the parse alone is near or
     past 16 ms.
4. **Determination, with AN-7's fourth form (AN-7 point 5).** **[run]** With the engine reading in the prototype's code pass,
   33 of 74 keystroke cells exceed AC-2.10's 16 ms at the top sizes: 19.70 ms worst on 2,048 plain, 32.25 ms on the fenced quote,
   18.07 ms on the many-unit text and 29.32 ms on code-line Enter. Under the fence count the same cells read at most 4.45 ms. So
   the engine reading as a separate per-keystroke parse does not meet AC-2.10's time limb at the top sizes, and the fence count
   does. Recommendation, analysis-scoped: the fence count with 019's run is the pair the timings admit (AN-3 point 3's first pair;
   b8d8f875's 12 members stay undischarged). The engine pair stays open only if the code pass and the colouring share one parse
   per document version and that shared parse fits 16 ms at the top sizes. That is not timed here: AN-4's figures (16 ms at 4,096
   characters) put it at or past the limit, **[inference]**. To settle it, time a mounted editor whose colouring and code pass
   read one parse. Under either reading the plan's engine-not-ready table holds as written.

### AN-4 — The colouring's run (OQ-3)

Captures: `verification/020/analysis/prototype/an4.jsonl`, `an4.vitest.log.txt`; harness `src/an4.test.ts.txt`. The frozen box values
are `src/utils/markdown/__tests__/helpers/data/discordNativeBox.json` (281 entries; AC-3.2's expected values as 019 froze them). The
85 typed cases of 019's AN-6 (`verification/019/analysis/instruments/research-lifted/tb-all-clean.json`) are all among the 281, and
272 of the 281 are the corpus (by text membership, `python3` set intersection).

- **[run] On AC-3.2's compared domain (non-code lines, emoji element sources left out, as
  `decorator.native-box-classes.test.ts` compares), neither run changes any expected value.** Both rules match the frozen box on
  280 of 281 texts; both differ on key 138 (` ```a⏎b```c``` `), which the existing test already excludes as Slate-governed. On the
  85: 0 differ under either rule. On the 272: 0 differ under either rule.
- **[run]** The native rule also styles code lines from the parse; on 9 of the 15 frozen texts holding a code block its code-line
  labels differ from the frozen box's code-line marks. Not examined further: code lines are outside AC-3.2's compared domain, and
  at 48eb60a they are coloured by highlight.js.
- **[run] Parse cost of the run a keystroke changes, at 4,096 characters** (median of 50, median of 5 rounds, load about 1.4):
  2,048 `a` lines: native 15.97 ms, 019's run 15.83 ms (one run either way); 1,365 lines of `a` plus one placeholder: 10.56 ms
  against 10.47 ms; the many-unit text (`a`, ` ``` `, `x`, ` ``` ` repeated): native 4.25 ms against **0.05 ms** under 019's run
  (its unit is 5 characters).
- **Determination.** The run changes no frozen AC-3.2 case, so AC-2.14 needs no case renamed for it. The choice is a cost and
  coupling choice (AN-3, point 3), not a correctness one, on the frozen evidence.

### AN-5 — The per-line emoji set (D-2; research P3-6)

Capture: `verification/020/analysis/prototype/an5.jsonl`; harness `src/an5.test.ts.txt`. The oracle helper
(`discordOracle.ts` `nativeEmojiSpans`, content mask) over the whole text, against the same helper over each non-code line alone
(code lines by the fence count hold none).

- **[run]** corpus: **0 of 272** differ; probe: **0 of 1,662**; generator (seed 20261123, 1,000 inputs): **10 of 1,000** differ.
- The 10, by class (a text can fall in more than one):
  - 6: the line alone draws an emoji the whole text puts inside inline code that crosses a line break (inside `code`, under a
    heading, subtext or list item). This is D-2's accepted divergence.
  - 3: the whole text draws an emoji on a line the fence count calls code (an unclosed or engine-rejected fence). This is AN-3's
    reading, not D-2's.
  - 3: the line alone parses a construct differently from the whole text (a spoiler or link label crossing lines).
- **Determination.** D-2's divergence touches 6 to 10 generator inputs in 1,000 and no corpus or probe input.

### AN-6 — Released behaviour the criteria rest on

Captures: `verification/020/analysis/an6/`, `verification/020/analysis/an8-walk/`.

1. **While the engine's wasm loads [run, mounted editor at 48eb60a, jsdom; read for the mounts].**
   `an6-engine.jsonl`: `a🙂⏎> q🙂⏎```⏎x🙂⏎``` ` mounted while `engineState()` is `pending`, then `b🙂` typed at the end of line 0
   and `c🙂⏎> d` pasted at the end of line 1:
   - at load: 0 emoji elements; quote and code lines recognised (`div`, `blockQuote`, `div`, `codeBlock`, `div`); the first write
     equals the stored text;
   - while pending, after a typed key and a paste: 0 elements; the last write `a🙂b🙂⏎> q🙂c🙂⏎> d⏎```⏎x🙂⏎``` `, equal to the
     expected text; no error event;
   - once the engine is ready, with no keystroke: still 0 elements; lines 0 and 1 differ from a fresh load (which holds 4
     elements); **nothing settles**;
   - one keystroke on line 0: 4 elements, every line equal to a fresh load.

   Per mount [read]: the engine starts in `MarkdownProvider`'s mount effect (`src/providers/MarkdownProvider.tsx` `useValue`,
   `void startEngine()`), and its state is module-level (`src/utils/markdown/engine.ts` `state`, `startEngine` memoised), so the
   window is from the page's first render until wasm init resolves, for every editor mounted in it. Desktop and Mobile render the
   same component (`DiscordContentEditor/Desktop.tsx`, `Mobile.tsx` through `components/dynamics/SlateEditor.tsx`, `ssr: true`);
   the edit page's `void import('~/components/SlateEditor')` loads code early and does not start the engine. The server render calls
   no `startEngine`, so server-rendered and first-render lines are built pending. An editor mounted after the engine resolved (a
   field opened later) loads with elements.

   Against M2's engine-not-ready table, 48eb60a: AC-2.3's text kept: met; AC-2.4 no error: met on this run; AC-2.5 the write: met;
   AC-2.6: not read; AC-2.7: no element made while pending (as the table's deferral), **but no settle at ready**; AC-2.8 under the
   fence count: met (code line recognised while pending); AC-2.9: met (quote recognised while pending). **AC-2.19's settle is a
   behaviour change from 48eb60a**, which settles a line only when it is next edited.
2. **The drop handler [read].** `slate-react@0.123.0 dist/index.js` `Editable` `onDrop`: selects the drop point
   (`ReactEditor.findEventRange`), deletes the dragged range on an internal drag (unless equal to the drop range or a void), then
   `ReactEditor.insertData`. So the selection after a drop is collapsed after the inserted content (`insertFragment` for an
   internal drag carrying a Slate fragment, `insertTextData`'s `insertText` otherwise). Not run: jsdom has no
   `caretRangeFromPoint`, so the drop cannot be driven here.
3. **P-8's effect [run].** `index.tsx`'s `useEffect(() => { if (!partialMarkdown) editor.children = descendants; },
   [string.split('`').length])`, instrumented in the export (`prototype/src/p8-index-patch.txt`) over every DOM test under
   `src/components/SlateEditor` (20 files): it ran 8,234 times and assigned a different object **0** times (`editor.children ===
   descendants` on every run). With it removed, the same 20 files pass the same 1,427 tests (vitest JSON: 1,427 passed, 0 failed,
   both runs, exit 0; `an6/p8-kept.report.json`, `an6/p8-removed.report.json`). **It changes nothing on any driven path**; no
   "change of the editor's value from outside" exists to add to the edit class.
4. **Ctrl+A then Delete over `> pq` in Discord's box [observed, test account 1, test server, older formatter path].**
   `an8-walk/step6-*.json`: after typing `> pq` (shown as a quote line, marker hidden), Ctrl+A, Delete leaves **one empty plain
   line, not a quote line** (`innerHTML` a plain `div`, no `blockquote`); typing `z` then sending stored `z` (message
   1575350745975365664). So OQ-6's cell: Discord's box leaves an empty plain line, and the next character typed is plain.
   - **[observed] UAT-1's form differs from AC-2.9's clause.** Typing `> pq`, Ctrl+A, then pasting `> pq` (synthetic paste on the
     editable) kept the quote line and stored **`> > pq`** (message 1575350792657965147; `step7-*.json`). AC-2.9 says "UAT-1's form,
     `> pq`, then a paste of `> pq`, must not save `> > pq`." Discord's box saves exactly that. This is a conflict between a
     criterion and Discord's behaviour; D-7's register text covers curly quotes only, so which governs is not this document's to
     say. Steering's rulings block 2026-11-26T03:55Z (`379adf04`) routes it to the planner as AC-2.9 wording; its evidence,
     including 48eb60a saving `> > pq` on Ctrl+A then paste with no Delete, is `verification/020/steering/quote-paste-refutation.md`
     (not re-run here).
5. **Handoff ffab0db5 case 2 [run, mounted editor at 48eb60a].** `an6/an6-typeback.jsonl`: on 276 texts (the 272 corpus and four
   ending `⏎_ _`, the tail the handoff read), mounted, ` QA ctl` typed at the end and deleted with seven Backspaces (through
   `onKeyDown`, then `deleteBackward`): the last value `onChange` handed the message equals the loaded text on **all 276**, and
   opening wrote nothing but the loaded text on all 276. **[inference]** So case 2's leftover is not in the content the editor
   writes, and under the plan's OQ-7 rule it is X-7. **Not done:** the local-build reproduction the plan names (local Postgres, a
   signed-in save). The editor-level read answers OQ-7's decision rule (whether the leftover is in the content the editor writes);
   locating the leftover itself is X-7's work. The stored message 6008's full content was not read, so the 276 texts stand in for
   it.
6. **Partial mode [read; covered by existing tests].** `getInitialValue.ts` `buildLines(texts, partialMarkdown)`: no quote split,
   no fence advance; `withNormalizeNode.ts` `editor.normalize` skips `linesAgree` and `normalizeNode` skips `handleEditor` when
   partial, while `handleElement` (emoji, curly-quote rewrite) still runs; `onKeyDown.ts` refuses `Enter` (Shift+Enter matches
   `event.key === 'Enter'`, P-5); `index.tsx` `onPaste` refuses a multi-line paste. The typed and pasted round trips in partial mode
   are run by the existing `SlateEditor.typed-text-reaches-the-message.test.tsx` and `.pasted-text-reaches-the-message.test.tsx`
   (part of the 1,427 above).

### AN-7 — Base readings for the timed criteria

Captures: `verification/020/analysis/an7/` (one `<form>.jsonl` per form, each row the median of 5 round medians with each round's
`/proc/loadavg` beside it; `.started`, `.exit` and `.vitest.log.txt` per form); runners `prototype/run-an7.sh.txt` and
`prototype/run-an7-engine.sh.txt`; harness `src/an7.test.ts.txt`, `src/passes.ts.txt`, `src/engineCode.ts.txt`. Every figure below
is read from `an7/summary.txt` (`an7/summary.py.txt`) and `an7/summary-keystroke.txt` (`an7/summary-keystroke.py.txt`), computed over
those jsonl files. Every reading is **[run]**: core editor, no React render, `embedDescription`, under node, network-isolated. Each
sample runs from the keystroke to the end of the flush and is undone, untimed, before the next one.

Forms run: `base` (48eb60a, `editorHolding`); `proto-history` with the emoji pass over the changed lines only (`changed`) and over
every line (`all`, keystroke class only); and the fourth form, `proto-history` `changed` with the code pass on the engine reading
(`AN7_CODE=engine`), plus a paired fence-reading control run straight after it on the same four texts.

1. **Run conditions.** One-minute load 1.5 to 5.5 over the 18 cores. Other sessions were active, so a cell's five round medians
   vary by up to 1.44× (base), 1.62× (`changed`) and 1.43× (`all`). The fence control reproduced the `changed` form's keystroke
   medians within 0.86× to 1.13× on all 74 of its cells. That is the second, independent reading of those figures. The base form
   ended at its 5,400 s cap (`exit=143`) after 202 of 208 rows: on 4,097 empty lines one sample of the line-2 fence member took
   about 10 s with its untimed undo. Its six missing rows (four empty-4097 members and the two pastes) were run separately
   (`base-changed-other-supplement`, exit 0) at **3 samples a round instead of 25**, so those six base medians are thinner than
   the rest.
2. **Undo did not restore the text on 12 base keystroke cells.** These are Backspace at the start and middle and Delete at the
   end, on `quote` and `fencedQuote`, at 200 and 2,048 lines. On those cells the base editor's medians were taken over a text that
   drifted between samples. **[inference]** This is AN-1 point 3's merge-undo defect. Every prototype cell restored its text.
3. **AC-2.10, the keystroke class (170 cells; median against 16 ms):**

   | Text | Top size | Base worst at 200 / top (ms) | Prototype `changed` worst at 200 / top (ms) | Prototype `all` worst at top (ms) |
   |---|---|---|---|---|
   | plain | 2,048 | 1.79 / **16.34** | 0.72 / 3.50 | 5.49 |
   | `> ` | 2,048 | 4.89 / **47.13** | 0.76 / 4.51 | 6.46 |
   | `>>>` | 2,048 | 1.76 / **17.01** | 0.62 / 3.77 | 5.73 |
   | fenced quote | 2,048 | 3.15 / **28.31** | 0.69 / 4.92 | 6.38 |
   | many-unit | 1,364 | 0.83 / 4.76 | 0.67 / 2.79 | 3.74 |
   | empty | 4,097 | 0.98 / **18.34** | 0.70 / 10.05 | 13.96 |
   | `a🙂` | 1,000 | 4.08 / **20.46** | 1.38 / 6.34 | 8.36 |
   | code-line Enter | 2,048 | 0.51 / 4.01 | 0.40 / 3.42 | 5.09 |

   - At 48eb60a, **15 of 170** cells exceed 16 ms, all at the top sizes. On the prototype, **0 of 170** exceed it in either emoji
     form. Only 200 and the top size were run, not AC-2.10's 400 and 1,000 lines.
   - **The `all` form meets the 16 ms limb at every top size (worst 13.96 ms, 4,097 empty lines).** It costs at most 2.03× the
     `changed` form (`a🙂` at 1,000, Delete in the middle). That meets the condition AC-2.10 sets for dropping the parse-count limb.
     The margin at 4,097 empty lines is 2 ms, on a prototype without M2's input wrapper.
   - **AN-7's stop fires on 6 keystroke cells.** On these the prototype's median is past base plus a quarter: `fencedQuote` at
     2,048 (Backspace at the start 3.65 → 4.88 ms, Backspace in the middle 3.61 → 4.91 ms, Delete at the end 3.59 → 4.53 ms) and
     `manyUnit` (Delete at the end at 200, 0.52 → 0.66 ms; Backspace at the start and middle at 1,364, 2.08 → 2.75 and
     2.13 → 2.79 ms). All six are under 5 ms. The first three are on cells where the base editor's undo did not restore the text
     (point 2), so their base figure is in doubt.
4. **AC-2.11, the edits that change other lines (median of 25 a round, 3 on the six supplementary base rows):**

   | Member | Plain 2,048: base / proto | `a🙂` 200: base / proto | `a🙂` 1,000: base / proto | Empty 4,097: base / proto |
   |---|---|---|---|---|
   | third backtick at the end of line 2 | 81.99 / 52.69 | 5.46 / **22.83** | 32.60 / **173.12** | 247.93 / 133.60 |
   | Backspace at the end of ``` on line 2 | 88.56 / 55.52 | 7.31 / **42.62** | 40.76 / **260.63** | 252.53 / 141.55 |
   | third backtick closing a fence mid-text | 49.23 / 28.96 | 4.41 / **21.23** | 22.97 / **131.85** | 134.52 / 74.98 |
   | Backspace at the end of the closing ``` mid-text | 46.70 / 28.23 | 3.51 / **11.97** | 18.90 / **82.34** | 119.49 / 69.20 |
   | `>` making `>>> a` on line 0 | 86.97 / 57.82 | 7.39 / 4.71 | 43.93 / 27.12 | 245.90 / 150.76 |
   | Backspace unmaking `>>> a` on line 0 | 83.94 / 57.39 | 7.26 / 4.58 | 42.83 / 26.83 | 240.92 / 147.30 |

   Pastes (`a🙂`): 200 lines 80.95 / 78.49 ms; 1,000 lines 1,304.91 / 875.09 ms. At 200 plain and 200 empty lines every
   prototype member is 0.53× to 0.73× of base (`an7/summary.txt`).
   - **Ceiling (base plus a quarter): the stop fires on the four fence members over `a🙂` lines**, at 200 (3.4× to 5.8× base)
     and at 1,000 (4.4× to 6.4× base). The `>>>` members on `a🙂` lines are 0.62× to 0.64×. Every other member, both pastes
     included, is at or under 0.97× base. **[inference]** The extra cost is the emoji pass re-reading every line whose code state
     the fence changed: a line entering code loses its emoji elements, and one leaving code regains them. The `>>>` members change
     no line's code state. No profile was taken.
   - **The research's worst case** (a fence opened over 1,000 `a🙂` lines) costs 173.12 ms on the prototype. The research's proof of
     concept read 672 ms, and 48eb60a reads 32.60 ms.
   - **Growth, 2,048 against 200 (limit 20):** the prototype's six members read 13.9× to 15.1× (base 14.0× to 16.6×). All are
     within the limit.
   - **Growth, 4,097 empty against 200 (limit 40): two members miss on the prototype.** The third backtick closing a fence
     mid-text reads 41.4× (base 39.5×), and Backspace unmaking `>>> a` reads 40.4× (base 43.2×). The other four read 36.7× to
     39.5×. The base editor misses 40 on four of the six (49.3×, 43.8×, 41.5×, 43.2×), so the limit sits at what both editors read,
     not above it. The architect's 27 to 68 range is reproduced in kind.
5. **The fourth form: the engine reading in the code pass** (`changed` emoji form; the reading is AN-3's `engineCodeLines`, copied
   verbatim, with one diff against `an3.test.ts.txt` showing the body identical; lang and `startCodeBlock` stay on the fence count,
   so this times the reading alone):

   | Text | Size | Engine worst (ms) | Fence control worst (ms) | Base worst (ms) | Cells over 16 ms |
   |---|---|---|---|---|---|
   | plain | 200 / 2,048 | 2.23 / **19.70** | 0.72 / 3.45 | 1.79 / 16.34 | 0 / 12 of 12 |
   | fenced quote | 200 / 2,048 | 2.83 / **32.25** | 0.76 / 4.45 | 3.15 / 28.31 | 0 / 12 of 12 |
   | many-unit | 200 / 1,364 | 2.60 / **18.07** | 0.64 / 2.65 | 0.83 / 4.76 | 0 / 8 of 12 |
   | code-line Enter | 200 / 2,048 | 2.23 / **29.32** | 0.38 / 3.15 | 0.51 / 4.01 | 0 / 1 of 1 |

   **33 of the 74 cells exceed 16 ms, every one at the top size.** Against the fence control on the same cell, the engine
   reading's worst ratio per text and size is 5.8× to 10.0×. It is past base plus a quarter on 63 of the 74 cells. The plain text holds no fence, so a reading that skipped the
   parse where the text has no ` ``` ` would not pay it there. The prototype's copy does not skip it, as AN-3 point 2 notes.
   **[inference]** A pass sharing one parse per document version with a native colouring is not what was timed. That sharing
   would move the parse's cost, not remove it, and AN-4's colouring figures are the same order.
6. **Determination for the stop.** AN-7's stop fires on two counts. Under the plan, the figures go to steering before
   implementation approval.
   - **(a)** AC-2.11's ceiling on the four fence members over `a🙂` lines, at 3.4× to 6.4× base.
   - **(b)** Six keystroke cells past base plus a quarter, all under 5 ms, three of them against a base reading the undo defect
     makes doubtful.
   - Not part of the stop as the plan words it, but reported beside it: AC-2.11's 40× growth limb misses on two empty-line members
     by 1.4 and 0.4.
   - AC-2.10's 16 ms limb holds on the prototype in both emoji forms and fails under the engine reading at the top sizes.

### AN-8 — What Discord's box does with curly quotes (D-7)

Captures: `verification/020/analysis/an8-walk/` (every draft and stored text with its code points), `an8-code/served-code-read.md`
and `served-code-hits.txt`.

1. **[observed] Typed, pasted and loaded, every code point kept.** Test account 1, test server, Discord's older formatter path
   (X-8), desktop Chrome. For each of U+2018, U+2019, U+201C, U+201D:
   - typed key by key (`an8-typed-HEX aCPb`, Shift+Enter, `x`): the draft and the stored content hold the code point unchanged;
   - pasted (a `paste` event carrying `text/plain` on the editable): the same;
   - loaded: the typed message opened in Discord's edit box shows the stored content; `z` typed at the end of line 2 and saved, then
     `y` typed at the end of line 1 and saved: the code point stays on line 1 both times.
   16 of 16 route and code-point pairs kept the character. Message ids are in the walker's table (`an8-walk/`), 4 typed, 4 pasted.
   A user can edit only their own messages, so the plan's "sent by the test bot, opened in Discord's edit box" was not possible;
   the loaded route used the test account's own typed messages, which held the code points in storage.
2. **[read] Served code rewrites none of them.** Build 681034, 364 preloaded scripts, 17,763,509 bytes, read as text, nothing
   executed or kept. 19 hits for the four code points in any written form; none on the box's insert, paste, load or send path (Slate's
   word-boundary regex, a search-key confusables map, a search possessive stripper, lodash, display strings). The box's paste path
   (`insertTextData`) takes `text/plain` and only splits on line breaks. The answer does not depend on the formatter path: the native
   path only parses the value. Limits: lazily loaded scripts and the native parser's wasm were not read.
3. **The iPhone and iPad keyboard route.**
   - **[read]** Discord's box receives `spellCheck` from a user setting, **on by default** (`SpellcheckStore`, `u=!0`), and
     `autoCorrect="off"` from its editor wrapper; `autoCapitalize` is not set. slate-react's `Editable` passes these through where
     the browser supports `beforeinput` target ranges, and forces `spellcheck=false`, `autocorrect=false` otherwise. **[observed]**
     On desktop Chrome the main box and the edit box render `spellcheck="true"` and `autocorrect="off"` (`an8-walk/step5-*.json`).
   - **[read]** WebKit (`Source/WebKit/UIProcess/ios/WKContentViewInteraction.mm` on `main`, fetched 2026-11-26, sha256
     `6b38c927…4c36`, the `if (!_focusedElementInformation.isSpellCheckingEnabled)` block in the text-input-traits setup) turns smart
     quotes and smart dashes off **only when spellcheck is off**. The `autocorrect` attribute sets only the autocorrection type.
     **[read]** Apple's UIKit documentation (fetched 2026-11-26 by this session, `developer.apple.com/tutorials/data/documentation/`
     `uikit/uitextinputtraits/smartquotestype`, `uikit/uitextsmartquotestype/default`, `uikit/uitextinputtraits/autocorrectiontype`)
     makes the smart-quotes default depend on the **keyboard type** alone ("selectively enables smart quotes based on the keyboard
     type. For example, smart quotes are disabled for email address and password keyboards"), and neither page ties it to the
     autocorrection type. So with spellcheck on and `autocorrect="off"`, WebKit leaves smart quotes at that default, and the
     documented default is on for a text keyboard: the keyboard **offers curly quotes** in Discord's box **[inference, from
     documentation and source; not run on a device]**. The residual is UIKit internals no page states in terms. This revises the
     earlier "not readable here", after steering's report `verification/020/steering/ios-autocorrect-refutation.md` (rulings block
     2026-11-26T03:55Z, `379adf04`), whose Apple quotes this session re-fetched and found as quoted.
   - **[read] Our editor at 48eb60a:** in a browser with `beforeinput` support, the editable gets `spellCheck` and `autoCorrect`
     from `react-aria`'s `useTextField` (`inputProps`), which passes them only if the caller does, and no caller does
     (`index.tsx`; `grep` of the mounts), so both attributes are absent and the browser default applies (both on). The code line
     sets `spellCheck={false}`. jsdom shows `spellcheck="false" autocorrect="false"` (`an6/an6-typeback.jsonl`), but that is
     slate-react's fallback for a browser without `beforeinput`, not what Safari renders.
   - **So:** Discord's code keeps a curly quote that arrives as inserted text (point 2, and the desktop typed route observed), so
     the character's handling on this route is readable: **kept**; and by the documented default the keyboard delivers curly quotes
     into Discord's box despite `autocorrect="off"` (previous bullet). Our element differs from Discord's in that one attribute.
     An editor whose element carries Discord's attributes (spellcheck on, `autocorrect="off"`) and keeps every character would
     behave as Discord's box on this route whatever UIKit does **[inference]**. Setting `autocorrect="off"` also turns off word
     autocorrection on iOS, which is a behaviour change beyond curly quotes. The ruling (03:55Z) counts this route as read under
     D-7, and D-7 decides it: keep every character.
4. **Determination for AC-2.15.** On the three readable routes Discord's box saves every one of the four code points as typed,
   pasted or loaded, and treats typed and loaded alike. So under D-7 the editor keeps every character. 48eb60a's repair, which
   straightens (`withNormalizeNode.ts` `handleElement`, `rebuildLines` `straightened`), is the behaviour AC-2.15 removes. Typed
   equals loaded, so the typographic texts can stay in AC-2.1 and AC-2.3's typed limb (QAF-10's condition does not fire), and M3's
   rollback exception (re-saved straightened quotes) does not arise.

### AN-9 — The premises OQ-8 and OQ-9 turn on (commissioned at plan revision 4)

Commission: plan 020 revision 4 § M1 AN-9 (agent-output `b544dabc`), by `planner-hooks-020`. **(b) and (c) are held** at the
planner's request (06:2xZ). Critique F-19 (`critiques/020-slate-editor-rebuild-critique.md`, record `1d6c5802`) found that no
production mount renders the editor while the engine is pending. The planner checked it, and this session re-read it at website
`48eb60a` with `git grep`: `src/components/DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` render null on
`engine === 'pending'`, they are the only non-test importers of `components/dynamics/SlateEditor`, and `src/utils/markdown/engine.ts`
`startEngine` memoises one `initWasm()` promise whose handlers are the only callers of `settle`. (b) never ran. The (c) read was
stopped before it wrote anything, and its downloads were deleted. Revision 5 withdraws or re-aims both.

**(a) Where the time goes in the four fence members over `a🙂` lines.** Captures: `verification/020/analysis/an9/`. Harness
`prototype/src/an9a.test.ts.txt` (shape, phases, CPU profile), `an9a-forms.test.ts.txt` (fresh-load, undo, redo, selection against
48eb60a), `an9a-settled.test.ts.txt`, and `passes.ts.txt`. Every addition is env-gated (`AN9_PROFILE`, `AN9_EMOJI_FORM`), and with
those unset the prototype is the one AN-7 timed. Runners: `an9/run-an9a.sh.txt`, `run-an9a-after.sh.txt`, `run-an9a-clean.sh.txt`.
Every run was network-isolated (`unshare -rn`) under a capped `systemd-run`.

1. **[run] 48eb60a pays the same conversion.** `an9a.jsonl` rows "AN-9a shape", 8 lines. On all four members both 48eb60a and the
   prototype strip the emoji elements from every line a fence takes in and restore them on every line it gives back. Before and
   after, the per-line element counts are the same in both editors. So the extra cost is not "keeping emoji as elements".
2. **[run] The prototype's cost is in Slate's range-target `Transforms.insertNodes` and per-line normalisation.**
   - Phases, `an9a.jsonl` rows "AN-9a phases", median of 11 presses. At 1,000 lines the emoji pass is 143–238 ms of a
     170–260 ms keystroke on the line-2 members, and the code pass 21–27 ms. The emoji pass rewrites 997 lines with 4 operations
     each (3,988 in all, as in the research's proof of concept). The parse itself (`emojiLayout`) is under 2 ms.
   - CPU profile: `an9a.cpuprofile` (5 presses and their untimed undos), summarised by `an9/cpuprofile-subtree.py.txt` into
     `an9a.cpuprofile-runPasses.txt`. Inside the passes, `insertNodes` with a range location takes 86.8%, normalisation inside it
     28%, and the range delete it makes 31%.
   - **[run] Undo of these members is costly too.** Undo is untimed by AN-7. In the same profile the five undos take 3.1 s
     (`updateDirtyPaths` 57% of the whole profile), about 600 ms per undo at 1,000 lines. This is a profile share, not a timing.
3. **[read] 48eb60a's form.** `website@48eb60a src/components/SlateEditor/utils/withNormalizeNode.ts`:
   - `rebuildLines` replaces each changed line with two raw operations, `remove_node` and `insert_node` of the line built from its
     text, inside one `Editor.withoutNormalizing`.
   - While it does, `editor.getDirtyPaths` returns `[]` (`rebuilding.has(editor) ? [] : getDirtyPaths(op)`), so the rebuilt lines
     are never marked dirty, never normalised, and the dirty set does not grow with the rebuild.
   - The edited line itself (`ownLines`) is left to range transforms (`resolveLine`).
4. **[run] Four forms of the emoji pass, timed against 48eb60a.** AN-7's method: median of 25, 5 rounds, the untimed undo between
   samples, `emojiMode` `changed`. Each table cell is the form's median over 48eb60a's; within means at most 1.25.

   | Form (`AN9_EMOJI_FORM`) | 200 lines (4 members) | 1,000 lines (4 members) | Base plus a quarter |
   |---|---|---|---|
   | `transforms` (AN-7's prototype) | 3.56×–6.04× | 4.33×–6.41× | miss on 8 of 8 |
   | `rebuild`: whole line, one `withoutNormalizing` over the pass | 2.49×–8.07× | 7.74×–37.12× | miss on 8 of 8 |
   | `rebuild-line`: whole line, normalised per line | 1.44×–1.90× | 2.53×–3.23× | miss on 8 of 8 |
   | **`rebuild-clean`**: whole line, the pass in one `withoutNormalizing`, the two operations marking no dirty path (48eb60a's form) | **0.63×–1.15×** | **0.97×–1.23×** | **within on 8 of 8** |

   **`rebuild-clean` at 1,000 lines** (`an9/an9a-time2-*.jsonl`, paired run 07:02Z to 07:15Z):

   | Member | Form (ms) | 48eb60a (ms) | Ratio |
   |---|---|---|---|
   | third backtick at the end of line 2 | 40.33 | 32.82 | 1.23 |
   | Backspace at the end of ``` on line 2 | 41.18 | 41.11 | 1.00 |
   | third backtick closing a fence mid-text | 23.08 | 23.77 | 0.97 |
   | Backspace at the end of the closing ``` mid-text | 21.49 | 20.09 | 1.07 |

   At 200 lines, 6.40, 5.49, 2.93 and 3.29 ms against 5.58, 7.07, 4.61 and 3.49 ms.
   - Every figure is read from `an9/an9a-summary.txt`, produced by `python3 -I an9/an9a-summary.py.txt an9/` over the
     `an9a-time*.jsonl` files. The first three forms pair with run 1's base and `rebuild-clean` with run 2's.
   - 48eb60a's medians in run 2 are 0.93× to 1.10× of run 1's, and the two runs are 0.95× to 1.06× of AN-7's on the same eight
     cells. That is the independent re-reading of the base figures.
   - One-minute load 1.9 to 6.2. The tightest cell, 1.23, sits 0.02 under the ceiling, so it can flip with load.
5. **[run] Correctness of `rebuild-clean`.** `an9a-forms-rebuild-clean.jsonl`, at 8 and 200 lines, on the four members and a control
   (`b🙂` typed at the end of line 5; the settled check's control types `🙂🙂`):
   - After the edit, the undo and the redo, no line differs from a fresh load, undo and redo restore the text, and the passes apply
     0 operations after an undo or a redo.
   - A forced `Editor.normalize` after each of the three applies 0 operations (`an9a-settled.jsonl`, 200 lines, five members), so
     the lines left unnormalised are already normal.
   - The selection equals 48eb60a's on 28 of 30 points. **The two exceptions are the control's redo**, at 8 and at 200 lines: the caret lands at the start of
     line 6 (`[6,0]` offset 0), where 48eb60a's is in line 5 (`[5,2]` offset 1). The redo replays the whole-line replacement of the
     caret's own line. 48eb60a leaves its own edited line to range transforms (point 3). The `transforms` form matched 48eb60a
     there. `rebuild-line` shows the same exception (`an9a-forms-base-selection.jsonl`).
   - **[inference]** Keeping range transforms for the line that holds the selection, as 48eb60a does, would remove the exception
     at no cost to the four fence members, whose own line has no emoji. Not run.
6. **Determination for OQ-9.** The 3.4× to 6.4× AN-7 read is a cost of the prototype's form of the emoji pass, not of the design.
   A form that keeps emoji as elements, per line, under `slate-history` with the passes on the hook meets 48eb60a plus a quarter
   on all eight cells. That form is 48eb60a's own `rebuildLines` form, transplanted into the pass (**[run]**, points 4 and 5). Its
   margin at 1,000 lines on the line-2 third backtick is 0.02.
   - What the form asks of M2's Design constraints (analysis-scoped; the wording is the planner's):
     - The emoji pass writes a line whose emoji set changed as one replacement of the line, `remove_node` then `insert_node` of the
       line built from its text and code state, inside one `Editor.withoutNormalizing` over the pass. Those operations mark no
       dirty path (an `editor.getDirtyPaths` that returns `[]` while they apply), so the built line must already be normal.
     - The line holding the selection is excepted (point 5).
   - Under the Undo constraint this holds as measured: the replacement is saved into the edit's batch, undo and redo restore it,
     and the passes apply nothing after either.
   - The work-per-line floor of AC-2.11 (at least N − 3 operations for a line-2 fence keystroke) is met: 3 operations a line,
     2,991 at 1,000. That count is `rebuild-line`'s (`an9a-rebuild-line.jsonl`). `rebuild-clean` applies the same operations in
     a different batching, but its count was not read separately.
7. **Follow-up on the planner's ask (07:1xZ): `rebuild-clean-sel`, which is `rebuild-clean` with the line holding the selection
   left to the range-transform form.**
   - **Construction, disclosed.** The first build (`prototype/src/passes.sel-v1.ts.txt`, captures `an9/sel-v1/`) ran the selection
     line inside the pass-wide `withoutNormalizing`. Its range transforms need a normalised state between inserts, so the caret
     after the control edit landed inside the emoji element (`[5,3,0]`), and 28 of 30 points matched. The build used here runs the
     selection line after the batch, normalised, as 48eb60a's `resolveLine` runs from `normalizeNode` (`passes.ts.txt`
     `emojiPass`). That fix makes the exception match its own definition, and nothing in it is tuned to a figure.
   - **[run] Selection, fresh load, settled** (`an9a-forms-rebuild-clean-sel.jsonl`, `an9a-settled-rebuild-clean-sel.jsonl`):
     - The selection equals 48eb60a's on **30 of 30** points, the control's redo included.
     - No line differs from a fresh load after the edit, the undo and the redo, and the text is restored.
     - The passes apply 0 operations after an undo or a redo, and a forced `Editor.normalize` applies 0 after each step.
   - **A void run, disclosed.** The first timing run (07:20Z to 08:09Z, `an9/run3-load/`) is void for the comparison. The box's
     one-minute load rose to 13.6–20.6 while 48eb60a's 200-line rows ran, and they read 2× to 3× their earlier figures. On the
     1,000-line rows the load differed between the two forms. It was repeated in ABBA order (48eb60a, form, form, 48eb60a;
     `an9/run-an9a-abba.sh.txt`) so drift cancels.
     - Steering asked whether the kernel's memory kill at 07:51:37Z was this run. It was not: `kern.log` names scope
       `run-r21940c5f…`, this run was `analyst-020-an9d.service`, and its vitest passed at 07:51:52Z.
   - **[run] Timings, ABBA repeat, 08:10Z to 09:05Z.** Load 1.9 to 6.0. Edits are AN-7's method (25 samples, 5 rounds). Undo and
     redo are at 1,000 lines with 11 samples a round (`prototype/src/an9a-undo.test.ts.txt`). Each sample makes the edit untimed,
     then times one undo and one redo, then undoes untimed. Every figure is from `an9/an9a-abba-summary.txt`, produced by
     `python3 -I an9/an9a-abba-summary.py.txt an9/`. Each figure is the mean of a form's two runs; the ratio is against base plus a
     quarter.

     | Member, `a🙂` lines | Edit 200 (form / base, ms) | Edit 1,000 | Undo 1,000 | Redo 1,000 |
     |---|---|---|---|---|
     | third backtick at the end of line 2 | 6.04 / 5.33 (1.13) | 40.27 / 32.66 (**1.23**) | 1,556 / 1,583 (0.98) | 707 / 525 (**1.35 MISS**) |
     | Backspace at the end of ``` on line 2 | 5.68 / 7.19 (0.79) | 37.96 / 41.00 (0.93) | 507 / 539 (0.94) | 1,711 / 1,592 (1.07) |
     | third backtick closing a fence mid-text | 2.77 / 4.31 (0.64) | 19.10 / 23.20 (0.82) | 134 / 144 (0.93) | 413 / 386 (1.07) |
     | Backspace at the end of the closing ``` mid-text | 3.43 / 3.56 (0.96) | 20.63 / 19.25 (1.07) | 375 / 384 (0.98) | 183 / 140 (**1.30 MISS**) |

     - Edits: within on 8 of 8. The tightest, 1.23, reads 1.22 to 1.25 across the four pairings, so it sits on the ceiling.
     - Undo: within on 4 of 4, at 0.93× to 0.98× base.
     - **Redo misses base plus a quarter on 2 of 4**: the two members that open a fence (third backtick on line 2) or extend one
       (Backspace on the closing fence). They read 1.27× to 1.40× across the pairings and 1.34× and 1.40× in the void run, so the
       miss is stable and not load. By the planner's instruction it is reported, not tuned. No profile of the redo was taken.
     - Text: every sample's undo returned the pre-edit text and every redo the post-edit text, in all eight runs.
   - **[run] Undo and redo are slow at 48eb60a too.** Undo of the line-2 third backtick takes 1.58 s at 1,000 `a🙂` lines, and redo
     of the line-2 Backspace 1.59 s. The earlier "about 600 ms per undo" (point 2) was a profile share on the `transforms` form.
     These are timings.
8. **Redo follow-up on the planner's ask (09:0xZ): where the two redo misses go, and a form without them.**
   - **[run] Split of one redo.** `an9/an9a-redo-split.jsonl`, harness `prototype/src/an9a-redo.test.ts.txt`, 1,000 `a🙂` lines,
     median of 15. Each redo is split into its synchronous call (slate-history's replay, with Slate's normalisation inside it) and
     the flush after it (`onChange`: the passes).
     - 48eb60a: 522.6 and 142.2 ms, all synchronous. The flush is under 0.02 ms, and the replay is 2 operations a line (997
       `remove_node` and 997 `insert_node`; 499 and 499).
     - `rebuild-clean-sel`: 683.4 and 182.3 ms, of which the flush is 1.6 and 1.3 ms. **The passes after a redo read every
       changed line (998 and 500 visited) and write nothing** (0 rewritten, 0 operations, as point 7 measured), in about 1.5 ms.
       The replay is 3 operations a line, 997 `set_node` more than 48eb60a.
   - **[run] CPU profile.** Five redos per editor and member: `an9/redo-profiles/*.cpuprofile`, merged by
     `an9/cpuprofile-merge.py.txt` into `redo-profiles/summary-*.txt`. In `rebuild-clean-sel`'s redo of the line-2 member,
     `e.redo` takes 83.7% of the profile, and Slate's dirty-path bookkeeping during the replay (`updateDirtyPaths`) 77.0%. Its
     per-operation cost grows with the number of operations already replayed in the batch. 48eb60a's profile shows the same frames,
     at its smaller operation count. **No rendering is in these figures**: the harness is the core editor with no React render, so
     nothing of a mounted render is measured here.
   - **Determination: the cost is the prototype's.** 48eb60a's rebuilt line carries its type, so its code state rides inside the
     one replacement. The prototype wrote code state as a separate `set_node` before the emoji pass replaced the same line. That
     extra operation per line is what history replays, and it is not needed by any form that keeps emoji as elements.
   - **The form: `rebuild-clean-sel-fold`** (`passes.ts.txt` `foldedLine`, `codePass`; the build before it is kept as
     `prototype/src/passes.before-fold.ts.txt`).
     - The code pass replaces a line whose code state changes once, built with its new code state and the emoji elements that
       state gives it, its two operations marking no dirty path.
     - The emoji pass then finds that line already right.
     - A `blockQuote` line, the line holding the selection, and a not-ready engine keep the `set_node` path.
     - **[run] Correctness** (`an9a-forms-rebuild-clean-sel-fold.jsonl`, `an9a-settled-rebuild-clean-sel-fold.jsonl`):
       - The selection equals 48eb60a's on 30 of 30 points.
       - No line differs from a fresh load after the edit, the undo and the redo, and the text is restored.
       - The passes apply 0 operations after an undo or a redo, and a forced normalize applies 0 operations after each step.
     - **[run] Redo split:** 503.9 and 129.4 ms, with the same operations as 48eb60a.
   - **[run] ABBA re-read, 09:12Z to 10:07Z.** Load 2.3 to 8.1. Method as in point 7 (`an9/run-an9a-abba2.sh.txt`), figures
     from `python3 -I an9/an9a-abba2-summary.py.txt an9/` → `an9/an9a-abba2-summary.txt`. Each figure is the mean of a form's two
     runs.

     | Member, `a🙂` lines | Edit 200 (form / base, ms) | Edit 1,000 | Undo 1,000 | Redo 1,000 |
     |---|---|---|---|---|
     | third backtick at the end of line 2 | 2.31 / 5.97 (0.39) | 18.50 / 34.07 (0.54) | 1,554 / 1,572 (0.99) | 500 / 519 (0.96) |
     | Backspace at the end of ``` on line 2 | 3.15 / 7.71 (0.41) | 21.62 / 41.52 (0.52) | 496 / 529 (0.94) | 1,509 / 1,561 (0.97) |
     | third backtick closing a fence mid-text | 1.71 / 4.53 (0.38) | 11.65 / 23.43 (0.50) | 134 / 145 (0.92) | 378 / 390 (0.97) |
     | Backspace at the end of the closing ``` mid-text | 1.59 / 3.96 (0.40) | 10.89 / 19.24 (0.57) | 396 / 392 (1.01) | 139 / 142 (0.97) |

     **Within base plus a quarter on every cell: edits 8 of 8, undo 4 of 4, redo 4 of 4.** The ratios hold across the four
     pairings: the widest is 0.35 to 0.59 on edits, 0.88 to 1.04 on undo and 0.92 to 1.02 on redo. Every sample's undo and redo
     returned the expected text.
     - Edits are now about half of 48eb60a's at 1,000 lines, because the pass makes two operations a line where `rebuild-clean-sel`
       made three. The 1.23 cell of point 7 reads 0.54.
   - **What it adds to point 6's Design-constraint reading** (analysis-scoped; the wording is the planner's). The code pass writes
     a line whose code state changes as that same one replacement, carrying the new code state and the emoji elements it gives.
     So a line costs two operations, and code state is never a separate `set_node` on a line that is also replaced. The line
     holding the selection keeps the range-transform path, normalised, after the batch (point 7). So do `blockQuote` lines, which
     were not folded and not measured folded.
9. **Operations per changed line, on the planner's ask (13:3xZ), for AC-2.11's limb at plan revision 7 (agent-output
   `058fac70`).** One keystroke per member and fill at 200 lines, `embedDescription`. A pass-through spy on `editor.apply` splits
   the operations into the keystroke's own (applied synchronously by the press, with Slate's normalisation inside it) and the
   passes' (applied in the flush after it). Harness `prototype/src/an9a-opcount.test.ts.txt`. Runner `an9/run-an9a-opcount.sh.txt`:
   `unshare -rn` under `systemd-run --user --scope` (`RuntimeMaxSec=1190`, `MemoryMax=6G`, `TasksMax=256`). Captures
   `an9/an9a-opcount-*.jsonl`, all four runs `exit=0`. The changed-line count comes from the text and the edit, worked out by hand
   in the harness (`CHANGED`). It is n − 3 = 197 for the two line-2 members and n − mid = 100 for the two mid-text members. The
   editor's own diff of line code state (`code`, `lang`, `startCodeBlock`) is recorded beside it as a cross-check only, and it
   agrees on every row. The passes' count also equals the wrapper's own `passOps` on every row. Every keystroke applies one
   operation of its own (`insert_text` or `remove_text`).

   | Member (200 lines) | Changed lines | `-fold`, `a` and empty | `-sel`, `a` and empty | `-fold`, `a🙂` (suppl.) | `-sel`, `a🙂` (suppl.) |
   |---|---|---|---|---|---|
   | third backtick at the end of line 2 | 197 | 394 (2.00) | 197 (1.00) | 394 (2.00) | 591 (3.00) |
   | Backspace at the end of ``` on line 2 | 197 | 394 (2.00) | 197 (1.00) | 394 (2.00) | 591 (3.00) |
   | third backtick closing a fence mid-text | 100 | 199 (1.99) | 100 (1.00) | 199 (1.99) | 298 (2.98) |
   | Backspace at the end of the closing ``` mid-text | 100 | 199 (1.99) | 100 (1.00) | 199 (1.99) | 298 (2.98) |

   Each cell gives the pass operations, with their ratio to the changed lines in brackets. The `a` and empty fills read the same in
   every cell, and so do their operation types.
   - **[run] `rebuild-clean-sel-fold`: 2.00 and 1.99 a line, within the limb's 2 on all eight.** It writes a `remove_node` and an
     `insert_node` for each changed line. The mid-text line holds the selection, so it keeps a single `set_node`
     (199 = 2 × 99 + 1).
   - **[run] `rebuild-clean-sel` (NM-26's stand-in) reads 1.00 a line on the `a` and empty fills, not about 3.** It writes one
     `set_node` for each changed line and nothing else, because the emoji pass finds nothing to change on a line with no emoji. Its
     3 a line (point 8) appears only where the emoji pass also replaces the line: on `a🙂` it reads 3.00 and 2.98 (supplementary
     rows, outside the commission's fills).
   - **Consequence, analysis-scoped.** On the fills the limb names, NM-26's form falls under the limb's ceiling of 2, so the limb
     does not go red under that mutation. On `a🙂` at 200 it does (2.98 to 3.00 against 1.99 to 2.00). How the limb or its
     mutation is re-aimed is for the planner and QA to decide.

### Process facts of this run

- AN-7's base form was ended by its own `timeout 5400` at 05:16Z (`exit=143`) with six rows unwritten. They were run as
  `base-changed-other-supplement` under a member filter (`AN7_ONLY`) added to the harness after the runner had ended, at 3 samples
  a round. The fourth form added `AN7_CODE` to `passes.ts` and `AN7_TEXTS` to the harness. All three are env-gated, and unset they
  leave the code as the earlier forms ran it, so the `.txt` copies in `prototype/src/` replace the earlier ones in place.
  The vitest test timeout (3,000,000 ms) did not end the base form early: it was still writing rows at 66 minutes.
- Claude Code's destructive-command check stopped two compound commands of this session (an `rm -f` of this session's own smoke
  output inside a loop). They were re-issued without the removal, writing to fresh file names. Two later removals were issued as
  literal paths.
- A `pkill -f run-an7.sh` matched its own shell and ended it (exit 144); the vitest it had started under `systemd-run --scope`
  kept running. A second launch then ran beside it for about six minutes, both writing one file, so those rows were contended and
  were deleted by literal path. Both process trees were stopped by pid (`ps` showed none left) before the clean relaunch at
  03:46Z.
- The P-8 runs and the type-back run (03:41Z to 03:46Z) ran while that contaminated AN-7 run was live. Neither is a timing.
  AN-1, AN-3, AN-4 and AN-5 ran before it.
- Point 9's changelog row was first typed with an estimated stamp (13:45). The record's stamp gate refused it, and the row now carries
  `date -u` at the edit (13:39Z).
- The changelog helper wrote `keyword-hits.txt` with `/usr/bin/grep`, not through the `rtk` rewrite; its counts are `grep -c`
  computed before any filter.
- The walker found two editables matching `[data-slate-editor="true"]` (search and message box) and used
  `[role="textbox"][data-slate-editor="true"]`; it took no screenshots. The test-estate file
  (`~/.claude/skills/discord-test-browser/test-estate.json`) records the 10 messages it sent in `slate-oracle-walk`.

## Resumption State

Written 2026-11-26T10:10Z at a checkpoint (steering-020's ask). Repository agent-output, branch `master`.
- **Done:** AN-1 to AN-8, and AN-9 (a) with its two follow-ups. Point 7 (`rebuild-clean-sel`) and point 8 (the redo follow-up,
  `rebuild-clean-sel-fold`, within base plus a quarter on edits, undo and redo) are committed at `88cc811e`. The planner has
  points 7 and 8, the latter by message at 10:1xZ.
- **Held:** AN-9 (b) and (c), until plan revision 5 withdraws or re-aims them (planner-hooks-020, 06:2xZ, after critique F-19).
- **Point 9 (13:39Z):** the operations-per-changed-line registration, harness `an9a-opcount.test.ts` added to the export (its `.txt`
  copy is in `prototype/src/`), with captures `an9/an9a-opcount-*`. Sent to planner-hooks-020.
- **Next:** none in this stage unless the planner commissions more. Possible asks: `blockQuote` lines folded (point 8, not
  measured) and the revision-5 re-aim of (b) or (c).
- **Nothing running:** units `analyst-020-an9a` to `-an9f` have ended.
- **Uncommitted:** nothing of this stage. Nothing in the website tree was touched.
- **Export kept:** `/tmp/claude-1000/-usr-local-bin-hooks-website/99eee77b-7357-4dac-8123-b78f394ccca0/scratchpad/ex/` (session
  99eee77b's scratchpad). Its `src/components/SlateEditor/proto/` holds the prototype with every env-gated form
  (`AN7_CODE`, `AN9_PROFILE`, `AN9_EMOJI_FORM` = `transforms`, `rebuild`, `rebuild-line`, `rebuild-clean`, `rebuild-clean-sel`,
  `rebuild-clean-sel-fold`) and the AN-9 harnesses. `.txt` copies of each are in `verification/020/analysis/prototype/src/`.
  This session's own scratchpad holds nothing to keep.
- **Questions sent:** none open. The kernel memory kill at 07:51Z that steering raised was shown not to be this stage's run
  (AN-9 point 7).

## Open Questions and Remaining Gaps

Later stage documents are authoritative on these items' state.

| # | Unknown | Blocker | What would close it | Owner |
|---|---|---|---|---|
| 1 | ~~AN-7's base and prototype figures~~ Closed: § AN-7 (six supplementary base rows at 3 samples a round) | — | — | — |
| 2 | ~~Whether the engine reading of code state meets AC-2.10's time limb at the top sizes~~ Closed as a separate per-keystroke parse: it does not (AN-7 point 5). Open only for a parse shared with the colouring | Not timed | A mounted editor whose colouring and code pass read one parse, at the top sizes | analyst, if the planner keeps the engine pair open |
| 3 | ~~Whether the iPhone keyboard puts a curly quote into Discord's box~~ Closed: read from Apple's documentation and WebKit source (AN-8 point 3), ruled read under D-7 (rulings 03:55Z). A UIKit-internals residual remains, unrun on a device | — | An iPhone or iPad typing `it's` into Discord's box, if ever wanted | — |
| 4 | Discord's settle rule when its native formatter becomes ready | Commissioned as AN-9 (c), then held: no production mount renders the editor while the engine is pending (F-19; AN-9) | Revision 5's re-aim, if any | planner (revision 5) |
| 5 | Why the native run's code-line labels differ from the frozen box on 9 texts | Outside AC-3.2's domain | Per-character diff of those 9 | analyst, if AN-3/AN-4's pair is taken |
| 6 | ffab0db5 case 2's actual leftover | Outside the editor (point 5 of AN-6) | A local-build reproduction reading the draft's JSON against the saved data | X-7's carrier |
| 7 | Discord's box on the native formatter path (G-1) | The test account is on the older path | His optional step in M1 | him (optional) |
| 8 | ~~Whether `rebuild-clean` with the selection's line left to range transforms matches 48eb60a's caret~~ Closed: it does, 30 of 30 (AN-9 point 7). It costs nothing on edits, and its redo misses base plus a quarter on 2 of 4 members | — | — | — |

## Analysis Recommendations

- If the planner keeps AN-3's engine pair open, time one parse shared by the colouring and the code pass on a mounted editor at
  the top sizes (gap 2).
- The released defect found here (merge-undo marker loss, AN-1 point 3) has a run in this record that a test can be built from
  (`merge-undo.test.ts.txt`). Whether it qualifies as escaped under Axiom B is QA's to state. *Reconcile note,
  2026-11-26T06:4xZ:* this line named two released defects until this revision. The second, redo after the engine-ready window
  (`an1-engine.test.ts.txt`), is a core-editor reading that production does not reach (AN-1 point 5).
