---
ID: 020
Origin: 020
UUID: 4b7e19c2
Verified-At: "4dcbf7d — repos=website; M2 with the UAT fix round (e97cc3b..4dcbf7d): code review Round 2 (5b06c2e), Round 3 and its sub-entry (8aa08a7), and QA's three test-only commits (ad0d18e, c993b19, 4dcbf7d), read by code review (Reviewed-At 4dcbf7d); production byte-identical to 8aa08a7; plan revision 13. The earlier M2 verdict at e97cc3b (plan revision 8) is expired by this round"
Status: QA Complete
Status-Detail: "QA Complete for M2 with its UAT fix round at website 4dcbf7d (plan revision 13; e97cc3b..4dcbf7d). The suites, the sweep over the round's production diff and B-15 (0 of 20 at the fix, 8 of 20 at the base) all hold. QAF-25 is closed by QA's reviewed test-only commits. UAT's blocking release condition is B-14 at the fix SHA, with limbs (vi) to (viii)."
Phase: 2
---

# QA Report: 020 — The editor rebuild (the website's Slate layer on Discord's model)

**Plan Reference**: `agent-output/planning/020-slate-editor-rebuild.md`, revision 13 (record `223080f5`), re-keyed 2026-11-27T22:04 (§ Phase 1 re-key on revision 13); revision 12 (record `fe796902`) re-keyed 2026-11-27T17:28. The M2 verdict read revision 8 (record `2db817c6`). Read as diffs from revision 1 (`37b92171`, read in full), through revisions 2 (`1bbb25cd`), 3 (`13acaa44`), 4 (`b544dab`), 5 (`3e03c7ea`), 6 (`517ac1f1`) and 7 (`058fac70`). Analysis: `analysis/020-slate-editor-rebuild-analysis.md` (record `a8ab8798`), read where the plan cites it.
**Brief**: `steering/020-brief-qa.md` and `steering/020-brief-common.md`, both read in full.
**Captures**: `verification/020/qa/phase1/` (README there).

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-26T02:40 | steering-020 (brief `steering/020-brief-qa.md`) | Phase 1 on plan revision 1 | Phase 1. Baselines re-taken at website `48eb60a` in an export: offline suite, typecheck, eslint, `pnpm test:discord`. The text classes and the paste population re-derived. Side-effect register, infrastructure, named mutants, blocking-condition register B-1 to B-9. Findings QAF-1 to QAF-8 go to the planner as one batch. Status `Awaiting Implementation`. |
| 2026-11-26T03:10 | planner-hooks-020 (revision 2, record `1bbb25cd`) | Phase 1 re-key on revision 2's delta | Phase 1 re-key (§ Phase 1 re-key on revision 2). QAF-1 to QAF-8 are folded, each checked in the delta. New findings QAF-9 to QAF-12. NM-17 to NM-20 added. B-8's instrument is moved to the page-error event, shown at 03:08Z. Rows B-10 to B-12 added; B-1 amended. |
| 2026-11-26T03:15 | planner-hooks-020 (revision 3, record `13acaa4`) | Phase 1 re-key on revision 3's delta | Phase 1 re-key (§ Phase 1 re-key on revision 3). QAF-9 to QAF-12 are folded, each checked in the delta. New finding QAF-13 (LOW). NM-21 added. |
| 2026-11-26T06:18 | planner-hooks-020 (revision 4, the M1 fold, record `b544dab`) | Phase 1 re-key on revision 4's delta | Phase 1 re-key (§ Phase 1 re-key on revision 4). QAF-13 and NM-21 are folded (class contract; AC-2.24). Axiom B stated for M1's two defects and UAT-1. AN-7's base restore limit is checked against AC-2.11's rows. New finding QAF-14 (LOW). B-2 and B-6 predictions set, B-11 re-specified, B-13 added. |
| 2026-11-26T10:16 | planner-hooks-020 (revision 5, record `3e03c7ea`) | Phase 1 re-key on revision 5's delta | Phase 1 re-key (§ Phase 1 re-key on revision 5). QAF-14 is folded, and its literal domain is counted at the captures. Strategy is set for the engine-rejected state, the drop and foreign-fragment members, and AC-2.11's undo and redo limb. NM-11 and NM-18 are retired; NM-22 to NM-27 are added. Discord's box copy is read at 10:13Z (`text/plain` only). Register sweep: B-4, B-11 and B-13 re-specified, and B-12's dependency discharged. New findings: QAF-15 (MEDIUM) and QAF-16 (LOW). |
| 2026-11-26T13:29 | planner-hooks-020 (revision 6, record `517ac1f1`) | Phase 1 re-key on revision 6's delta | Phase 1 re-key (§ Phase 1 re-key on revision 6). QAF-15 and QAF-16 are folded and closed. The jsdom drag probe ran at `48eb60a` in an export (`verification/020/qa/phase1/rev6/`): the drag write runs, and the DOM clone turns `a🙂b` into `a⏎b`. This closes revision 5's assumption. slate-react's `onDrop` move is read. NM-28 is added. B-13 is reconciled. New findings: QAF-17 (LOW) and QAF-18 (LOW). |
| 2026-11-26T13:35 | planner-hooks-020 (revision 7, record `058fac70`) | Phase 1 re-key on revision 7's delta | Phase 1 re-key (§ Phase 1 re-key on revision 7). QAF-17 and QAF-18 are folded and closed. The caret probe ran at `48eb60a` (`verification/020/qa/phase1/rev7/`): plain and quote carets write nothing; a caret on an emoji copies `🙂`; a dragged emoji picture writes `\n`. NM-29 added. SE-3 and B-13 reconciled. New finding QAF-19 (MEDIUM), a stated limit under steering's ruling of 13:33Z. |
| 2026-11-26T13:43 | planner-hooks-020 (revision 8, record `2db817c6`) | Re-key of AC-2.11's operations-per-changed-line limb | Phase 1 re-key (§ Phase 1 re-key on revision 8). AN-9 point 9's counts are re-derived from the captures. My QAF-17 note's claim that NM-26 reddens on the plain and empty fills is corrected, as my error. NM-30 is named as the limb's red-line there. No finding. |
| 2026-11-27T03:30 | code-reviewer-hooks-020 (APPROVED at `e75fb7c`, record `8e2603a6`) | Phase 2 on M2 | Phase 2 opened (§ Phase 2 — M2 at website `e75fb7c`). Steering sent no Phase 2 brief: the QA brief names the later phases, and the predecessor's Assumption Not Checked and § Residues were read here. The TDD gate passes: the three No rows are closed by the stub remedy, checked at the kill table. The criteria list is recorded before any run. Status `Testing In Progress`. |
| 2026-11-27T03:47 | qa-hooks-020 | Phase 2, the tip's runs and X-19 | Phase 2 (§ Suites, build and lint; § X-19's members; § The effort-final mutation sweep). All the release commands exit 0 at `e75fb7c`. X-19's members were written, seen red under NM-29, the collapsed-copy refusal and NM-29b, and committed as website `97ac1b1`, tests alone. Code review read it, with no finding (record `aa883f1`). The sweep is running at `97ac1b1`. |
| 2026-11-27T03:54 | qa-hooks-020 | Phase 2, AC-2.19 and AC-2.6 | AC-2.19's `pending` instrument accepted on a re-derived premise. QAF-20 MEDIUM raised: AC-2.6's undo row had no assertion for AN-9's 30 points or the merge-undo selections. Closed by this stage's test-only commit website `464335b`: 113 of 113 at the tip, and red under three mutants. Sent to code review. |
| 2026-11-27T04:02 | qa-hooks-020 | Phase 2, AC-2.7's controls | QAF-21 MEDIUM raised: AC-2.7's link-URL, backslash, url-variant and link-label control groups had no assertion. Closed by this stage's test-only commit website `d6593c8`: 84 members frozen from Discord's engine, agreeing with the oracle helper on 84 of 84; 191 of 191 at the tip; 168 of 170 cases red under four mutants. Sent to code review. |
| 2026-11-27T09:07 | qa-hooks-020 | Phase 2, sweep stage A | Stage A: 19 of 22 killed. NM-15 survived, and is closed by this stage's test-only commit website `5a440e4` (the caret inside a completed emoji with text after it). NM-27a and NM-27b are cost survivors, to be run on the bench. Register row B-14 minted (the caret placed inside an emoji, a walk). Stage B: 214 of 255 killed. Stage C is running. |
| 2026-11-27T11:30 | qa-hooks-020 | Phase 2, sweep stages B to D | Stage C: 2 of 41 killed. Stage D, at `5a440e4`: 0 of 39. `236` (two forms) is closed by website `bb20d5a`, and `158` by `e97cc3b`, both test-only. The 36 remaining are dispositioned by class: 12 equivalent by argument, 1 equivalent on its driving case, and 23 named residue (8 same lines with other operations, 2 cost only, 7 the history flag, 6 unreachable by invariant), none bearing on a kept behaviour. The timed benches are started, ABBA. |
| 2026-11-27T13:02 | qa-hooks-020 | Phase 2 verdict | The timed limbs hold on an ABBA reading with the base on the bench's own probe: ceiling worst 1.056, growth at most 17.7, undo and redo worst 1.11. AC-2.10 worst 6.72 ms. NM-27a is killed by time; NM-27b is equivalent on its driving input. Suite at `e97cc3b`: 5,557 of 5,557, exit 0. **QA Complete** at `e97cc3b`. |
| 2026-11-27T14:10 | planner-hooks-020 (revision 10, record `7942a664`); critic `195b6aa4` | B-8 amendment, M3's curly-quote limb (D-8) | B-8 gains the curly-quote limb in its own cells. Base reading on production with origin `master` at `48eb60a`: the JSON view's description holds U+0027 at 14:08:39Z after a typed `it’s`. The same-run control shows U+2019 delivered into the JSON CodeMirror. Capture: `verification/020/qa/phase2/b8-curly-quote-base/README.md`. The limb discriminates. The reading waited from 13:23Z, while UAT's walk held the browser profile, for UAT's idle notice. No M2 criterion moved, so this is no re-key, and the M2 verdict stands at `e97cc3b`. |
| 2026-11-27T17:28 | planner-hooks-020 (revision 12, record `fe796902`) | Phase 1 re-key, AC-2.4's update-depth member, before the fix round's red | Phase 1 re-key (§ Phase 1 re-key on revision 12), folding revisions 9 to 12. Production #185 counts re-derived (0, 0, 5, 2, 0, 0). The walk is pinned to blob `51f7a110…`. #185 is thrown from the editor's `onChange`, outside the `ErrorBoundary`. Coverage obligations set for the update-depth red (a settle limb beside no-#185) and for UAT-1's red (the browser's click selection). B-15 minted. B-3 and B-13 closed as stated limits X-21 and X-22, and B-14 rides D-10. New findings QAF-22 (LOW, the hiding forms) and QAF-23 (LOW, the ten-run sufficiency). Neither holds the red. The M2 verdict at `e97cc3b` stands until the fix round's first production commit. |
| 2026-11-27T22:04 | planner-hooks-020 (revision 13, record `223080f5`) | Phase 1 re-key, AC-2.6's click and arrow rows (D-12, D-13), before they are coded | Phase 1 re-key (§ Phase 1 re-key on revision 13). The oracle is read: Discord crosses an emoji in one press and replaces it on click, and `48eb60a` drops the key in each case. No test at `e97cc3b` drives a click or an arrow, so none is superseded. Obligations set: drive slate-react's real click and keydown handlers, read each press, with controls in both directions. B-14 re-specified to the click and arrow rows with an oracle limb. The revision 12 UAT-1 obligation is superseded. Register swept (B-9 to B-11 cleared; B-13's re-read trigger noted). QAF-24 LOW: the click's Backspace and Delete limbs have no captured Discord reading. |
| 2026-11-27T23:18 | code-reviewer-hooks-020 (Round 2 APPROVED_WITH_COMMENTS at website `5b06c2e`, record `45b7bfb`, plan R-39) | Phase 2 on the UAT fix round's UAT-2 limb, `e97cc3b..5b06c2e` | Phase 2 refresh opened. The M2 verdict at `e97cc3b` is expired by the round's production change (`index.tsx` +13 and -3). Stage start re-derived: Reviewed-At `5b06c2e` and the chain branch at `5b06c2e`. TDD gate passed (implementation record `bb61f7da`, § TDD (this round): red 4 of 4 at `e97cc3b`, green at the fix). Status `Testing In Progress`. Steering's 22:14Z block names B-15 QA's read, so this pass runs it. |
| 2026-11-28T02:39 | code-reviewer-hooks-020 (Reviewed-At `4dcbf7d`, records `45b7bfb`, `0037fd69`, `dcbe15e4`, `3d15358c`) | Phase 2 verdict on the UAT fix round, `e97cc3b..4dcbf7d` | **PASS at website `4dcbf7d`**, `QA Complete` (§ Phase 2 — the UAT fix round). Suites at `4dcbf7d`: offline 5,609 of 5,609, exit 0; Discord 41 of 41; typecheck and eslint 0. Sweep over the round's production diff (11 generated and 11 QA mutants): every survivor dispositioned. QAF-25 MEDIUM (the latest onChange had no assertion) is closed by QA's test-only commits `ad0d18e`, `c993b19` and `4dcbf7d`, which code review has read. B-15 EXECUTED and PASS by QA: 0 of 20 at the fix against 8 of 20 at the base, desktop layout, production builds. B-14 gains limbs (vi) to (viii) for UAT. One gate stop was disclosed. |

## Method, and what this pass ran

The plan's Reading Order row for qa was read in full (M1, M2, Testing Strategy, Validation, Risks), as was the rest of the plan. The
architecture record was read at `architecture/website.md` W-1, W-3, A-6 and A-11, and at `architecture/system-architecture.md`
Problem Area "Slate block structure is recognised by hand regexes". No architect findings document for 020 exists yet
(`ls architecture | grep 020`: none). No critique for 020 exists yet (`ls critiques | grep 020`: none). This strategy therefore
reads revision 1 as written. If a critique moves a criterion, this phase is re-keyed (qa.md, Process).

Every run used an export of website `48eb60a` (`git archive 48eb60a | tar -x`) in this session's scratchpad. The export has its own
`pnpm install --frozen-lockfile --prefer-offline` (exit 0), run under `systemd-run --user --scope` caps. Nothing ran in the shared
tree. Node v24.14.0, pnpm 10.28.2.

| Run | Command (in the export) | Result | Capture |
|---|---|---|---|
| Offline suite | `unshare -rn` with `lo` up; `npx vitest run --project node --project dom --reporter=json` | **exit 0**; 4,785 of 4,785 cases passed, 238 of 238 files (`testResults`); the editor directory has 32 files and 1,581 cases | `base-48eb60a/offline-report.json`, `offline.log`, `netns.txt` (only `lo`) |
| Typecheck, test program | `npx tsc --noEmit -p tsconfig.test.json` | exit 0 | `base-48eb60a/typecheck.log` |
| Typecheck, base program | `npx tsc --noEmit` | **exit 2** in a bare export: `src/app/page.tsx(10,26): TS2307 '~/assets/img/product_image.png'`. Exit 0 once `next-env.d.ts` (gitignored, `.gitignore:86`; `git ls-files next-env.d.ts`: 0 lines) is copied in from the shared tree (sha256 recorded) | `typecheck.log`, `typecheck-with-next-env.log`, `next-env-sha.txt` (QAF-6) |
| eslint | `npx eslint --max-warnings=0 -f json src/components/SlateEditor` (not `pnpm lint`, which runs `--fix`) | exit 1; 8 severity-2 messages, all in `index.tsx` (lines 65, 91, 113, 121, 122, 127, 128, 139: one `no-unused-vars`, one `react-hooks/immutability`, six `react-hooks/use-memo`); 1 warning, `utils/onChange.ts:7` `max-len`; 61 files linted | `base-48eb60a/eslint-slateeditor.json`, `eslint.log` (QAF-7) |
| Discord comparisons | `npx vitest run --project discord-node --project discord-dom --reporter=json` (network on) | **exit 0**; 41 of 41 passed, 6 files; served wasm sha256 equal to the pinned one (no drift) | `base-48eb60a/discord-report.json`, `discord.log`, `discord.loads.txt` |
| Census of the text classes | `qaprobe.census.test.ts` (copied into the export, removed after) | exit 0 | `census/census-48eb60a.json`, probe source `census/qaprobe.census.test.ts.txt` |
| 019's paste differential | `verification/019/code-review/m6fix3-2b82972/crprobe.paste-differential.test.tsx.txt`, unmodified (sha256 recorded), `--project dom` under `unshare -rn` | exit 0; 15,966 pastes | `paste-diff/` (summary script, outputs, the 81 fresh-load-failure keys) |

These figures confirm the plan's Validation lines with a second run. The offline suite's exit 0 was carried from
`qa/closed/website-48eb60a-release-tip-qa.md`, and the 8 eslint errors came from handoff 67001740. Both are now re-run at `48eb60a`.

## Test Strategy (Pre-Implementation)

The user's side: a person editing a Discord message in the content box, an embed description, a field or a V2 text display. What
breaks for them is listed here, by how they would meet it:
1. **An error.** Slate throws, or a timer it leaves throws. The edit is lost or the box freezes (AC-2.4; RK-1).
2. **A wrong save.** The saved text differs from what they typed or pasted: a marker lost or doubled, an emoji rewritten, a
   curly quote changed. Or the save lags one keystroke behind (AC-2.3, AC-2.5, AC-2.9, AC-2.12, AC-2.15).
3. **A changed message they never edited.** Opening a message writes a draft that differs from the stored text, and that draft
   replaces the server copy at the next open (side-effect register SE-1). Or an edit on one line rewrites another line (AC-2.7,
   AC-2.15's sub-limb).
4. **The editor showing something else.** A loaded message draws differently from the same text typed, or a line keeps the wrong
   code or quote state after an edit (AC-2.1, AC-2.2, AC-2.8).
5. **The caret in the wrong place** after a structure change (AC-2.6).
6. **A pause** on a long message (AC-2.10, AC-2.11; RK-2).
7. **Undo not undoing** (AC-2.2's undo members; RK-5; AN-1).

Test types follow the plan's Testing Strategy:
- `node`: pure tests of the passes and the builder;
- `dom`: mounted-editor tests through `onChange` for the write, the caret, the round trip and the edit class;
- the bench, outside `pnpm test`;
- `discord-dom`, under `pnpm test:discord`.

The strategy adds no new test type. It adds three things the plan does not yet state:
- populations measured at the base (below);
- the conjunct-sole-carrier fixtures (§ Required Unit Tests);
- the side-effect register.

### Populations at the base, measured

Every count is from `census/census-48eb60a.json` (instrument: the repo's own helpers, called in the export). The plan's "corpus
class" is the union of the sets below.

| Set (helper at `48eb60a`) | Count (unique) | Multi-line | Most lines | Holds a fence | Holds a `>` line | Holds a curly quote |
|---|---|---|---|---|---|---|
| `corpusTexts()` (`discordInputs` `CORPUS`) | 272 (272) | 47 | 7 | 16 | 21 | **0** |
| `linkTexts()` | 106 (106) | 5 | 3 | 1 | 4 | **0** |
| `generatorTexts(400)`, seed 20261123 (`pnpm test`) | 400 (397) | 213 | 3 | 39 | 64 | **0** |
| `generatorTexts(1000)` (`MOUNTED_GENERATOR_COUNT=1000`) | 1,000 (984) | 610 | 3 | 95 | 183 | **0** |
| `probeLines()` ("the 1,662-line probe") | 1,662 (1,470): 12 fixed lines, 1,500 random strings, 150 fenced pairs | 150 | 4 | 150 | 0 | **0** |
| `blockLayerTexts(300)` ("the lifted block-layer seeds") | 300 (293) | 257 | 6 | 237 | 205 | **0** |
| `atomJoins(2)` | 420 (420) | 400 | 2 | 238 | 238 | **0** |
| `emojiInputs()` | 3,040 (2,798) | 812 | 7 | 262 | 208 | **0** |
| AN-9 B1's texts (`verification/019/analysis/an9/b1-texts.json`) | 12 (12) | 12 | 5 | 12 | 0 | **0** |

- The plan's word "1,662-line probe" counts entries, not lines. The probe has 1,662 entries and 2,112 lines.
- Partial mode filters multi-line texts out (`mountedInputs(k, true)`). Partial runs see 225 corpus texts, 187 generator texts, 20
  atom texts and 43 block texts.
- `gen:469` is `generatorTexts(1000)[469]`, an index outside the 400 `pnpm test` runs (QAF-5).
- No set holds a curly quote. So the corpus class cannot express P-6's divergence (QAF-3).
- No corpus text passes 2,000 characters. The sized class alone reaches the field limits and the growth probes.

**The paste population** (AC-2.2's named member "code review's 15,966-paste differential, whose 246 shared fresh-load failures
become members").
- The same probe, unmodified, at `48eb60a` (`paste-diff/paste-summary-48eb60a.out.txt`, `paste-place-48eb60a.out.txt`):
  - 15,966 pastes (887 texts × 9 bases × start and end);
  - 0 errors;
  - **81 fresh-load failures, not 246**. All 81 are at the *start* of the `>>> a` base (41) or the `>>> a\nb` base (40), from 41
    paste texts that each begin with `> `. Example: `> q` pasted at the start of `>>> a` leaves a line with marker `>>> ` and
    text `> qa`, which a fresh load of `>>> > qa` does not build.
- 246 was the count at `2b82972` (`verification/019/code-review/m6fix3-2b82972/paste-compare.out.txt`). The same review recorded 85
  at `a7ad3f2` (code review 019, Round 8 sub-entry).
- The keys at `48eb60a` are in `paste-diff/freshfail-keys-48eb60a.json` (QAF-1).
- The probe's text and caret limbs fail 2,658 and 2,661 pastes at `48eb60a`. Every one is at `start` on the three quote bases.
  `> q` with `# one` pasted at the start saves `> # oneZq` after a `Z`. That is right for a hidden marker, but the probe's oracle
  expects `# oneZ> q`, because it inserts at offset 0 of the flattened text, before the marker. So those limbs never examined a
  paste at the start of a quote line (QAF-2).

### Criterion by criterion

For each criterion: its population at the base, its edge cases, and the controls owed in both directions.

- **AC-2.1 One builder.**
  - Population: the corpus class above, on 4 full-mode surfaces plus 2 partial masks (QAF-4).
  - Edge cases: a text whose loaded and typed forms differ only in a curly quote. At `48eb60a` the load keeps `’` and typing
    straightens it (P-6, steering's run). No corpus text can express this (QAF-3).
  - Others: a text ending in `\n`; an empty text; a `>>> ` line followed by lines; an unclosed fence; a `> ` line inside a fence
    opened on a `> ` line.
  - The positive control is the plan's own (`a` typed gives line `a`).
  - The negative control is the named mutant "loader types a fence line itself".
  - Owed beside them: a control where the typed route is the defective one, so the comparison is shown to fail in both directions
    (NM-2).
- **AC-2.2 Fresh load after every edit.**
  - Population: the edit class (13 members by effect) × the corpus and sized classes.
  - Named members, measured: B1's 12 texts; `gen:469`; the unclean-fence text; the 81 paste keys at `48eb60a` (not 246); the
    off-selection, move and drag members.
  - The comparator must compare every attribute the line shape keeps. A comparator that drops one is itself a mutant (NM-13).
  - Undo and redo of each member are AN-1's to shape. The undo limb counts the lines unlike a fresh load *after* the undo, and the
    redo limb counts them after the redo.
- **AC-2.3 Round trip.**
  - Population: 272 corpus texts, plus 400 generator inputs in `pnpm test` and 1,000 at Phase 2 and Phase 3, in full mode. In partial
    mode, the single-line subset (225 corpus and 187 generator texts at 400).
  - The paste limb runs the mode's paste handler. P-7's refusals (a multi-line paste in partial mode; a paste over 6,000 characters)
    each get a refused member, with the text unchanged after it, and an accepted member at the boundary: a 6,000-character paste
    accepted, a 6,001-character paste refused.
- **AC-2.4 No error.** The edit class over the sized class at every N on `content` and `embedDescription`, and over the corpus. The
  pending-timer limb needs fake timers flushed after each member (`vi.runAllTimers`) and a check that the flush ran at least one
  timer on a positive control. Shown red by mutation only, as the plan says (NM-5).
- **AC-2.5 The write.**
  - Each member's expected text is built from literals.
  - For a paste at the start of a quote line, the expected text puts the paste *after* the stored marker (QAF-2).
  - The lag limb fails a write that arrives only with the next keystroke. It reads `onChange`'s last call immediately after the
    member's `act()`, never after another input.
- **AC-2.6 The caret.** The hand-written expected texts in the plan; plus a `z` typed after a paste at the start of a quote line
  (QAF-2's class), and after Shift+Enter on each line type.
- **AC-2.7 Emoji per line.**
  - The oracle is `nativeSurfaceParse`, called per line, live. Controls run in both directions per form: the form on a plain line
    gives an element, and the same form on a code line gives none.
  - The D-2 divergence control is a positive member of the class the rule admits.
  - The "no other line changes" members at N of 5, 100, 200 and 1,000 each need a control that *does* change another line, a fence
    keystroke on the same text. Without one, a counter that reads nothing passes.
- **AC-2.8 One reading of "inside code".** Per AN-3. If the engine's reading wins, B1's 12 texts are the members where the two readings
  disagree, so they are the discriminating fixtures. A text where the two readings agree discriminates nothing.
- **AC-2.9 Quote lines.** The `> ` quote-line predicate has three conjuncts. Each must be the sole carrier of the decision in at
  least one fixture (§ Required Unit Tests, QAF-8).
  - Every column needs a member per row of the table.
  - The Shift+Enter column is driven through slate-react's `insertSoftBreak` route, not by calling `insertBreak`.
  - UAT-1's form is `> pq`, select all, Delete, then a paste of `> pq`.
- **AC-2.10 and AC-2.11 Cost.**
  - The count limb is a cross-size equality per (text, kind, position), with a positive control of at least 1 on each boundary.
  - The floor of AC-2.11 (N − 3 re-decisions for a line-2 fence keystroke at 200 lines; N for a paste) is a discriminating control
    against a counter that misses lines.
  - Timed limbs: five rounds, load recorded, assertion-red on a miss.
  - AN-7's base readings fill the ceiling. Phase 2 reads the ceiling only after the revision that folds M1 writes them in.
- **AC-2.12 Emoji forms round trip.** Every form, typed and pasted and loaded. Opening without saving writes nothing to the server.
  This phase adds: **opening writes no draft either** (SE-1; NM-1).
- **AC-2.13 The picker.** A UAT walk (B-4 below). Its precondition is a local build signed in through Discord OAuth.
- **AC-2.14 Colouring.** Re-run of 019's AC-3.2 and AC-5.x. The `discord-dom` lane is green at `48eb60a` (41 of 41). If AN-4 changes
  the run, the frozen cases it moves are named by the revision folding M1.
- **AC-2.15 Curly quotes.**
  - Population: 4 code points × 3 routes (typed, pasted, loaded then edited) × 2 places (the same line, another line) × 2 modes =
    48 members, less any route AN-8 cannot read.
  - Each member is a literal from AN-8's capture.
  - A load alone (no edit) is a member too, by SE-1. It saves nothing, writes no draft, and leaves the text as stored (QAF-3).
- **AC-2.16 No leftover after a type-back.**
  - The `typedDeepEqual` limb needs the message provider mounted, because the draft is removed by
    `MessageProvider/index.tsx`'s effect and not by the editor.
  - If AN-6 keeps case 2 in the editor, the instrument is the provider's `removeDraft` call, observed through a pass-through spy.
  - The control: a sequence that does not return to the loaded text keeps a draft.
- **AC-2.17 Confinement.** The diff's name list over the whole tree. The blob anchors at `48eb60a`:
  - `emojiInputs.ts` is `845189e91cdd1c435747849fd35a551cdaa70b42`;
  - `data/emojiSpans.json` is `f90998b539252ed66ec4a6874ecde0edb3ae7756`;
  - `discordEmojiSpans.frozen-literals.test.ts` is `c0948ff3411278a1f4a97f86e516e36eaae901ee`.
- **AC-2.18 Lint.** 8 errors at the base (above). Phase 2 reads eslint's JSON, not its exit code, because the warning in
  `onChange.ts` keeps the exit non-zero (QAF-7).
- **AC-2.19 The engine not yet loaded.** Per AN-6, per mount. The control is a load after the engine is ready, which must equal the
  settled not-ready load.
- **AC-2.20 Retired tests.** At the base the editor holds 32 test files and 2 bench files (offline report; `git ls-tree`). Each
  deleted file is dispositioned against the class table, with its covering test named and seen red.
- **AC-2.21 The build.** `next build`, then the typecheck, in one export (QAF-6).
- **AC-2.22 `simple-markdown`.** The instrument is the suite's `src/utils/markdown/__tests__/simpleMarkdown.absent-from-product.test.ts`.
  It passed in the base run. The plan's "019's module-graph instrument" is this file.

### Testing Infrastructure Requirements

TESTING INFRASTRUCTURE NEEDED:
1. **An export per run, with its own install** (`git archive <sha> | tar -x`; `pnpm install --frozen-lockfile --prefer-offline`).
   For the base typecheck, `next-env.d.ts` is supplied by `next build` in the same export, or copied in with its hash recorded
   (QAF-6). Shown working this pass.
2. **Loopback-only namespace for the offline suite** (`unshare -rn`, `ip link set lo up`). Shown working this pass (`netns.txt`).
3. **The Discord lane** (`pnpm test:discord`), with the network. Reachable at 02:39Z; green; no drift.
4. **The bench** (`vitest bench` over `*.bench.ts` under `__tests__/`). Two benches exist at the base
   (`withNormalizeNode.keystroke-time.bench.ts`, `withNormalizeNode.fence-and-quote-time.bench.ts`). The rebuild's bench replaces
   them.
5. **Pass-through `vi.mock`s at the re-decision and engine-call boundaries** (AC-2.10). The implementer names the modules; each
   boundary gets a positive control in the same run.
6. **The 019 members as literals in the website tree.** B1's 12 texts, `gen:469` and the 81 paste keys' texts live only in the
   record or beyond the 400 count (QAF-5). The offline suite reads none of the record.
7. **The local stack** (`agent-output/tools/uat-local-stack.sh`), for UAT's walks and AN-6's type-back.
   - Probed 02:37Z: `status` reports no container and 127.0.0.1:5432 free; the `postgres:16` image is present; Redis on
     127.0.0.1:6379 answers PING.
   - `up` moves `Messages_id_seq` past 900000000000001 and refuses stored ids below it (script header). That satisfies the
     workspace rule before any save.
8. **The test-account browser** (`mcp__playwright__*`, profile `mcp-chrome-313b550`). Read once at 02:38Z on production
   hooks.gg:
   - a planted `console.error` was captured by `browser_console_messages`;
   - `/message` redirected to `/message/m/0/edit` with 0 console errors on load;
   - the site showed "You're not logged in". The browser is signed in to Discord, not to hooks.gg.
   - Browser closed, caches emptied, lock read "no holder".
9. **The mutation tools** for the Phase 2 sweep: `~/.claude/tools/mutant-gen.js` and `mutation-run.py` (present).

### Telemetry Validation

The editor logs nothing (`git grep` over `src/components/SlateEditor` at `48eb60a` for I/O calls: none). The observable for a failure
in the field is a browser console error, which B-8 reads. No structured telemetry is in scope. The chain adds none, and none is
owed: the plan's uncertainty sits in M1's analysis, not in production diagnosis.

### Required Unit Tests

These are coverage obligations. The implementer picks the cases.
- **AC-2.9's predicate, each conjunct the sole carrier.** A `> ` quote line is (a) a line whose text begins with `> `, (b) not inside
  a `>>>` block, and (c) not inside a fence opened on a line that is not itself a `> ` line. Enter at the end of the probed line:
  - (a) alone: `a⏎b`, Enter on `a`: no carry. Its positive is `> a⏎b`: carry.
  - (b) alone: `>>> a⏎> b⏎c`, Enter on `> b`: no carry (019's QAF-42 fixture).
  - (c) alone: `` ```⏎> x⏎y ``, Enter on `> x`: no carry (019's fixture).
  - **(c)'s inner clause alone, the missing positive:** `` > ```⏎> x⏎> ``` ``, Enter on `> x`. The fence is opened on a `> `
    line, so the line *is* a quote line and the marker is carried. Without this fixture, a carry that refuses every line inside any
    fence passes the table (QAF-8).
- **AC-2.15:** one member per code point, per route, per mode (48 at most), plus the load-alone member (no draft, text as stored).
- **AC-2.3's paste boundary:** 6,000 accepted, 6,001 refused, text unchanged after the refusal.

### Required Integration Tests

- Mounted through `DiscordContentEditor` Desktop and Mobile, not only `SlateEditor`: opening a stored message writes no draft (SE-1),
  on both mounts and on the engine-not-ready path (AC-2.19).
- AC-2.16's type-back with `MessageProvider` mounted, if AN-6 places it in the editor.

### Acceptance Criteria

The plan's AC-2.1 to AC-2.22, as written at revision 1, with QAF-1 to QAF-8 applied by the revision that folds them. M1's
acceptance is the analysis document (not a QA criterion). AC-2.10's and AC-2.11's timed limbs are read at Phase 2 against AN-7's
figures.

### Named mutants

Each line gives the behaviour, the wrong change, and its criterion. NM-1 to NM-16 are this document's numbering.

- NM-1: Opening a stored message. The load emits a text different from the stored one, so a draft is written with no edit (a
  loader that straightens curly quotes, or that drops a stored marker). AC-2.3, AC-2.12, SE-1.
- NM-2: One builder. The typed route skips a pass the loader runs, so typed and loaded documents differ while each is
  self-consistent. AC-2.1.
- NM-3: Structure after an edit. The passes re-decide only the edited line, so a fence opened on line 2 leaves lines below it
  stale. AC-2.2.
- NM-4: Emoji unit. Emoji are decided over the run of lines instead of the line. AC-2.7 (the D-2 divergence control).
- NM-5: Upkeep site. A pass runs inside `normalizeNode`'s root visit. AC-2.4 (the plan's mutant).
- NM-6: Undo. A pass's operations become their own undo entry, so one undo leaves the pass-built structure without its text.
  AC-2.2's undo members; AN-1.
- NM-7: Carry on Shift+Enter. The marker is carried on `insertBreak` only. AC-2.9 (the plan's sixth mutant).
- NM-8: Carry on paste. A paste holding a line break carries the marker. AC-2.9.
- NM-9: Paste at a quote line's start. The paste lands before the hidden marker (saved `# one> q` for `# one` into `> q`).
  AC-2.5 and AC-2.9; discriminated only with QAF-2's oracle.
- NM-10: Select-all then Delete over `> pq` keeps a stored `> `. AC-2.9's OQ-6 cell.
- NM-11: Engine not ready. Lines built before the wasm loads are never rebuilt once it is ready. AC-2.19.
- NM-12: Curly quotes, per AN-8. The load route is skipped by whatever AN-8 finds Discord does (straightening, or keeping). AC-2.15.
- NM-13: The line comparator ignores one stored attribute (for example `empty`, or the stored marker). AC-2.2. This is a mutant of
  the test helper; it is run once at Phase 2 to show the comparator compares every attribute.
- NM-14: Shift+Enter refused in full mode, as partial mode refuses it. The edit class (Enter and Shift+Enter).
- NM-15: The caret is left inside an emoji element after the passes make one. AC-2.6.
- NM-16: An edit on one line rewrites another line's characters (P-6's `rebuildLines` caveat). AC-2.15's sub-limb.

## Irreversible Side-Effect Register

Enumerated by effect, meaning what leaves the editor's process state. The editor directory itself performs no I/O: `git grep -n -E
'upsert|localStorage|fetch\(|pusher|trpc|navigator\.clipboard|setItem'` over `src/components/SlateEditor` (tests excluded) at
`48eb60a` returns nothing. Its text leaves through `onChange` (`index.tsx` `useEffect(() => { onChange(string); }, [string])`) and
through `onCopy`.

| ID | Effect | Reached by | Must hold before it fires | Same on every route? | Reversible? | Guard criteria |
|---|---|---|---|---|---|---|
| SE-1 | **Draft written to browser storage.** `MessageProvider/index.tsx`'s effect calls `writeDraft(message.id, …)` (`src/utils/messageDrafts.ts` `writeDraft`) whenever the message data differs from the saved data (`typedDeepEqual`). A draft newer than the stored message replaces it at the next open (`index.tsx`, `readDrafts()[message.id]` with `draft.editedAt > message.updatedAt`). | The editor's mount effect fires `onChange` on **mount**, before any keystroke (`index.tsx`, `useEffect(() => { onChange(string); }, [string])`), and again on every change of the flattened text. | On open, the flattened text equals the stored text, so no draft is written. On an edit, the text is what the user typed. | Not shown. The mount effect runs on Desktop, Mobile and the edit page's preload, and on the engine-not-ready path. A load whose text differs on any one of them writes a draft with no edit. The released load keeps curly quotes (P-6), so at `48eb60a` the load route is right. If D-7 leads to straightening on load, the open writes a draft. | No, by the user's own act: the draft survives reload and wins at the next open; only discarding it, or saving, ends it. | AC-2.3 (load then save is the input), AC-2.12 (opening writes nothing), AC-2.19 (not-ready settles to the same text), AC-2.15 (QAF-3: load alone). NM-1. Reconciled 2026-11-26T10:16 from revision 5: AC-2.19 is the engine rejected, so the text stays as loaded for the editor's life; the not-ready path is replaced by the rejected one (X-15). |
| SE-2 | **Save overwrites the stored message.** `useApiMethods.ts` `persist` → `upsertMessage` (A-6). | The user's Save, or the save-choice dialog. The editor's text is whatever `onChange` last handed the message. | Every character the user did not change is as stored: emoji forms, the stored quote marker, curly quotes per D-7. | Each writer goes through `persist` (A-6). The editor feeds both writers the same text. | No. The site keeps no prior version of the text (UNVERIFIED: no history read this pass). M3 states that a curly quote straightened and saved is not restored by a revert. | AC-2.3, AC-2.5, AC-2.9, AC-2.12, AC-2.15, AC-2.16. |
| SE-3 | **Clipboard overwritten on copy or cut.** `onCopy.ts`, `copy(flattenNodeText(parsed), …)` (`copy-to-clipboard`). | Ctrl+C or Ctrl+X with a selection. | The copied text includes each selected line's hidden marker, as the save does (AC-2.12's "copied text"). | Copy and cut share `onCopy`. | No, by the app. | AC-2.12 (copied text); the edit class's cut member. Reconciled 2026-11-26T13:35 from revision 7's probe (`verification/020/qa/phase1/rev7/`): a copy or cut with a caret on an emoji element also writes the clipboard (`🙂`), and the cut removes the emoji. A caret off a void writes nothing. |
| SE-4 | **Pusher broadcast and database write on a local build's save** (workspace `CLAUDE.md`, "Local builds"). | A Save during UAT's or AN-6's walks. | `Messages_id_seq` above 900000000000001 before the first save. `uat-local-stack.sh up` performs and checks this (script header, read this pass). | One route: the stack script. A database stood up another way bypasses it. | No (a broadcast reaches subscribers). | The stack script; UAT and the analyst record the id range written. |
| SE-5 | **Messages on the Discord test server** (AN-6 and AN-8, the analyst's). | Test account and test bot, guild `1566742402180456559` only. | The channel is in the test guild. | Not this stage's route. | No. | `~/.claude/CLAUDE.md` "Outbound messages"; the analyst's document. |
| SE-6 | **Production deploy.** A push of website `master`. | Devops, on his approval. | Release-tip verdict (Phase 3) and his approval. | Release consequence: devops's to establish. This pass read no deploy mechanism; the plan's Header notes record `.github/workflows` absent. | Revert and push (M3). Stored text changed under SE-2 is not reverted. | M3; Phase 3. |

**No route is right by accident** at the base for SE-1, as far as this pass can tell: the load keeps the stored text. The risk is the
rebuild's change under D-7. The register goes to the implementer as input. SE-1's guard runs on all three mounts and the not-ready
path (§ Required Integration Tests).

## Blocking-condition register

This is the chain's register. Later passes append rows here and cite them. Later stage documents (the UAT document, then the
deployment record) are authoritative on each row's execution state. This table is point-in-time as of 2026-11-26T02:40Z.

**BLOCKING RELEASE CONDITION** — each pre-release item must be executed and recorded in the UAT document before merge/deploy.

| ID | Class | Condition | Primary instrument | Subject / fallback | Earliest-decidable condition | Predicted value | Failure mode | Owner | Discharging document | State |
|---|---|---|---|---|---|---|---|---|---|---|
| B-1 | observable pre-release | AC-2.9's human form (019's B-9): `> a`, Enter, `b` draws `b` inside the quote; a paste of `> a⏎b` draws `b` outside it; the same with Shift+Enter. Reconciled 2026-11-26T03:10: plus revision 2's limb, a quote line and a code line look as they do at `48eb60a` (the class contract) | Test-account browser on UAT's local build (`uat-local-stack.sh up`) | UAT, signed in to the local build. Fallback: a `browser-walker` run of 019's `run-K*.js` adapted | M2 on the chain branch; local stack up | Inside, outside, inside (Shift+Enter) | A paste carries the marker, or Shift+Enter does not: the user's message renders quoted where they did not quote | uat | UAT document for 020 (not yet written; named by the next UAT brief) | Open |
| B-2 | observable pre-release | UAT-1's cell: `> pq`, select all, Delete, then paste `> pq`, saves per AC-2.9's OQ-6 cell and never `> > pq` | Same as B-1 | UAT; fallback `browser-walker` | AN-6 has set the cell (OQ-6), and M2 has landed | Per AN-6 (not yet read). Reconciled 2026-11-26T06:18 from revision 4's AC-2.9: select all then Delete leaves one empty plain line and saves empty; the paste of `> pq` then saves `> pq`. Without the Delete, select all then a paste of `> pq` saves `> > pq`, as Discord's box does | The user's quote doubles on paste | uat | UAT document for 020 | Open; depends on AN-6 |
| B-13 | observable pre-release | AC-2.6's drop row (revision 4), walked only: a drag of selected text within the editor and a drop of text from outside it; the content lands at the drop point, an internal drag's source range is removed, the caret is collapsed after the inserted content, and a `z` typed next lands there | Test-account browser on UAT's local build | UAT; fallback `browser-walker` | M2 landed | As the row states (slate-react 0.123.0 `Editable` `onDrop`, read from code by AN-6 point 2). Reconciled 2026-11-26T10:16 from revision 5 (AF-8, Fragments): the caret is after the inserted text. A drag of a range holding an emoji picture shows the picture at the drop point. A range holding a quote line arrives with the stored marker its text gives and no other. This is the real browser's `dragstart` path, which node cannot drive (QAF-15) | A drop duplicates or loses the dragged text, or the next character lands elsewhere. Or a dragged emoji arrives as nothing, since the browser's own drag text holds no text for an image. Reconciled 2026-11-26T13:29 from revision 6 (QAF-15's fold; this register's probe in `verification/020/qa/phase1/rev6/`): the drag write itself runs in jsdom, so the walk's own part is the drop point, the move (the dragged source removed, not copied: NM-28 shows as a copy) and the browser's native drag. Reconciled 2026-11-26T13:35 from revision 7 (QAF-19): a drag of one emoji picture alone moves the emoji, and does not drop a line break or nothing | uat | UAT document for 020 | Open. Reconciled 2026-11-27T17:28 (revision 12 re-key, § Phase 1 re-key on revision 12): executed by UAT. The text-drag limbs passed. The single-picture limb failed (UAT-4 (a) and (b); both read the same on `48eb60a`). Dispositioned as stated limit X-22 under M2's cap. Closed, and re-read at Phase 2 only if the D-10 fix moves the void's pointer handling |
| B-14 | observable pre-release | AC-2.6's row "a caret placed inside an emoji element": in the content editor holding `a🙂b`, click the emoji picture, then type `z`. The saved text, read in the JSON view, is `a🙂zb`, and the caret sits after the picture. Reconciled 2026-11-27T22:04 (revision 13, D-12 and D-13; § Phase 1 re-key on revision 13): the row reads AC-2.6's click row (D-13) and arrow row (D-12). In the content editor, each from a fresh `a🙂b`: (i) click the picture, `v`; (ii) click, Backspace; (iii) click, Delete; (iv) End, Left, Left, `y`; (v) Home, Right, Right, `w`; and after (i) to (iii) a `z`. Each is read in the JSON view. Oracle limb: (ii) and (iii) are also walked in Discord's box on the test server, and the values are captured to a file (QAF-24) | Test-account browser on UAT's local build, the JSON view | UAT; fallback `browser-walker` | M2 landed; local stack up. Reconciled 2026-11-27T22:04 (revision 13, D-12 and D-13; § Phase 1 re-key on revision 13): the fix round's production commit is reviewed and its local build is up | `a🙂zb` (research P1-9, Discord's box). Reconciled 2026-11-27T22:04 (revision 13, D-12 and D-13; § Phase 1 re-key on revision 13): (i) `avb`, then `avzb`; (ii) and (iii) `ab`, then `azb`; (iv) `ay🙂b`; (v) `a🙂wb` (Discord's box: A3, A1', A2 in `verification/020/steering/arrow-oracle/README.md`; (ii) and (iii) from D-13's wording until the oracle limb reads them). Under `48eb60a` the same oracle walk shows (i), (iv) and (v) dropping the typed key, so one run discriminates. The text after this reconcile is the original minting note. Not runnable at minting: no local build is up. The node drive cannot settle it: at `48eb60a` and at `d6593c8` a headless `insertText` with the caret inside the void drops the keystroke (`verification/020/qa/phase2/caret/probe-base-48eb60a.out.txt`), a path the browser does not take | The keystroke is dropped, or lands before the picture: the user clicks an emoji and their typing goes nowhere. Reconciled 2026-11-27T22:04 (revision 13, D-12 and D-13; § Phase 1 re-key on revision 13): or the user arrows past an emoji and needs an extra press, with the key typed at the stop lost; or a click leaves the emoji in place beside the typed key | uat | UAT document for 020 | Open. Reconciled 2026-11-27T17:28 (revision 12 re-key, § Phase 1 re-key on revision 12): UAT-1 rides the D-10 fix round. Its red must express the selection slate-react places after a pointer click on the picture, read from the browser, and not `insertText` alone. Reconciled 2026-11-28T02:39 (§ Phase 2 — the UAT fix round): B-14 gains three limbs, the routes code review's Round 3 and its sub-entry left to UAT: (vi) Up or Down onto a line holding an emoji, then a key: it lands; (vii) a click on the spacer beside a picture, then a key: it lands; (viii) a click on `b` in `a🙂b🙂c`, then a key: it lands at the click. The suite meets the click, arrow and other-route rows at `4dcbf7d`. This row walks them in the browser at the fix SHA |
| B-3 | observable pre-release | AC-2.10's human form (019's B-10): typing in a 2,000-line embed description shows no visible lag | Test-account browser on the local build, with Performance timing read | UAT; fallback `browser-walker` | M2 landed | No frame over 16 ms per keystroke visible; timing read beside it | Typing stutters on long descriptions | uat | UAT document for 020 | Open. Reconciled 2026-11-27T17:28 (revision 12 re-key, § Phase 1 re-key on revision 12): executed by UAT. The prediction failed (UAT-3: 46 to 63 ms keydown to paint at 2,000 lines, against production's 60 to 83 ms). Dispositioned by the plan as stated limit X-21 under M2's cap (D-9 states the browser figure). Closed as a stated limit |
| B-4 | observable pre-release | AC-2.11's human form (019's B-11): opening and closing a fence near the top of a 2,000-line description, and making `>>> abc` at its top, give no console error; the next character lands at the caret; a reload of the saved draft shows the keystroke | Test-account browser, console read (control shown firing at 02:38Z on hooks.gg) | UAT; fallback `browser-walker` | M2 landed | 0 console errors; caret and reload as stated | An error freezes the box, or the keystroke is lost on reload. Reconciled 2026-11-26T10:16 from revision 5: AC-2.11's undo and redo human form joins this row. The plan calls it "B-11's walk", meaning 019's B-11, which is this row (QAF-16). In a 1,000-line `a🙂` embed description, open a code block on line 2, then press undo and redo. The text is kept at each step, and the console shows no error | uat | UAT document for 020 | Open |
| B-5 | observable pre-release | AC-2.13, the picker (019's B-4): a guild emoji picked into a content line, a code line and a quote line keeps every character and inserts the text form | Test-account browser on the local build, **signed in to hooks** through Discord OAuth | UAT. If sign-in cannot be completed, the limit quotes the attempt and handoff 5b19c3e4 item 1 stays the carrier (the plan's own fallback) | M2 landed; local stack; OAuth landing per the browser procedure | Text form inserted, nothing else changed | A picked emoji eats characters around the cursor | uat | UAT document for 020 | Open |
| B-6 | observable pre-release | AC-2.15's human form: typing `it’s` saves what Discord's box saved in AN-8, read in the JSON view | Test-account browser on the local build, JSON view | UAT; fallback `browser-walker` | AN-8 read; M2 landed | AN-8's literal (not yet read). Reconciled 2026-11-26T06:18 from revision 4's AC-2.15: `it’s` saved unchanged | The saved quote differs from what Discord stores | uat | UAT document for 020 | Open; depends on AN-8 |
| B-7 | observable pre-release | 019's SL-15 walk list re-walked from 019's scripts (seed 3), plus the Shift+Enter column | 019's scripts: `verification/019/qa/phase1-rev21/walk/run-K1.js`, `run-K1b.js`, `run-K2.js`, `run-K3.js`; `phase1-rev24/walk/run-K4.js`; `verification/019/qa/m6/fr6/walk/run-paste.js`, `run-drag.js`; `verification/019/qa/m6/fix/browser/gt-caret-walk.js`; `verification/019/uat/walk/b1-firefox.js` (all present, `find` at 02:35Z) | UAT, driven by `browser-walker`; fallback: QA's scripted run | M2 landed; the scripts re-pointed at the local build | Each script's recorded expectations at 019's release | A flow 019 shipped regresses in a real browser | uat | UAT document for 020 | Open (assumption, below: scripts not yet run at `48eb60a`) |
| B-8 | post-deploy-observable | M3's observable: on production hooks.gg, as the test account, compose without saving an embed description of 200 `a🙂` lines whose last line ends in a backtick, and type a backtick at the end of line 1. Read the console and the JSON view. Amended 2026-11-27T14:10 (revision 10, record `7942a664`, D-8, M3 "Post-deploy observable, the deploy moved"; critic approval `195b6aa4`): **curly-quote limb (AC-2.15)**: in the same session, compose without saving an embed description, type `it’s` (U+2019), and read the JSON view's description by code point | Test-account browser on hooks.gg; `browser_console_messages` level `error`. Curly-quote limb: the JSON view's description text, read by code point (the function is in `verification/020/qa/phase2/b8-curly-quote-base/README.md`) | QA, with the test-account browser. Fallback: a `browser-walker` run of the same steps. Reconciled 2026-11-26T03:10: revision 2 names the instrument as the page-error event; `browser_console_messages` returns uncaught page errors (control at 03:08Z, § Phase 1 re-key) | Vercel serves the release tip (devops's deploy record). The release act changes the code this row reads, so it cannot be read before. It never gates the release act | 0 console errors; the JSON view's description holds the typed backtick. **Predicted the same under `48eb60a`**: 019 released the D-28 fix, and `SlateEditor.inline-code-keystrokes-reach-the-message.test.tsx` passed at the base. So this row is a regression health check, not a fixed-versus-unfixed discriminator. The chain fixes no user-reported defect; its fired handoffs are agent records. Curly-quote limb: **U+2019** under the rebuild; **U+0027** under `48eb60a`. That base was read on production at 2026-11-27T14:08:39Z, with origin `master` at `48eb60a`, and a positive control on the same run (U+2019 typed into the JSON CodeMirror reads U+2019) shows the keystroke path delivers U+2019 (`verification/020/qa/phase2/b8-curly-quote-base/README.md`). The limb therefore discriminates, and one read refutes by construction. The limb is read only after devops's platform read (`vercel ls --prod`) shows the release tip's deployment serving the production alias. A `'` read after that is a disagreement between the two instruments, or a rebuild defect in a real browser: the reader reports it to steering as a block, naming both readings. It does not reopen the release. M3's "Base reading shows U+2019" branch does not apply. | The editor throws on a backtick in a long description in production. Curly-quote limb: the user types `it’s` and production still saves `it's`, so the rebuild is not what production serves, or it rewrites quotes in a real browser where the mounted-editor tests said it keeps them | qa | `handoff/<name>.md`, created by devops at Stage 1 (devops names it) | Open. Instrument shown at minting, 02:38Z: a planted `console.error` captured; `/message` → `/message/m/0/edit`, 0 errors on load, signed out of hooks.gg. Liveness for the "no error" absence: the planted control fired on that page before any zero is read, and the release read repeats the control first. Curly-quote limb: base reading taken 2026-11-27T14:10 (U+0027, control fired); post-deploy reading open |
| B-10 | observable pre-release | AC-2.7's divergence look (revision 2): in the content editor, `` `a ``, Enter, `` 🙂` `` shows an emoji picture on the editor's line 2 while the preview shows `` a⏎🙂 `` as code text | Test-account browser on UAT's local build, a screenshot of editor and preview side by side | UAT; fallback `browser-walker` | M2 landed; local stack up | Picture in the editor; code text in the preview (D-2's stated divergence) | The user sees the editor and preview disagree. This is the accepted divergence; the row records it. A *missing* picture means the per-line rule is not in force | uat | UAT document for 020 | Open |
| B-11 | observable pre-release | 019's B-1, editor side (revision 2, Walks): the engine's pending, resolved and rejected states. While the wasm loads, typing and pasting keep the text; once ready, lines settle with no keystroke (AC-2.19 and the engine-not-ready table); on a rejected load, no error and the text kept | Test-account browser on the local build, the wasm request throttled or blocked through the browser's network control | UAT; fallback `browser-walker` | M2 landed; AN-6's enumeration folded | Per the engine-not-ready table. Reconciled 2026-11-26T06:18: the settle half (when lines become emoji elements, and the first undo after) waits for OQ-8; the pending half is decidable at M2 | A user who types before the engine loads loses text or sees lines never settle. Reconciled 2026-11-26T10:16 from revision 5 (AC-2.19, critique F-19): the walk is the rejected state alone. With the wasm request blocked, the content editor opens; typing `a🙂` shows `a🙂` as text with no emoji picture; the JSON view holds `a🙂`. The console holds the engine's one `markdown-engine-init-failure version=0.16.0 reason=…` line and the blocked request's network error, and nothing from the editor. A prediction of no console error would fail by construction (`engine.ts` `startEngine`'s reject handler, read at `48eb60a`). The pending and settle halves are withdrawn: no mount renders the editor while the engine is pending (X-15) | uat | UAT document for 020 | Open; decidable at M2 |
| B-12 | observable pre-release | 019's B-3 (revision 2, Walks): the colouring in Chrome (AC-2.14) | Test-account browser on the local build | UAT; fallback `browser-walker` | M2 landed; AN-4 folded | As 019 released it, except the cases the M1 fold names | Colouring wrong or slow in a real browser | uat | UAT document for 020 | Open. Reconciled 2026-11-26T10:16: the M1 fold landed at revision 4 (record `b544dab`), so the dependency is discharged |
| B-9 | observable pre-release | Optional owner step (research G-1; D-2's reopening class): an account on Discord's native path types `` `a ``, Enter, `` 🙂` `` and says whether line 2 shows an emoji picture | His look, in his terms: "does the second line show an emoji picture?" | The owner, if he has such an account. No agent subject exists (the test account is on the older path, X-8) | M1 (any time) | Unknown; D-2 expects a picture | If no picture appears, D-2's premise is false and the question returns to him | — | — | **Withdrawn at minting**: no agent can run it, and the owner is no fallback subject (register rules). Its cost: D-2's unseen premise stays unseen, stated as X-8. The plan's optional owner step stays where it is, in M1 and outside this register. Recorded here for steering's rulings-file entry |
| B-15 | observable pre-release | AC-2.4's update-depth member (UAT-2; D-11): 019's caret walk, ten runs at the fix round's SHA, raises no React error #185 and leaves the editor's change handler settled | `verification/020/uat/walk/b/scripts/gt-caret-walk.js` (sha256 `51f7a110…`, only its `[port, tree]` line set to the fix build), on UAT's local production build. Per run: (1) `pageerror` events matching `#185` or `Maximum update depth`; (2) `console` `error` messages matching the same; (3) no `[role=alert]` "Something went wrong" fallback in the editor; (4) every walk row passes | UAT (a scripted walk in a running build). Fallback: a QA-run `browser-walker` of the same script against the same build. Liveness, per run and before any zero is read: a planted page error and a planted `console.error` are both captured. Base-rate control: UAT's own `pageerror` capture fired on #185 at `e97cc3b` in 2 of 4 runs (`walk/c/C3-run2-observed.json`) | The fix round's production commit is reviewed and its local production build is up. Depends on the fix's red (the deterministic discriminator, § Phase 1 re-key on revision 12) | 0 on limbs (1) and (2), (3) absent, and (4) all pass, in each of 10 runs. **Sufficiency (QAF-23):** ten clean runs refute a rate of 1/2 (0.001) or 1/3 (0.017) by chance. But the walk's rate from 2 of 4 runs has an exact 95% lower bound of 0.068, at which ten clean runs occur 0.497 of the time. So this row is the real-browser health check beside the red, never the discriminator alone | #185 still raised in the browser, so the user's editor throws during ordinary typing. Or the loop hidden (caught, deferred, or caught by the boundary), so no page error but the editor keeps re-rendering or shows "Something went wrong" | uat. Reconciled 2026-11-28T02:39 (§ Phase 2 — the UAT fix round): qa, by steering's block 22:14Z ("QA's ten-run read") | UAT document for 020, the fix round's pass. Reconciled 2026-11-28T02:39 (§ Phase 2 — the UAT fix round): this QA document, § Phase 2 — the UAT fix round | Open. Minted 2026-11-27T17:28. Limbs (2) and (3) are not shown live at minting, as no fix SHA exists; their planted control runs first in each run. Reconciled 2026-11-28T02:39 (§ Phase 2 — the UAT fix round): **EXECUTED, PASS** by QA. Fix `5b06c2e`: 0 of 10 runs; fix `c993b19`: 0 of 10; base `e97cc3b`, interleaved on the same box: 5 of 10, then 3 of 10. Console #185 and the fallback were 0 in all 40 runs, and the plants fired in 40 of 40. Desktop layout (width 1280, desktop user agent) on production builds. Limb (4)'s prediction is revised to "every row consistent, or failing only the walk's back-to-back clear": 4 rows across both trees, a key-delivery race shown by `clear-probe/` (it clears at 50 ms spacing in 8 of 8 at both trees). Captures `verification/020/qa/phase2/fix-uat2/b15/`. Closed |

## Phase 1 re-key on revision 2

Read: the plan's diff `37b92171..1bbb25cd`, every hunk. This re-key runs before implementation approval, so it covers the whole delta. The M1 fold re-keys it again (the plan's Owed re-verdicts row).

**The eight findings, as folded.** Each was checked in the delta, not in the changelog row:
- QAF-1: AC-2.2 names the 81 keys and their file. One cited path is wrong (QAF-9).
- QAF-2: AC-2.2's note; AC-2.5, and AC-2.6's paste row, place the paste after the stored marker.
- QAF-3: the typographic texts are in the corpus class, and AC-2.15 has a load-alone limb. This opens QAF-10.
- QAF-4: the surfaces are the six `Surface` values, as (surface, mode) pairs, with each criterion's domain stated.
- QAF-5: the literals go to a helper under `__tests__/helpers/`, and `roundTripInputs.ts` keeps its blob.
- QAF-6: AC-2.21 runs `next build` first.
- QAF-7: AC-2.18 is `--max-warnings=0` without `--fix`, with the warning in scope.
- QAF-8: AC-2.9 has the positive fixture and a seventh mutant.

None is open.

**Re-derived against the code this pass.**
- AC-2.10's parse unit: `parseLossless` (`website@48eb60a src/utils/markdown/engine.ts`) is the editor's only engine parse call. `git grep` over `src/components/SlateEditor` (tests excluded) finds it only in `unitParse.ts` `parseUnit`. That reaches it from `emojiLift.ts` and from `unitStyles.ts` `styleUnit`, the colouring, which `decorator.tsx` caches per unit (`styleCache`). So a mock of it counts the colouring's render-time parses too (QAF-11).
- The class contract at the base: no editor test reads `blockQuoteContainer` or `blockQuoteDivider` (`git grep -l -F`, 0 files each), the code line's class, or its `spellCheck` (`git grep -i spellcheck`, 0 lines). Only the emoji element's classes are asserted (`renderElementFactory.emoji-element.test.tsx`, its `className` expectation) (QAF-12).
- AC-2.20's skipped-case limb at the base: the offline report shows 0 pending and 0 todo (§ Method).
- M3's instrument, now the page-error event. At 03:08Z on hooks.gg `/message` → `/message/m/0/edit`, in the test-account browser, a planted uncaught `throw` from a `setTimeout` was returned by `browser_console_messages` (level `error`) as `Error: qa-020 pageerror control`. So the instrument sees the class it reads. Browser closed, caches emptied, lock read "no holder".

**Strategy additions for revision 2's new limbs.**
- **The hook (Design constraints).** AC-2.5's lag limb is its criterion. NM-17 is the mutant that discriminates it: passes applied after the inner `onChange`.
- **The engine-not-ready table.** Each row is a member with the engine held not ready. The existing harness at the base holds it (`getInitialValue.engine-not-ready.test.ts`, `withNormalizeNode.engine-not-ready.test.tsx`). Each row needs a control that the hold took effect: an emoji text loaded in the window holds no emoji element. Without that control, a row passes on an engine that was ready all along.
- **AC-2.6's table.** Each row is one member kind. The "outside the limb" rows (drop, undo and redo) get no case until the M1 fold writes them. The null-selection row needs both a mapped-selection member and a null member.
- **AC-2.15's iPhone and iPad route.** It is driven in node as `insertText` of the curly character where the user typed a straight one. Its expected value comes from AN-8, read from code. In the register it is a code-read limb, not a walk: no iPhone is on this box.

**Named mutants added** (numbering continues this document's):
- NM-17: Write. The passes run after the inner `onChange`, so their operations reach the message only with the next keystroke. AC-2.5 (the hook).
- NM-18: Engine-ready trigger. No effect re-runs the passes when the engine becomes ready. AC-2.19. NM-11 is the same class seen from the load side; NM-18 is the trigger.
- NM-19: Class contract. The quote container's `blockQuoteContainer` class is renamed or dropped, and the code line loses `spellCheck={false}`. QAF-12; the class contract.
- NM-20: Session state. The carried marker survives a change to its line's text. AC-2.9 ("carried until the line's text next changes").

**Findings, revision 2:**

QAF-9 LOW Phase 1
AC-2.2 cites the paste probe as `verification/019/impl/m6-fix5-tip-40947a6/`. That folder holds a paste run's output (`paste-differential-40947a6.json.gz`), not the probe this phase ran. The keys in `freshfail-keys-48eb60a.json` index the `ALL` list of `verification/019/code-review/m6fix3-2b82972/crprobe.paste-differential.test.tsx.txt` (its source sha256 is in `paste-diff/probe-source-sha.txt`). A key read against another run's text list may name another paste. The property wanted: AC-2.2 cites the probe source that the keys index.

QAF-10 MEDIUM Phase 1
The typographic texts now sit in the corpus class (QAF-3's fold), and AC-2.15 says "load equals typed for every member: … AC-2.1 covers them". AC-2.1 (load equals typed) and AC-2.3 ("typing it yields the same text") hold over the corpus. Both presume that Discord's box treats a curly quote the same on every route. AN-8 has not read that yet, and P-6 shows the released editor does not. If AN-8 reads, say, typed straightened and load kept, then D-7 makes the typed and loaded documents differ by design. AC-2.1 and AC-2.3's typed limb are then unsatisfiable for those texts, and the criteria contradict each other on the very members QAF-3 added. The property wanted: AC-2.1 and AC-2.3 state that a typographic text leaves their typed limb where AN-8 reads route-dependent behaviour, with AC-2.15 its sole criterion. Or the M1 fold states which holds, before any case is written.

QAF-11 LOW Phase 1
AC-2.10's parse count mocks `parseLossless`, which the colouring reaches too, through `styleUnit`, cached per unit in `decorator.tsx`. Whether the count's window includes the render that follows the keystroke is unstated. Two implementers could read the same tree differently: one counting the passes' parses alone, the other counting the passes' parses and a decorate re-parse of the edited unit. Only the second is sensitive to AN-4's run choice, under which one unit can span every line. The property wanted: AC-2.10 states the window (from the keystroke's `act()` start to its end, render included, or not) and which callers' parses count.

QAF-12 MEDIUM Phase 1
The class contract (Design constraints) is a behaviour the plan keeps. At the base, no assertion fails if it is lost, except for the emoji element. No editor test reads `blockQuoteContainer`, `blockQuoteDivider`, the code line's class or its `spellCheck={false}` (above). The rebuild replaces the quote and code element shapes, which is exactly where a rename slips. The class contract's only check is UAT's look (AC-2.9's human form), and that sees styling, not `spellCheck`. By the severity floor this is MEDIUM. The property wanted: a mounted render asserts each contract class on its construct and the code line's `spellcheck="false"`, seen red under NM-19.

The re-key's Assumption Not Checked stands as § Assumption Not Checked states: 019's walk scripts are unrun at `48eb60a`. The plan now records UAT as its owner (Testing Strategy, Walks).

## Phase 1 re-key on revision 3

Read: the plan's diff `1bbb25cd..13acaa4`, every hunk.

**QAF-9 to QAF-12, as folded.** Each was checked in the delta:
- QAF-9: AC-2.2 cites `verification/019/code-review/m6fix3-2b82972/crprobe.paste-differential.test.tsx.txt`.
- QAF-10: AC-2.15's conditional exit from AC-2.1 and AC-2.3's typed limb, decided at the M1 fold; listed in Owed re-verdicts.
- QAF-11: AC-2.10's window, on the editor without its React render, so it counts the passes' parses alone. The colouring's cost sits in the timed limb.
- QAF-12: AC-2.23, on the mounted DOM, seen red under NM-19.

None is open.

**Re-derived this pass.**
- `roundTripInputs.ts` imports only `discordInputs` and `markdownGenerator` (`git show 48eb60a:…`, its two `import` lines), as revision 3 states.
- The class contract's source: `renderElementFactory.tsx` at `48eb60a` renders `className="codeBlock" spellCheck={false}`, `className="blockQuoteContainer"` with a `blockQuoteDivider` span, and `classNames('inline-element inline-void', isEmbed && 'inline-element__embed')`, as AC-2.23 lists. It also renders `className='discord-visualizer__emoji'` on the emoji image (QAF-13).

**Strategy additions for revision 3's new limbs.**
- **The Undo constraint.** Every pass operation lands in its edit's batch, and the passes after an undo or redo apply none. On the prototype this is AN-1's read. In M2 it is a mechanism rule with no criterion of its own until the M1 fold writes AC-2.6's undo row and the engine-ready rule. NM-21 is the mutant it owes once the fold names its criterion. The instrument is the `editor.apply` spy the plan names, counting operations from the undo's call to the end of its flush.
- **AC-2.6's two new rows** (an emoji element removed; a line join). Each gets a member on line 0, a middle line and the last line, with the expected text written by hand. The join row's control is the quote-unmaking row, which is the same keystroke on a quote line's start and has a different expected caret.
- **AC-2.23.** Coverage is per construct and per full-mode surface. The control in the other direction is a plain line, which holds none of the code or quote classes.

**Named mutant added:**
- NM-21: Undo. A pass applies an operation after an undo or redo, so a later redo replays its batch at stale paths. This is the Undo constraint; its criterion is set by the M1 fold (AC-2.2's undo members, AC-2.6's undo row).

**Finding, revision 3:**

QAF-13 LOW Phase 1
AC-2.23 and the class contract list six class names. The editor's emoji image also renders `className='discord-visualizer__emoji'` (`website@48eb60a src/components/SlateEditor/utils/renderElementFactory.tsx`), which `src/app/_styles/visualizer.scss` styles. At the base, only `renderElementFactory.emoji-element.test.tsx` reads it, and that is a test M2 may retire under AC-2.20. A rebuilt emoji element that drops the class draws an unstyled image in the editor, and no criterion fails. The property wanted: the class contract lists `discord-visualizer__emoji` on the emoji image, and AC-2.23 asserts it.

## Phase 1 re-key on revision 4

Read: the plan's diff `13acaa44..b544dab`, every hunk, and the analysis where the plan cites it.

**Folded.**
- QAF-13: the class contract and AC-2.23 now list `discord-visualizer__emoji` on the emoji image.
- NM-21: AC-2.24 (history) is its criterion, seen red under it.

No QA finding is open.

**The question the plan puts to QA: is each defect M1 found escaped (Test Conventions, Axiom B)?**

Yes, for both, and for UAT-1's cell too. Axiom B admits "a release that shipped the defect". Each defect was run at `48eb60a`, and `48eb60a` is a released tree: `deployment/closed/019-slate-formatting-discord-engine-deployment.md`, `Status: Released`, "website master 48eb60a pushed 2026-11-25T17:39Z". The runs:
- the undo of a merge of two quote lines drops a marker (analysis AN-1 point 3; `verification/020/analysis/prototype/merge-undo.jsonl`);
- redo after typing an emoji while the engine loads corrupts the text (AN-1 point 5; `an1-engine.test.ts.txt`);
- UAT-1, select-all then Delete over `> pq` saves `> ` (steering's run at `48eb60a`, `verification/020/steering/quote-paste-refutation.md`).

So a bug-form test is earned for each. Its one provenance line is `// escaped: deployment/closed/019-slate-formatting-discord-engine-deployment.md`. The spec-form test the plan's criteria already state (AC-2.2's named members, AC-2.9's select-all cell, AC-2.24) needs no provenance line, and remains the default. The suite needs one form or the other per defect, never both for the same surface.

**AN-7's base restore limit, checked against AC-2.11.** The analysis states that undo did not restore the text on 12 base cells. Those 12 are all AC-2.10 keystroke cells:
- `verification/020/analysis/an7/base-changed-all.jsonl`, split by its `an` field: 170 `AN-7 keystroke` rows (158 restored, 12 not), all on `quote` and `fencedQuote` Backspace and Delete;
- 32 `AN-7 other-lines` rows, all restored;
- `base-changed-other-supplement.jsonl`: 6 rows, all restored.

So every `48eb60a` figure AC-2.11's ceiling reads was taken over a restored text. AC-2.10 compares against 16 ms, not against the base, so the 12 doubtful cells bear on no limb.

An instrument note for Phase 2: a bench that re-reads the base on its own probe (AC-2.11 allows it) restores each sample by reloading the value, never by undo, wherever the member is a Backspace or Delete on a quote text. The base's undo is the defective path there.

**Strategy for revision 4's new and changed limbs.**
- **AC-2.24.**
  - Population: the edit class × N of 5 and 200 × plain and `a🙂`, on `embedDescription`.
  - The positive control: the spy counts at least one pass operation inside the edit's own batch on a member that makes structure (a fence keystroke).
  - The negative control: NM-21.
  - "Lands in the batch of the edit" is read from `editor.history.undos` (the last batch's operation count against the spy's count for that flush). A spy alone cannot tell which batch an operation landed in.
- **AC-2.15, kept curly quotes.** 4 code points × typed, pasted, loaded then edited (same line, another line), plus the iPhone route as inserted text, on six surfaces in the modes each admits. The two mutants are the released repair and straighten-on-load-only. The load-alone member stays (SE-1). SE-1's route is now right by design: the load keeps the stored text.
- **AC-2.9's two select-all cells.** Each has its own expected save (`` (empty) then `> pq` `` with Delete; `> > pq` without Delete). One fixture runs each, so a mutant that collapses the two sequences into one rule reddens one of them.
- **AC-2.10.** The count is operations alone now, in the window the plan states. The every-line rewrite mutant is its discriminator. The parse-count mutant (NM in revision 3's text) is retired with the limb.
- **AC-2.11.** The base figures are read from `verification/020/analysis/an7/summary.txt`. For the four fence members over `a🙂` lines nothing is owed until OQ-9 is folded.
- **AC-2.19.** The window is stated. The settle limb waits for OQ-8. Until then, the strategy owes only the engine-not-ready table's rows, each with the hold-took-effect control (re-key on revision 2).
- **AC-2.8.** The property holds by construction of one reader. Its discriminator is the plan's second-reader mutant. B1's 12 texts are residue (X-14), not members.

**Finding, revision 4:**

QAF-14 LOW Phase 1
AC-2.6's undo and redo row takes its expected selection from "the selection `48eb60a`'s history restores on the same sequence". On the members revision 4 adds to the edit class, `48eb60a` is the defective tree:
- the undo of a merge of two quote lines (`48eb60a` restores `> a⏎b⏎> c` for `> a⏎> b⏎> c`);
- the engine-not-ready redo (`48eb60a` corrupts `a🙂b🙂` into `ab🙂🙂`).

A selection read from a tree whose text is wrong is no oracle for the right text. The row also leaves unsaid how a test at the tip obtains `48eb60a`'s selection, since the suite runs one tree. The property wanted: for those members the expected selection is written by hand, from the restored text. For the rest it is a literal frozen from a captured `48eb60a` run (AN-1's capture, named by path), never computed at test time from the base code.

## Phase 1 re-key on revision 5

Read: the plan's diff `b544dabc..3e03c7ea`, every hunk, and the analysis's AN-9 captures where the plan cites them. This is still before implementation approval, so the whole delta is re-keyed.

**QAF-14, as folded.** AC-2.6's undo row now names its captured domain. Its expected selections are base literals frozen from the two captures. The merge-undo member's selections are written by hand. Each premise was checked at the captures this pass (counts in `verification/020/qa/phase1/rev5/literal-domain-counts.txt`):
- `verification/020/analysis/prototype/an1.jsonl` holds 28 rows with `an: "AN-1"` and `form: "base"`. That is 7 members × 4 cells. Every one of the 28 carries `sel` after the edit, the undo and the redo, so the file holds 84 points. `undo.textIsBefore` is true on all 28, so on none of these cells is the base undo the defective path the literal would freeze. The merge-undo member is not among the 28; its runs are in `merge-undo.jsonl`. So the hand-written exception and the frozen domain do not overlap.
- `verification/020/analysis/an9/an9a-forms-rebuild-clean-sel.jsonl` holds 10 rows with `editor: "base"` and `form: "48eb60a"`: the four fence members and the `a🙂` control, at 8 and at 200 lines. Each carries `selAfterEdit`, `selAfterUndo` and `selAfterRedo`, so the file holds 30 points.
- The hand-written merge-undo selections are what `slate-history` restores: undo sets the batch's `selectionBefore`, which is the caret at the Delete, and redo sets the selection after the Delete.

QAF-14 is closed. Strategy for the row: the literals ship in a helper under `__tests__/helpers/`, with the source file and row key named beside each. No test reads the record (QAF-5's discipline). A literal frozen wrong shows as one cell red against both base and tip, so Phase 2 spot-checks three literals against the capture.

**AC-2.11, the new undo and redo limb.** The plan's base figures match `an9/an9a-abba2-summary.txt`: undo 1,572, 529, 145 and 392 ms; redo 519, 1,561, 390 and 142 ms. Each is the mean of the two base runs' medians (for example undo (1,568.9 + 1,575.1) / 2). Every base row reads `texts-ok True`, so the harness's untimed restoring undo returns the base to its text on these four members. The base-restore hazard from revision 4's note (quote Backspace and Delete) does not apply here. Strategy:
- The bench is AN-9 point 7's harness, ABBA-paired, five rounds of 11 samples, with the load beside each round. Its output goes under `verification/020/` as it is produced.
- The control that the timed undo did undo: the text after the timed undo equals the text before the edit, and after the redo it equals the edited text, on every sample. A sample where either check fails is a failed sample, never a time.
- The mutant that discriminates the limb is NM-26 (below). No functional case can see it, because the text is right under it. Only the redo time can.

**The passes' line write.** Its structural rules (one replacement per line, inside one `withoutNormalizing`, the selection's line and quote lines excepted) have no functional criterion of their own, by the plan's design. AC-2.10's operation count and AC-2.11's timed limbs are their criteria. NM-26 and NM-27 put that on record. The selection-line exception is functional: AC-2.6's undo row's 30 AN-9 points and AC-2.24 read it.

**AC-2.19, the engine rejected.** At `48eb60a`, `src/utils/markdown/engine.ts` holds `let state: EngineState = 'pending'`. `startEngine` memoises `initWasm()` and calls `settle('rejected')` from the reject handler, after a `console.error` of `markdown-engine-init-failure version=… reason=…`. `parseLossless` returns `undefined` unless `state === 'resolved'` (read this pass). Strategy:
- **How a test reaches the state.** Mock `@discord/markdown-wasm`'s `init` to reject, then let the real `startEngine` settle. Vitest gives each file a fresh module registry. A test must not mock `useEngineState` or `engineState` alone: that skips the module's own check, and the plan's second mutant (an engine call with no state check) then passes.
- **The control that the hold took effect.** Assert `engineState() === 'rejected'` before the mount. Pending and rejected are the same editor path (the plan says so), so without this a test running on a pending engine passes every row.
- **The positive control.** A sibling with `init` resolving, on the same harness, makes the emoji element for `a🙂`. Without it, a harness whose mock never lets the engine resolve is indistinguishable from a correct rejected run.
- **Population.** Four full-mode and two partial-mode surfaces × the corpus and sized classes × the edit class, as the criterion states. The table's AC-2.7 row ("no emoji element, the text kept, for the editor's life") is read after every member, and after an undo and redo of it.
- **AC-2.4's "raises no exception" in this state.** The engine's init-failure `console.error` is emitted once, at the settle, before any mount. It is the engine's line, and it is not an exception. A `console.error` spy installed after the settle reads 0 lines from the editor.

**The edit class's drop and foreign-fragment members (AF-8).** Each risk sub-class gets a fixture where it alone carries the decision, and a member in both directions:
- An emoji element in the dragged range comes back as an emoji element. A carried quote marker arrives on no line where the fresh load builds none. A code line's state is rebuilt from the text, never carried from the fragment.
- A foreign fragment as `application/x-slate-fragment` beside `text/plain`. Another as a `data-slate-fragment` attribute in `text/html` beside `text/plain`. Each inserts the `text/plain` alone; the fragment's nodes carry `carried: true` and a code state that the text does not give.
- A foreign fragment with no `text/plain`. Under option (a), `insertTextData` finds no text, so nothing is inserted and nothing throws. This is the edge the class names least clearly. Phase 2 reads what the tip does here and states it beside the expectation.
- The valid equivalent: a plain `text/plain` paste of the same text inserts it unchanged. A fix that refuses every data transfer fails it.
- The drag half needs the mounted editor, not node (QAF-15).

**A foreign-fragment source checked from the user's side.** Users copy from Discord's own box, which is a Slate editor (`data-slate-editor="true"`). At 10:13Z, in the stage browser on the test guild (nothing sent, the draft cleared), a copy from that box wrote `text/plain` alone: `qa probe a:slight_smile:`. It wrote no Slate fragment and no HTML, and its handler prevented the default (`verification/020/qa/phase1/rev5/discord-box-copy-types.md`). So Discord's box is no source of foreign fragments, and no walk row is minted for one. The foreign-fragment member stays a node case. A drag from Discord's box was not read.

**Named mutants.** Retired with the window they guarded (X-15; critique F-19): NM-11 (lines built before the wasm loads are never rebuilt once ready) and NM-18 (no effect re-runs the passes at ready). No production editor sees the engine become ready. Added:
- NM-22: Engine rejected. An emoji element is made from a parse the editor does not have (a fallback detector when `parseLossless` returns `undefined`). AC-2.19.
- NM-23: Engine rejected. The passes call the wasm parse with no check of the engine's state. AC-2.19, and AC-2.4 in that state.
- NM-24: Fragments. `insertFragmentData` is left as slate-dom's, which inserts the fragment's nodes whole. AC-2.2's drop and foreign-fragment members.
- NM-25: Fragments. The drag's `text/plain` is slate-dom's DOM clone, so an emoji image's text is lost. AC-2.2's drop member, discriminated only on the mounted editor (QAF-15).
- NM-26: Line write. A line's code state is written as a separate `set_node` beside its replacement. AC-2.11's redo limb, by time alone (AN-9 point 7 measured this form missing redo on 2 of 4).
- NM-27: Line write. The replacements run outside `Editor.withoutNormalizing`. AC-2.10's operation count and AC-2.11's timed limbs. It may be equivalent on both. Phase 2 runs it and dispositions it by the run, never by argument.

**Side-effect register.** SE-1's guard cell is reconciled below. The drag writes to the drag's own data transfer, not the system clipboard, so it adds no route to SE-3. Copy and cut stay `onCopy`'s.

**Register sweep.** Predicate: every row whose cells cite the engine's pending or ready window, OQ-8, OQ-9, AN-9, AC-2.6's drop row, AC-2.11, or AC-2.19. Matched: B-4 (AC-2.11), B-11 (the engine walk) and B-13 (the drop row). Each is re-specified in its own cell, with a dated reconcile line. Checked and cleared: B-1, B-2, B-3, B-5, B-6, B-7, B-8, B-10 and B-12. B-12's "depends on the M1 fold" has been discharged since revision 4. B-9 is withdrawn. The instance that prompted the sweep was B-11's "settle" half, and it falls inside the predicate. No row is minted this pass.

**Findings, revision 5:**

QAF-15 MEDIUM Phase 1
The drop member's drag half cannot be driven in node as written. The edit class drives the drop "in node as `editor.insertData` with a data-transfer stub" that "holds the drag's `text/plain` and an `application/x-slate-fragment`". The data a drag writes comes from `setFragmentData(…, 'drag')`. In slate-dom 0.123.0 (`dist/index.js`, `withDOM`'s `e.setFragmentData`, read this pass) that calls `DOMEditor.toDOMRange(e, selection)` and `domRange.cloneContents()`, which need a rendered DOM. So in node there are only two ways to fill the stub. Either the test writes the `text/plain` itself, which supplies the quantity under test: the plan's override (the drag writes `onCopy.ts`'s text) is never run, and the mutant AC-2.2 says the member is "seen red against" (`text/plain` from slate-dom's DOM clone, NM-25) cannot redden. Or the drag call throws, and the test goes red for a crash rather than for the lost emoji. The property wanted: the drag half runs on the mounted editor in the `dom` project, through `ReactEditor.setFragmentData(editor, dataTransfer, 'drag')` over a range holding an emoji element, and the drop consumes the data that call wrote. The expected text is written by hand, never computed with `flattenNodeText`. NM-25 is seen red there by the lost emoji. The drop half may stay in node.

QAF-16 LOW Phase 1
AC-2.11's undo and redo limb points at two things it does not hold. "B-11's walk, extended" means 019's B-11 (the plan's Walks list cites 019's IDs). In this chain's register, B-11 is the engine-state walk, and AC-2.11's walk is B-4. "In the member order above" orders the base figures, but AC-2.11 states no order for the four members. The order is the one `an9a-abba2-summary.txt` prints. A reader pairing the figures in any other order sets the wrong ceiling on three members: undo's 1,572 ms on the Backspace member, for example, gives it three times its base. The property wanted: the limb names each member beside its undo and redo figure, and names its walk as 019's B-11 or as this register's B-4.

## Phase 1 re-key on revision 6

Read: the plan's diff `3e03c7ea..517ac1f1`, every hunk, and the parts of steering's refutation summary the plan cites (`verification/020/steering/an7-refutation/own/summary.txt`).

**QAF-15 and QAF-16, as folded.** Each was checked in the delta:
- QAF-15: the drop member is now two halves. The drag half runs on the mounted editor in the `dom` project. The drop half consumes what the drag wrote, and may run in node. The expected text is written by hand. AC-2.2 is red against NM-25 and against AF-9's prop form.
- QAF-16: AC-2.11's undo and redo figures are now listed by member. They match `an9a-abba2-summary.txt` member for member. The walk is named as "019's B-11, which QA's register numbers B-4", there and in RK-2.

Both are closed.

**The run the plan assigns to this phase: does jsdom drive the drag half?** Yes. It was run at website `48eb60a`, in a `git archive` export, under `unshare -rn` inside a capped `systemd-run` scope, in the `dom` project, using the base's own `mountedEditor` helper (blob `b9b452ac` in both tree and export). The engine was started, so `a🙂` loads as an emoji element. The capture is in `verification/020/qa/phase1/rev6/`: the probe source as `.txt`, its sha256 and identities, and the run's output. Exit 0, 3 passed. Results:
- **Plain control.** `ReactEditor.setFragmentData(editor, data, 'drag')` over `abc` writes `application/x-slate-fragment`, `text/html` and `text/plain`; `text/plain` is `abc`. So `toDOMRange` and `cloneContents` run in jsdom, and the harness reads what the DOM clone holds.
- **Emoji.** Over `a🙂b`, with an `emoji` element in the tree, the same call writes `text/plain` = `a\nb`. The emoji is lost and a line break is gained. The fragment does carry the emoji element. This is NM-25's signature, live at the base, and the plain control on the same run is the positive control showing the difference is the emoji.
- **Dispatched `dragstart`.** A `dragstart` event dispatched on the editable's `[data-slate-string]` span, with the data-transfer stub as `dataTransfer`, reaches slate-react's `onDragStart` and the same write: the three types, `text/plain` = `a\nb`.

So the drag half needs no walk fallback. RK-4's walk keeps the drop point (`caretRangeFromPoint`) and the browser's native drag. My revision-5 assumption (jsdom drives `setFragmentData` on a mounted editor) is closed by this run.

A consequence for the expected text: under option (a) without the wrapper, a drop of a dragged `a🙂b` saves `a⏎b`. A test whose hand-written expectation is `a🙂b` is red at the base's drag write on two counts, the lost emoji and the added break. That is the discriminator NM-25 needs.

**Where a move is made (read this pass).** slate-react 0.123.0 `dist/index.js` `Editable`:
- `onDragStart` sets `state.isDraggingInternally` and calls `ReactEditor.setFragmentData(…, 'drag')`, only when `isEventHandled(event, attributes.onDragStart)` is false.
- `onDrop` takes the dragged range from `editor.selection`, selects the drop range, then deletes the dragged range only when `state.isDraggingInternally` is set. Then it calls `ReactEditor.insertData`.

So a drop half that calls `editor.insertData` alone inserts a copy, and the source range stays. QAF-18 follows from this.

**Strategy for revision 6's limbs.**
- **The drag half.** Dispatch `dragstart` on the mounted editable over a range holding an emoji element, a carried quote line and a code line, and read the stub. The expected `text/plain` is written by hand. Mutants: NM-25 (no wrapper: DOM-clone text) and NM-28 (below). The plan's wrapper calls the original first, so the stub also holds `application/x-slate-fragment` and `text/html`. Under option (a) no path of the site's reads them, so Phase 2 asserts their presence only where a criterion names a reader.
- **The drop half.** Node, `editor.insertData` with the stub the drag half wrote, frozen as a literal from the mounted run. What removes the dragged range is QAF-18's question.
- **The copy route, unchanged.** The plan states the wrapper does not change what a copy writes, because `onCopy.ts` writes its own `text/plain` through `copy-to-clipboard`. The existing `onCopy.cut.test.tsx` is that guard, but it replaces `editor.setFragmentData` with its own function (`writeFragmentLikeSlateDom`), which hides the wrapper. So at Phase 2 one copy case runs with the wrapper installed and asserts the `copy` mock's text: `a🙂c` for `a🙂c`.
- **The line write's plain and empty readings (AF-10 (b)).** The plan restates steering's worst ratios. They match `own/summary.txt`: edit 0.55 / 0.63 / 0.70; undo and redo up to 1.04. Every row reads `freshdiff-nonzero 0 textsok True`. The plan's own limits are carried to Phase 2 as owed there: AN-7's keystroke texts (`fencedQuote`, `manyUnit`, `codeLineEnter`) and the quote members are re-timed on the tip by AC-2.10 and AC-2.11's bench.
- **X-18 (fences over quote lines holding emoji).** It is a stated limit with a carrier. It removes nothing functional: AC-2.2, AC-2.4 and AC-2.9 still run their members over `fencedQuote` texts. No case is owed for the cost.

**Named mutant added:**
- NM-28: Fragments. The drag write sits in an `onDragStart` prop that marks the event handled. `text/plain` is then right, but `isDraggingInternally` is never set, so a move becomes a copy. AC-2.2's drop member, through `onDrop` (QAF-18). The drag half alone cannot see it.

**Register sweep.** Predicate: every row whose cells cite the drag or drop, AC-2.11's undo and redo limb, the line write, X-17 or X-18. Matched: B-4 (AC-2.11's walk) and B-13 (the drop). B-4 needs nothing: the plan now names it as this register's B-4. B-13 is reconciled in its own cell: the drag half's write runs in jsdom, and the walk keeps the drop point, the move and the browser's native drag. Checked and cleared: B-1, B-2, B-3, B-5 to B-8, B-10, B-11 and B-12. B-9 is withdrawn. No row is minted.

**Findings, revision 6:**

QAF-17 LOW Phase 1
X-17 now gives a false reason. Its reason column says "only those four [the fence members over `a🙂` lines] have a `48eb60a` undo and redo reading (AN-9 points 7 and 8)". Steering's refutation run, which revision 6 cites in the line write, now gives `48eb60a` undo and redo readings for the same four fence members on the plain fill to 2,048 lines and the empty fill to 4,097 (`verification/020/steering/an7-refutation/own/summary.txt`). The base undo there is up to 9,202 ms. AC-2.11's undo and redo limb binds only the `a🙂` fill at 1,000. On those fills a tip whose undo of a fence over 4,097 empty lines took 1.3 times the base (12 s rather than 9.2) passes every criterion. The property wanted: either the limb extends to the four fence members at the plain and empty top sizes, with those bases named by member and file, or X-17 states that the readings exist and gives the reason the limb leaves them out.

Reconciled 2026-11-26T13:30, in answer to the planner's question (record `c55e8974`). Leaving the timed bench out is sound on cost. At the plan's own sample count (5 rounds of 11, each sample an edit, a timed undo, a timed redo and an untimed undo, ABBA on both trees), the empty fill alone runs about two hours. But X-17's remaining ground, "AC-2.11's work-per-line count bounds the replayed work", does not cover these fills:
- that limb runs on the `a🙂` texts only;
- it bounds growth from 200 lines to 1,000 (at most 10 times), not operations per line;
- NM-26, the unfolded form at 3 operations a line, which AN-9 point 7 measured missing redo, is linear and passes it.

The binding that costs no time: in `pnpm test`, the four fence members on the plain and empty fills at 200 lines apply at most the measured form's operations per line whose code state changes (2 for a replaced line), counted with AC-2.10's spy. The measured form is the one steering's run timed within. NM-26 is seen red there. This refines the property QAF-17 wants and does not move its severity. Corrected 2026-11-26T13:43: "NM-26 is seen red there" was wrong, and the error was mine. On the plain and empty fills NM-26 applies 1 operation a line (AN-9 point 9, run), so it passes the bound. The limb's red-line there is NM-30 (§ Phase 1 re-key on revision 8).

QAF-18 LOW Phase 1
The drop member's expected text says the dragged range is "moved to the drop point". Neither half as written produces a move:
- The node drop half calls `editor.insertData` only. In slate-react 0.123.0 the dragged range is removed by `Editable`'s `onDrop`, under `state.isDraggingInternally`, which only `onDragStart` sets (read above). So a literal implementation inserts a copy. It then either fails on a correct tree, or the test removes the range itself and so supplies the behaviour under test.
- The drag half calls `ReactEditor.setFragmentData` directly, which bypasses `onDragStart`. So NM-28 (a handled `onDragStart` prop, under which a move becomes a copy) reddens nothing in the suite.

The probe shows a dispatched `dragstart` reaches `onDragStart` in jsdom (above). The property wanted: the drag half is driven by a dispatched `dragstart` on the mounted editable rather than a direct call. The drop half's drive names its removal of the dragged range as slate-react's `onDrop` step, stated as the drive and not counted as evidence of the move. The move itself (the source removed, not copied) is B-13's walk, with NM-28 named there as the failure it would show.

## Phase 1 re-key on revision 7

Read: the plan's diff `517ac1f1..058fac70`, every hunk, and steering's ruling block 2026-11-26T13:33Z (`steering/020-rulings.md`, record `744faef`).

**QAF-17 and QAF-18, as folded.** Each was checked in the delta:
- QAF-17: AC-2.11 gains "Operations per changed line", as the reconcile note proposed. Its changed lines are counted from the test's own literal, and it is red under NM-26. X-17 states steering's readings and the cost reason.
- QAF-18: the drag half is a dispatched `dragstart`. The drop half's deletion is named as the drive and not as evidence. The move and NM-28 are on B-13's walk, and the plan states that the drop case does not guard NM-28.

Both are closed.

**The caret copy and cut member (critique F-23), checked at the base.** A second probe ran at website `48eb60a`, in a `git archive` export, under `unshare -rn` inside a capped scope, in the `dom` project, with the base's `mountedEditor` helper and `onCopy.ts` (both blob identities match the export). `copy-to-clipboard` was mocked. The capture is in `verification/020/qa/phase1/rev7/`: source, sha256 and identities, and output. Exit 0. Results:
- **A caret on a plain line (`abc`) and on a quote line (`> abc`), copy and cut.** No `setData` call, no `copy-to-clipboard` call, and the text is unchanged. This confirms the plan's premise and expected value for the member.
- **A caret on an emoji element (`a🙂b`, the selection collapsed at the void), copy.** `copy-to-clipboard` receives `🙂` (`text/plain`), and the text is unchanged. Cut sends the same, and the emoji element is removed. The route: slate-dom's `setFragmentData` writes on a collapsed selection when it starts on a void, so `onCopy.ts` finds a fragment and copies its flattened text.
- **A `dragstart` on the emoji picture alone** (target the `img`). slate-react's `onDragStart` selects the void, and that selection is collapsed (`{path:[0,1,0],offset:0}` at both ends). The base's DOM clone writes `text/plain` = `\n`.

**What this means for the wrapper's condition.** "Only where the original wrote" has three return paths to keep apart: no selection (no write), collapsed off a void (no write), and the rest, collapsed on a void included (write). The plan's members are an expanded drag range and carets on plain and quote lines. They cannot tell "only where the original wrote" from "only on an expanded selection", because the two differ only on a collapsed selection on a void. On that path:
- A drag of one emoji picture is the user's ordinary way to move an emoji. Under option (a), a wrapper keyed on an expanded selection leaves the DOM clone's `\n`, so the drop inserts a line break and the emoji is gone. At the base the same drag moves the emoji, because the fragment insert wins. So this is a behaviour the change preserves (QAF-19).
- The copy and cut of a caret on an emoji are unaffected by the wrapper's keying: `onCopy.ts` reads only the fragment from its stand-in object. They are still the control in the other direction for F-23's member. A fix for F-23 that refuses every collapsed copy (an `onCopy.ts` guard on `Range.isCollapsed`, say) would stop a clicked emoji from being copied or cut. The expected values are written by hand: `🙂` to the clipboard; on cut, the emoji element removed and the text `ab`.

**Under steering's ruling (block 13:33Z).** A finding below HIGH on this limb is recorded in the plan as a stated limit and carried to code review and QA Phase 2, with no revision. So QAF-19 does not wait on a revision. Phase 2 runs its two members on the tip whether or not the plan writes them as criteria, and it reports NM-29 (below) by its run.

**Strategy for revision 7's limbs.**
- **The caret copy and cut member.** Plain and quote carets: no `setData`, no clipboard call, the text unchanged. The plan's mutant (a wrapper writing on every return path) writes `> ` on the quote caret. The other direction is the emoji caret, as above.
- **Operations per changed line.** The count runs on the plain `a` and empty fills at 200 lines, with the changed-line count taken from the literal. The positive control on the same run: a keystroke that changes no code state applies 0 pass operations under the same spy, so a spy that never fires cannot pass. NM-26 is seen red. NM-27 (outside `withoutNormalizing`) is dispositioned by its run on this limb as well.
- **X-18's carrier.** Its measurement clause is dropped (critique F-24). It remains a stated limit and needs nothing from QA.

**Named mutant added:**
- NM-29: Fragments. The wrapper writes on an expanded selection only (`Range.isExpanded`), not where the original wrote. A dragged single emoji picture drops as a line break. QAF-19's drag member.

**Side-effect register.** SE-3 is reconciled in its own cell: a copy or cut with a caret on an emoji element also writes the clipboard (`🙂`), and a cut there removes the emoji.

**Register sweep.** Predicate: every row whose cells cite the drag or drop, copy or cut, AC-2.11, X-17 or X-18. Matched: B-4 (AC-2.11's walk) and B-13 (the drop). B-4 needs nothing: the new limb is a count in `pnpm test`, not a walk. B-13 is reconciled in its own cell: dragging an emoji picture alone moves the emoji. Checked and cleared: B-1, B-2, B-3, B-5 to B-8, B-10, B-11 and B-12. B-9 is withdrawn. No row is minted.

**Finding, revision 7:**

QAF-19 MEDIUM Phase 1
The Fragments constraint's condition "only where the original wrote" has no member where it alone carries the decision against the nearest wrong reading, "only on an expanded selection". The two differ only on a collapsed selection on a void. slate-react 0.123.0's `onDragStart` makes exactly that selection when a user drags an emoji picture: at `48eb60a`, a `dragstart` on the `img` leaves the selection collapsed at the void, and slate-dom writes `text/plain` = `\n` (rev7 capture). The plan's drag member is an expanded range, and its caret members are on plain and quote lines, so a wrapper keyed on `Range.isExpanded` passes every case it names. Under option (a) that wrapper drops a dragged emoji picture as a line break. At the base the same drag moves the emoji, so this is a preserved behaviour with no assertion that fails when it is lost, MEDIUM by the severity floor. The property wanted:
- the drag half gains a member that drags one emoji picture, with the expected `text/plain` `🙂` written by hand, seen red under NM-29;
- the caret copy and cut class gains its other direction: a caret on an emoji element copies `🙂` and cut removes the emoji, as at `48eb60a`.

Under steering's ruling of 13:33Z, this is recorded as a stated limit and carried to code review and QA Phase 2. Phase 2 runs both members on the tip.

## Phase 1 re-key on revision 8 (AC-2.11's operations-per-changed-line limb)

Read: the plan's diff `058fac70..2db817c6`, every hunk, and analysis § AN-9 (a) point 9 (record `8e7c9eb7`) with its captures `verification/020/analysis/an9/an9a-opcount-*.jsonl`. Revision 8 changes this one limb. The rest of the strategy stands as re-keyed on revision 7.

**The figures, re-derived from the captures.** All four runs read `exit=0`. Pass operations at 200 lines on `embedDescription`:
- The folded form (`rebuild-clean-sel-fold`) reads 394 for the line-2 members and 199 for the mid-text members, on the plain, empty and `a🙂` fills alike. That is 2.00 a line over 197 changed lines and 1.99 over 100. The mid-text count is 2 × 99 + 1: the line holding the selection is written by `set_node` (Design constraints, The passes' line write).
- NM-26's stand-in (`rebuild-clean-sel`) reads 197 and 100 on the plain and empty fills (1.00 a line), and 591 and 298 on `a🙂` (3.00 and 2.98).
- The plan's changed-line counts (197 and 100) and its per-line figures match the captures.

**Correction (mine).** My reconcile note under QAF-17 (record `47f29fc`) said NM-26 "is seen red" on the plain and empty fills. That was a prediction by construction, never run, and it was wrong. NM-26 adds a separate `set_node` only where the emoji pass also replaces the line. On a fill with no emoji, nothing is replaced, so it applies 1 operation a line and passes an upper bound of 2. AN-9 point 9 ran it and found this. The limb's discriminator on those fills is NM-30 below. The note is corrected in place, beside its text.

**Named mutant added:**
- NM-30: Line write. A line the passes replace is built without its new code state, and the code state is then written by a separate `set_node` on the same line. The constraint forbids this ("Code state is never a separate `set_node` on a line that is also replaced"). Slate applies the `set_node` because the properties differ, so the line costs `remove_node`, `insert_node` and `set_node`. That is 3 a changed line on every fill, and so on the plain and empty fills too. The prediction (591 and 298 at 200 lines, against the limb's 394 plus the keystroke's own) is by construction from the prototype's `codePass` (`verification/020/analysis/prototype/src/passes.ts.txt`, its folded branch), not run. It counts as evidence only once the implementer's red run shows it. Point 9's harness (`run-an9a-opcount.sh.txt`) is the instrument. AC-2.11's operations-per-changed-line limb on the plain and empty fills.

**Strategy for the limb at Phase 2.** NM-26 is the red-line on `a🙂` and NM-30 on plain and empty. Each is read from its recorded red run, with the cases each reddened named. The positive control stays as stated at revision 7: a keystroke that changes no code state applies 0 pass operations under the same spy. A count under the bound (the 1-operation `set_node` form on plain lines) passes the limb, by design: the limb is an upper bound, and the cheaper form replays less.

No finding. No register row is touched: B-4 is a walk, and this limb is a count in `pnpm test`.

## Phase 1 re-key on revision 12 (the M2 fix round: AC-2.4's update-depth member)

Written 2026-11-27T17:28. The planner (planner-hooks-020) named this re-key for revision 12 (record `fe796902`), to land before the fix round's red. It
folds every revision since revision 8. Revisions 9 and 10 moved M3 alone: B-8 was amended at `dacc399e`, and no M2 criterion moved.
Revision 11 moved the Value Statement, D-9, D-10, X-19's picture-drag clause and X-20 to X-22. Revision 12 moved AC-2.4's
update-depth member, RK-1's member line, D-11, the cap's constraint entry, X-20 (withdrawn), and X-21's and X-22's reason cells. The
plan's Reading Order rows for revisions 11 and 12 name QA's part: B-3 against X-21, B-13 against X-22, and this re-key. Read: revision
12's AC-2.4 and its new member, D-10, D-11, X-21, X-22, RK-1's member line, and UAT-2 in `uat/020-slate-editor-rebuild-uat.md` (record
`105686e2`, B-7's row and § Findings). The member's evidence, all run or read in this pass:

- **Production counts, re-derived.** `grep -c 'error #185'` over `verification/020/steering/uat2-production-walk/prod-1.log.txt` to
  `prod-6.log.txt` gives 0, 0, 5, 2, 0, 0, as the plan quotes.
- **The walk's identity.** Three files carry the name. `verification/019/qa/m6/fix/browser/gt-caret-walk.js` is sha256 `295431d7…`.
  `verification/020/uat/walk/b/scripts/gt-caret-walk.js` and `…/walk/c/scripts/gt-caret-walk.js` are both `51f7a110…`. The two blobs
  differ in one line, the `[port, tree]` list (019: `[[3108,'af3d95a'],[3107,'42128cd']]`; UAT: `[[3000,'e97cc3b']]`). So the logic is
  one instrument. The member's read uses UAT's blob `51f7a110…`, with only that line set to the fix SHA's port.
- **Where the error is thrown.** UAT's run-2 capture (`verification/020/uat/walk/c/C3-run2-observed.json`) has a stack ending in two
  `onChange` frames, the editor's and Slate's. It was raised outside every row's `>` window: in a row's build phase or at page close,
  with no timestamp. `DiscordContentEditor` wraps the editor in `~/components/ErrorBoundary` (react-error-boundary 6, React 19.2.4,
  at `e97cc3b`). The error still reached `pageerror`, so it is thrown from a change handler outside React's render, where no boundary
  catches it.

### Coverage obligations for the fix round

- **The red (the implementer's, in the form the plan leaves to the implementer and QA).** The preferred form is a DOM-project spec that
  mounts `SlateEditor`, drives the sequence that loops, and asserts two limbs:
  - (a) React reports no "Maximum update depth exceeded" (in vitest React runs in development mode, so the full message and component
    stack reach `console.error` or the throw). The spy reads it and asserts no such call, never by text equality of the whole message.
  - (b) The change handler settles. After the sequence and one idle tick (timers and microtasks run), a further idle window brings zero
    `onChange` calls and zero commits.
  - Limb (b) is owed beside (a): see QAF-22. Seen red at `e97cc3b`, green at the fix, and the red run is recorded with its output.
  - If jsdom cannot reproduce the loop, the red is a development-build browser reproduction. It is captured under
    `verification/020/implementation/` with the loop it names, and the suite gap is listed as an outstanding item under the
    environment-fidelity convention. The implementation document says which form it took and why.
- **Test form.** The default is spec-form: a title that names what the editor's change handler does, never the bug. A bug-form test is
  admissible here, because the defect shipped: steering's production walk at `48eb60a` shows #185 in 2 of 6 runs, so 019's release
  carried it. It needs the one `// escaped:` line naming 019's release record. QA audits the provenance at Phase 2.
- **Hiding is not a fix.** AC-2.4's "Not met by hiding the error" names Slate's error. For this member the equivalent forms are these. A
  `try`/`catch` around the update. Deferring the update out of React's nested-update count (a timer, a microtask, `startTransition`)
  while the loop keeps scheduling. Moving the update under the `ErrorBoundary`, where it renders the fallback. Each passes a
  page-error-only read, so QA's Phase 2 read carries limb (b) and the console and fallback limbs of B-15, and a mutation of the fix
  that restores the loop under a deferral is in the round's sweep.
- **The preserved rows.** The walk's own rows (caret before and after `>`, line and quote-line counts, the line holding `z`) must pass in
  every one of the ten runs. A run whose rows fail is a failed run, not a clean one.
- **UAT-1's red (D-10, under AC-2.6's unchanged row; B-14).** *Superseded 2026-11-27T22:04 by § Phase 1 re-key on revision 13: AC-2.6's row became the click, arrow and other-route rows (D-12, D-13), and that section's obligations replace this one.* This register's Phase 2 probe found that a headless `insertText` with the
  caret inside the void drops the key at both `48eb60a` and `d6593c8`. That is a path the browser does not take after a click on the
  picture (`verification/020/qa/phase2/caret/probe-base-48eb60a.out.txt`). So a red over `insertText` alone does not show the browser's
  defect. The red's fixture has to express the selection slate-react places after a pointer click on the picture, read from the browser
  (UAT's walk or a single look), and then the key's `beforeinput` path. X-22 is free to move in this round (the plan's own words) and is
  re-read at Phase 2 if it does.
- **The round's Phase 2.** The fix's first production commit expires the M2 verdict at `e97cc3b`. The refresh pass sweeps that round's
  production diff alone (owner ruling), adds the coupling and deferral mutants above, and re-runs the offline suite, typecheck and
  `pnpm test:discord` (the round touches the formatting region).

### Findings

QAF-22 LOW Phase 1
The member's instrument is the page-error event alone. A fix that defers the looping update out of React's nested-update count, or
  catches it, passes that read while the loop still runs. AC-2.4's hiding clause names Slate's error, not this one. Property wanted: the
  change handler reaches a fixed point after the walk's sequence, read as zero `onChange` calls and commits over an idle window. QA's
  instruments carry it (limb (b), B-15). The criterion text is the planner's to fold; it does not hold the round's red.

QAF-23 LOW Phase 1
The member's sufficiency figure ("under 2%" for ten clean runs) is computed from steering's `walk.js` on production (2 of 6). That is a
  different script from the member's `gt-caret-walk.js`, whose own rate at `e97cc3b` is UAT's 2 of 4. Both rates give under 2%
  ((2/3)^10 = 0.017; (1/2)^10 = 0.001; pooled 4 of 10, (0.6)^10 = 0.006). But four runs bound the walk's rate loosely: the exact 95%
  lower bound on 2 of 4 is 0.068, and at that rate ten clean runs occur by chance 0.497 of the time. Property wanted: the member says the
  deterministic red is the discriminator, and the ten-run read is the real-browser health check beside it. B-15 records it so.

### Register (the chain's register above; this pass appends B-15 and reconciles B-3, B-13 and B-14)

- **B-15, minted.** Its instrument is shown live only in part at minting. UAT's `pageerror` capture fired on #185 at `e97cc3b` (2 of 4
  runs), which is the liveness for the absence. The console and fallback limbs are new, and their planted control runs first in each
  run. No fix SHA exists yet.
- **B-3** executed by UAT and failed its 16 ms prediction (UAT-3: 46 to 63 ms). It is dispositioned by the plan as stated limit X-21
  under M2's cap, with the Value Statement's browser figure (D-9). The row closes as a stated limit and no longer awaits execution.
- **B-13** executed by UAT. The single-picture drag limb (QAF-19's reconcile) failed (UAT-4 (a) and (b)), and both read the same on
  `48eb60a`. It is dispositioned as stated limit X-22. The text-drag limbs passed. The row closes, re-read at Phase 2 only if the UAT-1
  fix moves the void's pointer handling.
- **B-14** stays open and rides the D-10 fix round, with the red obligation above.
- Rows inherited and not discharged by this pass: B-1, B-2, B-4 to B-8, B-10 to B-12, B-14, B-15 (B-9 withdrawn).

### Assumption Not Checked

This pass assumes that jsdom with React 19 in development mode can reproduce the update loop UAT saw in a minified production build, and
does not test it. If it is false, the implementer's DOM spec stays green at `e97cc3b` under every sequence tried. The implementer owns
closing it at the fix round's red, under the fallback form stated above. No production instrument is involved.


## Phase 1 re-key on revision 13 (AC-2.6's click and arrow rows)

Written 2026-11-27T22:04. The planner (planner-hooks-020) named this re-key for revision 13 (record `223080f5`), before the click and arrow limbs
are coded. Its delta: AC-2.6's single row "a caret placed inside an emoji element" becomes three. A click on an emoji picture (D-13).
ArrowLeft or ArrowRight beside an emoji element (D-12). A caret placed inside an emoji element by any other route. D-10's consequence
cell, the Objective's behaviour line and M3's fix-round paragraph move with them. The ruling is steering's 21:59Z block (record
`ad24b693`). The oracle is `verification/020/steering/arrow-oracle/README.md`.

What the oracle shows (read, not re-run):
- In Discord's box, one press crosses an emoji either way (A1', A2), and a click then `v` gives `avb` (A3).
- On production `48eb60a` the same keys drop the typed key: A1' and A2 fail, A2'' needs a third press, and A3's `v` is dropped. So
  each new row discriminates the fix from the base on the browser path.
- Each Discord reading is one run, read by page evaluation and returned inline. Only screenshots are on file. Backspace or Delete after
  a click was not walked in Discord's box (D-13's own cell says so). See QAF-24.

Tests at `e97cc3b` that bear on the change, read by `git grep` over the editor's and the markdown region's `__tests__`:
- No editor test drives a click or an arrow key. The only `.click()` and `click` dispatches are in two `MarkdownSpoiler` tests.
- `withPasses.caret-after-edit.test.ts` sets every emoji-inside caret directly by selection: its "after %s" rows for completions with
  the caret inside the source, and the edit-away row. Those are the "any other route" row and the edit-away row, and they stand.
- So no test is superseded, and none needs retitling.

### Coverage obligations for the fix round

**The click row (D-13).**
- **Drive the real handler.** The click goes through slate-react's own handler, as a DOM `mousedown` and `click` dispatched on the
  rendered picture inside the mounted `Editable`. It is never a selection the test builds with `Transforms.select`: a fixture that
  writes the selection a click "would" make invents what the framework returns. The row leaves the selection's form to the
  implementer (collapsed on the void or expanded over it), so the test asserts the effect alone. If jsdom cannot route the click to a
  selection, the implementation document says so, the click limbs are walked only (B-14), and the suite gap is an outstanding item.
- **Members**, each read by where a following `z` lands:
  - `a🙂b`, click the picture, `v`: text `avb`, then `z` gives `avzb`.
  - Click, Backspace: `ab`, then `azb`.
  - Click, Delete: `ab`, then `azb`.
- **Discriminating members.**
  - `a🙂🙂b`, click the first picture, `v`: `av🙂b`. Click the second instead: `a🙂vb`. Only the clicked element is replaced.
  - `🙂b`, click, `v`: `vb` (the element at the line's start).
  - Each emoji element kind the editor draws as a picture, where AC-2.12's forms render one.
- **Control in the other direction.** With no click, a caret collapsed after the element (the other-route row's result) and `v` gives
  `a🙂vb`: the element stays. This catches a fix that makes any key typed beside an emoji replace it.

**The arrow row (D-12).**
- **Drive the keys.** The arrow presses are `keydown` events through the mounted `Editable`, so slate-react's own move handling runs.
  The start caret, at the line's end or start, is set by selection. That stands in for End and Home, which jsdom does not perform
  natively; End and Home themselves are walked in B-14.
- **Read each press.** After End and one Left, `z` gives `a🙂zb`. After a second Left, `y` gives `ay🙂b`. From the start, one Right and
  `x` gives `ax🙂b`; a second Right and `w` gives `a🙂wb`. A test that reads only the last press cannot see a press that stops inside
  the void. This register's Phase 2 probe showed that a key typed with the caret inside the void is dropped in node, at both `48eb60a`
  and `d6593c8` (`verification/020/qa/phase2/caret/probe-base-48eb60a.out.txt`). So a stop inside the void is observable in node, and
  the red is expected to be reproducible there.
- **Controls.**
  - `ab`, from the end, one Left and `y`: `ayb`. A plain letter costs one press, which kills a move-by-two.
  - `a🙂🙂b`, from the end: two Lefts and `y` give `a🙂y🙂b`; three give `ay🙂🙂b`. One press per element.
  - Line boundary: `a🙂⏎b` with the caret at line 1's start. One Left and `z` gives `a🙂z⏎b`; two give `az🙂⏎b`.
- **Seen red.** Every click and arrow member is seen red at `e97cc3b`, and the red run's output is recorded.

**What stays outside the rows (residue, not findings).** Shift+Arrow extension across an emoji, Up and Down, and word moves
(Ctrl+Arrow). The undo of a click replacement: AC-2.6's undo row is over its captured domain only.

**Other effects.** B-13 (closed as X-22) is re-read at Phase 2 if the click fix changes the void's pointer handling (`mousedown`,
`click` or `draggable` on the picture). The revision 12 UAT-1 obligation is superseded by this section, and a reconcile line marks it
there.

### Findings

QAF-24 LOW Phase 1
The click row's Backspace and Delete limbs have no oracle reading. D-13 names Backspace, from the option text, and was not walked in
Discord's box; the row adds Delete. The Discord readings the click and arrow rows rest on are one run each, captured as screenshots
with the values returned inline. Property wanted: a captured reading from Discord's box (test server) of click then Backspace and click
then Delete on `a🙂b`, beside the A1', A2 and A3 values. B-14's oracle limb carries it. Until then the two limbs' expectation is the
ruling's wording. It does not hold the red.

### Register

- **B-14 re-specified** in its own cells, by dated reconcile lines.
- **Swept**: every row whose text names a click, an arrow, a picture or an emoji caret (B-9, B-10, B-11, B-13, B-14). B-9 to B-11 read
  whether a picture is drawn, not where a caret goes, so they are cleared. B-13's re-read trigger is above.
- Rows inherited and not discharged by this pass: B-1, B-2, B-4 to B-8, B-10 to B-12, B-14, B-15 (B-9 withdrawn).

### Assumption Not Checked

This pass assumes slate-react 0.123's click handling on a void can be driven in jsdom by dispatched mouse events, and does not test
it. If it is false, a dispatched click on the picture leaves the editor's selection unchanged at both trees. The implementer owns
closing it at the click limb's red, under the walk-only fallback above.


## Phase 2 — M2 at website `e75fb7c`

**Stage start.** Code review's committed verdict: `code-review/020-slate-editor-rebuild-code-review.md` at record `8e2603a6`, `Verdict: APPROVED`, `Round: 1`, `Reviewed-At: e75fb7c` (its Round 1 fix sub-entry, `5bdb967..e75fb7c`, test files only). The plan's R-27 (record `a1ee2e98`) registers it. Re-derived at the record this pass: `git -C website rev-parse --short HEAD` and `chain/020-slate-editor-rebuild` both read `e75fb7c`, and the plan reads `Revision: 8`. The reviewer's message is the handoff, not the start. Steering sent no Phase 2 brief: `steering/020-brief-qa.md` names Phases 2 and 3 as "later in the stage set". So this pass read the predecessor's Assumption Not Checked (code review § Assumption Not Checked, both lines, each routed to UAT) and its § Residues and § Next Steps. Every run is in an export of `e75fb7c`. The shared tree is read with `git show` and never moved.

**TDD compliance gate: passes.** The implementation document (`implementation/020-slate-editor-rebuild-m2-implementation.md` § TDD Compliance, record `3959dd7a`) carries the table:
- Three rows answer "Test Written First? No": `withPasses`, `onKeyDown` `normalizeBackspace`, and the class contract in the `runUnit`/`decorator`/`renderElementFactory` row.
- implementer.md closes a No by "an assertion-level red against a stub-tree copy whose function holds no body, then a green at the real code, both recorded".
- Checked at the kill table, not at either document's prose: `verification/020/implementation/mutation/run-named-3184bbb/mutation-table-…p1296593.json` holds "stub: withPasses holds no body beyond withLineModel" KILLED over 7 files. Its output reads `Tests 403 failed | 1074 passed (1477)`, with 191 `AssertionError` lines in stderr and no `TypeError`, `ReferenceError` or `RangeError`.
- The two Backspace-column mutants and NM-19's two mutants are KILLED in the same table. The control (the real code) passes.

So each No is closed by the prescribed remedy. Every other row is Yes, or "not owed as new code" with its red cited. The stub red was taken at `3184bbb`. This pass's sweep re-runs the stub at the tip.

**Criteria this pass assesses** (the plan at revision 8, `2db817c6`, listed before anything runs; a limb added after this list is growth):
- AC-2.1 to AC-2.24, each limb the plan states, timed limbs included: AC-2.10's 16 ms limb; AC-2.11's growth, ceiling, undo and redo, work per line, and operations per changed line.
- The engine-rejected table, row by row.
- The Design constraints that carry criteria: Undo, the carry, Engine state, the passes' line write, Fragments, Session state.
- X-19 (QAF-19, the stated limit under steering's 13:33Z block): the dragged emoji picture, and the caret-on-emoji copy and cut.
- The obligations this document's Phase 1 set for Phase 2:
  - AC-2.6's frozen literals, spot-checked against the captures;
  - AC-2.19's three controls;
  - the foreign fragment with no `text/plain`;
  - a copy with the wrapper installed;
  - NM-1 to NM-30, less the retired NM-11 and NM-18;
  - the instrument note on base restores (revision 4).
- Routed here by code review:
  - the 14 named survivor-group residues;
  - AC-2.7's three unadded control groups;
  - CR-7's extra render, where a React-mounted timing exists;
  - `withPasses.named-members-fresh-load`'s red.
- The release commands the plan names: `pnpm test` offline, with its exit code; `pnpm test:discord`; `pnpm run typecheck`; eslint over the directory; `next build`.

Walks are UAT's (register rows B-1 to B-13).

### Suites, build and lint at the tip (website `e75fb7c`)

Run by a helper in one `git archive` export with its own install, one heavy job at a time, each in a capped scope sized from `free -m` (`verification/020/qa/phase2/suites/box.txt`). The figures are re-read by this stage from the reports, not taken from the helper's reply:
- **Offline suite** (projects `node` and `dom`, under `unshare -rn` with `lo` up): exit 0. 5,368 of 5,368 passed, 0 failed, 0 pending, 0 todo, 248 files (`offline.json`, `offline.exit`).
- **Generator knob at 1,000** (AC-2.3; the two files that read `MOUNTED_GENERATOR_COUNT`, `knob-files.txt`): exit 0, 19 of 19 passed (`knob1000.json`). The knob took effect: `SlateEditor.typed-generated-text-reaches-the-message.test.tsx` ran 135.1 s against 44.9 s at the default 400, and `roundTripInputs.ts` reads `Number(process.env.MOUNTED_GENERATOR_COUNT ?? 400)`.
- **AC-2.18, eslint without `--fix`**: over the directory, 73 files, 0 errors, 0 warnings, exit 0. Over the 19 production files, 0 and 0, exit 0 (`eslint-dir.json`, `eslint-prod.json`). The base read 8 errors.
- **AC-2.21, `next build` then `pnpm run typecheck`** in the same export: both exit 0 (`build.log.txt`, `typecheck.log.txt`). `SKIP_ENV_VALIDATION=1` was set, and no `.env` file was read or copied.
- **`pnpm test:discord`** (the formatting region; network available): exit 0, 41 of 41, 6 files (`discord.json`).
- **AC-2.17, confinement**: `git diff --quiet 48eb60a e75fb7c -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` exits 0 (`confinement.exit`).
- **AC-2.20, the skipped-case limb**: 0 cases under `src/components/SlateEditor/` are pending, skipped or todo in each of the three reports.

### X-19's members, written by this stage (website `97ac1b1`)

QAF-19 was carried here as X-19 (steering's 13:33Z block), and the tip had neither member. This stage tightened the existing file, `src/components/SlateEditor/__tests__/SlateEditor.drag-drop-and-copy.test.tsx`, rather than adding one:
- "a drag of one emoji picture in the mounted editor" › "writes the emoji's source as plain text" (expected `🙂`, by hand);
- the same block › "dropped at the end moves the emoji there, leaving lines a fresh load builds" (expected `ab🙂`);
- "a copy with the caret on an emoji element" and "a cut with the caret on an emoji element" › "hands the clipboard the emoji's source and leaves the text the key leaves" (`🙂`; `a🙂b` and `ab`).

The red and green runs were taken in an export of `e75fb7c` with the file in place, under `unshare -rn`, each mutant applied alone and restored (`verification/020/qa/phase2/x19/`, `x19-runs.json`, driver `x19-run.py.txt`):
- the tip: 17 of 17 pass;
- NM-29 (the wrapper keyed on an expanded selection): both picture cases fail, with `expected '\n' to be '🙂'` and `ab\n`;
- `onCopy` refusing a collapsed copy: both caret-on-emoji cases fail (an empty clipboard list);
- NM-29b (the wrapper writing on every return path): the plan's four caret members fail.

Gates on the file at its path: eslint `--max-warnings=0`, `tsc -p tsconfig.test.json` and `convention-check.js` all exit 0 (`gates.txt`). The ID-token class was checked by hand over the 37 added lines: 0 hits, with the control firing.

The file was committed by pathspec on `chain/020-slate-editor-rebuild` as website **`97ac1b1`**, tests alone: `git diff --quiet e75fb7c 97ac1b1 -- . ':(exclude)**/__tests__/**'` exits 0, and the blob's sha256 `a6ea0fd6…` equals the file the runs used. Code review read it as a sub-entry, with no finding (`code-review/020-slate-editor-rebuild-code-review.md`, record `aa883f1`, Reviewed-At `97ac1b1`). This pass's tree is therefore `97ac1b1`. Its production code is byte-identical to `e75fb7c`, so the runs above stand for it, and the sweep below runs at `97ac1b1`.

### AC-2.19, the engine rejected: the instrument deviation, checked

`SlateEditor.engine-unavailable.test.tsx` (16 cases) mocks `startEngine` to resolve without loading the wasm, so the adapter stays `pending`, not `rejected`. This is the implementer's stated deviation: a double of the wasm package trips `engine.import-confinement.test.ts`. Code review accepted it on reading. Its premise is that `pending` and `rejected` take one editor path. This pass re-derived that by a run of under a minute at `97ac1b1`: `git grep -n -E "engineState|useEngineState|'rejected'|'pending'|'resolved'|subscribeEngine|startEngine"` over the editor's production code finds one read, `useEngineState()` in `index.tsx`, which keys only `decorate`'s memo. Every other engine call the editor makes goes through `parseLossless`, which branches on `state === 'resolved'` alone (`engine.ts`, read at Phase 1). So the deviation stands.

Phase 1's three controls, against the file:
- the state check: its first case asserts that the state is not `resolved` and that the parse returns `undefined`;
- the reached-by form: the double is built through the module path production loads (`vi.mock('~/utils/markdown/engine', importOriginal)`);
- the positive sibling (the same harness with the engine resolving makes the emoji): it is in the suite's mounted files that start the engine, not in this file.

The file's red is code review's "the engine called with no check of its state", KILLED 13 at `e75fb7c`. This sweep adds NM-22.

Stated limit, carried as residue: a `rejected`-only branch would not be seen here. None exists at `97ac1b1`, by the grep above. The human form is B-11 (the blocked-wasm walk, UAT).

### AC-2.6's undo row: two limbs had no assertion

QAF-20 MEDIUM Phase 2
AC-2.6's undo and redo row names two parts of its domain that no test at `e75fb7c` asserted:
- AN-9's four fence members over `a🙂` lines and their control, at 30 points. `withPasses.history-selection.test.ts` holds only AN-1's 28 cells: its `historySelections.json` has 28 rows, and `git grep` finds no AN-9 member name in any test outside the benches and the operation counts.
- The merge-undo member's hand-written selections. The two cases in `withPasses.quote-continues-on-enter.test.tsx` § "Undo of a deletion that joins two quote lines" assert the restored text only, with no selection and no redo.

The caret after an undo is a behaviour the change claims to keep from `48eb60a`, with no assertion that failed when it was lost. So this is MEDIUM by the severity floor, and it blocks the verdict until closed. The property wanted is the row as the plan states it.

**Closed by this stage, website `464335b`** (tests alone, on `chain/020-slate-editor-rebuild`, parent `97ac1b1`; `git diff --quiet 97ac1b1 464335b -- . ':(exclude)**/__tests__/**'` exits 0):
- `helpers/data/historySelectionsFences.json`, 10 cells (30 points), frozen from `verification/020/analysis/an9/an9a-forms-rebuild-clean-sel.jsonl`. Its rows have `editor: "base"`, and each was asserted to have `undoText` and `redoText` true and 0 fresh-load differences before freezing. They were taken with `editorHolding(text, 'embedDescription')`, the same helper and surface the test uses.
- `withPasses.history-selection.test.ts` § "the selection after a fence edit over emoji lines, its undo and its redo, against the released editor on the same sequence": a coverage case, then one case per cell asserting the selection after the edit, the undo and the redo.
- The two merge-undo cases tightened in place. The restored selection, compared by its ends (`ends`), is the plan's: collapsed at the end of line 0's text for `> a⏎> b⏎> c`, and the range from the middle of line 0 to the middle of line 1 for `>>> ab⏎> cd`. A redo then restores the deleted text, with the caret collapsed at the join.
- A first run failed only on the range case, because the selection the test set carried `classNames: []`. The comparison by ends corrected the test, not an expectation.

Runs in an export of `97ac1b1` with the three files in place, each mutant applied alone and restored (`verification/020/qa/phase2/history/`, `history-runs.json`, driver `history-run.py.txt`, file hashes `test-sha.txt`):
- the tip: 113 of 113;
- "the code pass replaces the line holding the selection" (the line-write constraint's exception): 8 failed, the 4 mid-text fence cells and AN-1's 4 multi-line paste cells;
- "an undo leaves the caret at the message start": 36 failed;
- "a redo leaves the caret at the message start": 32 failed.

Every new case failed under at least one mutant. The line-2 fence cells and the control fail under both caret mutants, not under the selection-line one, because their edited line's code state does not change. Gates on the files at their paths: eslint `--max-warnings=0`, `tsc -p tsconfig.test.json` and `convention-check.js` all exit 0 (`gates.txt`). A first eslint run flagged two `max-len` warnings, which were fixed, and the runs were repeated on the final bytes. The ID-token class over the 63 added lines: 0 hits.

This pass's tree moves to **`464335b`**. Production is byte-identical to `e75fb7c`. Code review is sent the SHA for a sub-entry.

### AC-2.7's three control groups not added

QAF-21 MEDIUM Phase 2
AC-2.7 names, among its controls, each form in a link URL, each after a backslash, the url-variant mask members (019's QAF-24), and the 22 link members (019's batch row). The implementation document lists the link-URL, url-variant and 22 link groups as not added. Code review routed them here. At `464335b`, `withPasses.emoji-controls.test.ts` held 11 controls: one emoji form after a backslash, one in bold, inline code and a code block, and none in a link. Neither `48eb60a` nor the tip holds the others anywhere in the editor's suite (`git grep -l -i -E "url-variant|urlVariant|LINK_MEMBERS|link URL|linkUrl"` over both trees' tests finds only `engine.link-schemes.test.ts`, the engine's own). So nothing was dropped, but the criterion's named members had no assertion. That they are covered is a behaviour the plan relies on, from 019's AC-6.5, and nothing fails if it is lost. MEDIUM by the severity floor. The property wanted is the members, each asserted at its character range.

**Closed by this stage, website `d6593c8`** (tests alone, parent `464335b`; `git diff --quiet 464335b d6593c8 -- . ':(exclude)**/__tests__/**'` exits 0):
- **The members, 84**, built from 019's definitions:
  - each of AC-2.12's 12 forms in three link addresses (`[x](https://x.y/F)`, `https://x.y/F`, `<https://x.y/F>`);
  - each form after a backslash;
  - each form as a link label;
  - the url-variant fixtures (`[F](https://x.y)`, `https://x.y/F`, `<https://x.y/F>`, `https://x.yF`, with F a Unicode, a `:name:` and a custom emoji) on `embedTitleWithUrl` and on `embedTitle`.
- **Expected values:** frozen from one run at `464335b` (`verification/020/qa/phase2/emoji-controls/probe.json`, probe source `qaprobe.emoji-controls.test.ts.txt`). For each member the run read the editor's loaded elements and the oracle helper's `nativeEmojiSpans` per line, which reads its own frozen masks (`SURFACE_MASK_LITERALS`). The two agree on all 84 (`probe-summary.txt`), and 33 members hold an element.
- **What a literal is:** Discord-derived values frozen as literals, which the Test Conventions admit. They pin the editor to the engine, not the engine to what Discord's client draws. That is 019's own stated limit for these members, and it stays.
- **The test:** `withPasses.emoji-controls.test.ts` § "the emoji elements of a line holding a link address, a backslash or a link label, as Discord's engine gives them, frozen". It has a count case, then each member loaded and typed one character at a time, on its own surface (the `typed` helper now takes the surface). The data file is `helpers/data/emojiEngineControls.json`.

Runs in an export of `464335b` with the files in place (`verification/020/qa/phase2/emoji-controls/`, `controls-runs.json`, driver `controls-run.py.txt`, hashes `test-sha.txt`):
- the tip: 191 of 191;
- "the emoji decision reads the line with its backslashes dropped" (code review's probe): 30 failed;
- "the emoji layout ignores the surface mask" (019's NM-44 in the editor): 16 failed;
- "every emoji form the engine left as text is lifted too": 112 failed;
- "an emoji after a link address is dropped": 50 failed.

Of the 170 loaded and typed cases in the file, 168 fail under at least one of these (`discrimination.txt`). The 2 that pass every one are the existing "bold run opened on the first" cases, whose red is the implementer's "the line read inside a bold run opened before it" (KILLED 19). A first version of the lifting mutant took pictographic characters only and left 36 new cases green. It was widened to every form the members hold, and the record keeps that first result. Gates at path: eslint `--max-warnings=0`, after two `max-len` fixes and a re-run on the final bytes; `tsc -p tsconfig.test.json`; `convention-check.js`. All exit 0. The ID-token class over the added lines and the 84 names: 0 hits.

This pass's tree moves to **`d6593c8`**. Production is byte-identical to `e75fb7c`. The SHA goes to code review for a sub-entry.

Code review's blind spot on `464335b` (its fixture check could not establish that the member texts are the ones the capture ran): the four fence members and the control are copied from AN-9's harness (`an9a-forms.test.ts.txt`, `L(n, { 2: '``' })` and so on) with the same fill, caret and keystroke. The tip reproduces all 30 base points, which a different text would not.

### The effort-final mutation sweep (running)

### Stage A, the named set: three survivors, and NM-15 closed

Stage A ran the named set (`sweep/named-e75fb7c.json`, blob `3f173fe1`) against the whole offline suite at `97ac1b1`, 03:47Z to 05:20Z, runner exit 0 (`sweep/run-named/`, `stage-A-summary.txt`). Score: "19 of 22 mutants killed (denominator: mutants whose suite started under a passing control, stillborn and aborted excluded; stillborn 0, not-applied 0, aborted 0, control-failed 0)". The survivors:
- **NM-15** (`moved` returns the offset unchanged, so a caret that lands strictly inside a new emoji span is left there). `pointAtSource` finds no text child for such an offset and returns the line's end. That is equivalent to "after the element" only when nothing follows the emoji. AC-2.6's one typed-emoji row (`:smile:` typed into an empty line) has nothing after it. **Closed by this stage, website `5a440e4`** (tests alone, parent `d6593c8`). The new row in `withPasses.caret-after-edit.test.ts`, "an emoji element completed with the caret inside its source, text after it", starts from `x:smie:y` with the caret after `x:smi`, types `l`, and expects `x:smile:zy`. At the tip, 25 of 25 pass. Under NM-15 the row fails, and it is the only case that does. Under "the line model does not treat an emoji element as inline" it fails with three others (`verification/020/qa/phase2/caret/`, `caret-runs.json`). Gates: eslint, `tsc -p tsconfig.test.json` and `convention-check.js` exit 0, with 0 ID-token hits.
- **NM-27a and NM-27b** (the passes outside `Editor.withoutNormalizing`). The function holds: the line writes mark no dirty path while `rebuilding` holds, and a `set_node` on an already-normal line normalises to 0 operations, so the text, the lines and the operation counts are unchanged. That is an argument, so the mutants stay survivors until a run. Their discriminator is cost alone (AC-2.11's timed limbs), and they are run on the bench with the timed limbs below.

**The second row, dropped, and why.** A row for AC-2.6's "a caret placed inside an emoji element" (the next `z` lands after the element) failed at the tip: the text stayed `a🙂b`. The same headless drive at `48eb60a` also drops the keystroke, on `embedDescription` and on `content` (`caret/probe-base-48eb60a.out.txt`, probe `qaprobe.caret-in-void.test.ts.txt`). Slate's `insertText` refuses a point inside a void. In a browser, the caret's place inside an emoji picture comes from the DOM, which the node drive does not reproduce. So the node case could only pin the headless path, and was not committed. The row's observable is a walk, minted below as B-14.
### Stages B to D and every survivor's disposition

- **Stage B**, the generated set narrowed per file (`sweep/generated-narrowed.json`, blob `889ce3cd`; per-file sets `narrowed-sets.json`), at `97ac1b1`, 05:20Z to 08:31Z, runner exit 0. Score: "214 of 255 mutants killed (denominator: mutants whose suite started under a passing control, stillborn and aborted excluded; stillborn 0, not-applied 0, aborted 0, control-failed 0)". Two kills hit the 1,200 s cap (`168:&&`, `169:&&`, count unknown). Their saved output was read before they were credited: each had already failed assertions in `withPasses.caret-after-edit`, `withPasses.emoji-keeps-line-text` and `withPasses.emoji-controls` before the hang.
- **Stage C**, the 41 survivors against the whole offline suite (`survivors-generated.json`, blob `616a14f6`, built by `make-survivors.py.txt`), at `97ac1b1`, runner exit 0. Score: "2 of 41 mutants killed". The kills are `191:walk-first` and `200:walk-first`.
- **Stage D**, the 39 against the four test files this stage changed after `97ac1b1`, at `5a440e4` (`survivors-at-5a440e4.json`, blob `a46b4b1d`), runner exit 0. Score: "0 of 39 mutants killed". Every other test file is unchanged since stage C, so this re-run is complete for these trees.
- **Survivors closed by this stage's tests**, each seen red under its mutant and green at the tip:
  - `236:walk-first` and `236:walk-last`: website **`bb20d5a`**, two rows in `withPasses.caret-after-edit.test.ts` ("an emoji element completed with the caret inside its source, after another emoji on the line" and "… before another emoji on the line"). Each mutant reddens its own row only, and NM-15 reddens both (`verification/020/qa/phase2/caret2/`).
  - `158:num:2`: website **`e97cc3b`**, the row "an edit away from a caret inside an emoji element that is not first on its line, making an emoji on that line", which starts from `abc🙂d🙂e` with the caret inside the second element, inserts `:smile:` at the line's start, and expects `:smile:abc🙂d🙂ze`. The same commit adds a range case, "keeps its anchor and moves its focus after the element", which NM-15 reddens (`caret3/`).
  - Both commits are tests alone, with eslint, `tsc -p tsconfig.test.json` and `convention-check.js` exiting 0. One first draft did not reach its site, because the edit left the emoji set unchanged and the pass skipped the line. It was changed before any run counted.

**The 36 remaining survivors, all in `withPasses.ts`, dispositioned by class.** Line numbers are the tip's.

| Class | Survivors | Disposition |
|---|---|---|
| Equivalent by data flow | `234:if-false` and `234:\|\|` (with no selection both offsets are undefined, and a selection elsewhere selects itself again); `281:false` (`fenceQuoted` is assigned on entering a fence before any line inside it is read); `294:false` (the loop returns at `i === lineIndex`); `350:num:2` and `366:num:2` (the sentinel is read only as `>= 0` or `< 0`); `368:false` (overwritten in the same synchronous call); `371:&&` (`insertTextData` returns false only when `text/plain` is empty, where `breaks` is 0) | Equivalent. Each argument is a reading of the code in whole, and the suite drives each input (with and without a selection, splits, pastes, fences) |
| Equivalent by Slate's line invariant | `197:num`, `197:>=`, `197:num:2` (`revertUnwanted` skips a line's first or last child); `236:<=` (a caret at a span's end maps to the next text's start) | Equivalent. In a normalised Slate line an inline element always has a text node on each side, so a line's first and last children are texts, and the point after an element is the next text's offset 0 |
| Same lines, other operations | `195:walk-first`, `195:walk-last`, `200:walk-last`, `200:num`, `200:num:2` (the reverter misreads a span's start, so it removes an element that is wanted and `insertWanted` puts it back); `214:walk-first`, `214:walk-last` (`insertWanted` misses a placed element and replaces it with an equal one); `103:if-false` (`setMarker`'s general branch gives the same text and caret, by deletion and insertion) | Survivors, named as residue. The text, lines and caret equal the tip's on the driving cases, which ran under each mutant: the side-by-side emoji typed one character at a time, and the caret table's "making a multi-line quote". The operation count on the held line differs, and no criterion bounds that count |
| Cost only | `250:if-false` (the emoji pass reads every line, not only the changed ones); `253:if-false` (quote lines are replaced in the batch, not written in place); NM-27a and NM-27b | `250` is what AC-2.10 permits in its own words ("the emoji pass may parse every line"), measured within the frame by AN-7 point 3. `253` breaks the line-write constraint's quote exception, which has no criterion, and X-18 states its cost limit. NM-27a and NM-27b are read on the bench below |
| The history flag, defence with no driven effect | `333:&&`, `341:if-false`, `341:>`, `341:true`, `346:if-false`, `346:>`, `346:true` | Survivors, named as residue. Every state an undo or redo restores is a fixed point of the passes, so they apply 0 operations whether or not the flag skips them. Code review recorded this at CR-2, and AC-2.24's red is its "one pass write applied only after an undo or redo" (KILLED 86 at `e75fb7c`) |
| Unreachable by an invariant the record holds, not driven | `105:>` and `105:num` (an extension of 0 or 1 characters does not arise between the markers `splitQuote` returns); `127:if-false` and `127:!==` (every write that changes a line's type changes its `quotePrefix` with it, so no `blockQuote` line lacks a prefix and no `div` line has one); `165:<` (the source offset never passes the line's width); `353:>=` (a split always creates a line) | Survivors, named as residue. Each is an argument with no case that drives its input, so none is called equivalent |
| Equivalent on its driving case | `234:===` (a range with its focus on the held line and its anchor elsewhere returns before the focus is mapped) | Equivalent on a run. `e97cc3b`'s range case drives exactly that input. Under the mutant, Slate's own transform of the replaced range leaves the focus after the element, and the case stays green. The case still discriminates, red under NM-15 |

The residue goes to the hand-off as named survivors. None bears on a behaviour the change claims to keep, so the severity floor does not apply. Those that do bear on one were closed by tests (NM-15, `236`, `158`) or are AC-2.24's defence (the flag).

This pass's tree moves to **`e97cc3b`**. Production is byte-identical to `e75fb7c` (`git diff --quiet e75fb7c e97cc3b -- . ':(exclude)**/__tests__/**'` exits 0).

### The timed limbs (AC-2.10, AC-2.11)

The benches ran in exports of `e97cc3b` and `48eb60a`, one run at a time, each in a capped scope under `unshare -rn`, 11:30Z to 13:3xZ (`verification/020/qa/phase2/bench/`; driver `bench-run.py.txt`; per-run load in `box.txt`; bench file hashes in `bench-sha.txt`).

**AC-2.10's time limb: met.** `withPasses.keystroke-time.bench.ts` at the tip, exit 0, 15 readings (`keystroke-tip.stdout.txt`):
- the readings are the plain, `> ` and `>>> ` texts at 200, 400, 1,000 and 2,048 lines, plus `a🙂` at 1,000, empty at 4,097, and the fenced blocks at 1,364;
- each reading is the median of five round medians of 50 keystrokes of the class; the worst is 6.72 ms on 4,097 empty lines, against 16 ms, at a one-minute load of 2.6 to 4.2. The base read 15 of 170 cells over 16 ms (AN-7 point 3).
- Stated limit: the limb is a median over the class's eight-step cycle, as the plan defines it, so one slow kind inside the cycle is not separately bounded.

**The base on the bench's own probe.** The bench's frozen base, `verification/020/implementation/bench-base.json`, comes from AN-7's and AN-9's harnesses, whose probes differ from the bench's:
- the mid-text members open their fence on line 0 in the bench and on line 2 in AN-7 and AN-9;
- AN-7 timed `deleteBackward` for "Backspace unmaking `>>> a`", where the bench presses through the key handler.

The plan's rule is "a re-reading of the base on the bench's own probe replaces it where the probes differ". So the bench file ran at `48eb60a` too, as `fence-bench-base.bench.ts.txt`. That is the tip's file with its one import line replaced by `48eb60a`'s `editorHolding` (the released composition, read at `48eb60a`), a local four-microtask `settle`, and a `backspace` that calls the key handler and then Slate's delete, as the tip's helper does. The runs were ABBA: base, tip, tip, base. Each run produced 36 ceiling readings and 4 history readings, all present. The base runs exit 1 by construction, on their deliberately empty base file. The ABBA reading is `abba-summary.txt`, from `python3 -I abba-summary.py.txt bench/`. The tip runs also passed the bench's own assertion against the frozen base (exit 0).

**AC-2.11's timed limbs: met.**
- **Ceiling:** 36 of 36 cells within 1.25 of the base mean. No pair ratio is over 1.25, and the worst mean is 1.056 (Backspace unmaking `>>> a` on 200 empty lines). For example, the third backtick at the end of line 2 reads 0.84 on 1,000 `a🙂` lines, 0.87 on 2,048 plain and 0.94 on 4,097 empty. The load ranged from 1.6 to 5.3.
- **Growth** (plain, 2,048 against 200, at the tip): 12.3 to 17.7, against 20. The base reads 13.2 to 15.2 on the same probe.
- **Undo and redo** of the four fence members over 1,000 `a🙂` lines: all 8 within 1.25. The worst mean is 1.11 and the worst pair 1.15 (the third backtick's undo). The base on this probe reads, for example, undo 1,626 and 1,481 ms for that member.
- The plan's miss rule (to steering) did not fire.

**NM-27a and NM-27b, on the bench** (the tip with each mutant applied, read against the same base):
- NM-27a, the code and quote passes outside `withoutNormalizing`: **KILLED by the timed limb.** It fails the bench's assertion at 14 entries. The quote members read 2.85 to 3.92 times the base at the top sizes (for example 952 ms on 4,097 empty lines), and plain growth reads 34.
- NM-27b, the emoji pass's replacements outside `withoutNormalizing`: **equivalent on its driving input.** One cell misses, "> typed making `>>> a`" on 200 plain lines at 1.31 times the base mean. That edit makes no emoji write, so the mutant's change cannot reach it, and it is one unpaired run's noise. Every other cell reads at most 1.02, and undo and redo read 1.06 to 1.10. These include the `a🙂` fence members, whose emoji pass does replace lines, which is the input the argument concerns: while `rebuilding` holds, the replacements mark no dirty path, so a normalisation after them has nothing to do.

### The tip's suite at the tree under verdict

At website `e97cc3b`, in an export with its own install, under `unshare -rn` with `lo` up: `vitest run --project node --project dom` exits 0, with 5,557 of 5,557 passed, 0 failed, 0 pending and 0 todo, in 248 files (`verification/020/qa/phase2/suite-e97cc3b/`). The count is 5,368 at `e75fb7c` plus the 189 cases this stage's commits add. The other release commands ran at `e75fb7c` (§ Suites, build and lint). Production is byte-identical at `e97cc3b`, and only test files changed after them, so those results stand for this tree.
- The test files that changed are not in the formatting region's `__tests__/discord/` set, so `pnpm test:discord` stands as run.
- The typecheck of each changed file ran at its path (`tsc -p tsconfig.test.json`, exit 0, each commit's `gates.txt`).
- Audit of the standing suite for time-based cells: `git grep` for `performance.now`, `Date.now` or `hrtime` under the editor's tests, outside `*.bench.ts`, finds none.

A foreign fragment with no `text/plain` (Phase 1's open read): slate-dom 0.123.0 `withDOM` `e.insertData` tries `insertFragmentData` first, which at the tip returns false. Its `insertTextData` returns false when `text/plain` is empty. Read in `dist/index.js` this pass. So nothing is inserted and nothing throws, and the tip's wrapper strips nothing (`inserted` is false). Stage C's survivor `371:&&` rests on the same read.

### Verdict

**QA Complete** for M2 at website **`e97cc3b`**. That is the code review's approved `e75fb7c` plus this stage's six test-only commits (`97ac1b1`, `464335b`, `d6593c8`, `5a440e4`, `bb20d5a`, `e97cc3b`), each read by code review (Reviewed-At `e97cc3b`), with production byte-identical. The verdict reads plan revision 8 (`2db817c6`). Criteria, as listed at this phase's start:
- **Met by the suite and its recorded reds:** AC-2.1 to AC-2.9, AC-2.12, AC-2.15, AC-2.16, AC-2.19 (instrument deviation accepted on a re-derived premise), AC-2.20, AC-2.23 and AC-2.24, and the engine-rejected table. The sweep backs them: named 19 of 22, generated 214 of 255 narrowed, then 2 of 41 against the whole suite; every survivor is closed by a test or dispositioned.
- **Met by the release commands:** AC-2.17, AC-2.18, AC-2.21 and AC-2.22, and `pnpm test:discord`.
- **Met by the benches:** AC-2.10's count and time limbs, and AC-2.11's work per line, operations per changed line (NM-26 and NM-30 killed in stage A), growth, ceiling, undo and redo.
- **Closed by this stage's tests:** X-19's two members, QAF-20 and QAF-21 (both MEDIUM), and the survivors NM-15, `236` and `158`.
- **Not this gate's:** the walks. Register rows B-1 to B-7 and B-10 to B-14 are UAT's blocking release conditions; B-8 is post-deploy and B-9 is withdrawn. AC-2.13 (the picker) and AC-2.14 (the colouring in Chrome) are walked only. So is the caret placed inside an emoji (B-14). Code review routed to UAT its two Assumption Not Checked lines (Ctrl+A over a quote line ending in an emoji, and the browser's unhandled-key defaults) and CR-7's extra render (B-3, B-4).
- **Residue named, not accepted as equivalence:** the 23 survivors in the table above (same lines with other operations, cost only, the history flag, unreachable by an invariant).


- **Scope:** production paths of `git diff 48eb60a..e75fb7c`, identical at `97ac1b1`. These are 9 files with candidates: `withPasses.ts` 232, `onKeyDown.ts` 8, `emojiLift.ts` 4, `renderElementFactory.tsx` 4, `runUnit.ts` 3, `getInitialValue.ts` 2, `index.tsx` 1, `decorator.tsx` 1. `withNormalizeNode.ts` is deleted, and `slate.d.ts` holds types only.
- **Sets:** 255 generated by `mutant-gen.js --range 48eb60a..e75fb7c` (`sweep/generated-48eb60a..e75fb7c.json`, `mutant-gen.out.txt`), and 22 named at the tip (`sweep/named-e75fb7c.json`).
- **Stages:**
  - (A) the named set against the whole offline suite;
  - (B) the generated set, each mutant narrowed to a per-file set (`sweep/narrowed-sets.json`). A narrowed run can only produce false survivors, never false kills;
  - (C) every survivor of (B) against the whole offline suite.
- **Driver:** `sweep/run-sweep.sh`.
- **Not one replacement at the tip, with what covers each:**
  - NM-4 (emoji over a run of lines): code review's "the line read inside a bold run opened before it", KILLED 19 at `e75fb7c`;
  - NM-5 (a pass in `normalizeNode`): no `normalizeNode` exists at the tip;
  - NM-6 and NM-21: the review's "one pass write applied only after an undo or redo", KILLED 86 at `e75fb7c`;
  - NM-23: the review's "AC-2.19's state check removed", KILLED 13 at `e75fb7c`;
  - NM-12: NM-1 at the load;
  - NM-9, NM-13, NM-14 and NM-19: dispositioned with the sweep's results.

## Implementation Review (Post-Implementation)

Phase 2.

## Test Coverage Analysis

Phase 2.

## Test Execution Results

Phase 2. The Phase 1 baselines are in § Method.

## Findings (to the planner, one batch)

QAF-1 MEDIUM Phase 1
AC-2.2 names its paste members by a stale count: "code review's 15,966-paste differential of 019, whose 246 shared fresh-load
failures become members". 246 is the count at `2b82972`. The same probe at `48eb60a`, unmodified, gives **81**: 41 paste texts, each
beginning with `> `, at the start of `>>> a` (41) and `>>> a\nb` (40). The keys are in
`verification/020/qa/phase1/paste-diff/freshfail-keys-48eb60a.json`. The property wanted: AC-2.2's paste members are named by the
probe, its tree and its key file (or by the class "a `> `-led paste at the start of a `>>> ` line"), so the member set is the one
the base actually fails on.

QAF-2 MEDIUM Phase 1
019's paste probe, which AC-2.2 inherits as its instrument, has a text and caret oracle that cannot be right at the start of a quote
line. It inserts the paste at offset 0 of the flattened text, before the hidden marker. At `48eb60a` it reports 2,658 text failures
and 2,661 caret failures, every one at `start` on `> q`, `>>> a` and `>>> a\nb`. The editor's result is correct (`> # oneZq`), and
the oracle expects `# oneZ> q` (`paste-diff/paste-place-48eb60a.out.txt`). So 019's text and caret limbs never examined a paste
into a quote line's start: green there is impossible, and red there is uninformative. The property wanted: AC-2.5's and AC-2.6's
expected text for a paste at a quote line's start places it after the stored marker, and NM-9 is shown red under that oracle.

QAF-3 MEDIUM Phase 1
No text in any corpus set holds a curly quote. The count is 0 in each of the 272 corpus texts, 106 link texts, 1,000 generator
texts, 1,662 probe entries, 300 block texts, 420 atom joins, 3,040 emoji inputs and 12 B1 texts (`census-48eb60a.json`). AC-2.1's
population is the corpus class, so the one input class where `48eb60a`'s load and typed routes are known to differ (P-6) is outside
it. AC-2.15 rests "a loaded line and the same text typed hold the same characters" on AC-2.1. The typographic fill exists only in
the sized class, which AC-2.1 does not cover. A load alone, with no edit, is also no member of AC-2.15, yet it decides SE-1 (a draft
written on open). The property wanted: AC-2.1's population includes the four code points, or AC-2.15 asserts load-equals-typed
for its own members. AC-2.15 (or AC-2.12) gains a load-alone member: the text is as stored and no draft is written.

QAF-4 LOW Phase 1
The surfaces class names partial mode "on `title` and `fieldName`", which are mount names. The mounts pass the engine's `Surface`
values `embedTitle` or `embedTitleWithUrl`, chosen by whether the embed has a URL (`EmbedTitle.tsx` and `EmbedField.tsx` at
`48eb60a`, `surface={url ? 'embedTitleWithUrl' : 'embedTitle'}`). The masks differ on links, and the suite's own `EMOJI_SURFACES`
lists all six values. The property wanted: the surfaces class enumerates the six `Surface` values the mounts pass, so AC-2.3 and
AC-2.7 run both partial masks.

QAF-5 LOW Phase 1
Three of AC-2.2's named members live outside the offline suite's reach:
- `gen:469` is `generatorTexts(1000)[469]`; `pnpm test` runs 400.
- B1's 12 texts exist only in `verification/019/analysis/an9/b1-texts.json`.
- The paste keys (QAF-1) are in the record.

The property wanted: each named member is a literal in the website suite, so `pnpm test` runs it.

QAF-6 LOW Phase 1
AC-2.21's "the typecheck exits 0" in an export fails at the base itself. `tsc --noEmit` exits 2 on `~/assets/img/product_image.png`,
because `next-env.d.ts` is gitignored and absent from a `git archive`. It exits 0 once the file is present (`typecheck-with-next-env.log`).
The property wanted: AC-2.21 orders `next build` before the typecheck in the same export, or names the supplied file and its hash.
Without that, the criterion is red at the base for a reason unrelated to the change.

QAF-7 LOW Phase 1
AC-2.18 counts severity-2 messages only, which is right. The repo's own `lint` script is `eslint --fix . --max-warnings=0`, so the
directory also fails it on one warning, `utils/onChange.ts:7` `max-len`, in a file M2 keeps. Note also that `pnpm lint` rewrites
files and is never an instrument. The property wanted: AC-2.18 states whether the warning is in scope. If it is not, the stated
limit names it, so a Phase 2 reader does not take a non-zero exit as a failure.

QAF-8 MEDIUM Phase 1
AC-2.9's quote-line predicate has a conjunct with no sole-carrier positive. Clause (c), "not inside a code fence opened on a line
that is not itself a `> ` line", is exercised only by its negative (`` ```⏎> x⏎y ``, 019's fixture). No fixture puts a `> ` line
inside a fence opened on a `> ` line, where the marker must still be carried. A carry that refuses every line inside any fence passes
the table as written. This is a behaviour the plan carries from 019 (AC-6.7 re-run), so at least MEDIUM by the severity floor. The
property wanted: the table gains the positive fixture `` > ```⏎> x⏎> ``` `` with Enter on `> x` carrying `> `, seen red against a
mutant that refuses the carry inside any fence.

## Assumption Not Checked

This pass assumes that 019's walk scripts (seed 3, B-7) still drive the editor's pages at `48eb60a` and on the rebuild's local build,
and does not run them. Its falsity would show as a script failing to find its selectors, or stopping on a changed page, on its first
run. The stage that owns closing it is UAT, at its first walk on the local build. It is not a production observation. It is named
again in the handoff.

Re-key on revision 5: this pass assumes that jsdom's `Range.cloneContents` and slate-dom's `DOMEditor.toDOMRange` suffice for `ReactEditor.setFragmentData(…, 'drag')` on a mounted editor, and it does not run that call. QAF-15's remedy rests on it. If it is false, the `dom`-project drag case throws at `toDOMRange` or writes an empty `text/plain` on its first run. The implementer owns closing it, at that case's red run. QA Phase 2 audits that run, and where it fails the drag half goes to B-13's walk alone. It is not a production observation.

Reconciled 2026-11-26T13:29: revision 5's assumption is closed by revision 6's run. jsdom drove `setFragmentData` and a dispatched `dragstart` (§ Phase 1 re-key on revision 6).

Re-key on revision 6: this pass assumes that a `dragstart` dispatched on a `[data-slate-string]` span, with a stub `dataTransfer` and a Slate selection set beforehand, stands for the browser's own drag start. In the browser, the selection and the event target come from the user's pointer. This pass does not run a real drag. If the assumption is false, B-13's walk shows a dragged emoji arriving as `a⏎b`, or a move arriving as a copy, while the mounted drag case passes. UAT owns closing it, at B-13. It is not a production observation.

Re-key on revision 7: this pass assumes that a click on an emoji picture in a real browser leaves Slate's selection collapsed on the void, as `onDragStart`'s void branch makes it in jsdom, and it does not test a real click. If false, a real drag of one emoji picture carries an expanded range, and QAF-19's member tests a path users do not take. That shows as B-13's emoji-picture drag succeeding under NM-29. UAT owns closing it, at B-13. It is not a production observation.

Phase 2: this pass assumes that the benches' node timings, with no React render, bound what a user waits for in the browser, and it does not measure a mounted render. That includes CR-7's extra render. If it is false, UAT's walks of B-3 (typing in a 2,000-line description) and B-4 (a fence near its top) show visible lag or a long frame while every bench cell is within. UAT owns closing it, at B-3 and B-4. It is not a production observation.

## Phase 2 — the UAT fix round, website `e97cc3b..4dcbf7d`

Written 2026-11-28T02:39 by qa-hooks-020. This pass refreshes the M2 verdict, which `e97cc3b` held until this round changed production code.

### Scope, stage start and tree

- **Stage start.**
  - Code review Round 2 APPROVED_WITH_COMMENTS at `5b06c2e`, record `45b7bfb`, plan R-39.
  - Round 3 rejected `7345e2b` (CR-11); its sub-entry APPROVED `8aa08a7`, record `0037fd69`, plan R-42.
  - Code review's sub-entry over QA's own commits `8aa08a7..c993b19`, record `dcbe15e4`, set Reviewed-At to `c993b19`. QA's lift commit `4dcbf7d` (CR-12) is with code review for its scoped read.
  - Steering sent no brief for this round. I read the plan's Decisions Register (D-10 to D-13) and each predecessor's Assumption Not Checked myself.
  - The chain branch read `5b06c2e`, then `8aa08a7` and later QA's own commits. The tree carried only the untracked `.playwright-mcp/` besides QA's own uncommitted hunks while they were written.
- **Production range.** `git diff e97cc3b 8aa08a7`, production paths only:
  - `src/components/SlateEditor/index.tsx`;
  - `utils/onClick.ts` (new);
  - `utils/withPasses.ts` (`withLineModel`'s `isSelectable`);
  - `utils/index.tsx`;
  - `utils/onChange.ts` (deleted).

  `8aa08a7..4dcbf7d` is QA's tests alone: `git diff --quiet c993b19 4dcbf7d -- . ':(exclude)**/__tests__/**'` exits 0. M3's condition holds on the same set (Round 3, read there).
- **Criteria assessed**, listed before execution. These are at plan revision 13 (`223080f5`):
  - AC-2.4's update-depth member (D-11), with QAF-22 and QAF-23;
  - AC-2.5, the write: CR-10's supersequence, and the latest-onChange property below;
  - AC-2.6's click row (D-13), arrow row (D-12) and other-route row;
  - register rows B-14 and B-15.

  AC-2.6's undo row and AC-2.7 onward are not moved by this range. They ride the whole offline suite, which is unchanged in its pass sets apart from the new files.
- **TDD gate.** Both tables pass: implementation record § "TDD (this round)" (UAT-2) and § "TDD (this unit)" (UAT-1). One deviation is disclosed there. The Backspace and Delete limbs after a click pass at the base, Slate's own void removal, so they are seen red by mutation only ("the click puts a collapsed caret after the element" and "before the element", both KILLED). My revision 13 re-key said "every click and arrow member is seen red at `e97cc3b`". That held for those two limbs only by mutation, which axiom A admits.

### Suites (captures `verification/020/qa/phase2/fix-uat2/suites/`, driver `run-suites.sh`)

| Tree | Offline (`node`, `dom`, loopback only) | Exit | `pnpm test:discord` | Typecheck (after `next build`) | Eslint (round files) |
|---|---|---|---|---|---|
| `5b06c2e` | 5,560 of 5,560, 249 files | 0 | 41 of 41, exit 0; served and pinned wasm equal | 0 (`typecheck-after-build`) | 3 files, 0 |
| `c993b19` | 5,609 of 5,609, 251 files | 0 | 41 of 41, exit 0; equal | 0 | 9 files, 0 |
| `4dcbf7d` | 5,609 of 5,609, 251 files | 0 | 41 of 41, exit 0 | 0 | 9 files, 0 |

- **Pass sets** (`pass-set-compare.py`, by path membership, control: a self-comparison moves 0):
  - `e97cc3b` to `5b06c2e`: 248 files identical. `typed-keys-settle` is new (2 cases), and the typed-text file gains 1. 5,557 + 3 = 5,560.
  - `5b06c2e` to `c993b19`: 249 files identical. `click-selects-emoji` (25) and `arrows-cross-emoji` (23) are new, and the typed-text file gains QA's 1. 5,560 + 49 = 5,609.
  - `c993b19` to `4dcbf7d`: 251 files identical, case by case.
- **Method note.** At `5b06c2e` the driver ran the typecheck before `next build`. It exited 2 on one error, `~/assets/img/product_image.png` with no declaration, because a bare export has no `next-env.d.ts` until the build writes it. Re-run after the build: 0. The driver now orders the typecheck after the build.

### Test audit

- **`SlateEditor.typed-keys-settle.test.tsx`** (the UAT-2 red).
  - Spec-form, and the title names the behaviour.
  - The task boundary (`setTimeout(resolve, 0)`) waits no duration and asserts none, so it is not time-based.
  - Limb (b), zero changes and commits over 20 turns, is seen red **alone** under Q-1 ("the report arrives two tasks late") and Q-4 ("the effect hop restored behind a timer"). In both, `updateDepth` 0, `changes` 1, `commits` 1 (`sweep/run-narrowed/`, mutant-3 and mutant-6 stderr). So QAF-22's hiding form is caught by an assertion.
  - Its fixture mounts the editor under the mobile content editor's wiring, so it cannot represent the desktop `usePassedProp` hop. B-15 reads that hop in the browser.
- **`SlateEditor.click-selects-emoji.test.tsx` and `SlateEditor.arrows-cross-emoji.test.tsx`**, against the re-key on revision 13, member by member:
  - The click goes through `Editable`'s own `onClick` (`clickPicture` dispatches `mousedown`, `mouseup` and `click` on the picture), never a built selection.
  - Each effect is read by a following key: `avb` then `avzb`, Backspace and Delete then `azb`, both of two side by side, the line start, the line end, a second line, and the four forms drawn as pictures.
  - The no-click control is `a🙂vb` and `av🙂b`. The no-emoji controls are the editor box, a line's first text, and a text between two emoji (CR-11).
  - Arrows are read press by press. The plain-letter control is `ayb`, two emoji side by side cost one press each, and the line-boundary members cross both ways.
  - Every obligation of the re-key is present.
- **Helper policy.** The closed emoji-picker stub had its third copy with QA's case, so it was lifted (`ad0d18e`). The attach sequence had its third copy at the same commit, so it was lifted as `attachMounted` at `4dcbf7d` (CR-12, LOW, QA's own). Pass sets are identical across the lift.

### Mutation sweep (captures `verification/020/qa/phase2/fix-uat2/sweep/`, runner `qa/phase2/sweep/run-sweep.sh`, helper-run)

The production code this round changed, `e97cc3b..8aa08a7` over production paths only:
- `mutant-gen.js --range e97cc3b..5b06c2e` gives 2 mutants, both `index.tsx:68`.
- `--range 5b06c2e..8aa08a7` gives 9: `onClick.ts:10` and `:12`, and `withPasses.ts:314`.
- QA's hand mutants: Q-1 to Q-7 on `index.tsx` (`make-qa-mutants.py`), and R-1 to R-4 on `onClick.ts` (`make-r3-mutants.py`).

| Stage | Tree | Set | Control | Result |
|---|---|---|---|---|
| narrowed, `src/components/SlateEditor` | `5b06c2e` | 2 generated + Q-1 to Q-7 | 2,356 passed | 4 of 9 killed |
| whole offline suite | `5b06c2e` | the 5 survivors | 5,560 passed | 0 of 5 killed |
| narrowed | `c993b19` | 9 generated + R-1 to R-4 + Q-5, Q-7 | 2,405 passed | 11 of 15 killed |
| whole offline suite | `c993b19` | the 4 survivors | 5,609 passed | 0 of 4 killed |
| the typed-text file | `4dcbf7d` | Q-5, Q-7, re-run after the helper lift | 27 passed | Q-5 KILLED by QA's case alone; Q-7 SURVIVED (`run-q5-4dcbf7d/`) |

Each mutant and how it was settled:

| Mutant | Outcome | Disposition |
|---|---|---|
| `index.tsx:68:===`, `68:if-false` | KILLED | `68:if-false` by "hands the message no further write when a paste over the whole text leaves the text as it was" |
| Q-1 the report arrives two tasks late | KILLED | 24 cases, among them the settle limb (b) alone |
| Q-2 the report inside a transition | SURVIVED | Equivalent for AC-2.4's member, on a run. `startTransition` runs its callback synchronously, so the write is not deferred, only the parent's state update is lowered in priority. The settle cases drive the member's input and pass under it. Residue: the parent's render priority, which no criterion names |
| Q-3 the report deferred to a microtask | SURVIVED | Equivalent on the same run, as the implementer's survivor. The settle cases pass. Residue: timing alone |
| Q-4 the effect hop restored behind a timer | KILLED | QAF-22's hiding form, killed by limb (b) and 23 write cases |
| Q-5 the onChange of the first render, not the latest | SURVIVED at `5b06c2e` (whole suite) | **QAF-25**, below. KILLED at `c993b19` by QA's case alone (`run-r3-narrowed/`, mutant-14) |
| Q-6 the text remembered after the report, not before | SURVIVED | Residue, argued and not run. It differs only when a parent's `onChange` re-enters the editor's change handler synchronously. The two mounts, `Desktop.tsx` (`setLocalValue`, then `onChange`) and `Mobile.tsx` (straight through), call React setters, which do not re-enter. No preserved behaviour bears on it, so it is not at the floor |
| Q-7 the mount report from the first render's onChange | SURVIVED | Equivalent, on a run that drives the input (`latest-onchange/SlateEditor.probe-mount-report.test.tsx.txt`). A parent renames its handler in a layout effect during mount. Shipped code and Q-7 both deliver `[["mounted","x"]]` (`probe-mount-shipped.json`, `probe-mount-q7.json`). React flushes the mount's passive effect before the re-render the layout effect schedules |
| `onClick.ts:10:if-false`, `10:>=`, `10:\|\|`, `10:not` | KILLED | by the triple-click case and 13 click cases |
| `onClick.ts:12:if-false` | SURVIVED | Equivalent on a run. `if (false && A \|\| B)` is `B` by precedence, which drops the `Editor.isEditor` conjunct alone. "On the editor box itself" drives that input and passes, as the implementer's own equivalence did |
| `onClick.ts:12:\|\|`, `12:not` | KILLED | `12:\|\|` by CR-11's case "on a line's text with an emoji on each side" |
| `withPasses.ts:314:&&` | KILLED | 12 arrow cases |
| `withPasses.ts:314:not` | KILLED **by timeout** (1,200 s, exit -9) | It makes every line unselectable, and the run hangs. Under this stage's rule a per-run timeout counts as a kill. It is recorded as a kill by hang, not by assertion, as code review asked |
| R-1 the selection made backwards | SURVIVED | Equivalent under the criterion, on a run. The row makes the effect the criterion ("the selection's form … is the implementer's"), and every click case passes under it. Residue: Shift+Arrow after a click, outside the rows |
| R-2 the default not prevented | KILLED | 13 click cases |
| R-3 only the void selected | KILLED | 13 click cases |
| R-4 the `Node` guard dropped | SURVIVED | Residue, argued and not run, as the implementer and code review named it. A DOM-dispatched event's target is always a `Node` |

**QAF-25 MEDIUM Phase 2**
The editor reported each change to the `onChange` of its first render. No test at `5b06c2e` asserted that the latest one receives it. The change relies on `useLatest` (`index.tsx` `latestOnChange`), and at `e97cc3b` the effect called the current `onChange`, so this is a preserved behaviour with no assertion: MEDIUM by the severity floor. It is user-visible: `EmbedField`'s `setName` and `setValue` close over `field` and `value` (`useCallback` with `[setField, field, name]`), so a stale handler writes stale state. Closed by this stage's test-only commits:
- `ad0d18e`: "hands a write to the onChange the editor was last rendered with, not the one it was mounted with", in `SlateEditor.typed-text-reaches-the-message.test.tsx`. The expectation is the literal `['rendered since', 'a']`.
- `c993b19`: the file's own environment mocks.
- `4dcbf7d`: `attachMounted`.

Evidence: red under Q-5 alone (`run-r3-narrowed/`); green at `5b06c2e` with the test files overlaid (`latest-onchange/at-5b06c2e-overlay-2.json`, 29 of 29, exit 0, blobs in `overlay-5b06c2e-blobs.txt`); green at `c993b19` and `4dcbf7d` in the whole suite.

**Own slip, disclosed.** The case at `ad0d18e` imported `SlateEditor` directly, which loaded `~/env.mjs` before the helper's mock. So the file failed to load in a clean export ("Invalid environment variables"): the offline suite at `ad0d18e` would be red. The overlay run at `5b06c2e` caught it before any sweep, and it was fixed at `c993b19`. No verdict read `ad0d18e`.

### B-15, read by this stage (captures `verification/020/qa/phase2/fix-uat2/b15/`)

Steering's block 22:14Z names B-15 "QA's ten-run read" and the residue's only check. So this stage read it rather than leaving it to UAT.

- **Instrument.** `b15-walk.js` runs UAT's `gt-caret-walk.js`, read from its path and refused unless its sha256 is `51f7a110…`. The one `[port, tree]` list is substituted.
  - Headless Chromium, a fresh context, width 1280 and a desktop user agent in every run, so `IsMobileProvider` mounts the **desktop** content editor and its `usePassedProp` hop.
  - Production builds (`next build`, then `next start`) of git-archive exports. Placeholder values stand in for the three client variables `env.mjs` requires, and no `.env.local` is read (`rebuild-public-env.sh`).
  - Server and browser run in one loopback-only namespace (`run-b15.sh`), so no Pusher app or other host is reached. Nothing is saved.
  - Base `e97cc3b` and fix alternate run by run on one box.
  - Liveness on each run before any zero is read: a planted page error, a planted `console.error` and a planted fallback node, each captured (`live` true in 40 of 40).
- **First read, fix `5b06c2e`** (`runs/summary.txt`, 00:23Z to 00:43Z):
  - base: #185 as a page error in 5 of 10 runs (3, 3, 1, 2, 1);
  - fix: 0 of 10;
  - console #185 and the fallback: 0 in all 20.
- **Second read, fix `c993b19`, the verified production tree** (`runs-c993b19/summary.txt`, 02:13Z to 02:32Z): base 3 of 10, fix 0 of 10, console #185 and the fallback 0 in all 20.
- **Together:** the base raised #185 in 8 of 20 runs, the fix in 0 of 20. In the first read alone, the chance that all 5 base events fall on the base side under exchangeable runs is 0.016. **Limbs (1) to (3) meet the prediction at both fix trees.**
- **Limb (4) and the Control+Home observation.**
  - The fix reached line 0 on Control+Home in 100 of 100 rows at each read. The base did in 12 of 100, then 25 of 100.
  - One row each in fix runs 6 and 10 of the first read, one in fix run 9 and one in base run 6 of the second, held more lines than the row built (199, 139, 245 and 79). The walk's own clear (Control+End, Control+Shift+Home, Delete, sent back to back) removed one line only.
  - `clear-probe.js` ran the clear alone on 100 lines, 8 times per spacing. Back to back it cleared in 4 of 8 at the base and 2 of 8 at the fix. At 50 ms apart it cleared in 8 of 8 at both (`clear-probe/`).
  - So it is a key-delivery race of the walk, present at both trees and absent at a fast human's spacing. It is not a defect of the fix. Limb (4)'s prediction ("every row passes") is revised to "every row consistent, or failing only the walk's back-to-back clear", in the row's cell.
- **Sufficiency (QAF-23).** 0 of 20 at the fix bounds the per-run rate at 0.139 (exact, one-sided 95%), against a base rate on this box of 0.40 (8 of 20). The deterministic red stays the discriminator. This read is the real-browser health check, and it also closes code review Round 2's Assumption Not Checked: the desktop hop raised no #185 in a production build in 20 runs.

### Register

- **B-15**: executed, PASS, by this stage. Owner reconciled to qa (steering, block 22:14Z).
- **B-14**: still UAT's, at the fix SHA. It gains the routes code review left to UAT as limbs, beside rows (i) to (v):
  - (vi) Up or Down onto a line holding an emoji, then a key: it lands;
  - (vii) a click on the spacer beside a picture, then a key: it lands;
  - (viii) a click on `b` in `a🙂b🙂c`, then a key: it lands at the click.
- Rows inherited and not discharged by this pass: B-1, B-2, B-4 to B-8, B-10 to B-12, B-14 (B-9 withdrawn).

### Gate stop this round (disclosed)

The built-in destructive-command check, answered by `removal-check-gate-hook`, stopped one command, a probe run whose cleanup `rm` named its target through shell variables. It is a gate whose stated standard is a literal path, so the command was re-issued with the full literal path. That command's heredoc had not run, so the probe file was then written with the Write tool. No removal reached anything but this stage's own probe copy in its scratchpad export.

### Verdict

**PASS at website `4dcbf7d`**, over `e97cc3b..4dcbf7d`, on plan revision 13.
- AC-2.4's update-depth member: met. The red is seen red at `e97cc3b`, green at the fix. Limb (b) is seen red alone. B-15 reads 0 of 20 against 8 of 20 at the base, on the desktop layout in production builds.
- AC-2.5: met, with QAF-25 closed by this stage's case.
- AC-2.6's click, arrow and other-route rows: met in the suite. B-14 remains UAT's walk.
- Code review read QA's test-only commits: `8aa08a7..c993b19` at record `dcbe15e4`, and `c993b19..4dcbf7d` (CR-12 closed) at record `3d15358c`, Reviewed-At `4dcbf7d`. Status `QA Complete`.

### Assumption Not Checked

This pass assumes Playwright's key delivery reaches React's nested-update path at least as often as a person typing does, and does not test human-speed typing. If it is false, a user typing in a long desktop embed description meets #185 as a page error at a rate the 20 runs did not see. UAT owns closing it, by its page-error capture on its human-paced walks at the fix SHA (B-14). No production instrument for #185 is known in this chain.

## Handoff

- To the planner: QAF-1 to QAF-8 as one batch, for the revision that folds M1. QAF-1, QAF-2, QAF-3 and QAF-8 are MEDIUM. Nothing
  here needs the owner.
- To the implementer, through the plan: SE-1 to SE-6, the named mutants NM-1 to NM-16, and the conjunct fixtures. These are input,
  not a post-hoc audit.
- Routed assumption: B-7's scripts, to UAT.
- Revision 5 (re-key 2026-11-26T10:16): to the planner, QAF-15 (MEDIUM) and QAF-16 (LOW), for the next revision. Nothing needs the owner. To the implementer, through the plan: NM-22 to NM-27; NM-11 and NM-18 are retired. Routed assumption: jsdom drives `setFragmentData` on a mounted editor. The implementer closes it at the drag case's red run, and QA Phase 2 audits it.
- Revision 6 (re-key 2026-11-26T13:29): to the planner, QAF-17 (LOW) and QAF-18 (LOW). Nothing needs the owner. To the implementer, through the plan: NM-28. The drag half runs in jsdom (`verification/020/qa/phase1/rev6/`). Routed assumption: a dispatched `dragstart` stands for the browser's, to UAT at B-13.
- Revision 7 (re-key 2026-11-26T13:35): to the planner, QAF-19 (MEDIUM), recorded as a stated limit under steering's ruling of 13:33Z and carried to code review and QA Phase 2. Nothing needs the owner. To the implementer, through the plan: NM-29. Routed assumption: a click on an emoji picture leaves a collapsed selection on the void, to UAT at B-13.
- Phase 2 (2026-11-27T13:02): QA Complete for M2 at website `e97cc3b` (§ Verdict). To UAT, as blocking release conditions: register rows B-1 to B-7 and B-10 to B-14, code review's two Assumption Not Checked lines, CR-7 at B-3 and B-4, and this pass's assumption on node timing. No UAT session is listed, so steering (`steering-020`) is sent the spawn cue. Residue: the 23 named survivors and the AC-2.10 pooled-median limit.
- Phase 2 starts at the code review's committed verdict. It runs `pnpm test:discord` (the formatting region), `MOUNTED_GENERATOR_COUNT=1000`,
  and the effort-final mutation sweep over M2's production diff.

## Resumption State

Written 2026-11-28T02:41 at steering's /checkpoint request (steering-020), at a seam: QA Phase 2 on M2's UAT fix round has closed.

- **Done.**
  - **Phase 1.** Done on plan revisions 1 to 8, then re-keyed on revisions 12 (`94ad70b1`) and 13 (`d9a52874`). B-8 was amended at `dacc399e` with M3's curly-quote limb; the base reading on production at `48eb60a` was U+0027 with the control firing.
  - **Phase 2 on M2.** PASS at `e97cc3b` (record `95d3309e`). The UAT fix round's production change expired that verdict.
  - **Phase 2 on M2's UAT fix round.** **PASS at website `4dcbf7d`, QA Complete** (§ Phase 2 — the UAT fix round; record `54050732`; plan row R-43 at `46df734c`). It covers `e97cc3b..4dcbf7d` on plan revision 13.
    - B-15 was executed by QA: 0 of 20 at the fix against 8 of 20 at the base.
    - QAF-25 MEDIUM is closed by QA's test-only commits `ad0d18e`, `c993b19` and `4dcbf7d`, read by code review (Reviewed-At `4dcbf7d`, records `dcbe15e4` and `3d15358c`).
  - Findings this effort: QAF-1 to QAF-25. QAF-22, QAF-23 and QAF-24 (LOW) are parked under M2's cap (R-34, R-36).
- **Next.**
  - UAT walks B-14 at the fix SHA: rows (i) to (v) and limbs (vi) to (viii). It also holds this pass's Assumption Not Checked: human-paced typing, read by its page-error capture.
  - Any later production change on the chain expires the verdict at `4dcbf7d`. A refresh pass sweeps that round's production diff alone (owner ruling).
  - Phase 3 comes when devops requests it at release readiness (`~/.claude/agent-skills/stage-procedures/qa-phase-3.md`).
- **Approach for a refresh or for Phase 3.**
  - Re-use `verification/020/qa/phase2/fix-uat2/`:
    - `suites/run-suites.sh <sha> <export> <out>`: export, install, offline suite, eslint, Discord, build, then typecheck;
    - `suites/pass-set-compare.py`;
    - `sweep/make-qa-mutants.py` and `make-r3-mutants.py` with `qa/phase2/sweep/run-sweep.sh`, run by a helper;
    - `b15/run-b15.sh <fix-export> <base-export> <out> 10` with `FIXLABEL`, after `b15/rebuild-public-env.sh` on each export.
  - Before a B-15 run, rebuild the export with the placeholder client values. A bare export's client fails env validation.
- **Trees.**
  - Website: branch `chain/020-slate-editor-rebuild`, HEAD `4dcbf7d` at writing. This session never moved the tree. Its commits there are test-only: `ad0d18e`, `c993b19`, `4dcbf7d`. Only the carried `.playwright-mcp/` is untracked.
  - Record: this stage's documents and captures are committed. Nothing is mutated and unrestored. The four exports are removed, and no server is listening on 3131 or 3132.
- **Evidence.** All of it is committed under `verification/020/qa/phase2/fix-uat2/`. No run is unrecorded.
- **Scratchpad.** Nothing kept.
- **Questions out.** None to the owner. Steering and UAT have this pass's hand-off (SendMessage, after `46df734c`).
