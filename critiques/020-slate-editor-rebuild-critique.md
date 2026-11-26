---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Open
Status-Detail: "Cycle 1 pass 1 on plan revision 1: REQUEST REVISION. 15 findings open (1 HIGH, 9 MEDIUM, 5 LOW). M2's size as one milestone is approved. OQ-3 to OQ-7 are open and ride M1. One owner-needing item is with steering (F-1)."
Artifact-Revision: 1 — read whole at 37b92171; 05569a14 adds a Resumption State section and nothing else
Reviewed-At: "37b92171 — repos=agent-output; website read at 48eb60a (origin/master)"
Verdict: REQUEST REVISION
---

# Critique — Plan 020, the editor rebuild

**Artifact**: `planning/020-slate-editor-rebuild.md`, revision 1 (`37b92171`), read whole. The record's tip `05569a14` adds one
section to it, "Resumption State" (`git diff --numstat 37b92171 05569a14`: 39 added, 0 removed, one hunk after the changelog).
That section's body was not read before this write (seam order). **Analysis**: none yet; M1 commissions it. **Roadmap**:
`roadmap/` holds only `.gitkeep`, so alignment is judged against the rulings file and the architecture record.
**Date**: 2026-11-26.

**Read for this pass.** `steering/020-brief-critic.md`, `steering/020-brief-common.md` and `steering/020-rulings.md`, whole.
`research/closed/slate-editor-design-2026-11-25.md` and `planning/closed/slate-editor-rebuild-sizing-2026-11-25.md`, whole.
`planning/closed/019-slate-formatting-discord-engine.md`: M6 whole, AC-3.2, AC-3.3, AC-5.1 to AC-5.8, M7, the rows D-4, D-13,
D-21, D-25, D-28 and D-33, the Planner batch's preface and seven of its rows. `architecture/website.md` A-11 and A-12, and the
two Problem Area rows of `architecture/system-architecture.md` by search. Six open handoffs whole (612ecc22, c9255485, ffab0db5,
e11d87d1, 5b19c3e4, b8d8f875). `steering/selection-ledger/2026-11-26.md` whole. Website at `origin/master` `48eb60a`, by
`git show`: `src/@types/slate.d.ts`, `SlateEditor/utils/onKeyDown.ts` and `SlateEditor/index.tsx` whole, two regions of
`withNormalizeNode.ts`, the head of `discordOracle.ts`, and the installed `slate` and `slate-react` 0.123.0 for the soft-break
path.

## Changelog

| Date | Handoff | Request | Summary |
|---|---|---|---|
| 2026-11-26T02:55 | steering-020 (brief `steering/020-brief-critic.md`) | cycle 1 pass 1: plan revision 1, whole-document read | First pass of the cycle, so the whole plan was read at `37b92171`. New findings: F-1 to F-15 (1 HIGH, 9 MEDIUM, 5 LOW), all OPEN. Verdict REQUEST REVISION. M2's size as one milestone is approved. F-1 carries an owner-needing item, sent to steering. Five open questions (OQ-3 to OQ-7) are listed; each rides an M1 step. At the seam, F-4 and F-6 were marked as duplicates of QA Phase 1's QAF-1, QAF-2 and QAF-4. |
| 2026-11-26T03:04 | steering-020 (message after the clear) | resume, no pass | Resumed after a `/clear` from this document's Resumption State at `9725fccd`. The cache-warm wake is armed again. Re-read: the session-start reads, this document, the plan's Decisions Register and the rulings file whole. Rulings block 03:02Z read: F-1's owner item is disposed by steering (D-7 holds and is not re-put; AN-8 takes the keyboard route's readable limbs), so Question 1 no longer waits on him; F-1's plan-text limbs stay OPEN until revision 2 is read. No claim in this document was re-verified. The plan's working tree shows revision 2 in progress and uncommitted (`git diff --numstat`: 94 added, 70 removed); only its Decisions Register was read, and nothing is judged from it. Record check: PASS, 256 baselined. |

## Verdict

**REQUEST REVISION — cycle 1 pass 1.**

- **Pricing.** M2 is sized to the ask: the rebuild he chose (D-1), 019's editor criteria run again, and the items of the fired
  handoffs the scoping determination placed in scope. One thing is not priced. M1 has grown from the four questions D-1's
  question text names to eight, two of which need a mounted prototype of the passes (F-7). The paste population the widened
  limbs take in (F-4) was read by QA Phase 1 while this pass ran, and by its reading adds no work to M2.
- **M2 as one milestone: approved** (§ Scope Assessment). This approval does not wait on any finding.
- **What the revision is asked for.** F-1 first: a premise put to him was wrong, and M1's AN-8 does not read the route his own
  code names. Then F-2 to F-10, which are criteria that contradict each other, name a class that does not match the code, or
  bind something unread. F-1, F-5 and F-7 change what M1 is commissioned to read, so they land before the analyst starts.
- **Ladder.** Pass 1 of the cycle. The stop authority has not fired: no finding repeats a shape an earlier revision folded. F-2,
  F-3 and F-4 are three members of one shape, stated once above F-2 so the revision closes it over its class.
