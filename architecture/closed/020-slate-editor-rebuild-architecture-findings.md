---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Resolved
Status-Detail: "Second closing pass on plan 020 revisions 11 to 15 (record bce6bf1e) and the release tree website 4dcbf7d: APPROVED, no new finding; the first, on revisions 9 and 10 at e97cc3b, likewise. AF-1 to AF-10 resolved. A-11 restated and the Header notes' Problem Areas landed. Owed: the release reconciliation, carried by handoff/plan-020-release-architecture-reconciliation-2026-11-27.md."
---

# 020 — architecture conformance: the editor rebuild

## Resumption State

Closed 2026-11-27T13:31 as `Resolved` after the closing pass; open items and their carriers are in § Closing pass.

## Changelog

| Date (UTC) | Agent | Change | Notes |
|---|---|---|---|
| 2026-11-28T03:41 | architect-hooks-020 | Document closed | Status: Resolved |
| 2026-11-28T03:41 | architect-hooks-020 | Second closing pass on plan 020 revisions 11 to 15 (record `bce6bf1e`) and the release tree website `4dcbf7d`; § Second closing pass. APPROVED, no new finding. A-11 re-read; master rows re-anchored, one gains a case, one added; the reconciliation handoff re-aimed. Reopened for this pass in `closed/` | Commissioned by `steering/020-brief-architect-closing-2.md` (record `d8aa474d`), after the critic's cycle 8 (record `1b1ae183`). Read as `git diff cba39e48 bce6bf1e` on the plan and `git diff e97cc3b 4dcbf7d` on the website. Nothing was run in the shared tree. |
| 2026-11-27T13:31 | architect-hooks-020 | Document closed | Status: Resolved |
| 2026-11-27T13:30 | architect-hooks-020 | Closing pass on plan 020 revisions 9 and 10 (record `cba39e48`) and the release tree website `e97cc3b`; § Closing pass. APPROVED, no new finding. `website.md` A-11 restated in place; `system-architecture.md` Problem Areas restated and one added. Closed `Resolved` | Commissioned by `steering/020-brief-architect-closing.md`. Read as `git diff 2db817c6 cba39e48` on the plan, and website `e97cc3b` through `git show` and exit-code checks. Nothing was run in the shared tree. |
| 2026-11-26T13:43 | architect-hooks-020 | Delta pass on plan 020 revision 8 (record `2db817c6`); § Delta pass, revision 8. APPROVED, no new finding | From `planner-hooks-020`'s message, under steering's block 13:41Z. Read as `git diff 058fac70 2db817c6` on the plan. Nothing was run. |
| 2026-11-26T13:33 | architect-hooks-020 | Delta pass on plan 020 revision 7 (record `058fac70`); § Delta pass, revision 7. APPROVED, no new finding. AF-9 gets a reconcile note: its form wrote on the original's no-write paths (my error, caught by critique F-23) | From `planner-hooks-020`'s message. Read as `git diff 517ac1f1 058fac70` on the plan, with `slate-dom` 0.123.0 `setFragmentData`'s returns re-read. Nothing was run. |
| 2026-11-26T13:26 | architect-hooks-020 | Delta pass on plan 020 revision 6 (record `517ac1f1`); § Delta pass, revision 6. APPROVED; AF-9 and AF-10 resolved; no new finding. `system-architecture.md` gains the Problem Area "Editor undo and redo replay grows faster than the document" | From `planner-hooks-020`'s message. Read as `git diff 3e03c7ea 517ac1f1` on the plan, with steering's refutation report (record `363c4197`) and its `own/summary.txt`. Nothing was run. |
| 2026-11-26T10:12 | architect-hooks-020 | Delta pass on plan 020 revision 5 (record `3e03c7ea`); § Delta pass, revision 5. APPROVED_WITH_CHANGES on AF-9 MEDIUM (where the drag's `text/plain` write sits) and AF-10 MEDIUM (the line write's scope on emoji-free lines, untimed at the stated extreme). AF-8 resolved | From `planner-hooks-020`'s message. Read as `git diff b544dabc 3e03c7ea` on the plan, with `slate-react` and `slate-dom` 0.123.0, website `48eb60a` and the prototype's `passes.ts.txt` read. Nothing was run. Timing was deferred so it would not load steering's refutation run (block 10:11Z). |
| 2026-11-26T06:17 | architect-hooks-020 | Delta pass on plan 020 revision 4, the M1 fold (record `b544dabc`); § Delta pass, revision 4. APPROVED_WITH_CHANGES on AF-8 MEDIUM. `website.md` A-12 gains `discord-visualizer__emoji` | From `planner-hooks-020`'s message. Read as `git diff 13acaa44 b544dab` on the plan, with `slate-dom` and `slate-react` 0.123.0 and website `48eb60a` `visualizer.scss` read. Nothing was run. |
| 2026-11-26T03:14 | architect-hooks-020 | Delta pass on plan 020 revision 3 (record `13acaa44`); § Delta pass, revision 3. APPROVED; AF-7 resolved; no new finding | From `planner-hooks-020`'s message. Read as `git diff 1bbb25cd 13acaa4` on the plan. Nothing was run. |
| 2026-11-26T03:09 | architect-hooks-020 | Delta pass on plan 020 revision 2 (record `1bbb25cd`); § Delta pass, revision 2. APPROVED_WITH_CHANGES on AF-7 MEDIUM. AF-1 to AF-6 resolved as folded. AF-1 (b)'s remedy gets a reconcile note (my error) | From `planner-hooks-020`'s message. Read as `git diff 37b92171 1bbb25c` on the plan, with `slate-history` and `engine.ts` at `48eb60a` re-read. Nothing was run. |
| 2026-11-26T02:40 | architect-hooks-020 | Conformance pass on plan 020 revision 1 (record `37b92171`). APPROVED_WITH_CHANGES: AF-1, AF-2, AF-3 MEDIUM; AF-4 design variant; AF-5, AF-6 LOW. The master document's 019 limbs that this chain's brief names are landed (§ Record updates this pass). | Commissioned by `steering/020-brief-architect.md` and the common brief. The plan was read whole at `37b92171` (`git diff --quiet 37b92171 -- planning/020-slate-editor-rebuild.md`: exit 0). Website code read at `48eb60a` through `git show`; Slate, slate-react and slate-history read read-only under `website/node_modules` (0.123.0, 0.123.0, 0.113.1, from each `package.json`). One probe ran in a capped scope (AF-3). Nothing ran in the shared tree. |

## Scope of the read

