---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Open
Status-Detail: "Cycle 2 pass 1 on plan revision 4, the M1 fold: REQUEST REVISION. F-19 HIGH: no production mount renders the editor while the engine is loading, so OQ-8, AC-2.19's settle and AN-9 (b) and (c) rest on a state users cannot reach. F-20 and F-21 LOW. OQ-8 and OQ-9 are open; no implementation approval is given. Cycle 1's F-1 to F-18 stay resolved."
Artifact-Revision: 4 — the delta from revision 3, read as git diff 13acaa44..b544dabc
Reviewed-At: "b544dabc — repos=agent-output; website read at 48eb60a (origin/master)"
Verdict: REQUEST REVISION
---

# Critique — Plan 020, the editor rebuild

**Artifact**: `planning/020-slate-editor-rebuild.md`, revision 4 (`b544dabc`), the M1 fold. Revision 1 (`37b92171`) was read
whole in cycle 1 pass 1; every pass since read the delta. **Analysis**: `analysis/020-slate-editor-rebuild-analysis.md` at
`a8ab8798` (AN-1 to AN-8), read whole in cycle 2 pass 1. **Roadmap**: `roadmap/` holds only `.gitkeep`, so alignment
is judged against the rulings file and the architecture record. **Date**: 2026-11-26.

**Read for cycle 2 pass 1.** `git diff -U1 13acaa44 b544dabc -- planning/020-slate-editor-rebuild.md`, all 35 hunks (231 lines
added, 139 removed by `--numstat`). The analysis whole. `steering/020-rulings.md` blocks 03:15Z to 06:10Z. Website at
`origin/master` `48eb60a` by `git show` and `git grep`: `DiscordContentEditor/Desktop.tsx`, `Mobile.tsx`,
`components/dynamics/SlateEditor.tsx`, the head of `SlateEditor/index.tsx` and `engine.ts` `startEngine`. The plan's later commit
`def9601f` adds a Resumption State (22 lines added, 0 removed) and was not read.

**Read for cycle 1 pass 2.** `git diff -U1 37b92171 1bbb25cd -- planning/020-slate-editor-rebuild.md`, all 43 hunks (315 lines added,
112 removed by `--numstat`). From the plan at `1bbb25cd`: the Decisions Register, "The edit class" and the Planner batch.
`steering/020-rulings.md` whole, blocks 03:01Z and 03:02Z included. The architect's findings on revision 1
(`architecture/020-slate-editor-rebuild-architecture-findings.md` at `8c9ab12f`) whole. Website at `origin/master` `48eb60a`,
by `git show` and `git grep`, for the checks in § Assumption Not Checked. What pass 1 read is in that pass's commit (`d9d758f`).

## Changelog