- **Routes to the owner.** One item, through steering: F-1's corrected premise on the curly-quote question.

## Value Statement Assessment

Present, in user-story form. The "so that" is checkable: "a long message is as safe to edit as a short one" is AC-2.4 and AC-2.5
across the sized class, and "shows what I wrote whichever way it arrived" is AC-2.1 and AC-2.2. It serves D-1, whose option text
is quoted beside it. M2 delivers it; nothing is deferred to a later phase. No roadmap document exists to check an epic or a Master
Product Objective against. One limb is wider than the criteria behind it (F-14).

## Assumption Not Checked

This pass assumes that Discord's message box is built as research P1-2 to P1-9 describe it at build 679963, and does not test
it. The served client was not fetched or read here, and the Objective, AC-2.6's caret rule and AC-2.10's "that is the mutant"
all rest on the research's reading. If it is false, M1's own reads of the client (AN-1's history wrapper, AN-8's module read)
would find a pass, a wrapper or a rewrite the research does not list, or module predicates that no longer match. The analyst
owns closing it, at M1.

Premises run in this pass, each with its command and figure:

| Premise | Command | Figure |
|---|---|---|
| Files importing Slate (P-2) | `git -C website grep -l "from 'slate" origin/master -- .` to a file; `wc -l <`; `grep -c src/components/SlateEditor/` | 39 files, 38 under the directory; the one outside is `src/@types/slate.d.ts` |
| The paste differential AC-2.2 cites | `head -c 1500 verification/019/impl/m6-fix5-tip-40947a6/compare-paste-a7ad3f2-vs-40947a6.out.txt` | 15,966 pastes; at `40947a6`: 81 fresh-load, 2,658 text and 2,661 caret disagreements |
| Is `carried` set by the loader | `git -C website grep -c carried origin/master -- src/components/SlateEditor/utils/getInitialValue.ts` | no match, exit 1 |
| Version field | `git -C website show origin/master:package.json \| grep -c '"version"'` | 0 |
| The nine mounted test files | `git -C website ls-tree -r --name-only origin/master -- src/components/SlateEditor \| grep -c '/SlateEditor\.[^/]*\.test\.tsx$'` | 9 |
| D-1 to D-5's quoted words | `grep -cF` of each quoted string over the ledger day file and the two rulings files | each found, 1 or 2 |
| The plan's later commit | `git diff --numstat 37b92171 05569a14 -- planning/020-slate-editor-rebuild.md` | 39 added, 0 removed |

## Unresolved Open Questions

The plan has five open questions not marked resolved or closed: OQ-3 (the colouring's run, AN-4), OQ-4 (undo, AN-1), OQ-5 (the
Slate version, AN-2), OQ-6 (select-all then Delete over a quote line, AN-6) and OQ-7 (the type-back leftover, AN-6). Each is
bound to an M1 step, and M1 is required before implementation approval. This pass requests a revision, so the selection
"approve with these unresolved, or have the planner address them first" is not put now. It is owed at the approving pass. No
approval is given over them by silence.

## Findings

Finding IDs are this critique's. Plan 019's critique findings F-63 to F-65, which the plan cites, are a different series.

### HIGH

**F-1 HIGH cycle 1 pass 1 — The reason for the quote repair is in the source, and the plan and the question put to him say it is unrecorded.**
- **State**: OPEN
- **Location**: plan § Assumptions and open questions, P-6 and OQ-2; D-7; M1 AN-8; AC-2.15. Website `48eb60a`
  `src/components/SlateEditor/utils/withNormalizeNode.ts`, the comment above `BAD_APOSTROPHE_CODEPOINTS`.
- **Description**: P-6 says the repair's "origin is older than the history". OQ-2 says "Why the repair exists stays unrecorded:
  he gave no reason." The question he answered asked "If you know why the straightening exists, say so in a note" (ledger
  2026-11-26, block 02:31Z, question 2). The source records it. The line above `BAD_APOSTROPHE_CODEPOINTS` is a comment holding
  a Stack Overflow link whose title is "ios 11 safari html disable smart punctuation" (`git log -S` places the comment at
  `fae733f`). So the repair undoes the iOS keyboard's Smart Punctuation, which replaces a typed `'` or `"` with a curly quote
  before the editor sees it. No record document carries this: a search for `ios`, `safari` and `smart punctuation` over the
  plan, the rulings file, the ledger block, handoff c9255485 and steering's refutation report finds nothing.
  AN-8 reads three routes in the desktop test-account browser: a typed code point, a paste, and a load. The route the repair
  serves, a straight quote typed on a keyboard that substitutes a curly one, is not among them, and nothing on this box produces
  it in Discord's box.
- **Impact**: If AN-8 reads Discord's box keeping every character, AC-2.15 removes the repair on the typed route. On iOS with
  Smart Punctuation at its default (on), every `'` and `"` a user types into the Hooks editor is then saved curly: all of the
  typed straight quotes on that platform. The share of Hooks users on iOS was not read. His answer was given without the reason
  his own code states.