- Plan 020 revision 1, whole; research `research/closed/slate-editor-design-2026-11-25.md` P1-1 to P1-9 and P3-1.
- Website `48eb60a`: every production file under `src/components/SlateEditor/` except the colouring modules' bodies (`unitStyles.ts`,
  `unitParse.ts`: imports only), `src/@types/slate.d.ts`, `src/app/_styles/markdown.scss` (the editor's selectors), `eslint.config.mjs`
  (the tailwind whitelist), `vitest.config.ts` (the project globs), `package.json`.
- Installed libraries: `slate/dist/index.js` `apply` (the flush); `slate-react/dist/index.js` the `Slate` component's `onContextChange`;
  `slate-history/dist/index.js` `withHistory` (`undo`, `redo`, `apply`).

## Conformance table: the forms the plan writes

| Form the plan writes | Existing pattern (read at `48eb60a`) | Verdict |
|---|---|---|
| Passes after each change, never in `normalizeNode` (Objective) | Editor behaviour is added by wrapping editor methods in one plugin, `withNormalizeNode(withEmojis(withHistory(withReact(createEditor()))))` (`SlateEditor/index.tsx`, the `editor` `useMemo`) | Follows the composition pattern. The hook inside it is unnamed: AF-1 |
| Line shape: a code line is a line with a code-state attribute; quote line of quote type with the marker stored beside it (Objective) | `CustomElement` in `src/@types/slate.d.ts`: `type` `div`/`codeBlock`/`blockQuote`, `lang`, `startCodeBlock`, `empty`, `quotePrefix?`, `carried?` | A deviation that changes a shape other code reads. Readers inside the scope are the editor's own modules. Readers outside it: AF-2. Whether code state is stored at all: AF-4 |
| One builder: split into lines, the passes build the rest (Objective) | `getInitialValue.ts` `buildLines` then `emojiLift.ts` `liftLoaded`; `rebuildLines` in `withNormalizeNode.ts` calls the same two | Necessary deviation (the plan's purpose): a second route to the structure is what the rebuild removes |
| Emoji decided per line (D-2, D-6; AC-2.7) | `emojiLift.ts` `emojiLayout(surface, text, startsInCodeBlock)` called on a run's text from `runUnit.ts` `unitAround` (`withNormalizeNode.ts` `staleEmojiLines`, `resolveEmoji`) | Follows: the same function on one line's text. The run stays for the colouring only (AN-4) |
| The colouring kept: `unitStyles.ts` `styleUnit`, `unitParse.ts` `parseUnit`, `highlightScan.ts` `scanHighlight`, `RenderLeaf.tsx` (Mirrors) | `decorator.tsx` reads them through `unitAround`; `codeLineRanges` reads `line.lang` | Follows. The glue reads the new line shape (AC-2.14) |
| The quote carry on Enter and Shift+Enter (AC-2.9, P-5) | `withNormalizeNode.ts` `splitCarrying`, wrapping both `editor.insertBreak` and `editor.insertSoftBreak` | Follows `website.md` A-11's consequence, which this pass carries: AF-5 |
| Engine-not-ready settling without a keystroke (AC-2.19) | `index.tsx`: `decorate`'s `useMemo` is keyed on `useEngineState()` | Unnamed for the passes: AF-6 |
| Timed bench, `*.bench.ts` under `__tests__/` (AC-2.10) | `src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-time.bench.ts` and `…fence-and-quote-time.bench.ts`; `vitest.config.ts`'s four projects include only `*.test.ts(x)` | Follows (019's F-47 deviation, kept) |
| Expected emoji spans live from `discordOracle.ts`, not frozen (Mirrors) | `website.md` A-9 "Which expected values are frozen": a pinned-engine oracle is called live | Follows A-9 |
| Test helpers under `src/components/SlateEditor/__tests__/helpers/`; P-4's two helpers keep their paths (AC-2.17) | `SlateEditor/__tests__/helpers/` at `48eb60a`; read by `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts` | Follows |
| Undo stays `slate-history` unless AN-1 says otherwise (OQ-4) | `withHistory` in the composition; `HistoryEditor` in `slate.d.ts` `CustomTypes.Editor` | Follows today's pattern. AF-1 (b) names the mechanism AN-1 must test, and the recommendation |

## Findings

AF-1 MEDIUM
- **What.** The plan does not name where the passes run or in what order against the editor's own change handler. Slate 0.123.0 has one
  "after a batch" hook, `editor.onChange`, which is where Discord hangs its passes (research P1-3). Two mechanisms read in the installed
  libraries constrain that form, and either one, missed, fails an M2 criterion.
  - (a) **The write.** `slate` `apply` schedules one microtask that calls `editor.onChange(...)` and then sets `editor.operations = []`.
    `slate-react`'s `Slate` `onContextChange` calls `onValueChange` only when `editor.operations` holds an operation other than
    `set_selection`. A pass that applies its operations after the inner `onChange` has run lands them in a second flush whose
    `editor.operations` is empty, so `onValueChange` is not called. The site's `utils/onChange.ts` also returns early on
    `!editor.operations.length`. The pass's result then reaches `onChange(string)` only with the next keystroke, which is AC-2.5's
    failure ("A write that arrives only with the next keystroke fails"). A pass that runs first, and then calls the inner `onChange`,
    hands the settled children in the same flush.
  - (b) **Undo.** `slate-history` `apply` merges an operation into the last undo batch whenever `editor.operations` is non-empty, and
    every saved operation sets `history.redos = []`. After `undo()` or `redo()`, `editor.operations` holds the unsaved inverse
    operations. A pass that then applies saved operations appends them to the batch below the one just undone, and empties the redo
    stack. So redo after an undo the passes adjust is lost, and the next undo reverses an unrelated edit plus the pass. Passes after
    undo and redo must run under `HistoryEditor.withoutSaving`, or the history must be snapshots (Discord's form, P1-8).
    - *Reconcile note, 2026-11-26T03:09 (delta pass, revision 2): the remedy in the sentence above is incomplete, and the error was
      mine.* It was defensible as a fix for the merge and redo-wipe mechanism alone. But `undo` applies the recorded batch's inverse
      operations as recorded, with no rebasing. So any unsaved structural operation applied after a saved batch leaves that batch's
      inverse pointing at stale paths and offsets. Running passes unsaved is safe only where they apply nothing. The corrected rule is
      AF-7, and the plan's four lines that carry the old remedy are listed there.
- **Required change.** (1) The plan names the hook: the passes wrapper's `onChange` runs the passes and then calls the inner
  `onChange`, so one flush carries the edit and its passes. (2) AN-1 gains the members (b) names: undo then redo of an edit whose
  undone state the passes adjust (a fence or `> ` keystroke on line 2 at 200 lines), and undo, then a typed character, then undo. (3)
  AN-1 states which history form, with (b)'s rule for whichever it keeps.
- **Recommendation, beyond fit.** A snapshot history is the better fit for passes that derive structure from text: nothing derived ever
  has to be reversed operation by operation, and (b) cannot arise. It is written under `src/components/SlateEditor/**` and edits no
  out-of-scope path (`slate-history` stays declared in `package.json`, unimported), so it is inside the scope statement's file list. What
  changes for a user is undo granularity, which is a behaviour question under D-7's standard. The plan's "a change of undo library is a
  scope delta for him" should say which of those two it means.
- Mechanism: read at `slate` `dist/index.js` `apply` (the `FLUSHING` block), `slate-react` `dist/index.js` `onContextChange`,
  `slate-history` `dist/index.js` `withHistory`. Not run; AN-1's drive is the test.

AF-2 MEDIUM
- **What.** The line shape changes, and the plan's reader list (P-2: one source file outside the directory imports Slate) covers imports
  only. The editor's rendered class names are a second form other code reads, and both readers are outside the scope:
  - `src/app/_styles/markdown.scss` styles `.codeBlock` (with `.codeLine`), `.blockQuoteContainer`, `.blockQuoteDivider`,
    `.inline-element`, `.inline-void` and `.inline-element__embed`, all of which `renderElementFactory.tsx` emits;
  - `eslint.config.mjs`'s tailwind `whitelist` lists `codeBlock`, `blockQuoteContainer`, `blockQuoteDivider`, `inline-element`,
    `inline-void` and `inline-element__embed`. The rule reading it, `tailwindcss/no-custom-classname`, is set to `warn` with
    `markdown.scss` among its `cssFiles`, so a new class name the editor emits that neither lists is a severity-1 warning (below
    AC-2.18's severity-2 bar).
  A rename of the element type `codeBlock` (the Objective's "a code line is a line with a code-state attribute") that also renames the
  emitted class leaves code lines unstyled with every test green: AC-2.17 catches an edit to the stylesheet, not an editor that stops
  matching it.
- **What each reader does with a new form.** `markdown.scss`: an unlisted class gets no style. `eslint.config.mjs`: an unlisted class is
  a warning on the editor file.
- **Required change.** M2 states the editor's DOM class contract as kept: the class names above, on the same constructs. A
  human-observable check that a code line and a quote line look as at `48eb60a` joins AC-2.9's or AC-2.14's walk. Landed as
  `website.md` A-12 (§ Record updates this pass).

AF-3 MEDIUM
- **What.** The sized class tops out at 2,048 lines, but a field's line count can be about twice that. A 4,096-character
  `embedDescription` of newlines is 4,097 empty lines. Over-limit drafts also save (`website.md` W-2), so the field limit bounds Send,
  not the editor. No member of the sized class is empty lines.
- **Measured.** A probe of the form a code-state pass takes: after a fence typed on line 0, one attribute set on every later line,
  under `withHistory`, in plain Slate 0.123.0 with no React (`verification/020/architect-conformance/fence-pass.cjs`, run under
  `systemd-run --user --scope -p RuntimeMaxSec=120 -p MemoryMax=2G`; output `out.txt` there). Three rounds, one-minute load 4.95:
  200 `a` lines 3.1 to 6.0 ms; 2,048 `a` lines 55.7 to 61.3 ms; 4,097 empty lines 161.5 to 210.4 ms. The undo batch holds one operation
  per line (4,097). Doubling the lines from 2,048 to 4,097 multiplied the time by about 2.6, so the cost per operation grows with the
  document. That is the core alone: React and the browser come on top (RK-2).
- **Required change.** The sized class gains empty lines (`''` × N) up to 4,097. AC-2.10's and AC-2.11's top size is the field's line
  extreme, not 2,048, or the plan states why 2,048 bounds it. AN-7 takes `48eb60a`'s reading at that size.

AF-4 INFO (design variant; preferable, not required)
- **What.** The plan stores code state on each line (the Objective, after Discord's `codeBlockState`, research P1-2). Code state is a
  function of the text alone, like the colouring, which the site already keeps as decoration (`decorator.tsx`). Stored, opening a fence
  writes one operation per later line, which is AF-3's cost and RK-2's emoji-free half. Derived once per document object (as
  `decorator.tsx`'s `pass` cache keys on `editor.children`), a fence keystroke over plain lines changes no node, AC-2.8 ("code state
  exactly when the colouring styles it as code-block text") holds by construction, and code state is out of undo by construction (what
  Discord gets by keeping it out of history, P1-3).
- **Unread, so the variant is not proven.** Whether slate-react 0.123.0 re-renders an element whose node is unchanged when derived
  state changes. Today a code line's look comes from the element's class (`codeBlock`); a derived form needs either an element
  re-render or the leaf class `.codeLine`, which `markdown.scss` already styles alike. Emoji on lines a fence swallows still change
  nodes, so the `a🙂` half of RK-2 stays either way.
- **Option pair, for the planner.** "Follow the current pattern": code state stays a line attribute, as at `48eb60a` (`type`, `lang`,
  `startCodeBlock`) and in Discord's box. "Accept the deviation": code state is derived per document object; M1 adds one question (the
  render route above) to AN-3 or AN-7. If the planner reads D-1's "on Discord's model" as binding this internal detail, the choice is
  his, through steering.

AF-5 LOW
- **What.** The passes run on `onChange` and cannot see which input path made a change. AC-2.9's table separates Enter from paste, so
  the carry must stay in the input-path wrappers, as at `48eb60a` (`splitCarrying` on `insertBreak` and `insertSoftBreak`). The passes
  read `carried` and clear it when the line's text next changes. They never set it. This is `website.md` A-11's consequence, carried
  into the new design.
- **Required change.** None to criteria. M2 states the carry's home in one line, for the implementer and code review.

AF-6 LOW
- **What.** AC-2.19 needs the passes to run when the engine becomes ready with no edit. Passes on `onChange` do not run without an
  operation. The existing pattern for engine readiness is `index.tsx`'s `decorate` `useMemo`, keyed on `useEngineState()`.
- **Required change.** M2 names the trigger (an effect keyed on the engine state that runs the passes once), or AN-6 shows that
  `48eb60a` has another.

## Observability

- **Always-on (normal) telemetry.** None reaches anyone for an editor exception in production. `package.json` at `48eb60a` declares
  `@vercel/analytics` and `@vercel/speed-insights` only (no error reporter). `git grep` for `window.onerror`, `unhandledrejection`
  and `reportError` under `src` finds nothing. `ErrorBoundary.tsx` shows the error to the user and records nothing (Problem Area "The
  shared error fallback shows users the stack trace"). So if the rebuild met 019's iteration-cap class in production, the only signal
  would be a user report. M3's post-deploy observable is one walk, not a signal. Lodged as a Problem Area (§ Record updates this pass).
  It is not a change to this plan: AC-2.4 forbids catching Slate's error inside the editor, and a reporter is outside the scope.
- **Opt-in (debug) telemetry.** None needed by this plan. AC-2.10's counters are pass-through `vi.mock`s in tests, never counters in
  `src`, which is right.
- Neither form may carry message text. A message is user content.

## Problem Areas and record entries this chain touches

- `website.md` A-11 (agent-designed): its mechanism is superseded by M2; its consequence is carried (AF-5) and the shape sentence
  ("per-line state the saved text does not hold is an optional field on `CustomElement`") holds for the new shape. Restated from the
  implemented tree at this chain's closing pass (plan M3, "Record updates"). It is not restated at `48eb60a` now: the architect-019
  limb asked for that only if the rebuild did not come first.
- "Slate block structure is recognised by hand regexes, not from a lossless parse": true at `48eb60a` (`codeFence.ts` `afterLine`, a
  triple-backtick parity count). Closes if AN-3 takes the engine's reading, as the plan's Header notes say. Its tree reference is moved
  to `48eb60a` this pass.
- "The editor reads highlight.js's private emitter tree": false at `48eb60a`, retired this pass (§ Record updates).

## Record updates this pass

- `system-architecture.md`: the highlight.js row and the hand-kept-rules row moved to the resolved record; the Packaging line, the
  Dependencies line (`@discord/markdown-wasm` 0.16.0 exact; `emoji-regex` declared with no importer) and the Tests line restated from
  `48eb60a`; the hand-regex row's tree reference moved to `48eb60a`; a new Problem Area for the editor's missing error signal; a
  changelog row. These discharge devops-019's entry and limb (3) of architect-019's entry in
  `handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md`, whose discharge line names them.
- `website.md`: A-12 (the editor's class contract, AF-2), agent-designed.
- Left open in that handoff, not read this pass: architect-019 limb (2), the Problem Area "Preview images show no guild-resolved display"
  (whether `/preview` mounts `GuildProvider` was not read: `src/app/_components/Providers.tsx` mounts it, and which routes mount
  `Providers` was not traced); limb (4)'s reconciliation of the other chains released since 2026-11-20; every entry before 2026-11-25.

## Delta pass, revision 2 (record `1bbb25cd`)

Read as `git diff 37b92171 1bbb25c -- planning/020-slate-editor-rebuild.md`, with `slate-history` `dist/index.js` (`undo`, `redo`,
`apply`, `shouldMerge`) and website `48eb60a` `src/utils/markdown/engine.ts` re-read. Nothing was run.

**AF-1 to AF-6, as folded.**
- AF-1 RESOLVED: the hook and its order (Design constraints, "The hook"), AN-1's members and OQ-4's wording. Its undo remedy is
  corrected by AF-7.
- AF-2 RESOLVED: Design constraints, "The class contract"; AC-2.9's walk gains the look.
- AF-3 RESOLVED: empty lines to 4,097 in the sized class, AC-2.10, AC-2.11 and AN-7. The empty-line growth bound (40×) is stated
  with my probe beside it and AN-7's stop deciding.
- AF-4 RESOLVED: the planner took "follow the current pattern" (§ Assumptions), and the pair goes to him if AN-7 misses the ceiling.
- AF-5 and AF-6 RESOLVED: Design constraints, "The carry" and "Engine-ready".

**New forms in the delta.**

| Form | Existing pattern | Verdict |
|---|---|---|
| AC-2.10's parse count through a pass-through `vi.mock` of `engine.ts` `parseLossless` | `parseLossless` is the adapter's one parse entry (`engine.ts` at `48eb60a`). The editor reaches it only through `unitParse.ts` (`emojiLift.ts` and `unitStyles.ts` import `nodeRenderer` and `modifierStyle` only) | Follows. In a mounted test the count also takes the colouring's parses from `decorate`. Both are bounded the same way, so the limb holds as written |
| AC-2.10's operation count through a spy on `editor.apply` | 019's pass-through spies (`website.md` A-11's `apply`) | Follows |
| The prototype under `verification/020/analysis/prototype/`, never committed to the website | `verification/<chain>/` holds a run's instruments (lifecycle, Placing a New Artifact) | Follows |
| The session-state rule (the carried marker alone, exempt by name) | `CustomElement.carried` at `48eb60a` | Follows |
| AC-2.17 as an exit status over excluded paths | — | Not an architectural form |

AF-7 MEDIUM
- **What.** Revision 2's Design constraint "Undo" carries my AF-1 (b) remedy: passes after an undo or redo run under
  `HistoryEditor.withoutSaving`. That is unsafe whenever the passes apply anything. `slate-history` `undo` applies
  `batch.operations.map(Operation.inverse).reverse()` as recorded, and `redo` applies the batch's operations as recorded; neither
  transforms them through later operations. An unsaved operation that changes structure after a saved batch, such as an emoji element
  inserted (which splits a text node) or a marker deleted (which shifts offsets), leaves that batch's inverse aimed at paths and
  offsets that no longer hold. The undo then removes the wrong text or throws.
- **Where it bites under the plan.**
  - (i) Passes after undo or redo: safe only if they apply nothing. They do apply nothing when every pass operation of an edit is
    saved into that edit's batch, which the hook gives (`apply` merges while `editor.operations` is non-empty). Undo then returns to
    a settled document. So the right rule is a property, not an unsaved run: the passes after an undo or redo apply no operation.
  - (ii) The engine-ready settle (Design constraints, "Engine-ready"). It runs from an effect with no edit, so `editor.operations` is
    empty. Saved, its operations form an undo entry the user never made (`shouldMerge` merges only adjacent `insert_text` or
    `remove_text`), so the first Ctrl+Z after the engine loads takes the emoji elements away and wipes redo. Unsaved, they invalidate
    every batch the user typed before the engine was ready, which is the engine-not-ready table's window.
- **Required change.**
  - (1) The "Undo" constraint becomes: under `slate-history`, every pass operation is saved into the batch of the edit that caused it
    (the hook gives this), and the passes after an undo or redo apply no operation. AN-1 asserts that property on its members, and a
    pass that does apply one is a defect, not a case to run unsaved.
  - (2) The engine-ready settle states its history rule, and AN-1 gains its member: type in the not-ready window, let the engine
    become ready, then undo, then redo. Under `slate-history` the candidates are to clear the history at the settle, or to save it as
    its own entry, each a user-visible behaviour; under a snapshot history the settle replaces the current snapshot.
  - (3) Revision 2's four lines carrying the old remedy (`grep -n -E "withoutSaving|unsaved"` over the plan at `1bbb25c`: lines 227,
    262, 268 and 364; `grep -c`: 4) are replaced. AF-1 (b)'s sentence on "the unsaved inverse operations" describes the mechanism, not the remedy, and stands.
- **Recommendation.** This strengthens AF-1's: a snapshot history needs no operation to stay valid through later ones, so neither (i)
  nor (ii) can arise. AN-1's recommendation should weigh it.
- Mechanism read, not run. AN-1's drive is the test.

**Verdict on revision 2:** APPROVED_WITH_CHANGES on AF-7 alone. Everything else in the delta conforms.

## Delta pass, revision 3 (record `13acaa44`)

Read as `git diff 1bbb25cd 13acaa4 -- planning/020-slate-editor-rebuild.md`. Nothing was run, and no code was re-read beyond the
passes above.

- AF-7 RESOLVED. Design constraints "Undo" now states the replay mechanism and the rule (every pass operation saved into its edit's
  batch; passes after an undo or redo apply nothing; nothing under `withoutSaving`). AN-1 asserts the property through a spy on
  `editor.apply` and gains the engine-ready member. The settle's undo rule goes to him at the M1 fold with the undo granularity, which
  is right: it is user-visible. `grep -c -E "withoutSaving|unsaved"` over the plan at `13acaa4` gives 4 (run after this
  note was first drafted): revision 3's changelog row, AN-1's "never a case to run unsaved", and the Undo constraint's mechanism
  sentence and its "Nothing runs under" sentence. None carries the old remedy.
- New forms. AC-2.23 asserts the class contract on the mounted DOM, the suite's DOM-test form (Test Conventions, DOM component tests),
  and turns A-12's consequence into coverage: it follows. The parse count's window, taken on the editor without its React render,
  counts the passes' parses alone. My revision 2 note that the count also takes `decorate`'s parses no longer applies, and the
  colouring's cost stays in the mounted timed limb. It follows. The two new caret rows, the `roundTripInputs.ts` edit rule, the AN-8
  spellcheck note, QAF-10's conditional exit and AC-2.20's `.fails` read are criteria wording, with no architectural form.

**Verdict on revision 3:** APPROVED. No new finding. AF-1 to AF-7 are resolved. This document stays open for the M1 fold's delta and
this chain's closing pass (A-11).

## Delta pass, revision 4 (record `b544dabc`, the M1 fold)

Read as `git diff 13acaa44 b544dab -- planning/020-slate-editor-rebuild.md`. I read the analysis's figures only as the plan quotes
them, and did not re-derive them (the receiving gate for them is the critic's cycle 2 and QA's re-key). Re-read for this pass:
`slate-dom` 0.123.0 `dist/index.js` (`insertData`, `insertFragmentData`, `insertTextData`, `getSlateFragmentAttribute`);
`slate-react` 0.123.0 `Editable` `onDragStart`; website `48eb60a` `src/app/_styles/visualizer.scss` and `SlateEditor/` for fragment
handling. Nothing was run.

**What conforms.**
- `slate-history` kept, with the Undo constraint's property and AC-2.24 asserting it. This follows the current pattern on run
  evidence (AN-1: 0 pass operations after undo or redo on 28 cells; selection equal on 84 of 84). My snapshot recommendation (AF-1,
  AF-7) was that the history was the better fit if `slate-history` failed. On AN-1's run it does not, and keeping it leaves undo
  granularity unchanged for users. I withdraw nothing, and I accept the choice.
- The carry's strip moves from `editor.apply` to the input path. That is `website.md` A-11's consequence applied to the strip, and
  AN-1 point 3's merge-undo defect at `48eb60a` is the case for it: `slate-history` inverts `merge_node` to `split_node` through
  `apply`. It follows, with AF-8's gap.
- Code state on the fence count with 019's run (AF-4's "follow the current pattern", now on AN-3, AN-4 and AN-7's readings). The
  Problem Area "Slate block structure is recognised by hand regexes" stays open, as `system-architecture.md` already says, with
  handoff b8d8f875 its carrier. AF-4's variant does not answer OQ-9: emoji on lines a fence swallows change nodes under either form,
  as AF-4 said.
- The curly-quote repair removed; the dropped parse-count and empty-line growth limbs (the empty-line drop rests on AF-3's own
  reading that Slate's cost per operation grows with the document); the engine-ready settle left to OQ-8. All follow, and OQ-8 and
  OQ-9 are rightly his.
- The class contract gains `discord-visualizer__emoji` (QAF-13). `visualizer.scss` styles it at `48eb60a`, and the lint whitelist's
  `discord-visualizer.*` admits it. `website.md` A-12 is extended to say so this pass.

AF-8 MEDIUM
- **What.** The Design constraint "The carry" puts the marker's strip on "the two wrappers and the paste path". There is a fourth way
  line nodes enter: Slate's fragment insert. `slate-dom` `insertData` tries `insertFragmentData` first and falls back to
  `insertTextData` only when there is no fragment. `insertFragmentData` reads `application/x-slate-fragment`, or a
  `data-slate-fragment` attribute in `text/html`, and hands the parsed nodes to `insertFragment` whole. `slate-react` `Editable`
  `onDragStart` writes that fragment for every drag inside the editor (`ReactEditor.setFragmentData(editor, event.dataTransfer,
  'drag')`), so every internal drag and drop takes the fragment path. A paste from another page's Slate editor that writes the HTML
  attribute does too. `SlateEditor/` at `48eb60a` does not override `insertFragmentData` (`git grep`: only a commented-out line in
  `utils/index.tsx` and `onCopy.ts`'s own read). The site's `onCopy` writes `text/plain` only, so the site's own copy and cut carry no
  fragment; drag does.
- **What that breaks under the plan.** A dropped fragment brings each dragged line's `quotePrefix`, `carried`, `type`, `lang` and
  `startCodeBlock` with it. The passes re-derive type and code state, but `carried` arrives from outside `splitCarrying`, which the
  Design constraint "Session state" forbids, and the strip never sees these nodes. The edit class already names "drag and drop, driven
  as slate-react's drop handler emits it", so AC-2.1, AC-2.2 and AC-2.9 meet this path at the tip.
- **Required change.** Close the path one of two ways, and say which:
  - (a) Turn fragment insertion off: `insertFragmentData` returns `false`, so every paste and drop goes through `insertTextData` and the
    one paste path. Discord's box does this (research P1-6: "Slate's rich fragment paste is switched off"). A dragged emoji element
    then arrives as its source text and the passes rebuild it, as on any paste. This is the preferable option: one input path fewer,
    and it follows Discord.
  - (b) Add `insertFragment` to the strip's paths, and strip session state from inserted nodes.
  Either way, the drop member gets a node drive: `editor.insertData` called with a data-transfer stub holding
  `application/x-slate-fragment` is drivable without `caretRangeFromPoint`. Only the caret row stays walked.
- Mechanism read, not run.

**Verdict on revision 4:** APPROVED_WITH_CHANGES on AF-8 alone. Everything else in the M1 fold conforms. OQ-8 and OQ-9 are his, and
the revision that folds his answers comes back to this pass on its delta.

## Delta pass, revision 5 (record `3e03c7ea`)

Read as `git diff b544dabc 3e03c7ea -- planning/020-slate-editor-rebuild.md`. Re-read for this pass: `slate-react` 0.123.0
`dist/index.js` `Editable` `onDragStart` and `onDrop` and `isEventHandled`; `slate-dom` 0.123.0 `dist/index.js` `insertData`,
`insertFragmentData` and `setFragmentData`; website `48eb60a` `SlateEditor/utils/onCopy.ts`, `withNormalizeNode.ts` (`rebuildLines`,
the `getDirtyPaths` override), `DiscordContentEditor/Desktop.tsx` (the `engine === 'pending'` gate) and `git grep "dynamics/SlateEditor"`
(2 importers, tests left out); the prototype's `passes.ts.txt` `codePass` and `foldedLine`; `an9a-abba2-summary.txt`. Nothing was
run. I did not time anything: steering's refutation run started 10:1xZ (block 10:11Z), and a run of mine on the same box would load
both.

**What conforms.**
- AF-8 RESOLVED, as option (a). `slate-dom` `insertData` calls `insertTextData` exactly when `insertFragmentData` returns false, so
  one override closes both fragment sources. It is an editor-method override, the plugin pattern (`website.md` A-11). The drop and
  foreign-fragment members are driven through `editor.insertData` with a stub, as AF-8 asked. The drag half the planner added is
  right: `setFragmentData` sets `text/plain` from `getPlainText` of the DOM clone, and an emoji element is an image there. Its form
  is AF-9.
- Engine state. The premise holds at `48eb60a`: `Desktop.tsx` renders `null` while `engine === 'pending'`, and `Desktop.tsx` and
  `Mobile.tsx` are the only importers. Retiring the settle removes AF-6's trigger and AF-7 (ii). Both were right for a window no
  mount reaches, so neither is owed any more. X-15 names the condition that re-opens it.
- The passes' line write follows `48eb60a`'s own form. `rebuildLines` applies `remove_node` then `insert_node` under
  `rebuilding.add(editor)`, and `editor.getDirtyPaths` returns `[]` while it rebuilds. The fold, with code state carried in the
  replacement as `rebuildLines`' line carries its type, makes redo replay the base's operations. The selection line and `blockQuote`
  lines keep `set_node`, which keeps the selection's mapping and the marker. AF-10 is the scope of the replacement.
- AC-2.11's undo and redo limb, AC-2.6's undo row (QAF-14, F-20), the engine-rejected table and AC-2.19 are criteria wording on run
  evidence, with no new form.

AF-9 MEDIUM
- **What.** The Design constraint "Fragments" says that a drag inside the editor writes the copy's text to `text/plain`, but not
  where that write sits. The obvious home, an `onDragStart` prop on `Editable`, fails either way it goes:
  - `Editable` `onDragStart` calls the prop first, through `isEventHandled`. If the prop does not mark the event handled, Slate then
    calls `ReactEditor.setFragmentData(editor, event.dataTransfer, 'drag')`, which writes `text/plain` from the DOM clone over the
    prop's value. The emoji is lost, as with no write at all.
  - If the prop does mark it handled, Slate skips `state.isDraggingInternally = true` and the void selection. `onDrop` then does not
    delete the dragged range, so a move becomes a copy, and a drag that starts on an emoji element does not select it.
- **The form that works.** Wrap `editor.setFragmentData` in the plugin. Call the original, then set `text/plain` to `flattenNodeText`
  of `editor.getFragment()`. That is the plugin pattern (A-11, beside the `insertFragmentData` override). It covers drag, copy and cut
  in one place, and it leaves `onCopy.ts`'s result unchanged, since that reads the same fragment into the same flattening.
- **Test.** The node drive hands `insertData` a hand-built stub. So the drag's write is not exercised, and neither of the failures
  above can turn the case red. `setFragmentData` needs a DOM range (`DOMEditor.toDOMRange`), so the write is driven in the `dom`
  project: mount the editor, select a range holding an emoji element, dispatch `dragstart` on it with a data-transfer stub, then read
  `text/plain`. Seen red against the prop form, and red on the moved-not-copied text after the drop for the handled variant. Unread:
  whether jsdom's `Range.cloneContents` and slate-dom's `getPlainText` run there. QA Phase 1 runs that. If they do not, the write
  is walked (RK-4), and the mechanism stays as named.
- **Required change.** The Design constraint names the form (a wrapper on `editor.setFragmentData`, never an `onDragStart` prop),
  and the edit class gains the mounted drag-write member above.
  - *Reconcile note, 2026-11-26T13:33 (delta pass, revision 7): the form above is incomplete, and the error was mine.* "Call the
    original, then set `text/plain`" writes on the original's two no-write paths: no selection, and a collapsed selection off a void.
    So a copy or cut with only a caret would overwrite the clipboard, where `48eb60a` writes nothing. The critic caught it (F-23). The
    corrected form writes only where the original wrote. Revision 7 states it.

AF-10 MEDIUM
- **What.** The line write replaces "a line whose code state or emoji set the passes change". The prototype does this for every line
  of type `line` outside the selection (`passes.ts.txt` `codePass`: `foldedLine` returns a line for any such line, emoji or not). So
  opening a fence over 4,097 empty lines, or over 2,048 `a` lines, now writes two operations a line where revision 4's form wrote
  one `set_node`. AF-3 measured Slate's cost per operation rising with the document size, and 4,097 empty lines is the plan's stated
  extreme. AN-9 point 8 timed only the four members over `a🙂` lines. The plan says the rest were "none … re-read on the folded
  form". The edit ceiling's base at 4,097 empty lines is 247.93 ms. A doubled operation count there is not shown to stay within it
  plus a quarter. That is an inference, not a reading.
- **The narrower form.** Replace a line only when its emoji set changes, with its code state folded in. A line whose code state
  alone changes takes one `set_node`. This keeps the plan's rule "code state is never a separate `set_node` on a line that is also
  replaced", which is what point 7's redo miss needs (three operations on one line). It keeps emoji-free lines at revision 4's one
  operation. Point 8's four members are unchanged by it, since every line there holds an emoji. `rebuildLines` at `48eb60a` rebuilds
  only the lines its emoji check marks stale, which is this narrower scope.
- **Required change.** Either take the narrower form, or show the stated form inside the ceiling on the fence members over 4,097
  empty lines and 2,048 `a` lines, on AN-7's harness (its `empty` and `plain` fills), ABBA against `48eb60a`, edit and redo. The
  measurement is owed under either choice before the stop's release covers those members. It is not in steering's refutation brief,
  which names the `a🙂` members only. I can run it after that run ends, on steering's word.

**Bears on A-11's restatement** (this chain's closing pass). The line write keeps two parts of today's mechanism: the whole-line
replacement and the `getDirtyPaths` suppression while it runs. So the restated A-11 keeps a sentence on each. The Fragments
overrides, `insertFragmentData` and AF-9's `setFragmentData`, join its list of wrapped editor methods.

**Verdict on revision 5:** APPROVED_WITH_CHANGES on AF-9 and AF-10. AF-8 is resolved, and everything else in the delta conforms.
Neither finding needs him: AF-9 names a form, and AF-10 is a form choice or a measurement.

## Delta pass, revision 6 (record `517ac1f1`)

Read as `git diff 3e03c7ea 517ac1f1 -- planning/020-slate-editor-rebuild.md`, with steering's refutation report
(`verification/020/steering/an7-stop-refutation.md`, record `363c4197`) and its `own/summary.txt` read. Nothing was run.

- AF-9 RESOLVED. Design constraints, Fragments names the wrapper on `editor.setFragmentData` (call the original, then
  `flattenNodeText(editor.getFragment())` to `text/plain`) and forbids an `onDragStart` prop, with the mechanism stated. The drag
  half calls `ReactEditor.setFragmentData(…, 'drag')` on the mounted editor in the `dom` project, which reaches the wrapper through
  `DOMEditor.setFragmentData`. Under the prop form no wrapper exists, so the emoji is lost and the case turns red, as the plan states.
  The case does not dispatch `dragstart`, so the handled-prop variant (a move becoming a copy) is guarded by the constraint and by
  code review, not by the case. That is enough, because the constraint forbids the prop outright.
- AF-10 RESOLVED by (b). The report times the stated form ABBA against `48eb60a`, for edit, undo and redo, on plain `a` to 2,048 and
  empty to 4,097. The worst ratios are 0.63 / 1.04 / 1.04 on plain and 0.70 / 1.01 / 1.01 on empty. No cell is over 1.25, and no
  line differs from a fresh load in its 28 rows. That meets the redo condition I set (message to the planner after R-11). The limits
  listed beside the figures (5 × 5 samples on those fills, fresh-load check on the first sample, no React render, the keystroke
  texts and quote members not re-timed) are stated, and QA Phase 2's AC-2.10 and AC-2.11 carry them.
- X-18 (F-22) is an Exclusions row with its reason and carrier, and adds no form. Quote lines stay on the range-transform write,
  which keeps the marker's write in one place. It conforms.
- **A "could be better" observation, lodged as a Problem Area.** The report's base column reads about 9.2 s for one undo, and as long
  again for its redo, of a fence on line 2 over 4,097 empty lines at `48eb60a`. It reads 2.2 s over 2,048 `a` lines. The rebuild
  matches `48eb60a` there and does not improve it, which meets this plan's yardstick, so it is no finding against the plan. But the
  page freezes for that time. It is now `system-architecture.md` Problem Area "Editor undo and redo replay grows faster than the
  document", with the two fix shapes this document already holds (a snapshot history, AF-1 and AF-7; code state derived, AF-4), both
  unmeasured.

**Verdict on revision 6:** APPROVED. No new finding. AF-1 to AF-10 are resolved. This document stays open for any further delta and
for this chain's closing pass (A-11).


## Delta pass, revision 7 (record `058fac70`)

Read as `git diff 517ac1f1 058fac70 -- planning/020-slate-editor-rebuild.md`. Re-read for this pass: `slate-dom` 0.123.0 `withDOM`
`e.setFragmentData`, its return statements. Nothing was run.

- **Fragments, the wrapper's no-write paths (F-23).** This conforms, and it corrects my AF-9 form (the reconcile note under AF-9).
  - The wrapper needs no copy of the original's conditions. The original's two no-write paths end in a bare `return`, and its write
    path ends in `return data`. So the original's return value tells the wrapper whether to write.
  - That form tracks slate-dom if its conditions change, where a re-stated condition would drift. The plan's "only where the
    original wrote" admits it.
  - It is a note for the implementer and code review, not a finding.
- **The drag half by a dispatched `dragstart` (QAF-18).** This conforms and is stronger than the direct call I accepted at revision
  6. It goes through `Editable` `onDragStart`, so the unhandled-prop form turns it red. The handled-prop form and the move itself are
  on B-13's walk, with NM-28 named there. The drop half's deletion is stated as the drive, not as evidence. That is correct, because
  `onDrop` deletes only under `state.isDraggingInternally`.
- **The caret copy and cut member.** It is red against an unconditional wrapper, so it guards F-23's case. It follows.
- **AC-2.11's operations per changed line.** This is a good addition. It holds the line write to the form steering timed, in the
  offline suite, through the existing pass-through `editor.apply` spy (`website.md` A-11's pattern). Its count comes from the test's
  own literal, so it meets axiom E. It is red under NM-26, the separate `set_node` form behind point 7's redo miss. It follows.
- **X-17 and X-18.** These are reasons and carriers, with no new form. X-17 now states the readings behind the Problem Area this
  document lodged at revision 6.

**Verdict on revision 7:** APPROVED. No new finding. AF-9's form is corrected in place, and its reconcile note credits F-23.


## Delta pass, revision 8 (record `2db817c6`)

Read as `git diff 058fac70 2db817c6 -- planning/020-slate-editor-rebuild.md`. AN-9 point 9's figures were read only as the plan
quotes them. Nothing was run.

- **AC-2.11's operations per changed line.** This conforms.
  - On the `a🙂` fill the limb now turns NM-26, the form behind point 7's redo miss, red: 3.00 and 2.98 against the folded form's
    2.00 and 1.99.
  - On plain and empty, NM-26 reads 1.00 a line, so there the limb is an upper bound only, red under a mutant QA names. That is
    right for a ceiling. It also admits AF-10's narrower form (a), which would read 1, so the bound does not pin a form.
  - The changed-line counts come from the test's own literal (axiom E).
- **The 13:41Z constraint.** It changes process only, and adds no form.
- **X-19 (QAF-19), read for its bearing on AF-9.** X-19 is outside this delta and recorded under block 13:33Z, with no finding.
  - NM-29, a wrapper keyed on `Range.isExpanded`, differs from the stated form on a collapsed selection on a void. That is exactly
    the case my revision 7 note covers.
  - A wrapper keyed on the original's return value writes wherever slate-dom wrote, the void case included. So a dragged emoji
    picture carries `🙂`, and NM-29 cannot arise by construction.
  - That note now has a member at QA Phase 2 to decide it. It stays a note for the implementer and code review.

**Verdict on revision 8:** APPROVED. No new finding.

## Closing pass (revisions 9 and 10; release tree website `e97cc3b`)

Read as `git diff 2db817c6 cba39e48 -- planning/020-slate-editor-rebuild.md` (revision 8 to revision 10 with R-30). Website read at
`e97cc3b` through `git show`, `git diff 48eb60a e97cc3b` over `src`, and exit-code checks: `withPasses.ts` whole, `codeFence.ts`,
`quoteMarker.ts`, `getInitialValue.ts`, `onKeyDown.ts`, `index.tsx`, `slate.d.ts`. Nothing was run in the shared tree, and no
timing was taken.

**The delta.**
- **M2's Re-derivation gate and M3's "Premise against M2's behaviour".** This conforms. I re-read the premises the closing pass leans
  on at `e97cc3b`.
  - `withNormalizeNode.ts` is absent (`git cat-file -e`, exit 128).
  - `package.json` and `pnpm-lock.yaml` are unchanged from `48eb60a` (`git diff --quiet`, exit 0), so Slate stays 0.123.0, and so
    does the missing error reporter.
  - `48eb60a` is an ancestor of `e97cc3b`.
  - No Slate import sits outside `SlateEditor/` and `slate.d.ts`, tests aside (`git grep -c`, exit 1).
  - The new line shape (`code` in place of the `codeBlock` type; `empty` dropped) is in memory only: `getInitialValue.ts` builds it
    from the string, and `flattenNodeText` writes the string back. The rollback's "no stored representation changed" holds on that read.
- **M3's curly-quote limb (D-8).** This conforms. It follows the record's post-deploy pattern: a QA register row (B-8), read as the
  test account with nothing saved, beside devops's platform read, which governs serving state. The base reading before the release act
  and the stated limit where the base already shows U+2019 are the right shape for an instrument whose premise rests on a mounted-editor
  read rather than a browser `beforeinput`.
  - Neither reading carries message text beyond the typed probe, and nothing is saved. It adds no telemetry.
  - **A "could be better" observation, lodged as a Problem Area.** The limb exists because nothing on the served page names its
    tree. A behaviour-based identity has to be found again for each release, and a release that changes nothing visible has none. That
    is now `system-architecture.md` Problem Area "Production pages carry no build identity of their own". It is no finding against this
    plan: devops's `vercel ls --prod` read already governs, and the limb only adds a second instrument.
- **D-8, the Reading Order rows, the Base note and the Resumption State.** These are registrations and process, with no form.

**Verdict on revisions 9 and 10:** APPROVED. No new finding, and nothing for the planner.

**Record updates, from the implemented tree.**
- `website.md` **A-11 restated in place** (row 25), not retired. Its title still holds: one plugin wraps the editor's methods, and key
  gestures live in `onKeyDown.ts`. The plugin is now `withPasses.ts` `withPasses`. It keeps the two parts of the old mechanism that the
  revision 5 note named: the whole-line replacement (`writeLines`) and the `getDirtyPaths` suppression while it runs. The `insertFragmentData` and
  `setFragmentData` overrides join the wrapped methods, as that note said they would. The consequence keeps its two sentences and gains
  two: structure is rebuilt in the passes, never in `normalizeNode`, and pass operations are saved with their edit, with nothing applied
  after an undo or redo (AF-1, AF-7).
  - On the `setFragmentData` form: the wrapper keys its write on whether the original wrote `application/x-slate-fragment`, not on the
    original's return value, as my revision 7 note put it. On slate-dom 0.123.0 the original's write path sets that format, and its two
    no-write paths set nothing, on a data transfer a fresh copy, cut or drag event hands it. So the two keys agree there. QA's X-19 members,
    seen red under NM-29, pass at the tip (QA changelog 03:47). It is recorded as built.
  - On the history form: the passes skip the flush after an undo or redo through a flag (`afterHistory`). That makes "the passes after
    an undo or redo apply nothing" true by construction rather than as an observed property. It holds because every pass operation lands
    in its edit's batch. QA's sweep names 7 history-flag residue mutants (QA changelog 11:30). It is recorded as built.
- `system-architecture.md`, the Problem Areas the plan's Header notes name:
  - "Slate block structure is recognised by hand regexes": **stays open, restated from `e97cc3b`**. One builder for load and edit; the
    same fence count and quote regexes; the AC-2.8 residue on handoff b8d8f875's 12 texts. It gains one observation: the fence-and-quote
    walk is written twice over the same helpers, in `codePass` and `quotePass` and again in `carriesMarker`, which re-walks from line 0 on
    each Enter. That is a second route to structure, of the kind this plan removed elsewhere. A lossless-parse fix would feed both.
  - "The editor reads highlight.js's private emitter tree": stays in the resolved record, where this document's conformance pass put it
    (§ Record updates this pass). This chain changes nothing there.
  - "Editor exceptions in production leave no signal": **stays open**, re-read at `e97cc3b`.
  - "Editor undo and redo replay grows faster than the document": **stays open**, and gains QA Phase 2's reading at `e97cc3b` (undo and
    redo worst 1.11 against the base, ABBA).
  - W-3 and A-12 hold, as the Header notes say. A-12 was not re-read beyond `renderElementFactory.tsx`'s diff, which keeps `codeBlock`
    on a code line.
- Handoff b8d8f875's description and trigger name functions that are gone at `e97cc3b`. That is lodged in `INBOX.md` for its owner,
  because the handoff is not this domain's document.

**Open items at close, each with its carrier.**
- `handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md` limbs (2) and (4), and its entries before 2026-11-25: that
  handoff.
- The release reconciliation when `master` moves to the tip is owed, and plan 020's devops closure names it as owed. The rows above say
  "release tree `e97cc3b`" and name production's `48eb60a` until then. A tip moved by M3's housekeeping commit is read there. Carrier:
  `handoff/plan-020-release-architecture-reconciliation-2026-11-27.md` (Owning-Stage architect).
- Handoff b8d8f875's re-aim: `INBOX.md`, entry 2026-11-27 by architect-hooks-020.

## Second closing pass (revisions 11 to 15; release tree website `4dcbf7d`)

Read as `git diff cba39e48 bce6bf1e -- planning/020-slate-editor-rebuild.md` (revision 10 to revision 15). Website read at `4dcbf7d`
through `git diff e97cc3b 4dcbf7d` (5 production files, all under `src/components/SlateEditor/`; `package.json`, the lockfile,
`next.config.js`, `src/utils`, `src/app` and `DiscordContentEditor/` unchanged, `git diff --quiet`, exit 0), `onClick.ts` and
`index.tsx` whole in the diff, and `src/utils/hooks/index.ts` `usePassedProp`. Nothing was run in the shared tree, and no timing was
taken. I reopened this document in `closed/` for this pass alone, and it closes again with it.

**The fix round's forms (revisions 11 to 13; the code at `4dcbf7d`).**
- **The text reported from the change handler (UAT-2, D-11; AC-2.4's update-depth member).** This conforms, and it is the better
  form. At `e97cc3b` the text reached the mount through an effect keyed on the flattened string, which adds a render hop on every
  change. At `4dcbf7d`, `SlateEditor/index.tsx` `changeValue` (Slate's `onValueChange`) flattens the lines and calls the latest
  `onChange` once per distinct text. It uses `react-use` `useLatest`, the shared pattern for a latest callback: 18 other production
  files name `useLatest` (`git grep -l` at `4dcbf7d`, tests left out, 19 files with this one; counted by `grep -c` on the saved list). `utils/onChange.ts`, whose selection branch was unreachable (CR-9), is deleted. The rule is landed as
  A-11's new consequence.
- **The click and arrow behaviour (D-12, D-13; AC-2.6's rows).**
  - The arrow form is an editor-method override, `isSelectable` false for an emoji element, in `withLineModel` beside `isInline` and
    `isVoid`. That is A-11's plugin pattern, and it reaches every caret move that goes through `Transforms.move`, which is why X-25's
    Shift and Ctrl arrows are read from code to take the same skip.
  - The click form is a DOM handler, `onClick.ts`, passed to `Editable` like `onKeyDown` and `onCopy`. That follows the current
    split: gestures as DOM handlers in their own files, structure as editor-method overrides. It reads slate-dom's `TRIPLE_CLICK`, so
    a triple click keeps Slate's line selection.
  - Both are landed in A-11's mechanism.
- **M3's fix-round paragraph.** Its condition holds at `4dcbf7d` on my read, and the rollback's "no stored representation changed"
  still holds: the fix moves the selection and the moment the string is reported, not its form.

**The batch fold and D-14 (revisions 14 and 15).**
- X-21 (parity at 72 ms), X-22 (the range drag), X-24 (`descendants` written and unread) and X-25 (the unwalked caret moves) are stated
  limits with carriers, and they add no form. D-14 restates a figure.
- **X-23, a "could be better" observation, lodged as a Problem Area.** The desktop content editor's second hop is `usePassedProp`,
  a shared hook that copies a prop into local state with an effect. That is the same shape the fix removed from the editor, and it
  has 4 call sites at `4dcbf7d`. Keeping it outside this chain is right: the scope statement holds the mounts, and B-15 reads clean in
  the browser. But the class outlives the instance. It is now `system-architecture.md` Problem Area "Controlled values are mirrored
  into local state by an effect", with X-23 as the carrier of the desktop instance.
- **Observability.** UAT-2 is the measured case for the Problem Area "Editor exceptions in production leave no signal": production
  raised #185 in 2 of 6 walks, and no record saw it until a walk did. The row now cites it. Nothing in this plan changes that, and
  AC-2.4 still forbids catching the error in the editor.

**Verdict on revisions 11 to 15 and the tree at `4dcbf7d`:** APPROVED. No new finding, and nothing for the planner.

**Record updates.**
- `website.md` A-11, re-read at `4dcbf7d` (row 26): the grade line names `4dcbf7d` and cites D-12 and D-13 as authority; the mechanism
  gains `isSelectable`, `onClick.ts` and `changeValue`; the consequence gains the reporting rule.
- `system-architecture.md`: the hand-regex row and the build-identity row are re-anchored at `4dcbf7d`, with their content unchanged,
  since the fix round touched none of what they state. The error-signal row is re-anchored and gains the #185 case. The undo-replay
  row keeps QA's `e97cc3b` reading, because the history path is unchanged in the diff. There is one new row (above), and a changelog row.
- `handoff/plan-020-release-architecture-reconciliation-2026-11-27.md` is re-aimed at `4dcbf7d` and lists the new row.

**Open items at close, each with its carrier.** As in § Closing pass, with the reconciliation handoff re-aimed at `4dcbf7d`. The
`usePassedProp` class is carried by its Problem Area, and the desktop instance by X-23.

## Verdict

APPROVED_WITH_CHANGES on revision 1. AF-1, AF-2 and AF-3 need a revision: each changes a criterion's member set or a named form, and
each is a defect in the plan as written, not a variant. AF-4 is the planner's choice, with the option pair above. AF-5 and AF-6 are
one-line statements in M2. Nothing here needs the owner unless the planner routes AF-4 or AF-1's undo granularity to him.

Open items, each with its carrier: AF-1 to AF-6, the planner (this document, delivered by message); A-11's restatement, plan M3
"Record updates" and this document, which stays open until this chain's closing pass; the handoff's open limbs, the handoff itself.