| Date | Handoff | Request | Summary |
|---|---|---|---|
| 2026-11-26T02:55 | steering-020 (brief `steering/020-brief-critic.md`) | cycle 1 pass 1: plan revision 1, whole-document read | First pass of the cycle, so the whole plan was read at `37b92171`. New findings: F-1 to F-15 (1 HIGH, 9 MEDIUM, 5 LOW), all OPEN. Verdict REQUEST REVISION. M2's size as one milestone is approved. F-1 carries an owner-needing item, sent to steering. Five open questions (OQ-3 to OQ-7) are listed; each rides an M1 step. At the seam, F-4 and F-6 were marked as duplicates of QA Phase 1's QAF-1, QAF-2 and QAF-4. |
| 2026-11-26T03:04 | steering-020 (message after the clear) | resume, no pass | Resumed after a `/clear` from this document's Resumption State at `9725fccd`. The cache-warm wake is armed again. Re-read: the session-start reads, this document, the plan's Decisions Register and the rulings file whole. Rulings block 03:02Z read: F-1's owner item is disposed by steering (D-7 holds and is not re-put; AN-8 takes the keyboard route's readable limbs), so Question 1 no longer waits on him; F-1's plan-text limbs stay OPEN until revision 2 is read. No claim in this document was re-verified. The plan's working tree shows revision 2 in progress and uncommitted (`git diff --numstat`: 94 added, 70 removed); only its Decisions Register was read, and nothing is judged from it. Record check: PASS, 256 baselined. |
| 2026-11-26T03:10 | planner-hooks-020 (message naming `1bbb25c`) | cycle 1 pass 2: plan revision 2, delta-bounded | Artifact: revision 2 folds this critique's F-1 to F-15, the architect's AF-1 to AF-6 and QA Phase 1's QAF-1 to QAF-8. Findings addressed: F-1 to F-15, each verified in the delta and collapsed to its disposition line, RESOLVED. New findings: F-16 to F-18, all LOW. F-16 is a second member of the shape stated above F-2, so the stop authority fired on it and no revision is requested for it. Verdict APPROVED, scoped to M1's start. Question 2 is answered by the plan. The Resumption State of the checkpoint is discharged and removed. |
| 2026-11-26T03:15 | planner-hooks-020 (message naming `13acaa4`) | cycle 1 pass 3: plan revision 3, delta-bounded | Artifact: revision 3 folds F-16 to F-18, the architect's AF-7 and QA Phase 1's QAF-9 to QAF-12. Findings addressed: F-16, F-17 and F-18, each verified in the delta, RESOLVED. Question 3 is carried into AN-8. New findings: none. Verdict APPROVED, scoped to M1's start as at pass 2. |
| 2026-11-26T03:15 | critic-hooks-020 | Document closed | Status: Resolved. Every finding is verified landed. Carried by the plan: the implementation verdict and the open-questions selection (Reading Order, "Owed re-verdicts", the M1 fold's row, which names the critic), and this pass's unchecked assumption (QA Phase 1's re-key of AC-2.10). |
| 2026-11-26T06:21 | planner-hooks-020 (message naming `b544dab`) | cycle 2 pass 1: plan revision 4 (the M1 fold), delta-bounded | Document reopened from `closed/`: Status Open. Artifact: revision 4 folds the analysis (AN-1 to AN-8) and four Planner batch rows, resolves OQ-3 to OQ-7, opens OQ-8 and OQ-9 for him and adds AN-9. New findings: F-19 HIGH, F-20 LOW, F-21 LOW. F-19 withdraws the premise of this critique's own F-5 (cycle 1 pass 1), which was this critic's error. F-20 is a further member of the edit-class shape, so no revision is requested on it. Verdict REQUEST REVISION, on F-19. F-19 goes to steering too, because it bears on an owner question (OQ-8) and on work now commissioned (AN-9 (b) and (c)). |

## Verdict

**REQUEST REVISION — cycle 2 pass 1, on revision 4 (the M1 fold).**

- **Boundary.** Delta-bounded. A new cycle opened by a revision whose delta is fully readable in the diff takes the delta; no
  milestone is added, removed or re-cut, and all 35 hunks were read.
- **The analysis is folded faithfully**, with the two label slips in F-21. Its determinations (keep `slate-history`, the fence
  count, 019's colouring run, keep every curly quote) reach the criteria that depend on them, each marked as the planner's
  choice with the measurement beside it.
- **F-19 is why a revision is requested.** Both production mounts of the editor render nothing while the engine is loading (2
  of 2 mount sites; 0 users can type in that window). The plan treats that window as one every user meets on a cold load, and
  builds on it: an owner question (OQ-8), AC-2.19's settle, a design constraint, a table, an edit-class member, a "released
  defect" and two of AN-9's three items. The premise came from this critique's F-5, which did not check the mounts. That was
  this critic's error.
- **Pricing.** M2's production size is unchanged and M1 is one item larger (AN-9). Against the ask, the plan now carries work
  it does not need: everything F-19 lists exists for a state production does not reach. With that removed, AN-9 is its item
  (a) and one owner question (OQ-9) remains. One fired handoff the scoping placed in scope, b8d8f875, is now only partly
  discharged: its 12 texts still show code in the editor where the preview does not, as at `48eb60a`, with the handoff as the
  carrier. That is stated in the plan and is not a finding; steering reads it as a scope line.
- **Ladder.** Pass 1 of cycle 2. The stop authority's edit-class property (below, from cycle 1) met a further member in a row
  the fold wrote (F-20). It is recorded as a stated limit and no revision is requested on it. F-19 is a different shape and
  routes normally.
- **Open questions.** OQ-8 and OQ-9 are open for him. The plan itself says it is not approved for implementation, and this
  verdict gives no such approval, so the approve-with-these-open selection is not put.
- **Routes to the owner.** Nothing is put to him from this pass. Steering is told of F-19 so that OQ-8 is not put to him on
  the current premise.

## Cycle 1 verdict (closed at pass 3)

**APPROVED — cycle 1 pass 3, for M1 (the analysis) to start. The cycle closes here.**

- **Pass 3, on revision 3 (`13acaa44`).** The delta (69 lines added, 28 removed, 16 hunks, all read) lands F-16 to F-18 and raises no finding. It also folds the architect's AF-7 and QA's QAF-9 to QAF-12; those gates verify their own. Pricing: sized to the ask, unchanged from revision 2. The one new criterion, AC-2.23, asserts the class contract revision 2 already stated, at the architect's and QA's finding. The stop authority did not fire again, and the edit-class property stated below holds with its residue now empty: both residue kinds have rows. What follows is pass 2's verdict, which stands except where this paragraph updates it.
- **Next.** The revision that folds M1 changes criteria, so it opens cycle 2. The implementation verdict and the open-questions selection are owed there.

Pass 2's verdict, on revision 2:

- **What this approves, and what it does not.** Revision 2 is fit for the analyst to work from. It is not an approval of
  implementation. The plan makes M1 required before that, M1's fold changes criteria (the plan's "Owed re-verdicts" table lists
  them), and the pass on that fold gives the implementation verdict.
- **Pricing.** M2 is sized to the ask, and its production size is unchanged from revision 1. What M2 gained (a design-constraints
  block, the caret table, the engine-not-ready table, the 4,097-line size, the six surfaces) each answers a finding of one of
  the three gates; none is new machinery. M1 is now priced, and it is larger than revision 1 said: the analyst builds a
  throwaway prototype of the passes and the loader, a first cut of part of the 865 replaced production lines. D-1's question
  text, which is agent-authored, called the investigation "short". The undo question that text names cannot be read without
  the passes running, so the prototype is inside what he was told, at a higher price. The plan's changelog states the delta.
- **Ladder.** Pass 2 of the cycle. **The stop authority fired** on F-16: it is a second member of the shape stated above F-2,
  after revision 2 folded the first three. The class is stated below as a property and its residue as a stated limit. No
  REQUEST REVISION is issued on it.
- **Open findings.** F-16, F-17 and F-18, all LOW. Each lands in the plan's next revision. One is already owed: the architect's
  delta pass on revision 2 (`56ee1c72`, APPROVED_WITH_CHANGES on AF-7 by its commit subject; the document is read at this
  pass's seam, after this commit) asks for a change. This critique stays Open until the three are read landed.
- **Routes to the owner.** Nothing from this pass.

## Value Statement Assessment

Unchanged from pass 1, with F-14 landed: the "long pause" limb now states which edits it covers and its limit. The statement is
a user story, its "so that" is checkable against AC-2.1 to AC-2.5, and M2 delivers it without deferral.

## Assumption Not Checked

**Cycle 2 pass 1.** This pass assumes that the prototype's undo results are as the analysis reports them (AN-1 points 1 to 4: 28 cells, 0 pass operations after an undo or redo, 84 of 84 selections equal to `48eb60a`'s), and does not test it: `verification/020/analysis/prototype/an1.jsonl` was not opened. If it is false, AC-2.24 or AC-2.2's undo members are red at the first M2 tip that meets the Design constraints. QA Phase 1 owns it, at its re-key of AC-2.24 against that capture.

Premises run in cycle 2 pass 1. All website reads are at `origin/master` (`48eb60a`).

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 13acaa44 b544dabc -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 231 added, 139 removed, 35 hunks; all read |
| Production mounts of the editor | `git grep -n "<SlateEditor" origin/master -- src ':(exclude)src/components/SlateEditor'` to a file; `grep -vc __tests__` | 2: `DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` |
| Importers of the editor outside its directory | `git grep -n "SlateEditor'" origin/master -- src ':(exclude)src/components/SlateEditor'`, test files left out | those two, `components/dynamics/SlateEditor.tsx` (the dynamic import they share) and the edit page's preload, which mounts nothing |
| The mounts' gate | `git grep -n "engine === 'pending'" origin/master -- src`, test files left out | 2 lines, one in each mount: the editor's branch is `null` while `engine === 'pending'` |
| The engine's state moves once | `git show origin/master:src/utils/markdown/engine.ts`, `startEngine` and `settle` | `starting ??= initWasm().then(…)` settles to `resolved` or `rejected`; the module exports no reset |
| The editor takes its text once | `git show origin/master:src/components/SlateEditor/index.tsx`, the props and the `memo` | the prop is `initialValue`, read by a `useState` initialiser, and the `memo` comparison omits it |
| AN-7's fence figure | `grep -n "173\." verification/020/analysis/an7/summary.txt` | `base 32.602 proto 173.117 ratio 5.31 MISS`, as the plan's 173.12 against 32.60 |
| The emoji image's class is styled | `git grep -c "discord-visualizer__emoji" origin/master -- src/app/_styles` | `visualizer.scss`: 6 |

The assumption of cycle 1 pass 3 (AC-2.10's parse count without a React render) is moot: revision 4 drops the parse count.

**Pass 3.** This pass assumes that an editor built with the passes wrapper and without its React render runs no `decorate`, so that AC-2.10's parse count holds the passes' parses alone (the count's window, from QAF-11), and does not test it. If it is false, the positive control's parse count at `48eb60a` differs between a mounted and an unmounted editor on the same keystroke. QA Phase 1 owns it, at its re-key of AC-2.10. Premises run in pass 3: `git diff --numstat 1bbb25cd 13acaa44` on the plan (69 added, 28 removed); `git diff --quiet 13acaa44` on the plan file (exit 0); `git cat-file -e HEAD:verification/019/code-review/m6fix3-2b82972/crprobe.paste-differential.test.tsx.txt` (exit 0); `git show origin/master:…/roundTripInputs.ts | grep -n "^import"` (two imports, both from `src/utils/markdown/__tests__/helpers/`, as the plan says); `grep -n -E "withoutSaving|unsaved"` over the plan (three body lines, each stating the corrected rule, and the changelog row).

**Pass 2.** This pass assumed that the two library mechanisms the new Design constraints rest on behave as the architect's AF-1 read them in
`slate`, `slate-react` and `slate-history` at the installed versions, and does not test it: that passes run in the wrapper's
`onChange` before the inner one reach the message in the same flush, and that passes run under `HistoryEditor.withoutSaving`
after an undo or redo keep the redo stack. Neither was read or run here. (At pass 2's seam the second was read as false in the architect's AF-7; revision 3 replaces the constraint.) If the first is false, AC-2.5's write arrives one
keystroke late on the prototype. If the second is false, AN-1's two AF-1 sequences lose a redo or undo an unrelated edit. The
architect owns the reading (its delta pass on revision 2 already reports a correction to AF-1 (b), unread here), and the analyst
closes it by run at M1 AN-1.

Premises run in this pass, each with its command and figure. All website reads are at `origin/master` (`48eb60a`).

| Premise | Command | Figure |
|---|---|---|
| The delta's size and boundary | `git diff --numstat 37b92171 1bbb25cd -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 315 added, 112 removed, 43 hunks; all read |
| The plan file equals `1bbb25cd` | `git diff --quiet 1bbb25cd -- planning/020-slate-editor-rebuild.md` | exit 0 |
| P-6's quoted comment | `git show origin/master:…/withNormalizeNode.ts \| grep -n -B2 'BAD_APOSTROPHE_CODEPOINTS ='` | the Stack Overflow link is the line above, as quoted |
| `Surface` has six members | `git show origin/master:src/utils/markdown/engine.ts \| grep -n -A12 SURFACE_MASKS` | `content`, `embedDescription`, `fieldValue`, `embedTitle`, `embedTitleWithUrl`, `v2Text` |
| The mounts' surface values | `git grep -n "surface=" origin/master -- src`, test files left out | the five files the plan names, with the values it names; `Desktop.tsx` and `Mobile.tsx` pass the prop through |
| The editor's one engine parse site | `git grep -n parseLossless origin/master -- src`, test files left out | `unitParse.ts` `parseUnit` is the only caller under `SlateEditor/`; `emojiLift.ts` reaches the engine through `parseUnit` |
| `nativeEmojiSpans` and `nativeSurfaceParse` | `git grep -n "export.*native…" origin/master -- …/discordOracle.ts` | both exported |
| `roundTripInputs.ts` exports | `git grep -n "^export" origin/master -- …/roundTripInputs.ts` | the five names the plan lists are among 11 exports |
| The class contract's names | `git show origin/master:…/renderElementFactory.tsx \| grep -n -o "className=…"` | the six names, and `spellCheck={false}` on the code line |
| AC-2.17's predicate, a member and a non-member | `git diff --quiet 7cea6a9 48eb60a -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'`; the same from `7cea6a9~1`; then `git diff --name-only` of each range to a file and `grep -vc` of the two scope paths | exit 0 and exit 1; 0 of 16 paths outside, and 1 path outside in `7cea6a9` itself |
| Seven record paths the delta cites | `git cat-file -e HEAD:<path>` each | all present |

## Unresolved Open Questions

**At revision 4.** Two open questions are not marked resolved or closed, both for him: OQ-8 (when lines settle after the engine loads, and the first undo after it) and OQ-9 (AN-7's fired stop on the four fence members over emoji lines). The plan states it is not approved for implementation while they are open, and this pass requests a revision, so the selection is not put. F-19 bears on whether OQ-8 is a question at all. OQ-3 to OQ-7 are resolved by the analysis. What follows is cycle 1's record.

The plan has five open questions not marked resolved or closed: OQ-3 (the colouring's run, AN-4), OQ-4 (undo, AN-1), OQ-5 (the
Slate version, AN-2), OQ-6 (select-all then Delete over a quote line, AN-6) and OQ-7 (the type-back leftover, AN-6). Each is
bound to an M1 step. The selection "approve for implementation with these unresolved, or have the planner address them first"
is not put to him now, because this pass does not approve implementation and the plan already takes the second course: M1
answers them before implementation approval. If any of the five is still open in the revision that folds M1, the selection is
put at that pass. No implementation approval is given over them by silence.

## Findings

Finding IDs are this critique's. Plan 019's critique findings F-63 to F-65, which the plan cites, are a different series.

### Cycle 2

**F-19 HIGH cycle 2 pass 1 — No production mount renders the editor while the engine is loading, and the plan builds an owner question and a criterion on that window.**
- **State**: OPEN
- **Location**: OQ-8; AC-2.19; M2 Design constraints, "Engine-ready"; the "Engine not ready" table; M2 "The edit class", the engine-ready member; AC-2.2's second `48eb60a` defect; § Objective, the OQ-8 bullet and "redo after typing an emoji while the engine loads"; AC-2.24 over that member; M1 AN-9 (b) and (c); Testing Strategy, Walks, 019's B-1. Website `48eb60a` `src/components/DiscordContentEditor/Desktop.tsx` and `Mobile.tsx`, the conditional around `<SlateEditor`; `src/utils/markdown/engine.ts` `startEngine`.
- **Description**: AC-2.19 defines the window as "from a page's first render until the engine's wasm resolves, for every editor mounted in it, on every mount", and the table opens "While the engine's wasm loads, a user can type, paste and save." At `48eb60a` the editor has two production mount sites, and each renders its editor branch as `null` while `engine === 'pending'` (§ Assumption Not Checked, four rows). Desktop shows the preview button until the field is focused and the engine has settled; Mobile's sheet holds no editor until then. The engine's state settles once and has no reset, and the editor reads its text once at mount. So an editor is never mounted pending and never sees the engine become ready. AN-6 point 1 and AN-1 point 5 reached the window by mounting `SlateEditor` directly in a test, which production does not do. The analysis's "Per mount" paragraph read where the engine starts and did not read the mounts' condition. Both mount files are outside the scope and AC-2.17 holds them unchanged, so the gate stands for this chain. The state the mounts do admit beside `resolved` is `rejected`: the editor mounts, the engine never parses, and nothing later changes.
- **Impact**: OQ-8 would ask him to choose between user-visible undo behaviours that 0 users can reach through the 2 of 2 mounts. AN-9 (b) and (c) are commissioned to inform that choice. "Redo corrupts the text" is listed as a released defect the plan fixes, and no user can produce it. The settle effect, its history rule and the table's deferrals are M2 work and test surface for an unreachable state.
- **Recommendation**: Re-derive AC-2.19's window at the mounts, cited by path and symbol. Then, for each item in Location, say what is left: which of them the gate makes unreachable and so retires, and what the plan requires in the `rejected` state, which is reachable. Whether the editor should stay correct if it were ever mounted pending is not designed here; if the plan keeps any of it, it says why and for whom, and it is not a question for him. OQ-8 is put to him only if something of it survives the re-derivation. AN-9 (b) and (c) are withdrawn or re-aimed before the analyst spends them.
- **Withdrawn with it**: this critique's F-5 (cycle 1 pass 1) said the window "opens on every cold load of the edit page and lasts as long as the wasm fetch". That was read from `index.tsx`'s use of the engine state and not checked at the mounts. The error was this critic's, and the table F-5 asked for is part of what F-19 now questions.

**F-20 LOW cycle 2 pass 1 — The caret table's undo row has a captured value for seven members only.**
- **State**: OPEN. No revision is requested on it (stop authority; the edit-class property under "### LOW" below). Landing: the revision that folds F-19.
- **Location**: AC-2.6, the row "undo and redo"; M2 "The edit class" ("undo and redo of each member above").
- **Description**: The row's expected value is "the selection `48eb60a`'s history restores on the same sequence". A test at the tip cannot run `48eb60a`, so the value is a literal taken from a base run, and the record holds one for AN-1's seven members at 28 cells. For the undo of every other member no value is captured. For the merge-undo member the base is the defect the plan fixes, so its selection is not a model.
- **Stated limit**: the row binds AN-1's seven members; the caret after the undo or redo of any other member is outside the limb. QA Phase 1 meets this at its re-key and keys the seven. A user who finds the caret misplaced after an undo of another member reports it against AC-2.6.
- **Recommendation**: The row names its domain (the seven, with the capture's path), or the plan names the step that captures the rest.

**F-21 LOW cycle 2 pass 1 — Two sentences state more than their source does.**
- **State**: OPEN. Landing: the revision that folds F-19.
- **Location**: X-7 and OQ-7 ("the leftover is not in the content the editor writes"); AC-2.9, the select-all cells ("each as Discord's box does it").
- **Description**: (1) AN-6 point 5 ran 276 texts and marks the conclusion an inference: the stored message the handoff names was not read, and the local-build reproduction was not done. The plan states it as found. (2) Rulings block 03:55Z says that after select-all then Delete in Discord's box, "the paste after it" is "unmeasured". The cell's first two steps are observed; the paste that follows is the plan's expectation.
- **Impact**: A later reader takes an inference and an expectation as observations. X-7's handoff stays open, so nothing is lost.
- **Recommendation**: Each sentence carries its source's label.

### Resolved in revision 2

Each was verified in the delta at `1bbb25cd`. The arguments are in this document at `435c581`.

F-1 HIGH cycle 1 pass 1 RESOLVED — P-6 quotes the source comment and OQ-2 withdraws "unrecorded"; AN-8 gains the iPhone and iPad keyboard route, read from code and marked so; AC-2.15 states that route's member and its effect for a user. The owner item was disposed by steering (rulings block 03:02Z).
F-2 MEDIUM cycle 1 pass 1 RESOLVED — M2 Design constraints, "Session state", names the carried marker as the one such state; AC-2.1 and AC-2.2 exempt it by name, with AC-2.9 as its criterion.
F-3 MEDIUM cycle 1 pass 1 RESOLVED — AC-2.6 carries a table of 17 member kinds, each with its selection and where `z` lands, or named outside the limb with a reason. Its residue is F-16.
F-4 MEDIUM cycle 1 pass 1 RESOLVED — AC-2.2 cites the 81 pastes at `48eb60a` with their key file (QAF-1) and states the probe's oracle error (QAF-2). Duplicates: QAF-1, QAF-2 in qa/020-slate-editor-rebuild-qa.md
F-5 MEDIUM cycle 1 pass 1 RESOLVED — M2 "Engine not ready" table, seven criteria; AN-6's first read is its enumerator. Its premise is withdrawn at cycle 2 pass 1 (F-19): the window it named is not reachable through the production mounts.
F-6 MEDIUM cycle 1 pass 1 RESOLVED — the surfaces class is the six `Surface` values in the pairs the mounts pass, cited by path and symbol; each criterion states its surface domain; the typed route's domain in partial mode is stated. Duplicates: QAF-4 in qa/020-slate-editor-rebuild-qa.md
F-7 MEDIUM cycle 1 pass 1 RESOLVED — M1 "The prototype, and M1's price" and the changelog's size line; AN-1's members are listed; AN-7's stop is AC-2.11's ceiling and AC-2.10's 16 ms.
F-8 MEDIUM cycle 1 pass 1 RESOLVED — all seven members: AC-2.7 names `nativeEmojiSpans`; AC-2.14 retires AC-5.6's removed-shape limbs; the in-scope enumerators' identity is held (see F-17); the SL-15 walks are listed, with X-13 for the preview's; P-2 reads 39 and 38; P-5 names the mechanism; UAT owns the first run of 019's scripts.
F-9 MEDIUM cycle 1 pass 1 RESOLVED — AC-2.10 counts operations through `editor.apply` and parses through `engine.ts` `parseLossless`, both boundaries that exist at `48eb60a`; line visits are left to the timed limb; the parse-count limb's reason is AN-7's to read.
F-10 MEDIUM cycle 1 pass 1 RESOLVED — AC-2.7 "Human-observable form", walked by UAT (Testing Strategy, Walks).
F-11 LOW cycle 1 pass 1 RESOLVED — all five: AC-2.1's rule is the code reviewer's read; AC-2.20 reads the JSON report (see F-18); AC-2.17 reads an exit status, exercised on a member and a non-member; AC-2.21 drops the server-render clause; M3's observable cites walk K4's read.
F-12 LOW cycle 1 pass 1 RESOLVED — AC-2.14's sentence is marked a description; AC-2.17's props sentence rests on the exit status and the typecheck; AC-2.9's partial-mode line cites P-7 and AN-6.
F-13 LOW cycle 1 pass 1 RESOLVED — § Objective lists every behaviour change with its authority, the escape-caret change marked agent-authored.
F-14 LOW cycle 1 pass 1 RESOLVED — § Value Statement states which edits "without a long pause" covers, and the limit.
F-15 LOW cycle 1 pass 1 RESOLVED — § Carried, "Retired as 019's own wording or record", names the four rows.

### LOW

**The shape of F-2 to F-4, closed as a property (stop authority).** The shape is a limb bound to "every member of the edit class"
with no value stated for some members. Revision 2 remedied it with exemptions by name and with AC-2.6's table. F-16 is a further
member, so the class is stated once here and not sent back.

- **Property.** A limb over the edit class binds exactly the member kinds for which the plan states an expected value. The
  domain is the ten bullets of M2 "The edit class" at `1bbb25cd`. For each bullet, every limb that names the edit class either
  gives the value or names the kind outside the limb with a reason.
- **Verified** for the three limbs that carry per-member values:
  - Fresh load (AC-2.2): the expected value is the loader's output for the resulting text, which exists for every member. One
    exemption, the carried marker, by name.
  - Write (AC-2.5): the expected text is built by the test from its literals, which exists for every member. One stated value,
    a paste at a quote line's start.
  - Caret (AC-2.6): the table. Mapped bullet by bullet: typing to four rows; Backspace and Delete to three; Enter and
    Shift+Enter, the paste, the three select-all and cut kinds, the picker, the off-selection edit and the move to their rows;
    drop and undo outside the limb, each with its reason. A value change from outside (P-8), if AN-6 finds one, is an edit away
    from the selection and takes that row.
- **Residue**, bounded: a Backspace or Delete that removes an emoji element, and one that removes a line break and joins two
  lines. Both are in the class's second bullet and in no row. That is F-16.
- **Who bears the cost.** QA Phase 1's re-key meets the two kinds when it keys AC-2.6. By the table's own rule they are outside
  the limb, so QA keys no caret case for them until a row exists. UAT's walks see them as a user would.
- **Convergence claim, and its domain.** Over the three limbs above and the ten bullets, no further member lacks a value. The
  claim does not cover criteria the M1 fold writes, or a member AN-6 adds to the class.

Resolved in revision 3, each verified in the delta at `13acaa44`. The arguments are in this document at `b3e26ae1`.

F-16 LOW cycle 1 pass 2 RESOLVED — AC-2.6's table gains a row for a Backspace or Delete that removes an emoji element and one for a removed line break. The residue named above is empty.
F-17 LOW cycle 1 pass 2 RESOLVED — M2 "The text classes" drops the edit-with-comparison form; `roundTripInputs.ts` is held by blob identity as AC-2.17 says, and an edit is a scope delta through steering.
F-18 LOW cycle 1 pass 2 RESOLVED — AC-2.20 names the code reviewer's read as the instrument for a case declared expected to fail.

## Questions

1. **Closed.** F-1's owner item was disposed by steering (rulings block 03:02Z): D-7 holds and is not re-put.
2. **Answered** by the plan (M2 Mirrors): a pin change still reddens the frozen spans test and `pnpm test:discord`, as intended.
3. **Carried** into the plan at revision 3 (M1 AN-8, its fourth route), for the M1 fold to settle. As put at pass 2: In our editor a curly quote that arrives as inserted text is the same
   event whether a user typed the code point (AN-8's first route) or an iPhone keyboard substituted it (the fourth). AC-2.15
   can therefore hold only one expected value for both. If AN-8 reads Discord's box as differing between them, for instance
   because its element turns Smart Punctuation off and ours does not, the difference is in the element's attribute and not in
   what the editor does with the character. The fold should say which of the two AC-2.15 then binds.

4. **For the planner, with OQ-9; not a finding.** The value statement says an edit that changes other lines "is held to no slower than 019's released editor plus a quarter". If he accepts a measured figure above that for the four fence members, that sentence changes, and a changed value statement is put to him as its own text.

## Scope Assessment

**M2 as one milestone stays approved**, and the plan now gives the reason this critique gave. M1's size is in the Verdict's
pricing line.

## Risk Assessment

Two hotfix routes that no finding states, both already named by the plan or the record, unchanged from pass 1:
- **The phone input path.** `DiscordContentEditor/Mobile.tsx` mounts the editor. IME composition is residue (RK-4), and X-11's
  carrier is an optional owner phone walk on production after deploy. The limit is stated with its carrier. The share of phone
  users is unread, so it is not raised as a blocker.
- **No production signal for an editor exception.** The plan's Header notes now carry the architect's Problem Area as open and
  outside the scope. The post-deploy observable is one read at one text.

## Review-method lines with no finding

- **Boundary.** Delta-bounded: a revision pass inside the cycle, and the whole delta is readable in the diff. The diff is git's,
  so a section absent from it is unchanged; AC-2.9's table rows are absent from it.
- **Design constraints and "what, not how".** The block names forms (the hook, the unsaved-pass rule, the effect on engine
  state). Each is a required change of the architect's conformance pass and cites the sibling it mirrors, and none is code.
- **Siblings.** Each new form cites its sibling by path and symbol or Discord's box by research item. The AF-4 choice (code state
  stored) is marked as following the current pattern, with the route to him if AN-7 reads it missing the ceiling.
- **Carried criteria.** The text classes carry paths and symbols at `48eb60a`; five were checked here (§ Assumption Not Checked).
- **Observable criteria.** AC-2.10's two counts each name a boundary present at `48eb60a` and a positive control. AC-2.11's
  empty-line growth limb says it may miss and names AN-7's stop as the read before code.
- **Reading Order.** The implementer row and the owed re-verdicts table moved with the revision; both route to current text.
- **Decisions Register.** D-7's consequence cell gained the keyboard route, attributed to steering's disposition. No other row
  moved.
- **Release target.** Not touched by the delta.
- **Unchanged from pass 1**, and outside the delta: rollbacks, the entry sweep, the fired handoffs, the sizing totals, the
  version line. No milestone is marked `PREMISE-STALE`.

## Process record

- **Pass 1's record** (helper scratch files, the three helpers, evidence placement, seam order) is in this document at
  `435c581`. The sixteen unattributed files in `/tmp/claude-1000/` named there were left in place and are not this session's.
- **Pass 2.** No helper was spawned. Nothing was built or run in the website tree; it was read at `origin/master` by `git`.
  The saved diff is in this session's scratchpad and is removed at the seam.
- **Seam order.** The architect's delta pass on revision 2 was committed (`56ee1c72`) while this pass ran. Its commit subject
  was seen in `git log`; the document was not read before this critique's commit.
- **Record check.** `node tools/check-repo.js` during this pass: PASS, 256 baselined, with the index-stale warning.