- **Recommendation**: D-7 is not re-raised. Its own reopening class covers a route AN-8 cannot read, and this is one.
  1. P-6 and OQ-2 quote the comment and drop "unrecorded".
  2. AN-8 names the keyboard-substitution route and says how Discord's box is read on it: from the served client's code alone,
     marked "read from code, not run", or as a route that cannot be read, which returns to him under D-7.
  3. AC-2.15 states that route's member and what it means for a user in one sentence.
  4. The corrected premise goes to him through steering, beside his selection. Sent with this pass.

### MEDIUM

**One shape, three members (F-2, F-3, F-4).** Plan 019 bound its fresh-load, write and caret limbs to a listed keystroke class.
Revision 1 widens them to "every member of the edit class". The members the widening adds were not checked at `48eb60a`, and
for some of them the limb is false today or has no expected value. The remedy is the property per limb: which members of the
edit class it holds for, read at the base, and which are exempt or residue, each named with its reason. Patching the three
members below one by one leaves the shape in place.

**F-2 MEDIUM cycle 1 pass 1 — The fresh-load equality over "every stored line attribute" contradicts the carried quote marker.**
- **State**: OPEN
- **Location**: AC-2.1, AC-2.2, AC-2.9. Website `48eb60a` `src/@types/slate.d.ts` `CustomElement.carried`;
  `withNormalizeNode.ts` `splitCarrying` and `resolveCarried`.
- **Description**: AC-2.1 and AC-2.2 compare "every stored line attribute", and AC-2.2 adds "every attribute the line shape keeps
  is compared, or the shape drops it". AC-2.9 defines a state the text does not determine: "A marker is carried from the split
  until the line's text next changes. A loaded or hand-typed `> ` is not carried." At `48eb60a` that state is a stored line
  attribute, `carried`, set by `splitCarrying` on `insertBreak` and `insertSoftBreak` and never by the loader. So after the Enter
  member on a `> ` line, the new line differs from a fresh load of the resulting text by AC-2.9's own definition. 019's
  fresh-load limb listed the attributes it compared (type, quote prefix, fence state, emoji elements), and `carried` was not one.
- **Impact**: The two criteria cannot both hold as written, so QA Phase 1 cannot key AC-2.2's Enter members. "Or the shape drops
  it" pushes the carried state out of the line, where AC-2.2 no longer sees it and where undo (AN-1) may not restore it. That
  is a design consequence decided by a parenthesis.
- **Recommendation**: Say whether the model holds session state the text does not determine, list it (the carried marker is the
  one member at `48eb60a`), and say how AC-2.1 and AC-2.2 treat it: exempt by name with AC-2.9 as its criterion, or compared
  against a stated expected value.

**F-3 MEDIUM cycle 1 pass 1 — The caret limb is false for members of the class it is widened to, and has no expected value outside six kinds.**
- **State**: OPEN
- **Location**: AC-2.6; § M2, "The edit class".
- **Description**: AC-2.6 says "After every member of the edit class the selection is collapsed (a select-all member excepted
  until its next key), and a `z` typed next lands where a user expects." Two listed member kinds break the first clause by
  Slate's own behaviour. "An edit away from the selection (selection null…)" has no selection to be collapsed. "Undo … of each
  member" restores the selection its batch started from, which is a range after a select-all paste or a cut. For the second
  clause the plan writes an expected position for six kinds (fence, backtick and `\` keystrokes; making and unmaking a quote; an
  emoji made by the passes; the escape Delete; a caret inside an emoji). Typing, Backspace, Enter, paste, cut, drop, the picker,
  the move and undo have none. 019's limb gave a hand-written text for every member it bound.
- **Impact**: The limb cannot be failed outside the six kinds and is false on two it names. 019's paste differential reports
  2,661 caret disagreements of 15,966; QA's QAF-2 reads them as the probe's oracle, which is one more missing expected
  position: where the caret lands after a paste at a quote line's start (F-4).
- **Recommendation**: The limb's domain is the members it gives a position for. Each further member kind gets a row (the kind,
  where `z` lands, the selection's state), or is named outside the limb with its reason. A criterion that selects an outcome
  from a finite set of states carries its table.

**F-4 MEDIUM cycle 1 pass 1 — The paste members cite a superseded count, and 019's paste probe reports about 2,660 text and caret disagreements. Duplicates: QAF-1, QAF-2 in qa/020-slate-editor-rebuild-qa.md**
- **State**: OPEN
- **Location**: AC-2.2 ("code review's 15,966-paste differential of 019, whose 246 shared fresh-load failures become members");
  AC-2.5 and AC-2.6 through the edit class's paste member.
- **Description**: The capture `verification/019/impl/m6-fix5-tip-40947a6/compare-paste-a7ad3f2-vs-40947a6.out.txt` reads, for
  15,966 pastes: at `a7ad3f2` 85 fresh-load, 2,658 text and 2,661 caret disagreements; at `40947a6` 81, 2,658 and 2,661. So
  the 246 is the figure at Fix Round 3's trees. The same capture holds the text and caret disagreements, 16.6% and 16.7% of
  the pastes, shared by both trees. 019 left them outside its limbs (AC-6.9 Residue: "a paste other than the listed members:
  into a non-empty editor"), and 019's record holds no cause for them (research G-4: "Not probed by the chain"). AC-2.5 and
  AC-2.6 now bind "a paste … into an empty and a non-empty editor".
  Read at the seam, after this pass's first commit: QA Phase 1 re-ran the probe at `48eb60a`. Its QAF-1 gives 81 fresh-load
  failures there, with their keys. Its QAF-2 reads the text and caret counts as the probe's own oracle, which places a paste
  before a quote line's hidden marker. The figures match this pass's read. QAF-2's cause was not re-derived here.
- **Impact**: As QA states it. If QAF-2 holds, the 2,660 add no work to M2, and the citation as written sends a reader to a
  wrong oracle.
- **Recommendation**: The fold takes QAF-1 and QAF-2. Nothing further is owed to this finding, and no M1 read is needed for it.

**F-5 MEDIUM cycle 1 pass 1 — The engine-not-ready state is scoped to AC-2.19, and every other criterion is a function of it.**
- **State**: OPEN
- **Location**: AC-2.19; AC-2.3, AC-2.4, AC-2.5, AC-2.7, AC-2.8; M1 AN-6. Website `48eb60a` `SlateEditor/index.tsx`
  (`getInitialValue` at mount, `useMarkdown`, `useEngineState`).
- **Description**: AC-2.19 accepts "the engine's wasm is loading" as an input and binds one property to it: the lines equal a
  fresh load once the engine is ready. The same state is an input of the round trip, the no-error limb, the write, the emoji
  rule and the code-state rule, and none of them says what holds while the wasm loads. Under the rebuild the passes ask the
  engine for emoji (D-6), and for code state too if AN-3 takes the engine's reading. So the window in which a user can type
  before the engine is ready reaches structure, where today it reaches emoji and colouring. 019 held this as three LOW test
  gaps (its Fix Round 5 Outstanding 5).
- **Impact**: A keystroke, a paste or a save in that window is bound by no criterion, so lost text or a throw there passes every
  gate. The window opens on every cold load of the edit page and lasts as long as the wasm fetch.
- **Recommendation**: AN-6's first read is the enumerator. The plan states, for each of AC-2.3, AC-2.4, AC-2.5, AC-2.7 and
  AC-2.8, whether it holds unchanged in the not-ready state or is deferred to AC-2.19's settle.

**F-6 MEDIUM cycle 1 pass 1 — The surfaces class does not match the type it enumerates. Duplicates: QAF-4 in qa/020-slate-editor-rebuild-qa.md**
- **State**: OPEN. The first paragraph is QAF-4's finding. The two further gaps below it are this critique's alone.
- **Location**: § M2, "The text classes", **surfaces**; AC-2.1, AC-2.2, AC-2.5, AC-2.6, AC-2.7, AC-2.8, AC-2.10. Website
  `48eb60a` `src/utils/markdown/engine.ts` `Surface` (`keyof typeof SURFACE_MASKS`); `SlateEditor/index.tsx` `Props`.
- **Description**: The plan lists "full mode on `content`, `embedDescription`, `fieldValue` and `v2Text`; partial mode on
  `title` and `fieldName`". `Surface` has six members: `content`, `embedDescription`, `fieldValue`, `embedTitle`,
  `embedTitleWithUrl` and `v2Text`. `title` and `fieldName` are not members, and `embedTitleWithUrl` is not in the plan's list.
  At the mounts (`git grep -n "surface=" origin/master -- src`), `EmbedTitle.tsx` and the name editor in `EmbedField.tsx` both
  pass `'embedTitleWithUrl'` or `'embedTitle'` by whether the embed has a URL, with `partialMarkdown`. So the pairs are six:
  four full, and two partial masks each reached from two product fields.
  Two further gaps on the same dimension. AC-2.2, AC-2.5, AC-2.6, AC-2.8 and AC-2.10's count limb name text classes and no
  surface. And AC-2.1 quantifies a typed route over "every text T in the corpus class, on every surface", while partial mode
  refuses Enter, so a T holding a line break cannot be typed there.
- **Impact**: Every "on every surface" criterion is enumerated from a list in which two of six names are not values the prop
  takes. The url-variant mask is the one 019's QAF-24 found to move emoji spans, and it is absent from the class.
- **Recommendation**: Enumerate the class from `Surface` and from the mounts' (surface, `partialMarkdown`) pairs, cited by path
  and symbol. Give each criterion its surface domain. State the typed route's domain in partial mode.

**F-7 MEDIUM cycle 1 pass 1 — M1 is not priced, and AN-7's stop is looser than the ceiling it guards.**
- **State**: OPEN
- **Location**: M1 AN-1 and AN-7; RK-2; AC-2.11 "Ceiling"; the changelog's size line.
- **Description**: D-1's question text calls the investigation "a short investigation first (undo, the Slate version, two design
  points)", and the sizing lists four questions. M1 has eight and an optional owner step. Two need more than a read. AN-1 asks
  its undo question "for every edit in AC-2.2's class at N of 5 and 200 lines" "with passes after each change". The passes do
  not exist at `48eb60a`, so this is a mounted prototype of them driven over the whole edit class. AN-7 asks for "a mounted
  pass prototype in the export". The plan does not say what the prototype must implement or what becomes of it. The changelog
  prices all of this as "plus one analysis milestone".
  Second limb. AN-7 sends its figures to steering "if it is several times `48eb60a`'s figure". RK-2 says "A miss goes to him
  through steering before code", against AC-2.11's ceiling, which is the base median plus a quarter. Between 1.25 times and
  "several times", a known miss of the ceiling goes into code.
- **Impact**: M1 may be the size of a first build of the passes, with no review, and nothing says so. A cost regression between
  1.25 and "several" times the base reaches him only at hand-off, after M2 is written.
- **Recommendation**: Price M1 in the size line: what the prototype covers and its fate. Or state AN-1's class as the members the
  undo question needs, listed, if that is smaller than AC-2.2's. Give AN-7's stop the number AC-2.11 uses, or the reason for a
  different one.

**F-8 MEDIUM cycle 1 pass 1 — Carried criteria and their enumerators reach the critic by name, not re-derived at `48eb60a`.**
- **State**: OPEN
- **Location**: § M2, "The text classes" ("carried from 019 and re-derived at `48eb60a` by QA Phase 1"); AC-2.7; AC-2.14; P-2;
  P-5; § Testing Strategy, Walks.
- **Description**: The planner's contract re-derives a carried criterion before the plan reaches the critic. Revision 1 hands
  that to QA Phase 1. Members found in this pass:
  1. AC-2.7 names `discordOracle.ts` `nativeSurfaceParse` as "the helper's emoji spans". At `48eb60a` that function returns the
     parse. The spans come from `nativeEmojiSpans` in the same file, which one editor test already calls
     (`withNormalizeNode.emoji-set-equals-the-engines.test.tsx`). No file under `src/components/SlateEditor/` calls
     `nativeSurfaceParse` (`git -C website grep -c nativeSurfaceParse origin/master -- src`, re-run here: three files, all
     under `src/utils/markdown/__tests__/`).
  2. AC-2.14 carries 019's AC-5.1 to AC-5.8 and re-derives AC-5.2 and AC-5.7. AC-5.6's text also names what the rebuild
     removes: "A `codeBlock` element between two lines ends the unit", and context from "`ancestor.lang`, `startCodeBlock`".
  3. The 272 corpus and the generator live under `src/utils/markdown/__tests__/helpers/` (`discordInputs.ts` `CORPUS`,
     `markdownGenerator.ts`), out of scope and so fixed. The seed (`GENERATOR_SEED`), the 1,662-line probe (`probeLines`), the
     block-layer seeds (`blockLayerTexts`) and the knob (`MOUNTED_GENERATOR_COUNT`) live in
     `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts`, which M2 may edit and AC-2.17 does not pin. The
     classes that judge M2 can be changed by M2.
  4. "019's SL-15 walk list" is cited and not listed. 019 never folded it (its D-33), and 019's text numbers B-10 its seventh
     member and B-11 its eighth, so it holds walks of the preview, which X-1 excludes, beside the editor's.
  5. P-2 counts "40 files, 39 under `src/components/SlateEditor/`". The count is 39 and 38 (§ Assumption Not Checked). The
     planner's capture has 40 non-empty lines, 38 of them under the directory. P-2's conclusion holds.
  6. P-5 says Shift+Enter "reaches the same `split_node` as Enter and carries a quote marker as Enter does". At `48eb60a` the
     `apply` override strips `quotePrefix` from a `split_node`, and the carry is `splitCarrying`, wrapped on both `insertBreak`
     and `insertSoftBreak`. P-5's outcome holds; its mechanism is the one A-11's consequence names.
  7. 019's walk scripts exist at the paths the plan cites (`verification/020/critic/open-handoffs-vs-plan.md`, task 2). No
     stage has run them against `48eb60a`.
- **Impact**: Every downstream reader pays for a stale citation on each read. Member 3 is the one that can change a verdict.
- **Recommendation**: Re-derive in the plan. Each carried criterion and enumerator names its path and symbol at `48eb60a`, and
  what of it the new line shape retires. The in-scope enumerators get their identity stated, as AC-2.17 does for the two
  helpers. As a standing budget for later revisions: a citation of the form "019's X" carries X's path at `48eb60a` beside it.

**F-9 MEDIUM cycle 1 pass 1 — AC-2.10's count is in a unit the plan does not define, and departs from the model without its reason.**
- **State**: OPEN
- **Location**: AC-2.10 "Count"; AC-2.11 "Work per line"; M1 AN-3; research P1-4 and Appendix A.
- **Description**: The limb equates "the number of lines the passes re-decide, and the number of engine parses they run" across
  sizes, observed at boundaries "the implementer names". Its mutant is "passes re-decide every line on every change (Discord's
  own passes walk every line, research P1-4; that is the mutant, not the target)". An engine parse has a boundary today, the
  adapter. "Re-decide" has neither a boundary nor a definition. Research P1-4's code-state pass walks every line and writes only
  where the state changed: under one reading that walk is N re-decisions and fails, under another it is none. AN-3's engine
  option, one parse of the document compared line by line, meets the same question. The plan departs from the model D-1 names
  and says so, without the reason the mirror rule asks for. That reason would be a measurement that a full walk misses the
  16 ms limb at 2,048 lines; research Appendix A reads 2.7 and 3.8 ms a keystroke for its walk at 1,000 lines, headless.
- **Impact**: The party under test defines the unit that passes or fails it. The definition decides between a plain walk and
  per-line bookkeeping, and per-line bookkeeping beside a loader is where 019's fresh-load class came from.
- **Recommendation**: Define "re-decide" by its effect before code. Give the deviation its reason, with AN-7's reading of a full
  walk beside it. Or state the count limb over units that have a boundary today and leave line visits to the timed limb.

**F-10 MEDIUM cycle 1 pass 1 — The one behaviour change he selected has no human-observable form and no walk.**
- **State**: OPEN
- **Location**: AC-2.7; § Testing Strategy, Walks; Reading Order, `uat` row.
- **Description**: D-2 and D-6 change what the editor shows, and the divergence they accept is one a person can watch: "the
  editor shows an emoji the preview shows as code text". AC-2.7 states it as a control in the suite and nowhere as an
  observation. The walks are 019's B-4, B-9, B-10, B-11, SL-15's list, the Shift+Enter column and UAT-1's cell. The Reading
  Order sends UAT to "each criterion's human-observable form", and AC-2.7 has none. Discord's own box on this case is unseen
  (X-8), so a look at ours is the only observation of it before release.
- **Impact**: UAT judges the release without looking at the change he chose.
- **Recommendation**: One statement of AC-2.7 names the observation and where it is walked.

### LOW

**F-11 LOW cycle 1 pass 1 — Five criteria name an instrument that cannot observe what they state.**
- **State**: OPEN
- **Location**: AC-2.1, AC-2.20, AC-2.17, AC-2.21; M3 "Post-deploy observable".
- **Description**:
  1. AC-2.1, "No module outside the passes sets a structure attribute": a negative over source. The equality beside it catches
     only a setter whose result differs, and the Test Conventions bar a source-text assertion.
  2. AC-2.20, "No base-red hold-out list (`BASE_RED`, `holdsEmoji`)": a search by name. Neither name matches anything in `src`
     at `48eb60a` (`git -C website grep -c "BASE_RED\|holdsEmoji" origin/master -- src`, re-run here: no match, exit 1), so
     the predicate has never been seen to match, and a list under another name passes it.
  3. AC-2.17 reads `git diff --name-only` as a listing. An absence read from a listing sits inside the output filter. Its
     blob-identity limb already takes the sound form.
  4. AC-2.21, `next build` exits 0 "with the editor rendered on the server": the editor's page is a client page under a dynamic
     segment (`src/app/message/m/[id]/edit/page.tsx`), which a build compiles and does not render.
  5. The post-deploy observable's instrument is to be "read once before registration". A post-deploy instrument is cited with a
     read already made. 019's AC-6.9 quotes QA's walk K4 (record `5a9af9be`) reading this error class as a page error in Chrome.
- **Impact**: Each can pass with its property false.
- **Recommendation**: Name the instrument that sees the property (the code reviewer's read for 1; an effect for 2; an exit
  status or a count git computes for 3; what renders the editor on the server for 4; K4, if it is the same instrument, for 5),
  or drop the clause.

**F-12 LOW cycle 1 pass 1 — Three "unchanged" or "outside" statements cite no row that covers them.**
- **State**: OPEN
- **Location**: AC-2.14, AC-2.17, AC-2.9; § Exclusions.
- **Description**: AC-2.14 says "The colouring's pure functions are unchanged" and cites X-1. X-1 covers `src/utils/markdown/**`;
  the functions (`styleUnit`, `parseUnit`, `scanHighlight`) are in `src/components/SlateEditor/utils/`, in scope, and nothing
  holds them unchanged. AC-2.17's "The props type of `index.tsx`'s default export is unchanged" draws the record check's
  out-of-scope warning on that criterion. AC-2.9's "Partial mode is outside the table" cites nothing.
- **Impact**: A reader cannot tell a requirement from a description.
- **Recommendation**: Each cites a row with its reason and carrier, takes an instrument if it is a requirement, or is reworded as
  a description.

**F-13 LOW cycle 1 pass 1 — The Objective's list of behaviour changes omits one the plan makes.**
- **State**: OPEN
- **Location**: § Objective ("Behaviour is kept as 019 released it … except"); AC-2.6, the escape Delete member.
- **Description**: The Objective keeps 019's behaviour except under D-2, D-3 and "the fired handoffs and UAT-1". AC-2.6 moves the
  caret after Delete removes a `\` that escapes an emoji, and calls it "a behaviour change this plan makes". Its source is a 019
  batch row, a stated limit there, and not a fired handoff. The re-derivation gate lists it; the Objective does not.
- **Impact**: The Objective understates what ships.
- **Recommendation**: The Objective lists every behaviour change with its authority. For this one, say that it is the planner's
  choice inside the agreed scope, marked agent-authored.

**F-14 LOW cycle 1 pass 1 — The value statement's "long pause" limb is wider than the criteria behind it.**
- **State**: OPEN
- **Location**: § Value Statement; RK-2; AC-2.10, AC-2.11.
- **Description**: The statement promises edits "without … a long pause". AC-2.10 holds 16 ms for a keystroke that changes no
  other line. For one that does, AC-2.11 holds the base's median plus a quarter, and RK-2 says the worst keystroke "stays
  expensive" in any Slate design.
- **Impact**: The plan can pass every criterion with a pause the statement appears to rule out.
- **Recommendation**: The statement says which edits the limb covers, or the limit is stated beside it.

**F-15 LOW cycle 1 pass 1 — Four of 019's batch rows are in no group.**
- **State**: OPEN
- **Location**: § Carried from the sizing and plan 019 (F-65: "Every row whose disposition records no discharge, or a partial
  one, is dispositioned below by group").
- **Description**: A helper read all 124 rows of 019's batch against groups E, R and P
  (`verification/020/critic/019-batch-vs-020-groups.md`). Four rows whose cells name an act still owed are in no group and not
  in the X-5 handoff: F-39 (SL-13), the `jumboable` wording of AC-6.5's reader list, the second M6 fix round's hand-off
  figures, and F-55 SL-28 limbs (3) and (4). F-39's cell was read in this pass; the other three rest on the helper's quoted
  words. All four are wording on 019's closed text, or a record 019's fix rounds already made.
- **Impact**: Nothing is lost, but F-65's sentence is not true as written.
- **Recommendation**: One line retires the four with the reason.

## Questions

1. **For the owner, through steering (F-1).** His answer to the curly-quote question was given without the reason his code
   records. D-7's words, "In all cases, do what Discord does, if able", do not settle the iOS keyboard route, because Discord's
   box cannot be read on that route from this box. Steering holds the item.
2. **For the planner.** AC-2.7's expected spans are now a live call where 019 froze them. That is a marked deviation with a
   reason, and 019's D-21 is history here, so it is not a finding. Does the plan intend
   `discordEmojiSpans.frozen-literals.test.ts` (P-4) to be the one place a pin change still reddens for emoji?

## Scope Assessment

**M2 as one milestone is approved.** No tree that holds both structure designs can meet AC-2.1 or AC-2.2, so a gate's verdict
on a part of M2 would be a verdict on a tree that fails the carried criteria. The fired-handoff items live in files M2 rewrites:
the repair is in `withNormalizeNode.ts` `handleElement`, and the lint errors are in `index.tsx`. The plan's own sentence gives
a different reason, that splitting "would ship two structure designs at once". Nothing ships before M3, so that sentence is
worth correcting, but the conclusion stands. What the size costs is one code-review unit over the whole layer. The plan's answer
to 019 M6's four rejected rounds is the class-recurrence stop, and it is in the milestone.

## Risk Assessment

Two hotfix routes that no finding states, both already named by the plan or the record:
- **The phone input path.** `DiscordContentEditor/Mobile.tsx` mounts the editor. IME composition is residue (RK-4), and X-11's
  carrier is an optional owner phone walk on production after deploy. For a chain that rewrites every input path, the first
  phone exposure is production. The limit is stated with its carrier, so it is not a finding. The share of phone users is
  unread, so it is not raised as a blocker.
- **No production signal for an editor exception.** The research names it, and the architecture record gained a Problem Area
  for it during this pass (`system-architecture.md` changelog, 2026-11-26T02:40). The post-deploy observable is one read at one
  text.

## Review-method lines with no finding

- **Release target against the scoping.** Target-Release and block 02:15Z's end step both name website `master` to production.
- **Reading Order.** Present; five rows; every heading it names resolves to a current section.
- **Decisions Register.** D-1 to D-5's quoted words are in the ledger and the rulings files. D-6 and D-7 match the 2026-11-26
  ledger block, read whole.
- **Scope constraint.** Dated, with reason and voiding event, and reading is stated in scope.
- **Rollbacks.** M1 has none. M2's is the implementer's. M3's is devops's on his approval. `release-move.js` moves a ref only
  by fast-forward, so the range revert meets no merge commit.
- **Entry sweep.** 42 open handoffs; 23 named in the plan. The 19 unnamed triggers were read. None fires on this chain except
  `architect-obligations-carried-from-the-inbox-2026-11-25` ("the architect's next commission"), which is the architect's and
  was acted on in its conformance pass.
- **Fired handoffs.** The table's nine rows are the scoping block's nine.
- **Sizing totals.** 62 files, 19 production files of 1,558 lines, 43 under `__tests__`, nine mounted test files: matched.
- **AC-2.9's table against 019's AC-6.7.** The four rows stand; the second now names a `>>>` block's opening line, as 019's
  SL-16 (3) read it. The Enter column gains Shift+Enter. The Backspace column is new, from SL-16 (1) and AC-6.9's unmaking
  member. No other cell moved.
- **Live against frozen spans.** A marked deviation with its reason; no finding (Question 2).
- **Version.** `package.json` has no `version` field, and the plan writes no version milestone.
- **Not applicable.** A write matrix, a multi-repo contract, stop members on a raised unit count. No milestone is marked
  `PREMISE-STALE`.

## Resumption State

Checkpointed 2026-11-26T03:02Z by `critic-hooks-020` at steering-020's ask, at a seam. Nothing of this session's is uncommitted,
no process is running, and the cache-warm wake is deleted at this checkpoint.

- **Done.** Cycle 1 pass 1 on plan 020 revision 1 (`37b92171`), read whole: REQUEST REVISION, F-1 to F-15 open. Committed at
  `d9d758f`, with the seam update at `632ba29`. M2's size as one milestone is approved.
- **Sent.** To `planner-hooks-020`: this document and `632ba29`. To `steering-020`: F-1's owner-needing item. Steering's reply
  says it holds the item in rulings block 03:01Z (record `ea1ecfa`); that block was not read here. No question of this session's
  awaits an answer.
- **Next.** The planner's revision 2, which folds this critique with the architect's AF-1 to AF-6 and QA Phase 1's QAF-1 to
  QAF-8. That is cycle 1 pass 2.
  - Depth: delta-bounded, as `git diff 37b92171..<revision 2> -- planning/020-slate-editor-rebuild.md`. The range includes the
    Resumption State the plan gained at `05569a14`. Read the plan whole only if the delta reshapes a milestone or the boundary
    cannot be verified.
  - Read first: the rulings file from block 03:01Z on, for his answer on F-1, before judging AN-8 or AC-2.15. Then the
    architect's findings document whole; it was read in this pass only as the plan's Resumption State lists it.
  - Per finding: verify each of F-1 to F-15 in the plan's text and collapse the landed ones to disposition lines. Diff AC-2.9's
    table. Check any new member list or surface list against website `48eb60a`, by an instrument the planner did not write.
  - F-2, F-3 and F-4 are one shape. If revision 2 patches members and a further member of that shape appears, the stop
    authority applies: state the property over its class, verify it, record the rest as stated limits, and issue no REQUEST
    REVISION on that shape.
  - Unresolved open questions: OQ-3 to OQ-7 ride M1. The selection "approve with these unresolved, or address them first" is
    owed at the approving pass.
  - The Assumption Not Checked line of pass 2 names a new, specific X.
- **Trees.** agent-output on `master`; this document's last commit before the checkpoint is `632ba29`, and the record's HEAD at
  this write is `ea1ecfa`. Website on `master` at `48eb60a`, equal to `origin/master`, untouched; the chain branch is not cut.
- **Evidence.** Every figure a finding rests on is in § Assumption Not Checked or in the finding. Nothing was run and left
  unrecorded.
- **Scratchpad.** No entry is kept.
- **On resume.** Arm the cache-warm wake. Re-read the reads this role makes at session start, this document, the plan's
  Decisions Register and the rulings file.

## Process record

- **Helper scratch files.** This session's brief to the locations helper said `/tmp` was fine for scratch. That was this
  session's error: the scratchpad was the place. The helper wrote into `/tmp/claude-1000/`. The nine files its evidence names by
  full path were removed at the checkpoint. Sixteen more from the same two minutes are left in place, because no document
  attributes them and a deletion on a guess is not this session's to make: `q1.dq.txt`, `q1.imp.txt`, `q1.req.txt`,
  `q2.out.txt`, `q3bench.txt`, `q3loc.txt`, `q4all.txt`, `q4b.txt`, `q4c.txt`, `q4c2.txt`, `q4core.txt`, `q4_hit.txt`,
  `q4p.txt`, `engine.ts`, `idx.tsx` and `rti.ts`. The three intermediate files `open-handoffs-vs-plan.md` names were copied from
  the scratchpad to `verification/020/critic/open-handoffs-scratch/` and committed.
- **Helpers.** Three, spawned in this pass, each writing one file under `verification/020/critic/`:
  `open-handoffs-vs-plan.md` (`general-purpose`), `website-48eb60a-locations.md` (`general-purpose`) and
  `019-batch-vs-020-groups.md` (`general-purpose-sonnet`, a judgement brief). Every figure a finding rests on was re-run or
  re-read here, except where the finding says it rests on the helper.
- **Evidence placement.** The critic's captures sit under `verification/020/critic/`, after the precedent
  `verification/015/critic-m5h-render-probes/`. Nothing outside `critiques/` and that folder was written.
- **Seam order.** The architect's findings and QA Phase 1's strategy were committed while this pass ran (`8c9ab12f`,
  `e49f2bf1`). Neither was read before this critique's first commit (`d9d758f`). A-12 of `architecture/website.md`, which the
  conformance pass added, was seen when reading A-11. At the seam after that commit, the plan's Resumption State and QA's
  QAF-1, QAF-2 and QAF-4 were read. F-4 and F-6 then took their `Duplicates:` marks, F-4's text was rewritten around QA's read,
  and the Verdict's pricing line was corrected. The architect's findings were read only as the plan's Resumption State lists
  them: AF-1 adds undo members to AN-1, which raises the price F-7 asks for; AF-5 and AF-6 touch F-8's sixth member and F-5
  without repeating either.
- **Record check.** `node tools/check-repo.js` at session start: PASS, 256 baselined, with the index-stale warning and the
  out-of-scope warning F-12 cites. No orphan in `critiques/`.
- **The website tree.** Read at `origin/master` only. Nothing was built, run or switched.
