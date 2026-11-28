---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Committed
Status-Detail: "Committed for website master at release tip 4dcbf7d (release identifier: website master 4dcbf7d, one release; devops Stage 1, R-46, deployment/020-slate-editor-rebuild-deployment.md). Not yet released: QA Phase 3 on 4dcbf7d, then his release answer in the devops session. B-8 is read after the deploy from its carrier."
Revision: 15
Target-Release: "website master → Vercel production, from 48eb60a to the chain tip; one release"
Epic-Alignment: "The editor rebuild, opened on his word (steering/020-rulings.md block 2026-11-26T02:12Z); follows plan 019 (Released); no roadmap epic (roadmap/ holds no document)"
Lane: full
---

# 020 — The editor rebuild: the website's Slate layer on Discord's model

## Changelog

| Date | Rev | Author | Change |
|---|---|---|---|
| 2026-11-26T02:26 | 0 | planner-hooks-new | Written on steering's commission (`steering/020-brief-planner.md`; rulings `steering/020-rulings.md` blocks 02:12Z and 02:15Z). ID minted 20 → 21 (record `a99c8e01`). Cites and closes the sizing document as the decision's carrier (§ Carried from the sizing and plan 019). Scope delta: none; this is the first revision. Size against the ask: the sizing's estimate (about 865 production lines replaced, 459 adapted, 25 of 42 test files rewritten or retired) stands, plus one analysis milestone. |
| 2026-11-26T02:33 | 1 | planner-hooks-020 | Folds his answers in `steering/020-rulings.md` block 02:31Z (record `31a2b21c`): OQ-1 confirmed becomes D-6; OQ-2, "In all cases, do what Discord does, if able", becomes D-7, with AN-8 (Discord's curly-quote behaviour per route) added to M1 and AC-2.15 rewritten to follow it; P-6 takes steering's refutation run and its `rebuildLines` caveat. Correction: revision 0's OQ-2 option (c) called keeping every character "how Discord's box behaves by the research's read"; the research only lists no rewrite pass, which is not a test, and steering's prompt to him said "untested". Reading Order added (body over 500 lines). Scope delta: M1 gains AN-8, one read on the test server; AC-2.15's member set now comes from that read instead of a route he picks. Size against the ask: unchanged, as revision 0. |
| 2026-11-26T03:02 | 2 | planner-hooks-020 | Folds every gate's findings on revision 1 in one pass: the critique cycle 1 pass 1 (F-1 to F-15, REQUEST REVISION, record `632ba295`), the architect's conformance pass (AF-1 to AF-6, APPROVED_WITH_CHANGES, record `8c9ab12f`) and QA Phase 1 (QAF-1 to QAF-8, record `e49f2bf1`); the arguments live in those documents. F-1's owner item is folded as steering disposed it (`steering/020-rulings.md` block 03:02Z, record `dd624578`). The Resumption State of the checkpoint (record `05569a14`) is discharged and removed. Scope delta: M1 now builds a throwaway prototype of the passes in its export for AN-1 and AN-7, and AN-8 gains the iPhone and iPad keyboard route (block 03:02Z); M2 gains a design-constraints block (the hook, the carry, the engine-ready trigger, the class contract, the session state), the caret table and the engine-not-ready table, empty lines to 4,097 in the sized class, and the six `Surface` values. Size against the ask: M2's production size is unchanged; M1 grows from a read to a read plus an unreviewed prototype of the passes, never committed to the website. |
| 2026-11-26T03:10 | R-1 | planner-hooks-020 | Registered the architect's delta pass on revision 2: APPROVED_WITH_CHANGES, AF-7 MEDIUM (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 2, record `56ee1c72`). Held for one fold with the critic's and QA Phase 1's verdicts on revision 2. |
| 2026-11-26T03:10 | R-2 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 2: QAF-1 to QAF-8 folded; QAF-9 LOW, QAF-10 MEDIUM, QAF-11 LOW and QAF-12 MEDIUM new (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 2, record `38a0b453`). Held for one fold with the critic's verdict. |
| 2026-11-26T03:13 | 3 | planner-hooks-020 | Folds the three gates' verdicts on revision 2 in one pass: the critique cycle 1 pass 2 (APPROVED for M1 to start; F-16 to F-18 LOW, record `b3e26ae1`), the architect's delta pass (AF-7 MEDIUM, R-1, record `56ee1c72`) and QA Phase 1's re-key (QAF-9 to QAF-12, R-2, record `38a0b453`); the arguments live in those documents. Scope delta: the Undo constraint is replaced (no pass runs unsaved; passes after an undo or redo apply nothing) and AN-1 gains the engine-ready member, whose undo rule goes to him at the M1 fold; M2 gains AC-2.23 (the class contract asserted on the mounted editor), two caret rows, the parse count's window, and a conditional exit for the curly-quote texts from AC-2.1. Size against the ask: unchanged from revision 2. |
| 2026-11-26T03:15 | R-3 | planner-hooks-020 | Registered the architect's delta pass on revision 3: APPROVED, no new finding; AF-7 resolved (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 3, record `8d86484`). |
| 2026-11-26T03:15 | R-4 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 3: QAF-9 to QAF-12 folded; QAF-13 LOW new; NM-21 added, owed a criterion at the M1 fold (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 3, record `cee99732`). Held for one fold with the critic's verdict. |
| 2026-11-26T03:16 | R-5 | planner-hooks-020 | Registered the critique cycle 1 pass 3 on revision 3: APPROVED for M1 to start, cycle closed, no new finding (`critiques/closed/020-slate-editor-rebuild-critique.md`, record `11a15085`). QAF-13 parked as a Planner batch row for the revision that folds M1. |
| 2026-11-26T03:56 | R-6 | planner-hooks-020 | Registered steering's disposition of the analyst's two items (`steering/020-rulings.md` block 03:55Z, record `379adf04`) as two Planner batch rows for the M1 fold, which waits for the analysis to complete (AN-7 running). |
| 2026-11-26T06:15 | 4 | planner-hooks-020 | Folds M1's analysis (`analysis/020-slate-editor-rebuild-analysis.md`, AN-1 to AN-8, record `a8ab8798`) with the Planner batch's four rows (QAF-13; NM-21; steering's block 03:55Z, two items); the arguments live in the analysis. OQ-3 to OQ-7 resolved; OQ-8 and OQ-9 opened for him, each blocked on AN-9, added to M1 and commissioned to the analyst. Scope delta: M1 gains AN-9 (a profile and two reads); M2 keeps `slate-history`, the fence count and 019's run (planner's choices on measured evidence), moves the carry's strip to the input path, removes the curly-quote repair, gains AC-2.24 (history) and two `48eb60a` defects as fixed members, drops AC-2.10's parse count and AC-2.11's empty-line growth limb on their stated grounds, and leaves AC-2.19's settle and four ceiling members to his answers. Size against the ask: M2's production size unchanged; M1 one item larger. |
| 2026-11-26T06:20 | R-7 | planner-hooks-020 | Registered the architect's delta pass on revision 4: APPROVED_WITH_CHANGES, AF-8 MEDIUM (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 4, record `2fa71fa4`). Parked as a Planner batch row; held for one fold with the critic's cycle 2 verdict and AN-9. |
| 2026-11-26T06:20 | R-8 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 4: QAF-13 and NM-21 folded; Axiom B answered; QAF-14 LOW new (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 4, record `2a7cdcca`). Parked as a Planner batch row; held for the same fold. |
| 2026-11-26T06:22 | R-9 | planner-hooks-020 | Registered the critique cycle 2 pass 1 on revision 4: REQUEST REVISION on F-19 HIGH; F-20 and F-21 LOW (`critiques/020-slate-editor-rebuild-critique.md`, record `1d6c5802`). Parked as Planner batch rows for revision 5. AN-9 (b) and (c) held at the analyst pending that revision (message 06:22Z). |
| 2026-11-26T10:09 | 5 | planner-hooks-020 | Folds AN-9 (a) (analysis § AN-9 points 1 to 8, records `4e0feb49`, `0ba04950`, `88cc811e`) with the five Planner batch rows: the architect's AF-8 (R-7), QA's QAF-14 (R-8) and the critique's F-19 to F-21 (R-9). It also takes steering's block 09:11Z (AN-7's stop held for its refutation re-run). The arguments live in those documents. OQ-8 is closed under F-19 and OQ-9 is resolved by AN-9's measurement, so no owner question is open; the Resumption State of 06:17Z is discharged. Scope delta: M1 withdraws AN-9 (b) and (c). M2 gains three Design constraints, Engine state, The passes' line write (`48eb60a`'s `rebuildLines` form with code state folded in) and Fragments (option (a), with the drag writing the copy's text), and the drop and foreign-fragment members. AC-2.11 gains an undo and redo limb on the four fence members. AC-2.19 is re-aimed from the pending window to the rejected state. The engine-ready member and its settle are removed, with X-15 to X-17. Size against the ask: M2's production size unchanged (one write form chosen, one Slate default overridden, one wrapper added); M1 smaller by two items. |
| 2026-11-26T10:13 | R-10 | planner-hooks-020 | Registered the critique cycle 2 pass 2 on revision 5: APPROVED for implementation as the critic's gate alone; F-22 LOW new (`critiques/020-slate-editor-rebuild-critique.md`, record `bfbeaa82`). Parked as a Planner batch row; held for the architect's and QA Phase 1's verdicts on revision 5. |
| 2026-11-26T10:14 | R-11 | planner-hooks-020 | Registered the architect's delta pass on revision 5: APPROVED_WITH_CHANGES, AF-9 MEDIUM and AF-10 MEDIUM; AF-8 resolved (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 5, record `8a06b60c`). Parked as Planner batch rows; held for QA Phase 1's verdict on revision 5. |
| 2026-11-26T10:17 | R-12 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 5: QAF-14 closed; QAF-15 MEDIUM and QAF-16 LOW new (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 5, record `cd63a812`). Parked as Planner batch rows; revision 6 waits only on steering's refutation report (`verification/020/steering/an7-stop-refutation.md`) for AF-10. |
| 2026-11-26T13:25 | 6 | planner-hooks-020 | Folds the three gates' verdicts on revision 5: the critique cycle 2 pass 2 (APPROVED; F-22, R-10, record `bfbeaa82`), the architect's delta (AF-9, AF-10, R-11, record `8a06b60c`) and QA Phase 1's re-key (QAF-15, QAF-16, R-12, record `cd63a812`). It also takes steering's refutation report (`verification/020/steering/an7-stop-refutation.md`, record `363c4197`; AN-7's stop released, block 13:22Z). The arguments live in those documents. Scope delta: Fragments names the drag write's place (a wrapper on `editor.setFragmentData`), and the drop member splits into a mounted drag half and a node drop half. The line write's form is unchanged and cites the plain and empty readings (AF-10 (b)), X-18 states the quote-line limit, and AC-2.11's figures are named by member. Size against the ask: M2's production size unchanged (the wrapper was already counted at revision 5); one more mounted test member. |
| 2026-11-26T13:27 | R-13 | planner-hooks-020 | Registered the architect's delta pass on revision 6: APPROVED, no new finding; AF-9 and AF-10 resolved (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 6, record `cd1e6ce8`). |
| 2026-11-26T13:30 | R-14 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 6: QAF-15 and QAF-16 closed; the drag half driven in jsdom at `48eb60a` (`verification/020/qa/phase1/rev6/`); QAF-17 LOW and QAF-18 LOW new (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 6, record `a16c67c0`). Parked as Planner batch rows; held for the critic's verdict on revision 6. |
| 2026-11-26T13:32 | R-15 | planner-hooks-020 | Registered the critique on revision 6: REQUEST REVISION, cycle 3 pass 1 (the plan's table called it cycle 2 pass 3); F-23 MEDIUM and F-24 LOW (`critiques/020-slate-editor-rebuild-critique.md`, record `bff5892b`). Folded at revision 7. |
| 2026-11-26T13:32 | 7 | planner-hooks-020 | Folds the three gates' verdicts on revision 6: the critique (F-23, F-24; R-15, record `bff5892b`), the architect's delta (APPROVED; R-13, record `cd1e6ce8`) and QA Phase 1's re-key (QAF-17, QAF-18; R-14, record `a16c67c0`, with its QAF-17 reconcile note, record `47f29fc`). The arguments live in those documents. Scope delta: the drag wrapper writes only where slate-dom's original wrote; the drag half is driven by a dispatched `dragstart`; the drop's deletion is named as the drive and the move goes to B-13's walk; the edit class gains a caret copy and cut member; AC-2.11 gains an operations-per-changed-line limb on the plain and empty fills; X-17 states steering's readings. Size against the ask: M2's production size unchanged (one condition in the wrapper); two more test members. |
| 2026-11-26T13:33 | R-16 | planner-hooks-020 | Registered the architect's delta pass on revision 7: APPROVED, no new finding; AF-9 carries a reconcile note crediting F-23 (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 7, record `5a14272d`). |
| 2026-11-26T13:34 | R-17 | planner-hooks-020 | Registered steering's decision on the drag and drop limb and AC-2.11 (`steering/020-rulings.md` block 13:33Z, record `744faef`) as a constraint under Decisions Register, "Constraints that narrow what may be reconsidered". |
| 2026-11-26T13:35 | R-18 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 7: QAF-17 and QAF-18 closed; F-23's member premise run at `48eb60a` (`verification/020/qa/phase1/rev7/`); QAF-19 MEDIUM new (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 7, record `10cfd2c2`). Parked; on the drag-write limb, so the fold records it as a stated limit under block 13:33Z. |
| 2026-11-26T13:36 | R-19 | planner-hooks-020 | Registered the critique cycle 3 pass 2 on revision 7: APPROVED for implementation, cycle 3 closed, F-23 and F-24 resolved (`critiques/closed/020-slate-editor-rebuild-critique.md`, record `1499a9ab`). |
| 2026-11-26T13:36 | R-20 | planner-hooks-020 | Recorded QAF-19 as stated limit X-19 under block 13:33Z, with no revision and no gate round (R-17's constraint, now spent). |
| 2026-11-26T13:40 | R-21 | planner-hooks-020 | Registered AN-9 (a) point 9, the count for AC-2.11's operations-per-changed-line limb (`analysis/020-slate-editor-rebuild-analysis.md`, record `8e7c9eb7`). Parked as a Planner batch row: the limb's NM-26 red-line does not hold on its named fills. Put to steering under `steering.md` § Standing check (AC-2.11 revised at revisions 5, 6 and 7). |
| 2026-11-26T13:42 | 8 | planner-hooks-020 | Folds AN-9 (a) point 9 (R-21, record `8e7c9eb7`) by steering's route A (block 13:41Z, record `6a92cdd`), recorded as a constraint with its bound. The argument lives in the analysis and the rulings block. Scope delta: AC-2.11's operations-per-changed-line limb gains the `a🙂` fill, where NM-26 reddens, with point 9's figures beside it; on its plain and empty fills it is red under a mutant QA names, since NM-26 reads 1 a line there. Size against the ask: M2's production size unchanged; four more test members. |
| 2026-11-26T13:43 | R-22 | planner-hooks-020 | Registered the architect's delta read on revision 8: APPROVED, no new finding (`architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 8, record `dbd0f2a0`). |
| 2026-11-26T13:44 | R-23 | planner-hooks-020 | Registered QA Phase 1's re-key of AC-2.11's operations-per-changed-line limb on revision 8: no finding; point 9's figures re-derived from its captures; the plain and empty members' mutant named NM-30 (prediction by construction, owed the implementer's red run); QA's QAF-17 note corrected in place (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 8, record `489678f3`). |
| 2026-11-26T13:48 | R-24 | planner-hooks-020 | Registered the critique cycle 4 pass 1 on revision 8: APPROVED for implementation, no new finding, cycle closed; its stated limit on the plain and empty members' mutant is met by QA's NM-30 (R-23) (`critiques/020-slate-editor-rebuild-critique.md`, record `057392ad`). Status-Detail brought current: ready for implementation. |
| 2026-11-26T17:20 | R-25 | implementer-hooks-020 | Status set to In Progress: M2 started on revision 8 under steering's recorded start (`steering/020-rulings.md` block 13:45Z), on website `chain/020-slate-editor-rebuild` at `48eb60a`. Implementation document `implementation/020-slate-editor-rebuild-m2-implementation.md`. |
| 2026-11-27T02:32 | R-26 | code-reviewer-hooks-020 | Code review Round 1 of M2 at website `5bdb967`: REJECTED (`code-review/020-slate-editor-rebuild-code-review.md`). CR-1 MEDIUM, at the severity floor: the mounted editor's key-down and copy wiring is reached by no test. CR-4 MEDIUM: AC-2.7's controls cannot see a shifted range. Four LOW and one INFO. Milestone-scoped: Status unmoved. The fix is expected to be test-only, checked as a sub-entry of Round 1. |
| 2026-11-27T03:28 | R-27 | code-reviewer-hooks-020 | Code review Round 1 fix sub-entry for M2 at website `e75fb7c` (`5bdb967..e75fb7c`, test files only, 0 production lines): APPROVED (`code-review/020-slate-editor-rebuild-code-review.md`, record `8e2603a`). CR-1 to CR-6 are closed. Round 1's probes re-run at `e75fb7c`: 6 of 6 KILLED, where both handler-wiring mutants SURVIVED at `5bdb967`. Re-attack: 2 of 2 KILLED. Milestone-scoped, so Status is unmoved. Handed to QA Phase 2. |
| 2026-11-27T13:02 | R-28 | qa-hooks-020 | QA Phase 2 on M2: **QA Complete** at website `e97cc3b`, plan revision 8 (`qa/020-slate-editor-rebuild-qa.md` § Verdict, record `95d3309e`). All release commands exit 0, the offline suite reads 5,557 of 5,557 at `e97cc3b`, and the effort-final sweep is dispositioned. The timed limbs hold on an ABBA reading with the base on the bench's own probe. QAF-20 and QAF-21 (MEDIUM) are closed by QA's test-only commits, as are X-19's members. The walks go to UAT as blocking release conditions. |
| 2026-11-27T13:08 | 9 | planner-hooks-020 | Triggered by QA Phase 2's verdict on M2, the last code milestone (R-28, record `95d3309e`). It holds M2's Re-derivation gate and the Planner batch fold of that seam (brief `steering/020-brief-planner-m3.md`). The batch held no undischarged row. AC-2.19's instrument deviation was not folded, since the engine-rejected table already states that `pending` and `rejected` take one path, and code review and QA both accepted it on that text. M3 is re-argued against M2's behaviour, with reads in `verification/020/planning/m3-rederivation/README.md`. Its rollback was run on a clone. QA's B-8 prediction showed the backtick limb cannot tell the rebuild from `48eb60a`. Gate rounds: the critic, a new cycle; QA adds the limb to B-8 at Phase 3; the architect reads this in its closing pass. Stated-limit alternative: drop the limb and state that no post-deploy observation shows the rebuild serving. Scope delta: M3 gains a post-deploy curly-quote limb that discriminates the rebuild from `48eb60a`, with a base reading on production before the release act; no M2 criterion moves. Size against the ask: unchanged; one more post-deploy read. |
| 2026-11-27T13:17 | R-29 | steering-020 | Registered his selection confirming revision 9's scope delta (the M3 post-deploy curly-quote check) as D-8 (rulings `steering/020-rulings.md` block 13:12Z, record `40af8ad7`). Committed by `git commit --only` on his sanction (block 13:17Z): `plan-row-commit.js` refuses a register row. |
| 2026-11-27T13:21 | 10 | planner-hooks-020 | Folds the critique cycle 5 pass 1 on revision 9 (F-25 MEDIUM, F-26 MEDIUM, F-27 LOW; `critiques/020-slate-editor-rebuild-critique.md`, record `84f9b5f8`); the argument lives there. M3's curly-quote limb now cites D-8 (R-29). Its registration and base reading move to QA's open Phase 2 register before devops Stage 1 step 8. Both wrong-value outcomes now have a next act. D-8's consequence cell is re-aimed. Revision 9's changelog row stays as written, as history. Gate rounds: the critic's cycle 5 pass 2; QA's amendment of B-8, a registration. Scope delta: the limb's register step moves earlier and its two failure branches are stated; no step, guard or M2 criterion is added. Size against the ask: unchanged from revision 9. Not put to him, by his ruling of block 13:18Z. |
| 2026-11-27T13:23 | R-30 | planner-hooks-020 | Registered the critique cycle 5 pass 2 on revision 10: APPROVED, cycle closed, F-25 to F-27 resolved (`critiques/closed/020-slate-editor-rebuild-critique.md`, record `195b6aa4`). M3's PREMISE-STALE marking lifts on its own terms, and the critic's state in the Owed re-verdicts row for revision 10 is this row. |
| 2026-11-27T14:24 | R-31 | planner-hooks-020 | Registered UAT-2, UAT-3 and UAT-4 (MEDIUM) as Planner batch rows, stated limits under M2's cap (`uat/020-slate-editor-rebuild-uat.md` § Findings, record `105686e2`; `steering/020-rulings.md` block 14:09Z). UAT-1 (HIGH) is not registered while it waits on his answer (block 14:13Z). |
| 2026-11-27T16:34 | 11 | planner-hooks-020 | Folds his selections of 16:31Z (rulings block 16:32Z, record `d94f1956`) with the Planner batch rows of R-31. Q3 becomes D-9, and the Value Statement takes the chosen sentence. Q1 becomes D-10, and UAT-1 goes to a fix round under AC-2.6's unchanged row. UAT-2 to UAT-4 become X-20 to X-22 under M2's cap (block 14:09Z), with X-19's picture-drag clause re-aimed. Disclosed: three batch dispositions, two Owed re-verdicts rows and the `Revision` field were written by an in-place script of exact unique replacements, where the record asks for the file-editing tools or `record-edit.js`; the text is as an Edit would have written it. Gate rounds: the critic, a new cycle; QA's B-3 and B-13 rows at its next start. Scope delta: none to any milestone; the Value Statement's one-line-keystroke sentence is restated by his selection, and three stated limits are added. Size against the ask: unchanged; M2 gains the UAT-1 fix round, which is D-10's and not this revision's. |
| 2026-11-27T16:39 | R-32 | planner-hooks-020 | Registered the critique cycle 6 pass 1 on revision 11: REQUEST REVISION, F-28 HIGH (X-20 against RK-1, AC-2.4 and "without an error") and F-29 LOW (`critiques/020-slate-editor-rebuild-critique.md`, record `371590e8`). The fold is held for his answer on UAT-2, which the critic put to steering. |
| 2026-11-27T17:23 | 12 | planner-hooks-020 | Folds the critique cycle 6 pass 1 (F-28 HIGH, F-29 LOW; record `371590e8`) with his selection of 17:21Z (rulings block 17:21Z, record `d65b231a`), which becomes D-11; the arguments live there. UAT-2 joins the fix round under a new AC-2.4 member, read over 10 runs of 019's caret walk. Steering's production run, re-counted here by `grep -c` per log, reads 2 of 6. RK-1 records the member, and X-20 is withdrawn. The cap becomes a constraint entry, and D-9's reopening names UAT's B-3 probe. Gate rounds: the critic's cycle 6 pass 2; QA's re-key of the member; the architect's closing pass. The fix round's red waits on the critic and QA. Stated-limit alternative: none, since he chose the fix. Scope delta: M2's fix round gains UAT-2, by his selection (D-11), with one AC-2.4 member riding it. Size against the ask: M2 grows by one defect fix inside the open fix round. |
| 2026-11-27T17:25 | R-33 | planner-hooks-020 | Registered the critique cycle 6 pass 2 on revision 12: APPROVED, cycle closed, F-28 and F-29 resolved (`critiques/closed/020-slate-editor-rebuild-critique.md`, record `0adaea16`). The critic's state in the Owed re-verdicts row for revision 12 is this row. QA's re-key of AC-2.4's new member is still owed before the fix round's red. |
| 2026-11-27T17:28 | R-34 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 12: B-15 minted, with B-3 and B-13 closed as stated limits; QAF-22 LOW and QAF-23 LOW parked as Planner batch rows under M2's cap (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 12, record `94ad70b1`). Neither holds the fix round's red. |
| 2026-11-27T21:44 | R-35 | implementer-hooks-020 | Status set to In Progress: M2's fix round for UAT-1 (D-10) and UAT-2 (D-11) started on revision 12, at website `e97cc3b` (brief `steering/020-brief-implementer-uat1.md`). |
| 2026-11-27T22:00 | 13 | planner-hooks-020 | Folds his selections of 21:59Z (rulings block 21:59Z, record `ad24b693`; the evidence in blocks 21:43Z and 21:51Z). Arrows become D-12 and the click becomes D-13. AC-2.6's single row "a caret placed inside an emoji element" becomes a click row (the emoji selected), an arrow row (one press crosses) and a row for every other route (after the element). D-10's consequence and the Objective follow. M3's premise is argued ahead of the fix round's landing. Gate rounds: the critic, a new cycle; QA's re-key of AC-2.6's two rows and B-14's expected value; UAT's B-14 re-walk at the fix's SHA; the architect's closing pass. The implementer codes the click and arrow limbs once the critic and QA's re-key pass this revision. Scope delta: a criterion of the open M2 changes (milestone-level). It rides his selection, whose option text names this revision. Size against the ask: the fix round's UAT-1 limb grows from one route (the click) to two (click and arrows); M2 is otherwise unchanged. |
| 2026-11-27T22:04 | R-36 | planner-hooks-020 | Registered QA Phase 1's re-key on revision 13. No test at `e97cc3b` is superseded. B-14 is re-specified to the click and arrow rows, with an oracle limb in Discord's box. QAF-24 LOW is parked as a Planner batch row under M2's cap (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 13, record `d9a52874`). The click and arrow limbs now wait on the critic alone. |
| 2026-11-27T22:07 | R-37 | planner-hooks-020 | Registered the critique cycle 7 pass 1 on revision 13: APPROVED, with one stated limit and F-30 LOW, which is parked as a Planner batch row under M2's cap (`critiques/020-slate-editor-rebuild-critique.md`, record `2570ba0`). Every gate that reads before code has passed revision 13, so the click and arrow limbs may be coded. |
| 2026-11-27T22:14 | R-38 | planner-hooks-020 | Registered UAT-2's residue outside the editor (`usePassedProp`'s second effect hop in `Desktop.tsx`) as a Planner batch row, a candidate stated limit under M2's cap. It comes from `steering-020`'s relay of the implementer's work, not re-derived beyond its call-site count, and its sources were uncommitted when read. |
| 2026-11-27T23:16 | R-39 | code-reviewer-hooks-020 | Code review Round 2 of M2 at website `5b06c2e` (the UAT fix round's UAT-2 limb, `e97cc3b..5b06c2e`, `index.tsx` +13 and -3): APPROVED_WITH_COMMENTS (`code-review/020-slate-editor-rebuild-code-review.md`, record `45b7bfb`). Three LOW findings: CR-8, the `descendants` state written per change and read only at mount; CR-9, pre-existing, `onChange.ts`' selection branch unreachable from `onValueChange`; CR-10, the record's "same texts in the same order" refuted by a two-tree differential (the fix reports a supersequence with the same last text). Assumption Not Checked: the desktop `usePassedProp` hop and #185 in a production browser (QA B-15, UAT). Milestone-scoped, so Status is unmoved. Handed to QA. |
| 2026-11-28T00:18 | R-40 | planner-hooks-020 | Registered two stated limits under M2's cap, as Planner batch rows, on steering-020's disposition: CR-8 LOW (`code-review/020-slate-editor-rebuild-code-review.md` Round 2, record `45b7bfb5`) and UAT-1's browser-dropped-caret residue (`implementation/020-slate-editor-rebuild-m2-implementation.md` § Outstanding Items, record `39b37702`). |
| 2026-11-28T00:22 | R-41 | code-reviewer-hooks-020 | Code review Round 3 of M2 at website `7345e2b` (UAT-1's click and arrow limbs, D-12, D-13, and CR-9; `5b06c2e..7345e2b`): REJECTED (`code-review/020-slate-editor-rebuild-code-review.md`, record `5287d58`). CR-11 MEDIUM, at the severity floor: `onClick`'s emoji guard is red only by an unhandled-error exit. A probe shows that a click on text between two emoji, with the guard lost, fails no test; one test case is owed, so the fix is test-only and comes back as a sub-entry. M3's fix-round condition holds at `7345e2b` on M3's path set and on AC-2.17's (F-30's question). CR-9 is closed and CR-10 corrected. Milestone-scoped, so Status is unmoved. |
| 2026-11-28T00:36 | R-42 | code-reviewer-hooks-020 | Code review Round 3 sub-entry for M2 at website `8aa08a7` (CR-11's fix, `7345e2b..8aa08a7`, one test file, 0 production lines): APPROVED (`code-review/020-slate-editor-rebuild-code-review.md`, record `0037fd69`). CR-11 is closed. The new case, "on a line's text with an emoji on each side", fails on its assertion under the emoji-guard mutant and under `\|\|` to `&&`. Handed to QA. Milestone-scoped, so Status is unmoved. |
| 2026-11-28T02:40 | R-43 | qa-hooks-020 | QA Phase 2 on M2's UAT fix round (`e97cc3b..4dcbf7d`): **PASS at website `4dcbf7d`, QA Complete** (`qa/020-slate-editor-rebuild-qa.md` § Phase 2 — the UAT fix round, record `54050732`). This is milestone-scoped, so the plan's Status is untouched. Suites at `4dcbf7d` are green (offline 5,609, exit 0). AC-2.4's update-depth member is met: B-15 was executed by QA and reads 0 of 20 at the fix against 8 of 20 at the base, on the desktop layout in production builds. AC-2.5 is met, with QAF-25 MEDIUM (the latest onChange had no assertion) closed by QA's test-only commits `ad0d18e`, `c993b19` and `4dcbf7d`, which code review has read. AC-2.6's click, arrow and other-route rows are met in the suite; B-14 stays UAT's walk, with limbs (vi) to (viii) added. |
| 2026-11-28T03:29 | R-44 | uat-hooks-020 | UAT on M2 with its fix round: **APPROVED FOR RELEASE** at website `4dcbf7d`, plan revision 13 (`uat/020-slate-editor-rebuild-uat.md` § Fix round pass at website `4dcbf7d`). Every pre-release register row is terminal; B-14 passes with the Discord-box oracle; B-13's drop from outside is executed. UAT-6 MEDIUM to the planner: typing at 2,000 lines is at parity with production (72.05 against 72.0 ms, alternating runs), so the Value Statement's and X-21's "faster" figure is wrong; it does not gate the release. Status UAT Approved. |
| 2026-11-28T03:34 | 14 | planner-hooks-020 | Folds the Planner batch at the seam after the fix round's QA Phase 2 (R-43, record `54050732`) and UAT's approval (R-44), with UAT-6 (steering-020's brief). The rows folded are QAF-22, QAF-23 and QAF-24 (R-34, R-36), F-30 (R-37), the `usePassedProp` residue (R-38, now re-derived from the implementer's record `16f200ff`), and CR-8 and the dropped-caret residue (R-40). AC-2.4's member names the deterministic red as its discriminator and gains a no-hiding limb. D-13's cell records Discord's Backspace and Delete reading. M3 records its condition read at `4dcbf7d` (5 production files, all in the editor; no storage call). X-21's reason now reads parity, X-22 narrows to the range drag, and X-23 to X-25 are new. The Value Statement's figure becomes OPEN QUESTION OQ-10, because D-9's reopening class fired. Gate rounds: the critic, a new cycle; the architect's closing pass. Scope delta: none to any milestone or criterion's member set. AC-2.4's hiding limb states what B-15 already read, and one owner question opens. Size against the ask: unchanged. |
| 2026-11-28T03:37 | 15 | planner-hooks-020 | Folds his OQ-10 selection of 03:36Z (rulings block 03:36Z, record `75c3d7fc`) as D-14. The Value Statement's browser figure reads "about 72 ms from key to screen, the same as the released editor"; OQ-10 is resolved, and X-21 and the UAT-6 batch row point at D-14. Taken at once while the critic reads revision 14, so that one cycle reads both. Gate rounds: none beyond revision 14's (the critic, the architect's closing pass). Scope delta: none; the Value Statement's figure is restated by his selection. Size against the ask: unchanged. |
| 2026-11-28T03:39 | R-45 | planner-hooks-020 | Registered the critique cycle 8 passes 1 and 2 on revisions 14 and 15: APPROVED on both, F-30 resolved, F-31 declined by his 03:36Z selection, and F-32 LOW parked as a Planner batch row with its readings and fate (`critiques/020-slate-editor-rebuild-critique.md`, record `1b1ae183`). The architect's closing pass is next. |
| 2026-11-28T03:50 | R-46 | devops-hooks-020 | Stage 1 committed at website `4dcbf7d` on `chain/020-slate-editor-rebuild` (local only), release identifier website `master` `4dcbf7d`: step 2c held at revision 15 (critique `01e7ee23`, architect `f19b01da`); register terminal but B-8, carried by `handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md` with its reader armed; install, build, rollback and release-move dry run pass at the tip; analysis, implementation, code review, QA and UAT closed Committed (`944f2e99`). Owed re-verdicts rows for revisions 14 and 15 still read the architect open; the architect approved at `f19b01da`. Status: Committed. Record `deployment/020-slate-editor-rebuild-deployment.md`. |

## Resumption State

Checkpointed 2026-11-28T03:38Z by `planner-hooks-020` at steering-020's ask, at a seam: revision 15 committed (`bce6bf1e`). Website
read only, on `chain/020-slate-editor-rebuild` at `4dcbf7d`. The record repository is on `master`. Nothing in the plan is
uncommitted, nothing is mutated, no scratchpad entry is kept, and no process is running.

- **Done:**
  - Revisions 9 and 10 re-argued M3 (approved, R-30).
  - Revisions 11 to 13 folded UAT-1 to UAT-4 and his rulings D-9 to D-13. Each was approved by the critic and re-keyed by QA
    (R-33, R-34, R-36, R-37).
  - Revision 14 folded every Planner batch row and UAT-6 at the seam after the fix round's QA Phase 2 (R-43) and UAT's approval
    (R-44). The batch holds no undischarged row.
  - Revision 15 landed his OQ-10 answer (D-14). No owner question is open.
- **Next:** the critic approved revisions 14 and 15 (R-45, `1b1ae183`), and F-32 is parked with its readings. The architect's
  closing pass is next, and devops Stage 1 waits on it. A finding below HIGH on M2 still goes to the Planner batch under the cap until M2 closes.
- **Approach notes:** the planner's design choices stand as argued in M2's Design constraints. Revisions 14 and 15 change no M2
  criterion's member set.

## Reading Order

Each role reads these sections, in order; everything else is reference, reached when a named section cites it.

| Role | Sections |
|---|---|
| implementer | Decisions Register; Assumptions and open questions; M2 — The Slate layer on Discord's model (its Design constraints first); Testing Strategy; Exclusions |
| code-reviewer | Decisions Register; M2 — The Slate layer on Discord's model; M3 — Release (its fix-round paragraph's condition); Exclusions; Carried from the sizing and plan 019 |
| qa | M1 — Analysis before code (REQUIRES ANALYSIS; REQUIRED before implementation approval); M2 — The Slate layer on Discord's model; Testing Strategy; Validation; Risks |
| uat | Value Statement and Business Objective; Decisions Register; M2 — The Slate layer on Discord's model (each criterion's human-observable form); Testing Strategy |
| devops | Header notes; M3 — Release; Validation; Exclusions |

### Owed re-verdicts

| Limb | Decidable since | Owning gate | State |
|---|---|---|---|
| Revision 2's delta from revision 1 | revision 2's commit | critic (cycle 1 pass 2); architect (conformance, delta); QA Phase 1 (re-key) | Closed: critic APPROVED for M1 to start (`b3e26ae1`); architect AF-7 (`56ee1c72`); QA QAF-9 to QAF-12 (`38a0b453`); all folded at revision 3 |
| Revision 3's delta from revision 2 | revision 3's commit | critic (F-16 to F-18 landed); architect (AF-7 landed); QA Phase 1 (re-key) | Closed: architect APPROVED (`8d86484`); QA re-keyed, QAF-13 parked in the Planner batch (`cee99732`); critic APPROVED for M1 to start, cycle 1 closed (`11a15085`) |
| Revision 4's delta from revision 3, the M1 fold (Design constraints' Undo, carry, engine-ready and code-state lines; the engine-not-ready table; the edit class; AC-2.2's named members; AC-2.6's drop and undo rows; AC-2.7's counts; AC-2.8; AC-2.9's select-all cells; AC-2.10's count and readings; AC-2.11's growth and ceiling; AC-2.15; AC-2.16; AC-2.19; AC-2.23; AC-2.24; OQ-3 to OQ-9; AN-9; M3's rollback) | revision 4's commit | critic (cycle 2); architect (conformance, delta); QA Phase 1 (re-key) | Closed: critic REQUEST REVISION, F-19 to F-21 (`1d6c5802`, R-9); architect AF-8 (`2fa71fa4`, R-7); QA re-keyed, QAF-14 (`2a7cdcca`, R-8); all folded at revision 5 |
| Revision 5's delta from revision 4 (Objective; OQ-7 to OQ-9; M1 AN-1 and AN-6 re-status lines, AN-9 and its Acceptance; Design constraints' Undo, Engine state, The passes' line write, Fragments and Session state; the engine-rejected table; the edit class's drop, foreign-fragment and undo members; AC-2.2's named members; AC-2.6's text, drop and undo rows; AC-2.9's select-all cell; AC-2.11's fence members and its undo and redo limb; AC-2.16; AC-2.19; Testing Strategy; RK-2; X-7, X-15 to X-17) | revision 5's commit | critic (cycle 2 pass 2); architect (conformance, delta); QA Phase 1 (re-key) | Closed: critic APPROVED for implementation, F-22 LOW (`bfbeaa82`, R-10), parked in the Planner batch; architect AF-9 and AF-10 (`8a06b60c`, R-11); QA re-keyed, QAF-15 and QAF-16 (`cd63a812`, R-12); all folded at revision 6 |
| AN-7's stop, held (block 09:11Z) | steering's refutation re-run of AN-9's edit, undo and redo timings | steering (release, or the question to him) | Closed: NOT REFUTED, stop released (block 13:22Z; `verification/020/steering/an7-stop-refutation.md`, record `363c4197`) |
| Revision 6's delta from revision 5 (OQ-9's stop line; Design constraints, The passes' line write (AF-10's reading) and Fragments (AF-9's form); the edit class's drop member (two halves); AC-2.2's drop red-lines; AC-2.11's fence-member note and its undo and redo figures and walk; RK-2; X-18) | revision 6's commit | critic (cycle 3 pass 1, the critic's numbering); architect (conformance, delta); QA Phase 1 (re-key) | Closed: architect APPROVED (`cd1e6ce8`, R-13); QA re-keyed, QAF-17 and QAF-18 (`a16c67c0`, R-14); critic REQUEST REVISION, F-23 and F-24 (`bff5892b`, R-15); all folded at revision 7 |
| Revision 7's delta from revision 6 (Design constraints, Fragments: the wrapper's no-write paths and the copy sentence; the edit class's drag and drop halves and the caret copy and cut member; AC-2.2's drop red-lines and the caret copy and cut member; AC-2.11's operations-per-changed-line limb; X-17; X-18's carrier) | revision 7's commit | critic (cycle 3 pass 2); architect (conformance, delta); QA Phase 1 (re-key) | Closed: critic APPROVED for implementation, cycle 3 closed (`1499a9ab`, R-19); architect APPROVED (`5a14272d`, R-16); QA re-keyed, QAF-19 recorded as X-19 under block 13:33Z (`10cfd2c2`, R-18) |
| Revision 8's delta from revision 7 (AC-2.11's operations-per-changed-line limb; the 13:41Z constraint) | revision 8's commit | critic (narrow re-read); architect (delta); QA Phase 1 (re-key of the limb) | Closed: critic APPROVED for implementation, cycle 4 closed (`057392ad`, R-24); architect APPROVED (`dbd0f2a0`, R-22); QA re-keyed, no finding (`489678f3`, R-23) |
| Revision 9's delta from revision 8 (M2's Re-derivation gate paragraph; M3: its marking, "Premise against M2's behaviour", the backtick limb's sentence, the curly-quote limb, the rollback's run; Header notes, Base) | revision 9's commit | critic (the fold's gate read, a new cycle); QA (adds the curly-quote limb to B-8, a registration, with no re-key of M2); architect (reads the fold in its closing pass) | Closed for the critic: REQUEST REVISION, F-25 to F-27 (`84f9b5f8`), folded at revision 10. QA and architect as revision 10's row |
| Revision 10's delta from revision 9 (M3's curly-quote limb: its head, its premise's source, its registration and base reading, the two wrong-value outcomes; D-8's consequence cell; M3's marking) | revision 10's commit | critic (cycle 5 pass 2); QA (amends B-8 with the limb and its base reading in its open Phase 2 register, after the critic approves and before devops Stage 1 step 8; no re-key of M2); architect (reads the fold in its closing pass) | Closed: critic APPROVED, cycle 5 closed (`195b6aa4`, R-30); QA amended B-8 (`dacc399e`) |
| Revision 11's delta from revision 10 (Value Statement, the one-line-keystroke sentence; D-9; D-10; X-19's picture-drag clause; X-20 to X-22) | revision 11's commit | critic (the fold's gate read, a new cycle); QA (B-3's 16 ms prediction against X-21, and B-13 against X-22, at its next start; no M2 criterion moved); architect (reads the fold in its closing pass) | Closed for the critic: REQUEST REVISION, F-28 and F-29 (`371590e8`, R-32), folded at revision 12 |
| Revision 12's delta from revision 11 (AC-2.4's update-depth member; RK-1's member line; D-9's reopening cell; D-11; the cap's constraint entry; X-20 withdrawn; X-21's and X-22's reason cells) | revision 12's commit | critic (cycle 6 pass 2); QA (a re-key of AC-2.4's new member, before the fix round's red); architect (reads the fold in its closing pass) | Closed: critic APPROVED, cycle 6 closed (`0adaea16`, R-33); QA re-keyed, QAF-22 and QAF-23 LOW parked in the Planner batch (`94ad70b1`, R-34) |
| Revision 13's delta from revision 12 (AC-2.6's click, arrow and other-route rows; D-10's consequence cell; D-12; D-13; the Objective's behaviour line; M3's fix-round paragraph) | revision 13's commit | critic (a new cycle); QA (a re-key of AC-2.6's two rows and B-14's expected value, before the click and arrow limbs are coded); UAT (B-14's re-walk at the fix's SHA); architect (reads the fold in its closing pass) | Closed: critic APPROVED, cycle 7 pass 1, F-30 LOW parked (`2570ba0`, R-37); QA re-keyed, B-14 re-specified with an oracle limb, QAF-24 LOW parked (`d9a52874`, R-36). UAT re-walked B-14 at `4dcbf7d`: PASS (R-44) |
| Revision 14's delta from revision 13, the fold at the fix round's seam (Value Statement's OQ-10 pointer; OQ-10; D-13's evidence cell; AC-2.4's update-depth member; M3's fix-round paragraph; RK-1's outcome; X-21's reason; X-22 narrowed; X-23 to X-25; the code-reviewer's Reading Order row; the Planner batch's dispositions) | revision 14's commit | critic (the fold's gate read, a new cycle); architect (closing pass, after the critic) | Critic closed: APPROVED, cycle 8 pass 1 (`1b1ae183`, R-45). Open: architect |
| Revision 15's delta from revision 14 (the Value Statement's speed sentence; OQ-10 resolved; D-14; X-21's and the UAT-6 batch row's pointers) | revision 15's commit | critic (the same cycle as revision 14); architect (closing pass) | Critic closed: APPROVED, cycle 8 pass 2 (`1b1ae183`, R-45). Open: architect |
## Header notes

- **Plan ID** 020, minted from `.next-id` (20 → 21, record `a99c8e01`). Session `planner-hooks-new`, renamed `planner-hooks-020` by
  steering.
- **Target Release.** The website's one serving ref is `master` on origin, and Vercel deploys it to production. There is no beta.
  Read 2026-11-26 in this pass (`verification/020/planning/entry/`, README there):
  - `git -C website ls-remote origin`: `master` at `48eb60a`, plus `backup`, `external-message-api`, `redesign` and
    `regex-refactor`, none serving;
  - `website/.github/workflows` is absent;
  - `node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master 48eb60a --dry-run` exits 0, "every check passed;
    nothing moved". `release-move.js /usr/local/bin/hooks/website --report` exits 0, "one serving ref at origin (master); no pair".
    A dry run to the current SHA shows no split, so devops re-runs both at the release tip.
  - No other chain shares the website branch. The push is devops's act and needs his approval (production).
  - The package has no `version` field, so no version or CHANGELOG milestone is written (§ Version Management).
- **Base.** Website `48eb60a`, plan 019's released tree. Steering cut `chain/020-slate-editor-rebuild` from it at
  2026-11-26T13:46:37Z (common brief). `origin/master` was still `48eb60a` on 2026-11-27, and the branch is 13 commits on it with no
  merge (`verification/020/planning/m3-rederivation/README.md`).
- **Lane: full.** The change reaches every surface that mounts the editor (content, embed description, title, field name, field
  value, the V2 text display) and the text the site saves. That is a shared surface, so it is not small.
- **Architectural surface: rewrites a core path.** The editor's structure upkeep moves out of Slate's normalisation into passes after
  each change. So the architect's conformance pass is a named step. Read before this line: `architecture/website.md` W-3 and A-11,
  and `architecture/system-architecture.md` Problem Areas. Lines the chain closes or invalidates, for the deployment record to route:
  - A-11 ("Editor behaviour is added by wrapping Slate's editor methods in one plugin"; agent-designed) is superseded in its
    mechanism. Its "Consequence a change must carry" is the architect's to carry or retire.
  - The Problem Area "Slate block structure is recognised by hand regexes, not from a lossless parse" (Low) stays open: code state
    keeps the fence count, since the engine's reading as its own parse misses AC-2.10's time limb at the top sizes (AN-3, AN-7).
  - The Problem Area "The editor reads highlight.js's private emitter tree" was closed by plan 019 in code (CF-7). The architecture
    record still lists it, because 019's closing pass was waived (D-33 of 019). This chain changes nothing there; the architect
    decides whether its closing pass retires the row.
  - W-3 (one component tree for editing and preview; his ratified inference) holds: the editor stays the edit-mode leaf of that tree.
  - A-12 (the editor's rendered class names, which `markdown.scss` and `eslint.config.mjs` read; agent-designed, added by the
    architect's conformance pass) holds: M2 keeps the class contract (M2, Design constraints).
  - The Problem Area the architect added for the editor's missing production error signal stays open: a reporter is outside the
    scope, and AC-2.4 forbids catching Slate's error in the editor (architect findings, § Observability).
- **QA sequencing.** QA Phase 1 runs before implementation, as the stage set requires (block 02:15Z).
- **Stage set**, quoted from block 02:15Z: "planner (mints the ID) → critic (first pass at xhigh; V-124 for narrow re-reads) →
  architect conformance → QA Phase 1 → an analysis milestone before code (the analyst, commissioned by the plan) → implementer
  (V-123: Opus at high) → code-reviewer → QA Phase 2 → UAT → devops for website `master` (Stage 1; Stage 2 on his release approval)
  with QA Phase 3 on the tip → retrospective at close-out, with the test-case scoring beside it." No security stage (the block says
  why).
- **Entry work, per repository** (`verification/020/planning/entry/README.md`):
  - `website`: `core.hooksPath` unset (exit 1); no non-sample hook; no `.husky`. `.claude/` holds only `scheduled_tasks.lock`, with no
    `Stop` guard. No build output is tracked (`git ls-files .next dist build out`: 0). Consequence: a committing milestone meets no
    hook, so the gates are the suite, typecheck and lint the plan names.
  - `agent-output`: `core.hooksPath` unset; no hook; `.claude/` empty. The record's own write gate (record documents through the
    file-editing tools or `record-edit.js`) applies to every stage.
  - The chain spans two repositories; the spanning stages launch in `/usr/local/bin/hooks/website` and reach the record by absolute
    path, as plan 019's did.
- **Disclosure.** The open-handoff sweep tool is not in this record (`agent-output/tools/open-handoff-trigger-sweep.py` absent). The
  entry helper ran the statbot record's copy, read-only, over this record. One `release-move.js --report` form failed (exit 2, usage)
  and was re-run in the usage form.

## Value Statement and Business Objective

As a Hooks user editing a Discord message, I want the message editor to keep its code blocks, quote lines and emoji right after every
edit, without an error, a lost keystroke or a long pause, and to show a loaded message exactly as it shows the same text typed, so
that a long message is as safe to edit as a short one and the editor shows what I wrote whichever way it arrived.

This serves his selection "Agent: rebuild after 019 (Recommended)" (D-1), whose option text says the rebuild "removes the designs
behind the crash and fresh-load bugs". The plan delivers that itself: the passes after each change and the one builder are M2. No
part is deferred. The value statement carries no measured target. The two timed figures in M2 (AC-2.10) are criteria, each with its
basis.

"Without a long pause" covers a keystroke that changes only its own line. The editor's own work for it fits one display frame (AC-2.10,
measured without the page's render). In the browser, a 2,000-line description takes about 72 ms from key to screen, the same as
the released editor. (D-9, restated by D-14; UAT-3, UAT-6, X-21.) An edit that changes other
lines (opening or closing a fence, making a `>>> ` block, a large paste) is held to no slower than 019's released editor plus a
quarter (AC-2.11). It can still take a visible moment on a long text, because while emoji are elements such an edit changes every
line it reaches in any Slate design (RK-2). That is the stated limit of this limb.

## Decisions Register

Rows are decisions he has settled for this effort. The rulings file is `steering/020-rulings.md`; the selection ledger day file is
`steering/selection-ledger/2026-11-25.md`. Plan 019's rows (D-1 to D-34 of 019) are history under the GLOSSARY's "Ruling scope": they
bind 019's effort. This plan carries 019's released behaviour as its specification under D-1 below, whose question text says so; it
does not re-raise any 019 ruling.

| ID | Decision (every operative clause) | Date | His words, verbatim, and route | Reopened by |
|---|---|---|---|---|
| D-1 | The editor's Slate layer is rebuilt on Discord's model, as its own effort after plan 019's release, with emoji per line and the quote marker hidden. It runs its own full set of checks, with an investigation first. Most of 019's editor checks and its user-test walks run again on the new code. | 2026-11-25 | By selection: "Agent: rebuild after 019 (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Once 019 ships, a new effort rebuilds the editor on Discord's model, using your answers on emoji (per line) and quote marks (hidden). It removes the designs behind the crash and fresh-load bugs. The cost is the size above, with its own review, QA and user testing." The question he answered, agent-authored, says: "It runs its own full set of checks, with a short investigation first (undo, the Slate version, two design points). Most of 019's editor checks and its user-test walks run again on the new code." Ledger day file, block "2026-11-25T15:36Z — steering-hooks-fixer". | Owner withdrawal only. Consequence: the stage set; M1; every carried criterion in M2 is 019's released behaviour re-run. |
| D-2 | For a rebuild, an emoji in the editor becomes an emoji element by looking at its own line only. In inline code wrapped across lines, the editor may show an emoji picture where the preview shows code text. | 2026-11-25 | By selection: "Agent: per line, like Discord (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Matches Discord's box and removes that crash family. In the rare case of inline code wrapped across lines, the editor shows an emoji picture where the preview shows code text. Discord's box is expected to do the same, but nobody has seen it yet." The other option was "Agent: keep whole message". Ledger day file, block "2026-11-25T15:25Z — steering-hooks-fixer", question 2. | Owner withdrawal. Or the option's stated unseen premise proving false: an account on Discord's native path shows its box deciding an emoji across lines (research G-1, the optional owner step in M1). That goes back to him. Consequence: AC-2.7's controls; D-6 states the rule in the plan's words. |
| D-3 | For a rebuild, a quote line's marker is hidden in the editor, as Discord's box hides it, and the site still stores it beside the text so nothing is lost. | 2026-11-25 | By selection: "Agent: hidden, like Discord (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Looks like Discord's box. The site still stores the marker beside the text so nothing is lost, so some of that bug family can come back." The other option was "Agent: visible, styled". Same ledger block, question 3. | Owner withdrawal only. Consequence: AC-2.9 (the quote table, with the stored marker); RK-3. |
| D-4 | Plan 019 does not carry the rebuild. | 2026-11-25 | His words, witnessed by `steering-hooks-fixer`: "019 will not carry the new work." Rulings `steering/fixer-queue-2026-11-21-rulings.md`, block "2026-11-25T15:28Z". | Owner withdrawal only. Consequence: the base is 019's released tree, `48eb60a`. |
| D-5 | The rebuild opens now. | 2026-11-26 | His words, relayed by `steering-coordinator` (typed in its session; statbot record `steering/coordinator-rulings.md`, block `2026-11-26T02:08:32Z`): "continue 082, and checks that are due, and the hooks slate rewrite". The limb for this effort is "the hooks slate rewrite". `steering/020-rulings.md`, block 02:12Z. It lifts his "Agent: not yet" of 2026-11-25 (ledger day file, block "2026-11-25T18:09Z — steering-hooks-fixer"). | Owner withdrawal only. Consequence: the scoping determination (block 02:15Z) and this plan. |
| D-6 | In the editor, Discord's formatter still decides which characters are emoji, but it reads one line at a time, with that line's code state, as Discord's own box does; where inline code wraps across a line break, the editor shows an emoji the preview shows as code text. This narrows 019's D-13 from a run of lines to one line. | 2026-11-26 | By selection: "Agent: confirm the wording". The question quoted the plan's text, which is this row's title; the option text, agent-authored (`steering-hooks-new`): "It becomes the plan's decision row, and the emoji check stays as written." The other option was "Agent: re-plan the emoji rule". Ledger `steering/selection-ledger/2026-11-26.md`, block "2026-11-26T02:31Z — steering-hooks-new", question 1; rulings `steering/020-rulings.md` block 02:31Z (record `31a2b21c`). | As D-2: owner withdrawal, or a native-path read showing Discord's box deciding across lines. Consequence: AC-2.7. |
| D-7 | On curly quotes, in all cases the editor does what Discord's box does, where that can be read; where it cannot, the question returns to him. | 2026-11-26 | His words, typed in place of an option: "In all cases, do what Discord does, if able." The options he was shown, agent-authored (`steering-hooks-new`): "Agent: typed and pasted only", "Agent: everywhere, load included", "Agent: nowhere, keep every character". Ledger `steering/selection-ledger/2026-11-26.md`, block "2026-11-26T02:31Z — steering-hooks-new", question 2; rulings `steering/020-rulings.md` block 02:31Z (record `31a2b21c`). Steering reads "In all cases" as his standard for every behaviour question of this chain (block 02:31Z, agent-authored); this row registers the question he was asked, and the wider reading is not his words. | Owner withdrawal. Or "if able" failing: AN-8 cannot read Discord's box on a route, and that route goes back to him through steering. Consequence: AN-8, its iPhone and iPad keyboard route included (steering's disposition of critique F-1, agent-authored, `steering/020-rulings.md` block 03:02Z: "his answer holds and is not re-put"); AC-2.15. "If able" was met on every route: AN-8 read Discord's box keeping every character typed, pasted and loaded (observed) and on the iPhone and iPad keyboard (read, not run on a device; steering's disposition, block 03:55Z), so no route returned to him. |
| D-8 | Revision 9's scope delta is confirmed: M3 gains the post-deploy curly-quote check. QA reads production as the test account, with nothing saved, once before the release act (expecting `'`) and once after the deploy (expecting U+2019). No M2 criterion moves. | 2026-11-27 | By selection: "Agent: add the check (Recommended)". The question and option text are agent-authored (`steering-020`). Ledger `steering/selection-ledger/2026-11-27.md`, block "2026-11-27T13:12Z — steering-020"; rulings `steering/020-rulings.md` block 13:12Z (record `40af8ad7`). | Owner withdrawal. Consequence: M3's limb "Post-deploy observable, the deploy moved"; B-8, amended by QA in its open Phase 2 register before devops Stage 1 step 8 (re-aimed at revision 10, critique F-25). |
| D-9 | The value statement's "without a long pause" sentence for a keystroke that changes only its own line is restated: the editor's own work fits one display frame, measured without the page's render, and the browser figure at 2,000 lines is stated beside the released editor's. | 2026-11-27 | By selection: "Agent: planner's wording (Recommended)". The wording, agent-authored (`planner-hooks-020`), quoted whole in rulings block 14:25Z and now the Value Statement's sentence; question and option text agent-authored (`steering-020`). Ledger `steering/selection-ledger/2026-11-27.md`, block "2026-11-27T16:31Z — steering-020", Q3; rulings `steering/020-rulings.md` block 16:32Z (record `d94f1956`). | Owner withdrawal. Or UAT's B-3 keydown-to-paint probe read at the release tip outside 46 to 63 ms at 2,000 lines, which is new evidence on the sentence's figures. Consequence: the Value Statement; X-21 (UAT-3). |
| D-10 | UAT-1 (a key typed after a click on an emoji picture is dropped) is fixed in a fix round on M2, by the implementer on Opus at his launch. It is not shipped as a known limit. | 2026-11-27 | By selection: "You: relaunch on Opus (Recommended)". Question and option text agent-authored (`steering-020`). The other options were "Agent: fix on default model" and "Agent: ship as a known limit". Same ledger block, Q1; same rulings block. | Owner withdrawal only. Consequence: the fix is bound by AC-2.6's click and arrow rows (D-12, D-13; re-aimed at revision 13 from the single row "a caret placed inside an emoji element"). B-14 is re-walked at the fix's SHA. The value statement keeps "without … a lost keystroke". |
| D-11 | UAT-2 (React error #185 in the browser, raised during 019's caret walk) joins D-10's fix round, which reproduces it on a development build to name the loop and fixes it. This overrides M2's cap for UAT-2 alone; UAT-3 and UAT-4 stay stated limits. | 2026-11-27 | By selection: "Agent: add it to the fix round (Recommended)". Option text, agent-authored (`steering-020`): "the Opus builder also reproduces it on a dev build to name the loop and fixes it; review, QA and UAT re-check; the round and the release take longer". The other option was "Agent: ship it as a known limit". Ledger `steering/selection-ledger/2026-11-27.md`, block "2026-11-27T17:21Z — steering-020"; rulings `steering/020-rulings.md` block 17:21Z (record `d65b231a`). Raised by critique F-28 (record `371590e8`). | Owner withdrawal only. Consequence: AC-2.4's update-depth member; RK-1's member line; X-20 withdrawn; the value statement keeps "without an error". |
| D-12 | An arrow key crosses an emoji element in one press each way, as Discord's box does; the caret makes no stop inside an emoji. | 2026-11-27 | By selection: "Agent: one press, like Discord (Recommended)". Question and option text agent-authored (`steering-020`), with his D-7 words quoted in the question. The other options were "Agent: fix the click only" and "Agent: always put it after the emoji". Ledger `steering/selection-ledger/2026-11-27.md`, block "2026-11-27T21:59Z — steering-020"; rulings `steering/020-rulings.md` block 21:59Z (record `ad24b693`). Evidence: block 21:51Z's walk, one run (`verification/020/steering/arrow-oracle/README.md`). | Owner withdrawal. Or a walk of Discord's box showing an arrow press stopping inside an emoji (the walk was one run; its repeat ran nothing, `arrow-oracle/repeat/README.md`). Consequence: AC-2.6's arrow row; B-14. |
| D-13 | A click on an emoji picture selects the emoji, as Discord's box does: a typed key replaces it, and Backspace deletes it. | 2026-11-27 | By selection: "Agent: select it, like Discord (Recommended)". Option text, agent-authored (`steering-020`): typing replaces it, Backspace deletes it; "the planner changes the plan's line and UAT's check before the builder codes it". The other option was "Agent: cursor after it, as planned". Same ledger and rulings block. Discord's box observed `avb` after a click on the picture and `v` (block 21:51Z, one run). Backspace after a click was first the option text's. UAT then walked it in Discord's box at the fix round: after a click on the image, Backspace or Delete gives `ab`, then `z` gives `azb` (`walk/d/oracle-ii-iii.json`; QAF-24). | Owner withdrawal. Or a walk of Discord's box showing a click on the picture leaving the emoji in place when a key is typed. Consequence: AC-2.6's click row, replacing the single row's "after the element" for a click; B-14's expected value. |
| D-14 | The value statement's browser figure for a keystroke that changes only its own line is restated: about 72 ms from key to screen at 2,000 lines, the same as the released editor. The rest of D-9's sentence stands, and the release notes claim no faster typing. | 2026-11-28 | By selection: "Agent: same speed (Recommended)". Option text, agent-authored (`steering-020`): "the planner's new sentence, "…a 2,000-line description takes about 72 ms from key to screen, the same as the released editor."; the rest unchanged; release notes claim no faster typing". The sentence is agent-authored (`planner-hooks-020`, revision 14, OQ-10). The other option was "Agent: keep it, noted wrong". Ledger `steering/selection-ledger/2026-11-28.md`, block "2026-11-28T03:36Z — steering-020"; rulings `steering/020-rulings.md` block 03:36Z (record `75c3d7fc`). | Owner withdrawal. Or UAT's B-3 probe on alternating runs at a later tip outside parity with production. Consequence: the Value Statement; X-21. It restates D-9's figure, and D-9's other clauses stand. |

Constraints that narrow what may be reconsidered:
- **The scope statement** (block 02:15Z, steering's determination; he vetoes from the record). Dated 2026-11-26. Reason: one layer is
  rebuilt; the preview, the engine, the adapter and the oracle are untouched (sizing OQ-4). Voided by his veto, or by a finding that
  the rebuild cannot meet a criterion without editing an out-of-scope file, which is a re-scope through steering. Reading the
  out-of-scope files is in scope at every milestone; only editing them is barred.
- **The drag and drop limb and AC-2.11, three revisions running** (rulings block 13:33Z, record `744faef`; steering's decision under
  `steering.md` § Standing check, "A criterion limb revised in three consecutive revisions is decided by this thread before the next
  fold"; agent-authored, `steering-020`). Dated 2026-11-26. For the fold of the gates' verdicts on revision 7, a finding below HIGH on
  Design constraints, Fragments (the drag write), the edit class's drop member or AC-2.11 is recorded in the plan as a stated limit and
  carried to code review and QA Phase 2. It takes no revision and no further gate round. A HIGH finding takes a revision as usual.
  Reason: those limbs were revised at revisions 5, 6 and 7, and each fold opened a new sub-HIGH item on them. Reading the limbs stays
  in scope for every gate; only a revision round on a sub-HIGH finding is barred. Voided by his veto, or by a HIGH finding on the
  limb. It expires once that fold is written. Applied once, to QAF-19 (X-19, R-20); spent.
- **AC-2.11's operations-per-changed-line limb, its last round before code** (rulings block 13:41Z, record `6a92cdd`; steering's
  decision under `steering.md` § Standing check; agent-authored, `steering-020`). Dated 2026-11-26. Revision 8 changes that limb
  alone, and its gate reads are the critic's narrow re-read, QA's re-key of the limb and the architect's delta read. At those reads,
  a finding below HIGH on AC-2.11 is recorded as a stated limit carried to QA Phase 2, with no revision 9. A HIGH finding goes to
  steering before any fold. Reason: AC-2.11 was revised at revisions 5, 6 and 7. Reading AC-2.11 stays in scope for every gate.
  Voided by his veto. It expires once revision 8's gate reads are folded.
- **M2's cap** (rulings block 14:09Z; steering's rule under `steering.md` § Standing check, agent-authored, `steering-020`). Dated
  2026-11-27. M2's review and QA time passed its implementation time, so each further gap on M2 below HIGH goes to the Planner batch as
  a stated limit with no round. A gate's severity-floor finding is excepted. Reason: the rule's own trigger, with the hours in the
  block. This plan reads it as binding the gates of D-10's fix round too, since that round is M2's. Reading M2 stays in scope for every
  gate. Voided by his override for one finding, as for UAT-2 (D-11), or by his veto. The block states no expiry. This plan reads it
  as expiring when M2 closes, at UAT's approval of the fix round's SHA. Applied to UAT-3 and UAT-4 (X-21, X-22).

## Objective

Rebuild the website editor's Slate layer (`src/components/SlateEditor/**` and `src/@types/slate.d.ts`) on Discord's model, as the
research describes it (`research/closed/slate-editor-design-2026-11-25.md` P1-2 to P1-9; D-1):
- the document is a flat list of lines; a code line is a line with a code-state attribute; a quote line is a line of quote type
  whose marker is hidden and stored beside its text (D-3); emoji are inline elements decided per line (D-2);
- the structure is kept up by passes that run after each change, never inside Slate's `normalizeNode`;
- one builder: a loaded message is split into lines and the same passes build the rest.

Behaviour is kept as 019 released it (D-1), except these changes, each with its authority:
- emoji are decided per line (D-2, D-6; AC-2.7);
- the quote marker is hidden and stored beside the text (D-3; AC-2.9);
- curly quotes are kept as typed, pasted or loaded, as Discord's box keeps them on every route, the iPhone and iPad keyboard route
  included (D-7; AN-8; AC-2.15), where `48eb60a` straightens them;
- after Delete removes a `\` that escapes an emoji at a line's start, the caret stays where the `\` was (AC-2.6). This is the
  planner's choice inside the agreed scope, agent-authored (`planner-hooks-020`), toward the caret rule the other members follow;
- a drop inside the editor inserts the text a copy of the dragged range writes, as a paste of it would, where `48eb60a` inserts the
  dragged nodes whole (Design constraints, Fragments; architect AF-8). This is the planner's choice, agent-authored
  (`planner-hooks-020`): it follows Discord's box (research P1-6) and the site's own copy (`onCopy.ts`);
- a click on an emoji picture selects the emoji, and an arrow key crosses an emoji in one press, as Discord's box does (D-12, D-13;
  AC-2.6). At `48eb60a` both leave the caret inside the element and drop the next key (this chain's UAT-1);
- the defects this plan names as fixed: the fired handoffs and UAT-1 (§ Fired handoffs), and one `48eb60a` defect M1 found (AC-2.2's
  named member): the undo of a merge of two quote lines drops a marker.

The scope statement, verbatim (block 02:15Z): "In: website `src/components/SlateEditor/**` (production and its `__tests__`) and
`src/@types/slate.d.ts`; the mounting files above only as far as the editor's props contract changes (the sizing reads that contract
as string in, string out, so none is expected). `package.json`/`pnpm-lock.yaml` only if the plan takes the Slate upgrade, then marked
a scope delta for him." Its exclusions are rows X-1 to X-6.

The comparison base for every carried criterion is website `48eb60a`. Plan 019 measured against `af3d95a`; every figure below is
re-taken at `48eb60a` (M1).

## Assumptions and open questions

Where the estate was searched for a ready-made editor: research P2-1 to P2-4 (23 candidates, six read; none adoptable). For the
model: Discord's served client at build 679963, read by the research (P1-1 to P1-9). For the website: `git show 48eb60a:<path>` over
`src/components/SlateEditor/**`, `src/@types/slate.d.ts`, the mounts and the two tests outside the directory that reach it
(`verification/020/planning/entry/website-48eb60a-slateeditor-refs-outside-dir.txt`); and the installed Slate packages under
`website/node_modules` (read only).

Premises read this pass, each at website `48eb60a`:
- **P-1 (read).** Slate packages: `slate` ^0.123.0, `slate-dom` ^0.123.0, `slate-react` ^0.123.0, `slate-history` ^0.113.1 in
  `package.json`, resolved to 0.123.0, 0.123.0, 0.123.0 and 0.113.1 (`entry/website-48eb60a-lockfile-slate-lines.txt`). npm's
  latest: `slate` 0.147.4, `slate-react` 0.147.6, `slate-dom` 0.147.3, `slate-history` 0.144.0 (`entry/npm-view-*.txt`).
- **P-2 (read).** Outside the directory, one source file imports Slate: `src/@types/slate.d.ts` (`git -C website grep -l "from
  'slate" origin/master -- .` written to a file, then `grep -c .` and `grep -c src/components/SlateEditor/` on it: 39 files, 38 under
  the directory; re-run 2026-11-26 in this pass at `48eb60a`). Its `CustomElement` carries `type` (`div`, `codeBlock` or
  `blockQuote`), `lang`, `startCodeBlock`, `empty`, `quotePrefix?` and `carried?`; the emoji element carries `source`, `src`, `alt`,
  `title` and `custom`.
- **P-3 (read).** The editor is mounted by `DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` through `components/dynamics/SlateEditor.tsx`
  (`next/dynamic`, `ssr: true`), and preloaded by `app/message/m/[id]/edit/page.tsx` (`void import('~/components/SlateEditor')`).
  Two tests outside the directory mock `~/components/SlateEditor`, and two mock `~/components/dynamics/SlateEditor`. Its props are
  `initialValue`, `isEmbed`, `onChange`, `surface`, `partialMarkdown`, plus `react-aria` text-field props and `Editable` props
  (`index.tsx` `Props`).
- **P-4 (read).** An out-of-scope test, `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts`, imports
  `SlateEditor/__tests__/helpers/emojiInputs.ts` (`EMOJI_SURFACES`, `emojiInputs`) and
  `SlateEditor/__tests__/helpers/data/emojiSpans.json`. It checks the oracle helper's whole-text spans against those frozen literals,
  so D-2 does not change what it asserts. The sizing lists `emojiInputs.ts` among the files rewritten or retired; it is not. Both
  files stay at their paths, with the exports and data that test reads (AC-2.17).
- **P-5 (read).** Shift+Enter: `onKeyDown.ts` handles Backspace, and refuses `Enter` in partial mode by `event.key === 'Enter'`, which
  Shift+Enter also matches. In full mode slate-react 0.123.0 sends Shift+Enter to `Editor.insertSoftBreak`, and slate 0.123.0's
  default is `Transforms.splitNodes(editor, { always: true })` (`node_modules/slate/dist/index.js` `insertSoftBreak`). At `48eb60a`
  the carry is `withNormalizeNode.ts` `splitCarrying`, wrapped on both `insertBreak` and `insertSoftBreak`, and the `apply` override
  strips `quotePrefix` from a `split_node`; so Shift+Enter carries a quote marker as Enter does. A carry wrapped on `insertBreak`
  alone would split the two (AC-2.9's sixth mutant). This is A-11's consequence (critique F-8, member 6).
- **P-6 (read).** The smart-quote repair: `withNormalizeNode.ts` `handleElement` rewrites U+2018 and U+2019 to `'`, and U+201C and
  U+201D to `"`, on any element Slate normalises; `rebuildLines` applies the same rewrite (`straightened`) to lines it rebuilds and
  did not edit. The loader `getInitialValue.ts` `buildLines` does not. So a loaded smart quote stays in the text until its line is next
  normalised by an edit, and a typed or pasted one is rewritten at once. Run by steering's refutation helper on the mounted
  `SlateEditor` at `48eb60a` (`verification/020/steering/smart-quote-refutation.md`; vitest `--project dom`, exit 0, 7 passed): not
  refuted. A load keeps `it’s “quoted”`; one character typed on that line writes `it's "quoted"x`; on a two-line load `a’⏎b’`, an edit
  on line 2 straightens line 2 only. Its caveat, read from code and not run: `rebuildLines` also straightens lines other than the
  edited one when an edit changes structure, so "until its line is edited" is not the only trigger. One builder cannot keep both
  routes (D-7).
  - **Why it exists, read from source.** The comment above `BAD_APOSTROPHE_CODEPOINTS` in `withNormalizeNode.ts` at `48eb60a` is
    `// https://stackoverflow.com/questions/48678359/ios-11-safari-html-disable-smart-punctuation` (`git show
    origin/master:src/components/SlateEditor/utils/withNormalizeNode.ts`, read this pass; `fae733f`, 2023-02-28, by `git log -S` in
    the critique). So the repair undoes the iPhone and iPad keyboard's Smart Punctuation, which turns a typed `'` or `"` into a curly
    quote before the editor sees it. The code straightens on every platform. Steering's refutation of this premise, read from code
    and not run: `verification/020/steering/ios-quote-route-refutation.md` (block 03:02Z).
- **P-7 (read).** Paste: `index.tsx` `onPaste` reads `text/plain` and refuses a multi-line paste in partial mode and a paste over
  `MAX_PASTE_LENGTH` (6,000); otherwise slate-dom's default inserts it.
- **P-8 (read).** `index.tsx` holds `useEffect(() => { if (!partialMarkdown) editor.children = descendants; },
  [string.split('`').length])`, one of handoff 67001740's eight lint errors (`react-hooks/immutability`). What it is for is unread.

OPEN QUESTIONS for him (put through steering; none open):

OPEN QUESTION [RESOLVED] OQ-1 (D-2's register text): he confirmed the wording by selection; D-6.

OPEN QUESTION [RESOLVED] OQ-2 (the smart-quote repair): he answered in his own words, "In all cases, do what Discord does, if able";
D-7. The question's premise that the repair's reason was unknown was wrong: the source records it (P-6). Steering disposed the
correction without re-putting the question (block 03:02Z), and AN-8 reads the keyboard route.

- **OPEN QUESTION [CLOSED] OQ-8 (the settle after the engine loads).** Never put to him: no production mount renders the editor
  while the engine is pending, so no editor sees the engine become ready (critique F-19; AC-2.19). AN-9 (b) and (c) are withdrawn.
- **OPEN QUESTION [RESOLVED] OQ-9 (AN-7's fired stop on fences over emoji lines).** The miss was the prototype's cost, not the
  design's. `48eb60a`'s own write form, with code state folded into the line's replacement, meets the ceiling on every cell: edits 8
  of 8, undo 4 of 4, redo 4 of 4 (AN-9 point 8, run; Design constraints, The passes' line write). So the first option, M2 held to
  the ceiling, is met with nothing relaxed, and there is no choice left for him. Steering's refutation re-run did not refute it
  (`verification/020/steering/an7-stop-refutation.md`, record `363c4197`), and steering released AN-7's stop (block 13:22Z).
  AN-7 also reported six keystroke cells past `48eb60a` plus a quarter. All are under 5 ms, and AC-2.10 bounds a keystroke by
  16 ms, not by `48eb60a`, so they miss no criterion.

OPEN QUESTIONS resolved inside the chain (the analyst's, M1; analysis `analysis/020-slate-editor-rebuild-analysis.md`, record
`a8ab8798`):
- **OPEN QUESTION [RESOLVED] OQ-3 (the colouring's run).** 019's run, stopping at a code line: neither run changes a frozen AC-3.2
  case (AN-4, run), and 019's run pairs with the fence count (Design constraints, Code state).
- **OPEN QUESTION [RESOLVED] OQ-4 (undo).** `slate-history` is kept: it works under the passes on every member AN-1 ran, with the
  carry's strip on the input path and the passes applying nothing after an undo or redo, and one undo takes back what it takes back at
  `48eb60a` (AN-1 points 1, 3 and 4, run), so undo granularity does not change and nothing goes to him on it.
- **OPEN QUESTION [RESOLVED] OQ-5 (the Slate version).** No upgrade: nothing in 0.123.0 to 0.147.4 is needed (AN-2, read). X-9 stands.
- **OPEN QUESTION [RESOLVED] OQ-6 (UAT-1's cell).** Discord's box leaves one empty plain line (AN-6 point 4, observed); AC-2.9's cell
  says so, with steering's disposition of the paste that follows (block 03:55Z).
- **OPEN QUESTION [RESOLVED] OQ-7 (handoff ffab0db5, case 2).** The leftover is inferred not to be in the content the editor writes:
  `48eb60a` meets AC-2.16's first limb on 276 texts (AN-6 point 5, run). The stored message the handoff names was not read and the
  local-build reproduction was not done, so the conclusion is AN-6's inference (critique F-21): X-7.
- **OPEN QUESTION [RESOLVED] OQ-10 (the value statement's speed figure; UAT-6).** He chose the restated sentence, "the same as the
  released editor" at about 72 ms (D-14). D-9's reopening class had fired on UAT's B-3 probe at `4dcbf7d`: 72.05 ms against
  production's 72.0 ms.

Design choice taken by the planner (architect AF-4, the option pair in the architect's findings): code state stays a stored line
attribute, which follows the current pattern (`48eb60a` `slate.d.ts` `CustomElement` `type`, `lang`, `startCodeBlock`) and Discord's box
(`codeBlockState`, research P1-2). AN-7's ceiling miss is on the members over emoji lines, which the derived variant does not remove:
emoji on lines a fence swallows still change nodes under either form (architect AF-4). So the pair is not put to him. The miss was
the prototype's write form, closed by the Design constraints' emoji-pass write (OQ-9 resolved).

## Plan

### M1 — Analysis before code (REQUIRES ANALYSIS; REQUIRED before implementation approval)

The analyst, commissioned by this plan. The analysis document is named 020-slate-editor-rebuild-analysis.md, under the record's analysis directory, inheriting
this plan's ID. It works only on the questions below. Every run is in an export of website `48eb60a` with its own install, under a
`systemd-run --user --scope` cap, never in the shared tree. Captures go under `verification/020/analysis/`.

**The prototype, and M1's price.** AN-1 and AN-7 need the passes running, and they do not exist at `48eb60a`. So the analyst builds,
in the export only, a prototype of M2's core: the code-state, quote and emoji passes on the hook M2's Design constraints name, and the
loader that splits a text into lines. It has no input-path wrappers beyond the carry, no retirement of the replaced modules and no
tests of its own. It is not reviewed, never committed to the website, and not M2's starting code: its source and outputs are captured
under `verification/020/analysis/prototype/` as the analyst's evidence, and M2 is written from this plan. Its size is a first cut of
M2's passes and loader, a part of the sizing's 865 replaced production lines; the analyst records its line count in the analysis.

- **AN-1, undo under passes (OQ-4; research G-3; architect AF-1 and AF-7).** On the prototype under `slate-history` 0.113.1, at N of
  5 and 200 lines, plain and `a🙂`, for these members, each with undo and then redo: a character typed; Backspace; Enter on a `> `
  line; a fence keystroke on line 2; `>` making `>>> ` on line 0; a multi-line paste; select-all then Delete; AF-1's two sequences,
  undo then redo of the line-2 fence keystroke at 200 lines, and undo, then a typed character, then undo; and AF-7's, characters
  typed while the engine is not ready, the engine becoming ready, then undo, then redo. For each:
  - does undo restore the text before the edit, with the lines a fresh load of that text gives (AC-2.2's comparison, the carried
    marker exempt as there), does redo restore the text after it, and where is the selection after each (AC-2.6's undo row)?
  - the Undo constraint's property (M2 Design constraints): every pass operation lands in the batch of the edit that caused it, and
    the passes after an undo or redo apply no operation, read through a spy on `editor.apply`. A pass that applies one after an undo
    or redo is a defect of the prototype, never a case to run unsaved;
  - for the engine-ready member, what the user sees at the first undo after the settle under each candidate rule (below).
  Read Discord's history wrapper's rule (research P1-3: code state kept out of undo; quote and inline objects folded into the edit's
  entry). Recommend `slate-history` or a snapshot history, weighing that under snapshots neither of AF-7's cases can arise, with the
  reason, and state for the one recommended how much one undo takes back against `48eb60a` on the same members. Under `slate-history`
  the engine-ready settle has two candidate rules, each visible to a user: clear the history at the settle, or save the settle as an
  undo entry of its own. Under a snapshot history the settle replaces the current snapshot. Which rule ships is a behaviour change:
  it goes to him through steering as OQ-8, with Discord's form beside it where one is read (D-7's row covers curly quotes only).
  Superseded at revision 5: AF-7's engine-ready member and the settle rules describe a window no production mount reaches. AN-1 ran
  them on an editor mounted directly (critique F-19; the analysis's reconcile note on AN-1 point 5). OQ-8 is closed and no criterion
  rests on them.
- **AN-2, Slate 0.123.0 to 0.147.4 (OQ-5; research G-10).** Read the changelog over that range for changes to `normalize`,
  `shouldNormalize`, `withoutNormalizing`, `onChange`, decorations, `insertSoftBreak`, `insertData` and `getDirtyPaths`. State whether
  any bears on the rebuild, and whether the rebuild needs the upgrade.
- **AN-3, which reading of "this line is code" (handoff b8d8f875; CF-36 of 019).** Measure the cost per keystroke of taking code
  state from the engine's `code_block` spans, at N of 200, 1,000 and 2,048 lines, plain and `a🙂`, against the fence count. Confirm
  the engine reading on AN-9 B1's 12 texts of 019 (escaped triple backticks; triple backticks inside line-crossing inline code), and
  on an unclosed fence, where Discord's native path appends a closing fence before it parses (research P1-5). Recommend one reading.
  AC-2.8's property holds under either.
- **AN-4, the colouring's run (OQ-3).** Which run of lines the colouring parses under the new model: Discord's native rule (every
  consecutive `line` and `blockQuote` block, code lines included, research P1-5), or 019's (a run stops at code lines). State what each
  does to AC-3.2's expected values over AN-6's 85 cases of 019 and the 272 corpus, and the parse cost at 4,096 characters.
- **AN-5, the per-line emoji set (D-2; research P3-6).** Over 019's corpus, generator and 1,662-line probe, count the inputs where the
  emoji set per line differs from the set over the run, by the oracle helper both ways, and list them by class. This sizes D-2's
  stated divergence.
- **AN-6, released behaviour the criteria rest on, read at `48eb60a` or on Discord's box:**
  - while the engine's wasm is still loading, what the editor builds on load and on edit, on each mount (Desktop, Mobile, the edit
    page's preload), and what settles once it is ready; and, for each row of M2's engine-not-ready table, whether `48eb60a` meets
    the row (a typed key, a paste and a save in that window; the text kept; any error). This read is the table's enumerator.
    Superseded at revision 5: the mounts render no editor while pending (critique F-19). The read stands as the `48eb60a` column of
    the engine-rejected table, on the editor path the two states share (M2, Engine rejected);
  - what slate-react 0.123.0's drop handler leaves selected after a drop (AC-2.6's drop row);
  - what `index.tsx`'s backtick-count effect (P-8) is for, read by removing it in the export and driving the mounted editor;
  - Ctrl+A then Delete over `> pq` in Discord's box on the test server, as the test account, and the draft text after it (OQ-6);
  - handoff ffab0db5 case 2: the leftover after " QA ctl" is typed and deleted with seven Backspaces on a saved message, on a local
    build (OQ-7). The build follows the workspace `CLAUDE.md` "Local builds of `website`" steps before any save;
  - partial mode's load and edit behaviour (no quote or fence recognition; Enter and Shift+Enter refused; multi-line paste refused).
- **AN-7, the base readings for the timed criteria** (Process step 6: a criterion bounding a cost carries its measurement before
  implementation approval). At `48eb60a`, on the probe AC-2.10 names, with the box load beside each median:
  - one keystroke's cost, median of 50, in each of 5 rounds, for AC-2.10's keystroke class on its texts, at 200 lines and at the
    top sizes AC-2.10 names (4,097 empty lines included, architect AF-3);
  - AC-2.11's members at 200 lines and at the top sizes (2,048 plain, 1,000 `a🙂`, 4,097 empty), and the paste members at 200 and
    1,000;
  - on the prototype, the same members, and two forms of a keystroke that changes no other line at the top sizes: a full walk of
    every line that writes only where a line's state changed (Discord's form, research P1-4), with the emoji pass parsing only the
    changed lines, and with it parsing every line. These are the readings AC-2.10's count limb rests on (critique F-9);
  - the research's worst case under the passes model, opening a fence over 1,000 `a🙂` lines (research P3-4: 4,000 operations and
    672 ms in its proof of concept, headless), on the prototype.
  The stop: where a prototype median exceeds `48eb60a`'s median on the same member and probe plus a quarter (AC-2.11's ceiling), or
  a keystroke of AC-2.10's class exceeds 16 ms, the figures go to steering before implementation approval (RK-2). The prototype
  standing in for M2 is the stated reason this stop reads before code.
- **AN-8, what Discord's box does with curly quotes (D-7).** For each of U+2018, U+2019, U+201C and U+201D, on three routes:
  - typed into Discord's box, and pasted into it, as the test account on the test server (guild `1566742402180456559`), reading the
    draft and, after sending, the stored content as the test bot reads it over the API;
  - loaded: a message holding them, sent by the test bot, opened in Discord's edit box, one character typed, saved, and its stored
    content read the same way.
  Also read the served client's editor modules (the research's method: public assets, read as text, nothing executed or kept) for a
  rewrite of those code points, and say whether what it finds depends on the formatter path. The test account is on Discord's older
  path (X-8).
  A fourth route, the iPhone and iPad keyboard (steering's disposition of critique F-1, block 03:02Z): the keyboard's Smart
  Punctuation turns a typed `'` or `"` into a curly quote before the box sees it (P-6). No iPhone is on this box, so two limbs are read,
  each marked "read from code, not run": whether Discord's box's editable element disables spellcheck (WebKit turns Smart Punctuation
  off for such an element, `verification/020/steering/ios-quote-route-refutation.md` C2), read from its DOM in the test-account
  browser and its served code; and what its code does with a curly quote delivered as inserted text. Also state whether
  our editor's element disables spellcheck at `48eb60a`. In our editor a curly quote arriving as inserted text is one event whether
  the user typed the code point (the first route) or the keyboard substituted it (this one), so AC-2.15 holds one expected value
  for both. If Discord's box differs between them only through its element's spellcheck setting, the fold states whether AC-2.15
  binds what the editor does with the character, the element's setting, or both (critique cycle 1 pass 2, question 3).
  A route whose answer cannot be read, or that can differ on the native path by the code read, is named, and goes back to him through
  steering (D-7's "if able"), with the user effect stated: on that route an iPhone user's typed `'` and `"` save curly if the editor
  keeps every character.
- **Optional owner step (research G-1; D-2's reopening class).** Reading Discord's box on the native path needs an account in
  Discord's native experiment, which the test account is not. If he has one, he types `` `a ``, Enter, `` 🙂` `` in a channel of the
  test server and says whether the second line shows an emoji picture; his quoted words are complete evidence. If he has none, it is
  a stated limit (X-8).

- **AN-9, the two premises OQ-8 and OQ-9 turn on (commissioned at revision 4).** On the prototype, in its export:
  - (a) Profile the four fence members over `a🙂` lines at 200 and 1,000 lines (AN-7 point 4's table), and say where the time goes:
    whether in the emoji pass re-reading the lines whose code state changed (AN-7's inference), and whether that cost is the
    design's (any Slate form that keeps emoji as elements pays it, research P3-4) or the prototype's (a form that would meet
    `48eb60a` plus a quarter, named, with a reading of it if it can be built in under an hour). The analysis's recommendation
    "profile the prototype's fence members" is this item.
  - (b) and (c), the settle after the engine loads, are withdrawn under critique F-19, before either ran (OQ-8 closed; the
    analysis records them as held).
  Captures under `verification/020/analysis/an9/`.

Acceptance: the analysis document answers AN-1 to AN-9, each with its capture, and is read by the planner. AN-1 to AN-8 are answered
(record `a8ab8798`, folded at revision 4). AN-9 (a) is answered (analysis § AN-9 points 1 to 8, records `4e0feb49`, `0ba04950`
and `88cc811e`), folded at revision 5: it sets the Design constraints' line write and AC-2.11's ceiling, undo and redo limbs, and
it moves AC-2.6's undo row. Every changed criterion re-enters critique (§ Revisions).

Rollback: none; the milestone writes only the record.

### M2 — The Slate layer on Discord's model

One milestone: the model, the one builder, the passes, the input paths, the colouring's glue and the retirement of the replaced
modules land together. No tree holding both structure designs can meet AC-2.1 or AC-2.2, so a gate's verdict on part of M2 would be a
verdict on a tree that fails the carried criteria. The critic approved the size (critique cycle 1 pass 1, § Scope Assessment).

**Mirrors.**
- Discord's message box, read as prose in the research (P1-2 to P1-9); never copied (019's D-4 boundary, carried here as his standing
  practice under D-1: Discord's code is a model and a test oracle only).
- The website's own pieces it keeps (research P4-4): `unitStyles.ts` `styleUnit`, `unitParse.ts` `parseUnit`, `highlightScan.ts`
  `scanHighlight`, `RenderLeaf.tsx`, `onChange.ts` (`website@48eb60a src/components/SlateEditor/utils/`), and the props contract of
  `src/components/SlateEditor/index.tsx` `Props`.
- Test placement and helpers: plan 019's (`website@48eb60a src/components/SlateEditor/__tests__/helpers/`, the nine
  `SlateEditor.*.test.tsx` files); the timed bench under `__tests__/` beside the code it times (019's F-47 deviation, kept).
- Deviation from 019: the editor's expected emoji spans are computed live from the oracle helper in `pnpm test`, not frozen. 019 froze
  them by its D-21, which bound 019 only; the suite's pattern for an offline helper on the pinned wasm is a live call (019's CF-21;
  `website@48eb60a src/components/SlateEditor/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx` already calls
  `discordOracle.ts` `nativeEmojiSpans`). The hand-written controls stay. A change of the wasm pin still reddens the frozen emoji
  spans in `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts` (P-4), out of scope and unchanged, and
  `pnpm test:discord`; that is intended, and answers the critique's question 2.
- New test helpers go under `src/components/SlateEditor/__tests__/helpers/`. Nothing under `src/utils/markdown/**` is edited
  (X-1); the editor's tests import the oracle helper (`src/utils/markdown/__tests__/helpers/discordOracle.ts`) as 019's did.

**Design constraints** (the forms the criteria rest on; read in the installed libraries and at `48eb60a` by the architect's
conformance pass, AF-1, AF-2, AF-5, AF-6):
- **The hook.** The passes run in the passes wrapper's `editor.onChange`, which runs them and then calls the inner `onChange`, so one
  flush carries the edit and its passes. A pass applied after the inner `onChange` lands in a flush whose `editor.operations` is empty,
  and `slate-react` `onContextChange` and `utils/onChange.ts` then hand nothing to the message until the next keystroke (AC-2.5's
  failure). Mirrors Discord's box (research P1-3).
- **Undo** (architect AF-7, correcting AF-1 (b)). `slate-history` replays an undo batch's inverse and a redo batch's operations as
  recorded, never adjusted for later operations, so any unsaved operation that changes structure after a saved batch aims that batch
  at stale paths and offsets. Under `slate-history`: every pass operation is saved into the batch of the edit that caused it (the hook
  gives this, since `apply` merges while `editor.operations` is non-empty), and the passes after an undo or redo apply no operation.
  Nothing runs under `HistoryEditor.withoutSaving`. The history is `slate-history` 0.113.1, as at `48eb60a` (the planner's choice on
  AN-1's determination, agent-authored: on every member AN-1 ran, undo and redo restore the text with fresh-load lines, the passes
  apply 0 operations after an undo or redo on all 28 cells, the selection equals `48eb60a`'s on 84 of 84 pairs (28 cells, after the
  edit, the undo and the redo), and one undo takes back what it takes
  back at `48eb60a`; a snapshot history would change undo granularity for every user, in a direction AN-1 did not measure).
- **The carry.** The quote-marker carry stays in the input-path wrappers on `insertBreak` and `insertSoftBreak`, as `48eb60a`'s
  `splitCarrying` does (`website.md` A-11's consequence). The passes read the carried state and clear it when the line's text next
  changes; they never set it. The strip of the marker from a split line also sits on the input path (the two wrappers and the paste
  path), never on `editor.apply`: `slate-history` undoes a `merge_node` with a `split_node`, so an `apply`-level strip drops the
  restored line's marker on undo. That is a defect of `48eb60a` (AN-1 point 3, run: `> a⏎> b⏎> c`, Delete at the end of line 0,
  then undo, gives `> a⏎b⏎> c`), and the prototype with the strip on the input path restores all three of AN-1's merge-undo cases.
- **Engine state.** The editor is mounted only after the engine has settled, and the engine never moves again, so no settle runs
  and nothing is keyed on the engine becoming ready (critique F-19, re-read this pass at `website@48eb60a`):
  - `src/components/DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` render their `<SlateEditor` branch as `null` while
    `engine === 'pending'`;
  - they are the only importers of `components/dynamics/SlateEditor` (`git grep -n "dynamics/SlateEditor" 48eb60a -- src`, test
    files left out: 2 lines);
  - `src/utils/markdown/engine.ts` `startEngine` memoises one `initWasm()` promise and calls `settle` only from its resolve and
    reject handlers, and no export resets `state`.
  An editor therefore meets `resolved` or `rejected` for its whole life. In `rejected`, `parseLossless` returns `undefined` (read
  at `48eb60a`), so the passes make no emoji element and nothing changes later (AC-2.19). The mounts are outside the scope, and
  AC-2.17 holds them unchanged.
- **The passes' line write** (the planner's choice on AN-9 (a), run; agent-authored).
  - A line whose code state or emoji set the passes change is written as one replacement of the line: `remove_node`, then
    `insert_node` of the line built from its text with its new code state and the emoji elements that state gives. Code state is
    never a separate `set_node` on a line that is also replaced.
  - All replacements of one pass run sit inside one `Editor.withoutNormalizing`. While they apply they mark no dirty path, so a
    built line is already normal.
  - Excepted, and written by `set_node` or range transforms after that batch, normalised: the line holding the selection, and
    `blockQuote` lines. AN-9 did not fold quote lines or measure them folded (X-18). With the engine rejected, no emoji element arises, so
    a code-state change is a `set_node`.
  - This mirrors `website@48eb60a src/components/SlateEditor/utils/withNormalizeNode.ts` `rebuildLines`, whose rebuilt line
    carries its type. It also mirrors that file's `getDirtyPaths` override (`rebuilding.has(editor) ? [] : …`) and `resolveLine`
    for the edited line (analysis § AN-9 points 3 and 8, read). A redo then replays exactly `48eb60a`'s operations (point 8).
  The measured basis is analysis § AN-9 point 8 on this form (`rebuild-clean-sel-fold`; ABBA run 09:12Z to 10:07Z, one-minute load
  2.3 to 8.1, `verification/020/analysis/an9/an9a-abba2-summary.txt` from `python3 -I an9/an9a-abba2-summary.py.txt an9/`):
  - the four fence members over `a🙂` lines: edits 0.38 to 0.57 times `48eb60a` at 200 and 1,000 lines; undo 0.92 to 1.01 and redo
    0.96 to 0.97 at 1,000. Across the four pairings: edits 0.35 to 0.59, undo 0.88 to 1.04, redo 0.92 to 1.02;
  - the selection equal to `48eb60a`'s on 30 of 30 points;
  - fresh-load lines after the edit, the undo and the redo;
  - 0 pass operations after an undo or redo;
  - 0 operations from a forced `Editor.normalize`.
  The form also replaces plain and empty lines whose code state changes (architect AF-10). Steering's refutation run times that, on
  this form against `48eb60a`, ABBA-paired, edit, undo and redo, at 200 and the top size of each fill
  (`verification/020/steering/an7-stop-refutation.md`, record `363c4197`, its result tables; `own/summary.txt` from
  `python3 -I own/summary.py`). Worst ratios, edit / undo / redo:
  - `a🙂` to 1,000: 0.55 / 0.93 / 0.95;
  - plain `a` to 2,048: 0.63 / 1.04 / 1.04;
  - empty to 4,097: 0.70 / 1.01 / 1.01.
  No cell is over 1.25, and no line differs from a fresh load in any of its 28 member-and-size rows. Its stated limits:
  - plain and empty ran at 5 samples × 5 rounds;
  - the fresh-load check ran on each row's first sample;
  - no React render is measured;
  - AN-7's keystroke texts (`fencedQuote`, `manyUnit`, `codeLineEnter`) and the quote members were not re-timed on this form.
    They stay with AC-2.10 and AC-2.11 at QA Phase 2.
  AN-7's per-range insert form misses edits on 8 of 8 (AN-9 point 4). The unfolded whole-line form misses redo on 2 of 4 (point 7):
  its separate code-state `set_node` is replayed before the replacement, at 3 operations a line, and Slate's `updateDirtyPaths` cost
  during replay grows with the operations already replayed (point 8, profiled).
- **Fragments** (architect AF-8; the planner's choice of its option (a), agent-authored). Every paste and every drop goes through
  `insertTextData`. `insertFragmentData` returns false, so no `application/x-slate-fragment` and no `data-slate-fragment` in
  `text/html` inserts nodes, whoever wrote it. This follows Discord's box (research P1-6). A drag inside the editor writes to
  `text/plain` the text the site's copy writes for the same range (`website@48eb60a src/components/SlateEditor/utils/onCopy.ts`, its
  `flattenNodeText(parsed)` of the fragment). So a drop inserts what a copy and paste of the range would.
  - Where that write sits (architect AF-9): the plugin wraps `editor.setFragmentData`, calls the original, then sets `text/plain` to
    `flattenNodeText` of `editor.getFragment()`, only where the original wrote. The original writes nothing on two of its three
    return paths (critique F-23; slate-dom 0.123.0 `withDOM` `e.setFragmentData`, read this pass): with no selection, and with a
    collapsed selection off a void node. On those paths the wrapper writes nothing either. Never an `onDragStart` prop on
    `Editable`. slate-react 0.123.0 `Editable`
    `onDragStart` calls the prop first, through `isEventHandled`. A prop that leaves the event unhandled is overwritten by
    `setFragmentData(…, 'drag')` from the DOM clone. A prop that marks it handled stops `state.isDraggingInternally` being set, so
    `onDrop` does not delete the dragged range and a move becomes a copy. slate-dom 0.123.0 `DOMEditor.setFragmentData` returns
    `editor.setFragmentData(data, originEvent)`, so the wrapper sees every caller (read this pass).
  - Why both halves are needed (read, not run): slate-dom 0.123.0 `withDOM` `e.insertData` tries `e.insertFragmentData` first,
    which decodes either source and calls `e.insertFragment`. slate-react 0.123.0 `Editable` `onDrop` calls
    `ReactEditor.insertData`. slate-dom's own `setFragmentData` takes `text/plain` from the cloned DOM, where an emoji element is an
    image with no text, so with option (a) alone a dragged emoji would be inferred lost.
  - At `48eb60a`, `index.tsx` overrides `onCopy`, `onCut` and `onPaste` and no drag handler, and its `onPaste` only refuses input
    (P-7). Over a selection, `onCopy.ts` calls `ReactEditor.setFragmentData` on a stand-in data object, then prevents the default
    and writes its own `text/plain` through `copy-to-clipboard`. So the wrapper does not change what a copy or cut of a selection
    writes. With a caret and no selection, `onCopy.ts` finds no fragment and leaves the event unhandled. `Editable`'s own `onCopy`
    or `onCut` then calls `ReactEditor.setFragmentData` on the event's clipboard data, and at `48eb60a` that writes nothing. The
    wrapper's "only where the original wrote" keeps it so (critique F-23).
- **Code state** is a stored line attribute (§ Assumptions, the AF-4 choice), read by the fence count (`website@48eb60a src/components/SlateEditor/utils/codeFence.ts` `isCodeLine`,
  `afterLine`), and the colouring keeps 019's run, a run stopping at a code line (the planner's choice on AN-3 and AN-4,
  agent-authored). The engine's reading, as its own parse per keystroke, exceeds AC-2.10's 16 ms on 33 of 74 cells at the top sizes,
  and the fence count reads at most 4.45 ms there (AN-7 point 5, run); the run changes no frozen AC-3.2 case either way (AN-4, run).
  A parse shared by the code pass and the colouring was not timed (the analysis's gap 2) and is not pursued (X-14).
- **The class contract.** The editor keeps the class names it renders on the same constructs: `codeBlock`,
  `blockQuoteContainer`, `blockQuoteDivider`, `inline-element`, `inline-void` and `inline-element__embed`
  (`website@48eb60a src/components/SlateEditor/utils/renderElementFactory.tsx` `renderElementFactory`; the code line also keeps its
  `spellCheck={false}`), which `src/app/_styles/markdown.scss` styles and `eslint.config.mjs`'s tailwind whitelist lists
  (`website.md` A-12); and the emoji image's `discord-visualizer__emoji`, which `src/app/_styles/visualizer.scss` styles (QAF-13;
  read at `48eb60a`). Renaming the element type does not rename the class.
- **Session state.** The model holds one piece of line state the text does not determine: the carried quote marker (at `48eb60a`
  `CustomElement.carried`, set by `splitCarrying`, never by the loader). AC-2.9 is its criterion; AC-2.1 and AC-2.2 exempt it by
  name. No input path brings it in from outside `splitCarrying`: a fragment inserts no nodes (Fragments, above). Any further such
  state is a deviation the implementer names in the implementation document, with its criterion.

**Engine rejected.** When the engine's wasm fails to load, the mounts render the editor with the engine `rejected` for its whole
life (Design constraints, Engine state). A user can then type, paste and save. Each criterion that takes the engine as an input states
which of its limbs hold in that state. In the `48eb60a` column, AN-6 point 1 ran the editor mounted directly with the engine `pending`
(jsdom). That is the same editor path as `rejected`: `parseLossless` returns `undefined` in both, and `unitParse.ts` `parseUnit` is the
editor's one caller (read at `48eb60a`). No run was taken with the state `rejected`.

| Criterion | With the engine rejected | `48eb60a` (AN-6 point 1, on the shared path) |
|---|---|---|
| AC-2.3 round trip | holds as when resolved | met |
| AC-2.4 no error | holds as when resolved | met on the run |
| AC-2.5 the write | holds as when resolved | met |
| AC-2.6 the caret | holds as when resolved, except the rows that make or remove an emoji element, which do not arise | not read |
| AC-2.7 emoji per line | no emoji element is made, and each line's text is kept, for the editor's life | no element made |
| AC-2.8 inside code | holds as when resolved (the fence count takes no engine input) | met |
| AC-2.9 quote lines | holds as when resolved (no engine input) | met |

**The text classes** used below, carried from 019 and re-derived at `48eb60a` in this pass (paths and symbols read by `git show
origin/master:<path>`; populations measured by QA Phase 1, `qa/020-slate-editor-rebuild-qa.md` § Populations at the base):
- **corpus**: the 272 corpus (`src/utils/markdown/__tests__/helpers/discordInputs.ts` `CORPUS`, fixed by X-1); the
  generator (`markdownGenerator.ts` `generateInputs`, X-1) at `GENERATOR_SEED` 20261123, 400 inputs in `pnpm test`, 1,000
  through `MOUNTED_GENERATOR_COUNT=1000`; the 1,662-line probe (`probeLines`); the block-layer seeds (`blockLayerTexts`); AN-9 B1's
  12 texts of 019; AC-6.9's texts of 019; `gen:469`; and the typographic texts (the four code points U+2018, U+2019, U+201C and
  U+201D, each alone, inside a word, at a line's start and end, and inside inline code and a fence; QAF-3).
  - The in-scope enumerators live in `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts` (`GENERATOR_SEED`,
    `probeLines`, `blockLayerTexts`, `MOUNTED_GENERATOR_COUNT`, `mountedInputs`). Their identity is held: the file's blob at the tip
    equals `48eb60a`'s (AC-2.17). The file imports only the out-of-scope helpers (read this pass), so M2 has no reason to edit it; an
    edit is a scope delta through steering.
  - B1's 12 texts, `gen:469` (`generatorTexts(1000)[469]`), QAF-1's 81 paste keys and the typographic texts become literals in a
    helper under `src/components/SlateEditor/__tests__/helpers/`, so `pnpm test` runs them (QAF-5). Their sources are
    `verification/019/analysis/an9/b1-texts.json` and `verification/020/qa/phase1/paste-diff/freshfail-keys-48eb60a.json`.
- **sized**: N lines of `a`, of `a🙂`, of `> a`, of empty lines (`''`), under a `>>> ` line, the fenced quote (`> ```⏎> x⏎> ```⏎> y`
  repeated), the many-unit text (`a⏎```⏎x⏎```⏎` repeated, 019's CF-28), and the typographic fill (`a’`, `a‘`, `a“`, `a”`, each with
  and without `🙂`), at N of 5, 40, 100, 122, 123, 200, 1,000 and 2,048, and empty lines also at 4,097 (a 4,096-character
  `embedDescription` of newlines; architect AF-3). On `content`, N stops where the text passes 2,000 characters; on
  `embedDescription`, at 4,096. A size past a field's limit runs as a growth probe built on the editor value directly, and its case
  says so (019's SL-27, SL-24); over-limit drafts save (`website.md` W-2), so the field limit bounds Send, not the editor;
- **surfaces**: the six values of `Surface` (`website@48eb60a src/utils/markdown/engine.ts` `SURFACE_MASKS`), in the
  (surface, `partialMarkdown`) pairs the mounts pass (`git -C website grep -n "surface=" origin/master -- src`, read this pass): full
  mode on `content` (`ContentBody.tsx`), `embedDescription` (`Embed.tsx`), `fieldValue` (`EmbedField.tsx`) and `v2Text`
  (`TextDisplayEditor.tsx`); partial mode on `embedTitle` and `embedTitleWithUrl`, each reached from the embed title
  (`EmbedTitle.tsx`) and the field name (`EmbedField.tsx`) by whether the embed has a URL. Each criterion states its surface domain;
  "every surface" means these six pairs. In partial mode the typed route covers the texts without a line break, since Enter is
  refused there.

**The edit class** (every edit, named by its effect, as 019's F-62 asked): any change to the document a user or the site can make.
Its members, each with a driven case:
- typing a character, at a line's start, middle and end, before and after an emoji element, and at each of the characters that pair
  across lines (`` ` ``, `>`, `|`, `*`, `_`, `~`) and `\`, on line 0, a middle line and the last line;
- Backspace and Delete at the same places, the start of a quote line's text included;
- Enter and Shift+Enter, mid-line and at the end, on each line type;
- a paste through `insertData` of text with and without line breaks, into an empty and a non-empty editor, at 200 and 1,000 lines;
- select-all then Delete, select-all then a paste, and cut;
- an edit away from the selection (selection null, or in another part of the document), and a top-level move of a line (019's
  CR-28, CR-31);
- drag and drop inside the editor, over a range holding an emoji element, a quote line whose marker is carried, and a code line,
  in two halves (architect AF-8 and AF-9; QA's QAF-15):
  - the drag: a `dragstart` event dispatched on the mounted editor's editable element in the `dom` project, with a
    data-transfer object (QA's QAF-18). It reaches `Editable`'s `onDragStart`, which sets `state.isDraggingInternally` and calls
    `setFragmentData(…, 'drag')`, writing `text/plain` and `application/x-slate-fragment`. A node stub cannot drive this half,
    because slate-dom 0.123.0 `setFragmentData` calls `DOMEditor.toDOMRange` and `cloneContents`. jsdom drives it: QA Phase 1 ran a
    dispatched `dragstart` and a direct `setFragmentData` call at `48eb60a` (re-key on revision 6, record `a16c67c0`; capture
    `verification/020/qa/phase1/rev6/`). Over `a🙂b` the base wrote `text/plain` `a⏎b`, NM-25's signature. The implementer's red
    run at the tip is the case's own evidence (Axiom A);
  - the drop: performs slate-react 0.123.0 `Editable` `onDrop`'s steps as the drive. It selects the drop point, deletes the
    dragged range, then calls `editor.insertData` with the data the drag wrote, and it may run in node. No `caretRangeFromPoint` is
    needed. The deletion is the drive, not evidence of a move: `onDrop` deletes only under `state.isDraggingInternally`, which no
    node drive reaches. The move itself is walked on QA's B-13 (RK-4), where NM-28, an `onDragStart` prop that marks the event
    handled so that a move becomes a copy, is named;
- a paste or drop whose data carries a Slate fragment from elsewhere: `application/x-slate-fragment`, or a `data-slate-fragment`
  attribute in `text/html`, beside `text/plain`;
- a copy and a cut with a caret and no selection, on a plain line and on a quote line, dispatched on the mounted editor with a
  data-transfer object (critique F-23);
- an emoji inserted by the picker (`setOnInsert`);
- undo and redo of each member above, an undo of a merge of two quote lines among them (AN-1 point 3).
No change of the editor's value from outside exists: `index.tsx`'s backtick-count effect (P-8) ran 8,234 times over the 20 mounted
test files and assigned a different value 0 times, and with it removed the same 1,427 tests pass (AN-6 point 3, run).
Members not drivable in node (IME composition, the browser's native input path) are residue, walked only (RK-4).

Acceptance criteria. Each carried criterion names its 019 source; "re-run" means its 019 text holds as written at the new code, read
against `48eb60a` (D-1).

- **AC-2.1 One builder.** For every text T in the corpus class, on every surface (in partial mode, the texts without a line break),
  the document after loading T equals the document after typing T into an empty mounted editor, line for line, in every stored line
  attribute (type, code state, stored quote marker, every other attribute the line shape carries, and emoji elements with their
  source), except the carried marker (Design constraints, session state), whose criterion is AC-2.9. Instrument: a mounted typed drive
  that reads `editor.children` after its last keystroke, and the loader's output. A typed drive that never reaches the editor fails its
  positive control (`a` typed into an empty editor gives a line `a`).
  - Seen red against a mutant whose loader types a fence line itself.
  - That only the passes set a structure attribute is a design rule the code reviewer reads at review; the equality above catches a
    second setter only where its result differs.
- **AC-2.2 A fresh load after every edit (carried from 019's AC-6.5 typed-edit property and AC-6.9's fresh-load limb).** After every
  member of the edit class, on the corpus and sized classes, on the `content` and `embedDescription` surfaces in full mode and on
  `embedTitle` and `embedTitleWithUrl` in partial mode, each line equals what loading the resulting text builds, in every stored line
  attribute, the carried marker excepted (as AC-2.1). This includes the attribute 019 left out (its `empty`, Fix Round 4 Outstanding
  5): every attribute the line shape keeps is compared, the carried marker alone exempt by name.
  - The class is named by effect, so a keystroke the plan did not list is still a member wherever it is typed.
  - Named members carried from 019's residue: AN-9 B1's 12 texts; the unclean-fence class (`gen:469`, and `q⏎```ts⏎``a 🙂⏎```⏎🙂`
    with a backtick typed on line `q`; 019's QAF-48 and Fix Round 3 Outstanding 1); the 81 pastes 019's paste probe
    (`verification/019/code-review/m6fix3-2b82972/crprobe.paste-differential.test.tsx.txt`, whose `ALL` list the keys index; QAF-9)
    fails on at `48eb60a`, each a `> `-led text pasted at the start of `>>> a` or
    `>>> a⏎b`, keyed in `verification/020/qa/phase1/paste-diff/freshfail-keys-48eb60a.json` (QAF-1); the off-selection, move and drag
    members.
  - A member `48eb60a` fails, found by M1. It is a defect of the released editor, run in the analysis, and it is escaped under the
    Test Conventions' Axiom B (QA Phase 1 re-key on revision 4, record `2a7cdcca`: `deployment/closed/019-slate-formatting-discord-engine-deployment.md`
    records `48eb60a` Released). The undo of a merge of two quote lines restores both lines' markers:
    - `> a⏎> b⏎> c`, Delete at the end of line 0, then undo, gives `> a⏎> b⏎> c`;
    - `>>> ab⏎> cd`, a selection from the middle of line 0 to the middle of line 1, Delete, then undo, gives `>>> ab⏎> cd`.
    `48eb60a` gives `> a⏎b⏎> c` and `>>> ab⏎cd` (AN-1 point 3; runs in `verification/020/analysis/prototype/merge-undo.jsonl`).
  - The drop and foreign-fragment members (the edit class): the text saved after the drop equals the text before the drag with the
    dragged range's copied text (`onCopy.ts`'s form) moved to the drop point. An emoji element in the range comes back as an emoji
    element. No line holds a stored marker, carried marker, code state or emoji element that the fresh load of the resulting text
    does not build. A foreign fragment inserts its `text/plain` alone.
    - Seen red against the released tree's `insertFragmentData`, which inserts the fragment's nodes whole. The carried marker then
      arrives on a line the fresh load builds without one.
    - Also seen red against a mutant that takes `text/plain` from slate-dom's DOM clone (the emoji is lost; QA's NM-25), and
      against the write placed in an `onDragStart` prop that leaves the event unhandled (AF-9), on the mounted drag half. The
      expected text is written by hand. The handled-prop form (NM-28) is guarded by the constraint, by code review and by B-13's
      walk, not by this case (QAF-18).
  - The caret copy and cut members (the edit class): the clipboard data holds nothing the editor wrote, and the text is unchanged,
    as at `48eb60a` (critique F-23). The expected value is "no `setData` call", read through the data-transfer object. Seen red
    against a wrapper that writes `text/plain` on every return path, which writes `> ` for a caret in a quote line.
  - 019's paste probe places a paste before a quote line's hidden marker, so its text and caret verdicts at a quote line's start are
    its own oracle's error, not the editor's (QAF-2; `verification/020/qa/phase1/paste-diff/paste-place-48eb60a.out.txt`). The
    expected text of a paste at a quote line's start places it after the stored marker (AC-2.5, AC-2.6).
  - Expected value: the loader's output for the resulting text, which AC-2.1 ties to the typed route. The resulting text is built by
    the test from its own literals and the edit, never from the editor's save (axiom E).
- **AC-2.3 Round trip (019's AC-3.3, re-run under D-1).** Load then save returns the input character for character, emoji included; typing it
  yields the same text through `onChange`; pasting it whole yields the same text for every input the mode's paste handler accepts;
  P-7's refusals are kept, and after a refused paste the text is unchanged. Over the corpus class, on all six surfaces (typing in
  partial mode over the texts without a line break). Count: 400
  generator inputs in `pnpm test`; 1,000 at QA Phase 2 and Phase 3 through `MOUNTED_GENERATOR_COUNT=1000`, with the exit code
  recorded (019's batch rows on the 60 s cap and the knob). The drive follows AC-2.9's table computed over the input's text, never the
  editor's state (019's QAF-41).
- **AC-2.4 No error (019's AC-6.9 no-throw limb, re-based).** For every member of the edit class, over the sized class on the
  `content` and `embedDescription` surfaces and over the corpus class, the edit and everything it runs raise no exception, and no timer
  it leaves pending raises one when run (read on the mounted editor). In particular Slate's "Could not completely normalize the editor
  after 126 iterations" is raised by none.
  - Not met by hiding the error: catching Slate's error, an unbounded `shouldNormalize`, or any change that stops `Editor.normalize`
    reporting a drain that does not settle fails this limb (019's CF-30, kept).
  - Settled means a fixed point, read two ways after every member: the passes run again apply no operation, and a forced
    `Editor.normalize` over the whole document applies no operation (counted through a pass-through spy on `editor.apply`). The second
    replaces 019's "a suppressed line is a fixed point" (R-111, CF-35), whose suppression is gone.
  - Seen red: 019's members threw at `af3d95a`, not at `48eb60a`. So this limb is shown red by mutation only: a pass moved inside
    `normalizeNode`'s root visit throws on the fence keystroke at 200 lines (research P3-2's shape, on the mounted editor).
  - **React's update-depth error (UAT-2; D-11).** In the browser, 019's `gt-caret-walk.js` raises no React error #185 ("Maximum
    update depth exceeded") as a page error. The instrument is the page-error event UAT read it through
    (`uat/020-slate-editor-rebuild-uat.md`, UAT-2). It is read over 10 runs at the fix round's SHA, on UAT's local build, where
    `e97cc3b` raised it in 2 of 4 runs and production in 2 of 6 (`verification/020/steering/uat2-production-walk/`, `grep -c 'error
    #185'` per log: 0, 0, 5, 2, 0, 0). The discriminator is the fix's deterministic red: a reproduction that names the loop (a
    development build names it), seen raising #185 at `e97cc3b` and not at the fix. Its suite form is the implementer's and QA's to
    choose. The ten-run read is the real-browser health check beside it, not proof alone, because four runs bound the walk's own rate
    loosely (QAF-23).
    - Not met by hiding the update: the change handler reaches a fixed point after the walk's sequence, read as zero `onChange` calls
      and commits over an idle window. A fix that catches the looping update, or defers it out of React's nested-update count, fails
      this member (QAF-22).
    - Read at `4dcbf7d`: B-15, 0 of 20 runs at the fix against 8 of 20 at the base, with the change handler settled (QA Phase 2, R-43). This member rides his 17:21Z selection, whose option text is "the Opus
    builder also reproduces it on a dev build to name the loop and fixes it; review, QA and UAT re-check".
- **AC-2.5 The write (019's AC-6.9 write limb, extended to the edit class).** After every member of the edit class, on the corpus and
  sized classes, on all six surfaces (partial mode over the members it admits), the last text `SlateEditor`'s `onChange` hands the
  message equals the expected text, built by the test from its own literals, never by the save function. A paste at a quote line's
  start is expected after the stored marker (QAF-2). A write that arrives only with the next keystroke fails (the hook, Design
  constraints).
- **AC-2.6 The caret (019's AC-6.9 caret limb, extended).** The limb's domain is the member kinds in this table, on the corpus and
  sized classes on the `content` and `embedDescription` surfaces. For each, the selection after the edit is as the row states, and a
  `z` typed next lands where the row says; the expected text is written by hand, never read from the editor. A member kind not in a
  row is outside the limb, with the reason its row gives. The caret after an undo or redo of a member outside the undo row's captured
  domain is outside the limb (critique F-20; X-16).

  | Member kind | Selection after | Where `z` lands |
  |---|---|---|
  | a character typed that completes no fence, emoji or quote | collapsed | after the typed character |
  | a fence, backtick or `\` keystroke | collapsed | after the typed character, or where the deleted one was |
  | Backspace or Delete of a plain character | collapsed | where the deleted character was |
  | Backspace or Delete that removes an emoji element | collapsed | where the element was |
  | Backspace or Delete that removes a line break, joining two lines (not the quote-unmaking row below) | collapsed | at the join, after the first line's text |
  | making a `>>> ` or `> ` quote | collapsed | the start of the line's text, so `>> a` gives `>>> za` on line 0 (019's D-25 behaviour and F-56) |
  | unmaking one (Backspace at the start of the line's text) | collapsed | the start of the line's text, now plain |
  | an emoji element made by the passes from the characters just typed | collapsed | after the element (Discord's caret rule, research P1-4) |
  | Delete removing a `\` that escapes an emoji at a line's start (019's corpus inputs 237 and 238) | collapsed | where the `\` was; a behaviour change (§ Objective) |
  | Enter or Shift+Enter | collapsed | the start of the new line's text, after a carried marker where AC-2.9 carries one |
  | a paste | collapsed | after the pasted text; at a quote line's start, after the stored marker and the pasted text (QAF-2) |
  | cut | collapsed | where the cut range began |
  | select-all then Delete | collapsed | the start of the document |
  | select-all then a paste | collapsed | after the pasted text |
  | an emoji inserted by the picker | collapsed | after the inserted text form |
  | a click on an emoji picture (D-13) | the element selected | the typed key replaces the element (`a🙂b`, a click on the picture, then `v` gives `avb`); Backspace or Delete removes the element. The selection's form, collapsed on the void or expanded over it, is the implementer's; the effect is the criterion |
  | ArrowLeft or ArrowRight beside an emoji element (D-12) | collapsed | one press crosses the element: from after it, ArrowLeft puts the caret before it, and from before it ArrowRight puts it after (`a🙂b`: End, Left, Left, `y` gives `ay🙂b`; Home, Right, Right, `w` gives `a🙂wb`) |
  | a caret placed inside an emoji element by any other route | collapsed | after the element (research P1-9) |
  | an edit away from the selection, and a top-level move of a line | the selection before the edit, mapped through its operations; a null selection stays null | where that mapped selection is; outside the limb when null |
  | a drop | collapsed, after the inserted text (slate-react 0.123.0 `Editable` `onDrop` selects the drop point, deletes an internal drag's range, then calls `insertData`; AN-6 point 2, read from code, not run) | after the inserted text. The node drive (the edit class) reads it after `editor.insertData`, from a selection set at the drop point. The drop point itself, which needs `caretRangeFromPoint`, is walked only (RK-4) |
  | undo and redo, over the captured domain: AN-1's seven members at its 28 cells, and AN-9's four fence members over `a🙂` lines with its control at 30 points | the selection `48eb60a`'s history restores on the same sequence, a literal frozen from the base run (`verification/020/analysis/prototype/an1.jsonl`; `verification/020/analysis/an9/an9a-forms-rebuild-clean-sel.jsonl`, the base rows). Not for the merge-undo member, where `48eb60a` is the defect: there the selection is written by hand as the selection before the Delete after the undo (for `> a⏎> b⏎> c`, collapsed at the end of line 0's text; for `>>> ab⏎> cd`, the range from the middle of line 0 to the middle of line 1), and as the selection after the Delete after the redo (collapsed at the join) (QAF-14) | where that selection is; a range stays a range until the next key |
- **AC-2.7 Emoji per line (D-2, D-6; 019's AC-6.5 rewritten in its unit).** On every surface, the character ranges turned into emoji
  elements on each line equal the oracle helper's emoji spans over that line's text alone, under the surface's mask, and a code line
  holds none. An existing emoji element counts as its source text when its line is read.
  - Surface domain: all six surfaces, each under its own mask.
  - Expected value: `website@48eb60a src/utils/markdown/__tests__/helpers/discordOracle.ts` `nativeEmojiSpans`, called per line,
    live, in `pnpm test` (`nativeSurfaceParse` in the same file returns the parse, not the spans). It imports nothing from the editor
    (axiom E).
  - Controls, hand-written literals under content's mask, carried from 019's AC-6.5: every emoji form of AC-2.12 on its own; each form
    in bold, inline code, a code block and a link label; the side-by-side and escape members (`😄:smile:`, `:smile:😄`, `😄😄`,
    `\*a😄`, `a\_b😄`), each with a mutant it reddens (019's F-43); each form in a link URL; each after a backslash; the newer emoji
    `🫩` (019's QAF-46); the url-variant mask members (019's QAF-24); and the 22 link members whose literals took the helper's values
    (019's batch row on AC-6.5's 22 members).
  - The divergence D-2 accepts, as a control: the two-line text whose line 1 is `` `a `` and whose line 2 is `` 🙂` `` gives an emoji
    element on line 2, where the preview draws code text (research P3-6). Over the corpus and the probe, no input differs between
    the per-line set and the whole-text set; over the generator's 1,000 inputs at seed 20261123, 10 do, of which 6 are this
    divergence, 3 are lines the fence count calls code where the whole text draws an emoji, and 3 a spoiler or link label crossing
    lines (a text can fall in more than one class; AN-5, run, `verification/020/analysis/prototype/an5.jsonl`).
  - Human-observable form: on UAT's local build, in the content editor, typing `` `a ``, Enter, `` 🙂` `` shows an emoji picture on
    the editor's second line while the preview beside it shows `` a⏎🙂 `` as code text. Walked by UAT (§ Testing Strategy, Walks),
    and checkable in production after deploy. Discord's own box on this case is unseen (X-8), so this look is the one observation of
    the change he selected before release.
  - No other line changes (research P3-3; 019's D-28 inline-code members as controls). A backtick, or `\` before a leading backtick,
    typed or deleted on line 0, a middle line or the partner line of N `a🙂` lines whose last line ends in a backtick, changes no line
    but its own, at N of 5, 100, 200 and 1,000. Under D-2 these six members of 019 and its SL-30 positions leave the class "changes
    other lines" (D-28 of 019 is history; D-2 removes them from that class).
- **AC-2.8 One reading of "inside code".** For every line in the corpus and sized classes after every edit, on the four full-mode
  surfaces (partial mode recognises no fence, AN-6): the line holds code
  state exactly when the colouring styles it as code-block text, and a line with code state holds no emoji element. Code state is the
  fence count's reading (Design constraints), and the colouring's run stops at a code line, so the property holds by construction of
  one reader (AN-3 point 3).
  - Seen red against a mutant that takes code state from a second reader.
  - Residue, stated: on AN-9 B1's 12 texts of 019 (an escaped fence; triple backticks inside line-crossing inline code) the fence
    count and the engine disagree, so the editor shows code where the preview does not (AN-3 point 1, run: 12 of 12, and 22 of 300
    block-layer texts). Handoff b8d8f875 stays open as their carrier (§ Fired handoffs).
- **AC-2.9 Quote lines (D-3; 019's AC-6.7 re-run, with its F-42 cells and Shift+Enter).** In full mode, a line split, a paste and
  typing `> ` onto a carried marker save what this table says. The marker is hidden in the editor and stored beside the line's text, and
  the save writes it back (D-3). A **`> ` quote line** is a line whose saved text begins with `> ` and that is neither inside a `>>>`
  block nor inside a code fence opened on a line that is not itself a `> ` line.

  | The line split or pasted into is | Enter, or Shift+Enter (P-5), mid-line or at the end | A paste holding line breaks | Typing `> ` at the start of a line holding only a carried `> ` | Backspace at the start of the line's text |
  |---|---|---|---|---|
  | a `> ` quote line | the new line starts with a carried `> ` | saved exactly as pasted, no marker added | the typed `> ` replaces the carried marker, one `> ` saved | the line becomes plain, the whole marker dropped |
  | the opening line of a `>>>` block, or a line inside one | no marker carried | exactly as pasted | does not arise | on the opening line, the line becomes plain and the block ends; inside, a character is deleted |
  | a line inside a code fence opened on an unquoted line | no marker carried | exactly as pasted | does not arise | a character is deleted |
  | any other line | no marker carried | exactly as pasted | does not arise | a character is deleted |

  - A marker is carried from the split until the line's text next changes. A loaded or hand-typed `> ` is not carried. A second `> `
    typed after the replacing one is content, so `> > b` saves `> > b` (019's SL-16).
  - Ending a continued quote: Backspace at the start of the carried line's text removes the carried marker (`onKeyDown.ts`
    `normalizeBackspace`'s carried branch, read at `48eb60a`).
  - Select-all over a quote line, two sequences (steering's disposition, block 03:55Z; D-7's standard is curly quotes only, so these
    cells rest on that disposition, not on D-7):
    - Select-all then Delete over `> pq` leaves one empty plain line, not a quote line; the message saves empty, and a character
      typed next is plain. That much is observed in Discord's box (AN-6 point 4: `z` typed then sent stored `z`). A paste of `> pq`
      into that line then saves `> pq`. That step is the plan's expectation: block 03:55Z records the paste after it in Discord's box
      as "unmeasured" (critique F-21). At `48eb60a` this sequence leaves an empty quote line saving `> `, and the paste then saves
      `> > pq` (UAT-1; steering's run at `48eb60a`, `verification/020/steering/quote-paste-refutation.md`), so this cell is a fixed
      defect.
    - Select-all then a paste of `> pq` over `> pq`, with no Delete, keeps the quote line and saves `> > pq`, as Discord's box does
      (message `1575350792657965147`, read as the test bot) and as `48eb60a` does (steering's run): kept, not changed.
  - Undo of a merge of two quote lines restores both markers (AC-2.2's named member; AN-1 point 3).
  - Seen red by 019's five mutants (a carry that never fires; a carry applied to a paste; no typed `> ` taken in; NM-68, a carry that
    ignores `>>>`; NM-69, a carry that ignores the unquoted fence), on fixtures with a following line (`>>> a⏎> b⏎c`, `` ```⏎> x⏎y ``;
    019's QAF-42), and by a sixth: a carry on Enter only, which fails the Shift+Enter column.
  - The positive of the fence conjunct: in `` > ```⏎> x⏎> ``` ``, Enter at the end of `> x` carries `> `, since that fence was opened
    on a `> ` line. Seen red against a seventh mutant, a carry refused on every line inside any fence (QAF-8).
  - Surface domain: the four full-mode surfaces. Partial mode recognises no quote or fence (P-7; AN-6 reads it at `48eb60a`), so no
    row of the table arises there; its Enter and multi-line paste refusals are AC-2.3's.
  - Human-observable form: in the editor, `> a`, Enter, `b` draws `b` inside the quote in the preview, and a paste of `> a⏎b` draws `b`
    outside it; a quote line and a code line look as they do at `48eb60a` (the class contract, Design constraints). Walked on UAT's
    local build (019's B-9), and checkable in production after deploy.
- **AC-2.10 One keystroke's cost (019's AC-6.8, its count limb restated over the passes; D-1).**
  - **Count, in `pnpm test`.** The keystroke class: a character that completes no emoji and no fence, Backspace, Delete and Enter, at a
    line's start, middle and end (start and end on a one-character line), and Enter in the middle of a code line in a fence (019's
    NM-72 fixture). The text class: the sized texts plain, `> `, `>>>` (the keystroke on a line other than the first), the fenced quote,
    the many-unit text, empty lines and `a🙂`, on the `embedDescription` surface. For each text, kind and position, the operations
    applied to the editor, read through a pass-through spy on `editor.apply` and counting the keystroke's own and every pass's, are
    equal at 200 lines and at the top size (2,048; 1,000 for `a🙂`; 1,364 for the many-unit text; 4,097 for empty lines), and at least 1.
  - The unit has a boundary at `48eb60a`; it is not a counter added to `src`. A positive control in the same run counts at least 1.
  - The count's window: from the keystroke to the end of the flush that hands the message its text (the hook), on the editor built
    with the passes wrapper and without its React render.
  - Engine parses are not counted, and how many lines a pass visits is not counted: a pass may walk every line, and the emoji pass
    may parse every line, as Discord's passes do (research P1-4), and write only where a line's state changed. The timed limb bounds
    what that costs. The parse-count limb of revision 3 is dropped on its own condition: the emoji pass parsing every line meets the
    16 ms limb at every top size, worst 13.96 ms on 4,097 empty lines, at most 2.03 times the form parsing changed lines only (AN-7
    point 3, run). QAF-11's window question goes with it.
  - Outside the count: a keystroke after which a line it did not edit has a different type, code state, stored marker or set of emoji
    elements (019's SL-22 and SL-23 property). Those are AC-2.11's.
  - Seen red against a mutant whose passes rewrite every line on every change (operations grow with N).
  - **Time, a timed case outside the standing suite.** A `*.bench.ts` under `__tests__/`, run by `vitest bench`. The median wall time
    of one keystroke over 50 keystrokes of the class is at most 16 ms on the `embedDescription` surface under node, at 200, 400, 1,000
    and 2,048 lines, on the 1,000-line `a🙂` text and on 4,097 empty lines. Basis: one display frame at 60 Hz (16.7 ms). A reading is five rounds; the limb
    holds when the median of the five round medians is within 16 ms, and each round's load (one-minute load average) is recorded beside
    it (019's QAF-56, answered here). A miss fails by assertion with a non-zero exit, never by a run that idles to its timeout (019's
    CR-22).
  - `48eb60a`'s readings (AN-7 point 3, run, core editor without React, `verification/020/analysis/an7/summary-keystroke.txt`):
    15 of 170 cells exceed 16 ms, every one at a top size (worst 47.13 ms on 2,048 `> ` lines). The prototype exceeds it on 0 of 170
    in either emoji form; its least margin is about 2 ms on 4,097 empty lines, without M2's input wrappers. M1 ran 200 lines and the
    top sizes only; the bench runs 400 and 1,000 as well.
  - Human-observable form: typing in a 2,000-line embed description on UAT's local build shows no lag a person can see (019's B-10).
- **AC-2.11 Edits that change other lines settle in time (019's AC-6.9 cost limbs and work-per-line limb, re-based on `48eb60a`).**
  The class: the edits that change a line other than their own (opening or closing a fence on line 2 and on the closing delimiter of a
  fence that closes mid-text; making or unmaking `>>> ` on line 0; a paste of N lines into an empty editor; and, by effect, any member
  of the edit class after which another line changes).
  - **Work per line, in `pnpm test`.** For each listed member on the `a🙂` `embedDescription` texts and each paste member, the
    operations applied and engine parses (AC-2.10's two units) at 1,000 lines are at most 10 times those at 200 (basis: work linear in
    the changed lines gives 5; work repeated per operation gives about 25, 019's CR-25). A floor: at 200 lines, at least N − 3
    operations for a line-2 fence keystroke and at least N for a paste, so a counter that misses lines fails (019's QAF-54).
  - **Operations per changed line, in `pnpm test`** (QA's QAF-17 reconcile note, record `47f29fc`; steering's route A, block
    13:41Z). For the four fence members on the `a🙂`, plain `a` and empty fills at 200 lines on `embedDescription`, the pass
    operations applied, counted with AC-2.10's pass-through spy on `editor.apply`, are at most 2 for each line whose code state the
    edit changes, plus the keystroke's own operations. 2 is the line write's replacement (Design constraints, The passes' line
    write), the form AN-9 point 8 and steering's refutation run timed within. The test counts the changed lines from its own text
    literal and the edit, never from the editor (axiom E): 197 for the line-2 members and 100 for the mid-text members.
    - Measured on the prototype's folded form (analysis § AN-9 (a) point 9, record `8e7c9eb7`;
      `sh verification/020/analysis/an9/run-an9a-opcount.sh.txt`, all runs exit 0; captures `an9/an9a-opcount-*.jsonl`): 2.00,
      2.00, 1.99 and 1.99 a changed line on each fill, in the member order of AC-2.11's undo and redo limb. The mid-text members
      read 1.99 because the selection line keeps one `set_node`.
    - Seen red on the `a🙂` fill under QA's NM-26, code state as a separate `set_node` before the replacement, the form AN-9 point 7
      measured missing redo: 3.00, 3.00, 2.98 and 2.98 there (point 9).
    - On the plain and empty fills NM-26 reads 1.00 a line, because with no emoji nothing is replaced and the `set_node` is the only
      write (point 9). There these members are seen red under a mutant QA names that applies more than 2 operations a changed
      line.
  - **Growth, timed, outside the suite.** For each member other than the paste, the median at 2,048 lines is at most 20 times the
    median at 200 (019's CR-23 class). The prototype reads 13.9 to 15.1 times, `48eb60a` 14.0 to 16.6 (AN-7 point 4, run). No growth
    limb is set on empty lines to 4,097: `48eb60a` itself reads 39.5 to 49.3 times there, missing 40 on four of six members, because
    Slate's own cost per operation grows with the document (architect AF-3, run). A ratio there measures Slate, not the rebuild, so
    the ceiling below is the bound at 4,097.
  - **Ceiling, timed, outside the suite.** Each member's median at 200 and at the top size (2,048 plain, 1,000 `a🙂`, 4,097 empty) is
    at most `48eb60a`'s median on the same probe plus a quarter (019's SL-29 yardstick). `48eb60a`'s figures are AN-7 point 4's table
    (`verification/020/analysis/an7/summary.txt`, median of 25 a round; six base rows on 4,097 empty lines at 3 a round, thinner):
    for example the third backtick at the end of line 2 reads 81.99 ms on 2,048 plain lines, 5.46 ms on 200 `a🙂` lines, 32.60 ms on
    1,000 and 247.93 ms on 4,097 empty lines. The bench reads its base from that file, and a re-reading of the base on the
    bench's own probe replaces it where the probes differ. A miss goes to steering with its figures and load before hand-off, and is
    not a fix-round failure on its own.
  - **The four fence members over `a🙂` lines (OQ-9 resolved; AN-7's stop released, block 13:22Z).** The ceiling holds for them as
    for every member. On the prototype with the Design constraints' line write they read 0.38 to 0.41 times
    `48eb60a` at 200 lines and 0.50 to 0.57 times at 1,000. The figures are analysis § AN-9 point 8: ABBA run, 09:12Z to 10:07Z,
    one-minute load 2.3 to 8.1, AN-7's method, `verification/020/analysis/an9/an9a-abba2-summary.txt` from `python3 -I
    an9/an9a-abba2-summary.py.txt an9/`. AN-7's 3.4 to 6.4 times was the prototype's per-range insert form (AN-9 point 4). Every
    other member, both pastes included, read at most 0.97 times `48eb60a` on AN-7's prototype (AN-7 point 4). Of those, the four
    fence members on plain and empty fills were re-read on the folded form by steering's refutation run (Design constraints, The
    passes' line write); the rest were not.
  - **Undo and redo, timed, outside the suite.** For each of the four fence members over 1,000 `a🙂` lines, the median of one undo,
    and of one redo, of that edit is at most `48eb60a`'s median on the same member and probe plus a quarter. A reading is five
    rounds of 11 samples, ABBA-paired with the base, with the load recorded beside each round. Each sample makes the edit untimed,
    times one undo and one redo, then undoes untimed (AN-9 point 7's harness, `verification/020/analysis/prototype/src/an9a-undo.test.ts.txt`).
    - `48eb60a`'s figures (`an9a-abba2-summary.txt`), undo / redo, in ms (QA's QAF-16):
      - the third backtick at the end of line 2: 1,572 / 519;
      - Backspace at the end of ``` on line 2: 529 / 1,561;
      - the third backtick closing a fence mid-text: 145 / 390;
      - Backspace at the end of the closing ``` mid-text: 392 / 142.
      The bench re-reads them on its own probe where the probes differ.
    - The prototype on the folded form reads undo 0.92 to 1.01 and redo 0.96 to 0.97 times (AN-9 point 8).
    - A miss goes to steering with its figures and load, as the ceiling's does.
    - Basis: the edit ceiling's yardstick (019's SL-29), applied to history. A redo replays the edit's batch, so a write form that
      adds operations per line slows redo where the edit stays within (AN-9 points 7 and 8).
    - Other members' undo and redo cost is outside the limb (X-17).
    - Human-observable form: on UAT's local build, in a 1,000-line `a🙂` embed description, opening a code block on line 2 and then
      pressing undo and redo keeps the text and shows no console error. This extends 019's B-11 walk, which QA's register numbers
      B-4.
  - The paste clause of 019's headline is restated here: a paste is bound by the work-per-line count and the ceiling against
    `48eb60a` (019's QAF-53 (b)).
  - Human-observable form: on UAT's local build, opening and closing a code block near the top of a 2,000-line embed description, and
    typing `>` to make `>>> abc` at its top, show no console error, the next character lands at the caret, and a reload of the saved
    draft shows the keystroke (019's B-11).
- **AC-2.12 Emoji forms round trip (019's AC-6.1, AC-6.1b, AC-6.2, re-run under D-1).** Over every emoji form (a Unicode character, ZWJ,
  skin-tone, keycap, flag and tag sequences; VS-16 against text presentation; an emoji newer than the site's table; a typed `:name:`,
  `:🙂:`; custom `<:n:id>` and `<a:n:id>`; emoji in link labels and targets), the saved and copied text equals what was typed or pasted,
  and stored text loads and saves unchanged. Opening a box without saving writes nothing to the server (AC-6.1b's read, re-read at the
  tip over the `message.upsert` writers).
- **AC-2.13 The picker (019's AC-6.3; handoff 5b19c3e4 item 1).** A guild emoji picked from the picker into a content line, a code line
  and a quote line keeps every character around the cursor and inserts the emoji's text form. Walked by UAT (019's B-4) on a local build
  signed in as a test account that can use the test guild's emoji, provisioned as 019's AC-6.3 states (local Postgres, schema pushed,
  `Messages_id_seq` moved out of production's range before any save, `127.0.0.1:3000`, the test-account browser). Where sign-in cannot
  be completed, the limit quotes the attempt and handoff 5b19c3e4 item 1 stays its carrier.
- **AC-2.14 Colouring (019's AC-3.2 and AC-5.1 to AC-5.8, re-run under D-1).** Description, not a requirement: M2 keeps the
  colouring's pure functions (`website@48eb60a src/components/SlateEditor/utils/` `unitStyles.ts` `styleUnit`, `unitParse.ts`
  `parseUnit`, `highlightScan.ts` `scanHighlight`; M2 Mirrors), and their glue reads the new line shape; the requirement is the re-run
  below. AC-5.2 (split invariance) and AC-5.7 (one parse per run) are re-derived over the run AN-4 fixes (OQ-3). AC-5.6's limbs that
  name the removed shape retire with it: "A `codeBlock` element between two lines ends the unit", and context read from
  `ancestor.lang` and `startCodeBlock`; its remaining limbs are re-derived over the run AN-4 fixes, reading code state from the line. The expected
  values of AC-3.2 come from Discord's native box as 019 froze them, re-derived live by `pnpm test:discord`; if AN-4 changes the run,
  the revision that folds M1 names which frozen cases change and why.
- **AC-2.15 Curly quotes follow Discord's box (D-7; handoff c9255485).** The class: the four code points U+2018, U+2019, U+201C and
  U+201D, each typed, pasted, and loaded then edited on another character of its line and on another line, in full and partial mode.
  For every member the saved text holds the code point unchanged: the editor keeps every character, as Discord's box does on every
  route (AN-8 point 1, observed: 16 of 16 route and code-point pairs typed, pasted and loaded in Discord's box kept the character;
  point 2, read: Discord's served code rewrites none of them on the box's paths). The expected texts are literals, never the editor's
  output (axiom E). Each code point is its own member, so `‘`, `“` and `”` are exercised (019's CR-30). This removes `48eb60a`'s
  repair (`withNormalizeNode.ts` `handleElement`, `rebuildLines` `straightened`).
  - Load and edit agree by AC-2.1, so a loaded line and the same text typed hold the same characters; a line the user did not edit is
    never rewritten by an edit elsewhere. Discord's box treats typed and loaded alike (AN-8 point 4), so the typographic texts stay in
    AC-2.1 and AC-2.3's typed limb (QAF-10's condition does not fire).
  - Seen red against the released tree's repair, which rewrites a typed `’`, and against a mutant that straightens on load only.
  - The iPhone and iPad keyboard route: a curly quote delivered as inserted text where a user typed `'` or `"`, on all six surfaces,
    is kept, as Discord's box keeps it (AN-8 point 3, read from documentation and source, not run on a device; steering's
    disposition under D-7, block 03:55Z). AC-2.15 binds what the editor does with the character; the editable element's
    `spellcheck` and `autocorrect` attributes are not changed (block 03:55Z: copying Discord's `autocorrect="off"` would change word
    autocorrection, which no ruling covers). This answers the critique's cycle 1 pass 2 question 3. For a user: typing `it's` on an
    iPhone with Smart Punctuation on saves `it’s`, where `48eb60a` straightens it.
  - Load alone: opening a stored message holding the four code points, with no edit, writes no draft and nothing to the server
    (QA's SE-1), and the editor's text equals the stored text.
  - Human-observable form: typing `it’s` on UAT's local build saves `it’s`, read in the JSON view.
- **AC-2.16 No leftover after a type-back (handoff ffab0db5 case 2).** After any sequence of edits that returns the content to its
  loaded text, the value `onChange` last hands the message equals the loaded text, and the message data equals the saved data under
  `typedDeepEqual`. `48eb60a` meets the first limb on all 276 texts AN-6 drove (the 272 corpus and four ending `⏎_ _`; AN-6 point
  5, run). From that, AN-6 infers that the handoff's leftover is outside the content the editor writes (X-7). The stored message
  was not read, so this is an inference (critique F-21). The criterion stays as a property the rebuild keeps.
- **AC-2.17 Confinement (X-1, X-2, X-3).** Over the whole tree, against `48eb60a`, no path changes outside
  `src/components/SlateEditor/**` and `src/@types/slate.d.ts`: `git -C website diff --quiet 48eb60a <tip> -- .
  ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` exits 0 (an exit status git computes, read beside the
  command). A non-zero exit is a re-scope through steering. The predicate was exercised in this pass: from `7cea6a9` (the last commit
  before `48eb60a` touching a path outside the scope) to `48eb60a` it exits 0, and from `7cea6a9~1` it exits 1. The unrestricted range is the whole repository; the excluded paths are the
  scope statement's. The two helpers P-4 names and `roundTripInputs.ts` (the text classes) keep their paths and content by blob
  identity (`git rev-parse 48eb60a:<path>` against `git rev-parse <tip>:<path>`), and `discordEmojiSpans.frozen-literals.test.ts`
  passes. The mounts and the four mocks are not edited (the exit above), and AC-2.21's typecheck passing over them shows the props
  contract held.
- **AC-2.18 Lint (handoff 67001740).** `eslint --max-warnings=0`, with the repo's config and without `--fix`, exits 0 over the
  production files under `src/components/SlateEditor/` at the tip: no error and no warning, so the `max-len` warning in
  `utils/onChange.ts` (QAF-7) is in scope. The repo's `pnpm lint` rewrites files and is never the instrument. At `48eb60a` the
  directory reads 8 errors (QA Phase 1, `verification/020/qa/phase1/`). The behaviour each of the eight errors' sites carried is kept,
  shown by the tests above.
- **AC-2.19 The engine rejected (critique F-19; Design constraints, Engine state).** For every editor the mounts render while the
  engine's state is `rejected`, on the four full-mode surfaces and the two partial-mode ones, the engine-rejected table holds for the
  editor's life, over the corpus and sized classes and every member of the edit class.
  - Instrument: the mounted editor with the engine module's state `rejected`.
  - Seen red against a mutant that makes emoji elements from a parse it does not have, or that calls the engine with no check of its
    state.
  - The window AC-2.19 had at revision 4, while the engine is pending, is outside production: neither mount renders the editor then
    (X-15). No criterion asks what the editor does if mounted pending.
  - Human-observable form: on UAT's local build, with the wasm request blocked in the browser, the content editor opens, typing
    `a🙂` shows `a🙂` as text with no emoji picture, and the JSON view holds `a🙂` (019's B-1, its rejected state, editor side).
- **AC-2.20 Retired tests.** Every test file M2 deletes is in the Test Conventions' "Superseded implementation" class, with the test
  that covers the current implementation named and seen red under a mutation (Axiom A). No case under
  `src/components/SlateEditor/__tests__/` is skipped, todo or expected to fail at the tip: the offline suite's JSON report
  (`--reporter=json`) shows 0 pending and 0 todo cases in those files. A case declared expected to fail (vitest's `.fails`) runs and
  is reported as passed, so the report cannot see it: the code reviewer's read is that limb's instrument, and it also reads that no
  case exempts inputs from its assertion by a list of known failures (019's CR-7, whose `BASE_RED` and `holdsEmoji` lists are gone at `48eb60a`). The swallowed error in
  `SlateEditor.fence-and-quote-keystrokes-reach-the-message.test.tsx` (`await settle().catch(() => undefined)`, 019's CR-24) is
  removed.
- **AC-2.21 The build.** In one export of the tip with its own install, `next build` runs first and exits 0, and then the typecheck
  (`pnpm run typecheck`, both programs) exits 0. The order matters: `next-env.d.ts` is gitignored and absent from an export until the
  build writes it, and without it the typecheck exits 2 at `48eb60a` itself (QAF-6).
- **AC-2.22 `simple-markdown` stays out (019's AC-6.6, one read).** At the tip no module outside `node_modules` and `.next` imports it,
  read by 019's module-graph instrument.
- **AC-2.23 The class contract (Design constraints; architect AF-2; QAF-12, QAF-13).** On the mounted editor, on each full-mode
  surface, a code line, a quote line and an emoji element (its image included, `discord-visualizer__emoji`) each render with the class
  names the Design constraints list for them, and the code line's element has spellcheck turned off. Instrument: the mounted DOM. At
  `48eb60a` only the emoji element's classes are asserted by any test (QA Phase 1 re-key on revision 2), so this criterion is new
  coverage, seen red under QA's NM-19 (a renamed quote class, or a code line that loses its spellcheck setting).
  - Human-observable form: AC-2.9's walk, where a code line and a quote line look as at `48eb60a`.
- **AC-2.24 History (Design constraints, Undo; architect AF-7; QA's NM-21).** For every member of the edit class with its undo and
  redo, on the sized class at N of 5 and 200 (plain and `a🙂`) on `embedDescription`: every operation the passes apply lands in the
  batch of the edit that caused it, and the passes apply no operation in the flush after an undo or a redo, read through a
  pass-through spy on `editor.apply`; undo restores the text before the edit and redo the text after it, each with fresh-load lines
  (AC-2.2). On the prototype under `slate-history` this held on all 28 of AN-1's cells (AN-1 point 1, run). Seen red under NM-21 (a pass that applies
  an operation after an undo or redo), which AN-1's table shows rewriting history silently (19 operations saved into the typing's
  batch, redo lost).

**Stops for this milestone** (the retrospective's seeds, handoff `slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md`):
- **Class-recurrence stop.** If a fix round is rejected on a member of the same defect class as the round before it (for example
  Slate's iteration error on a different keystroke), the next round does not start until the architect has given a design read on
  whether the design generates the class, and steering has put "extend or redesign" to him.
- **Probe-first literals.** A criterion literal that depends on Slate's internal behaviour (operations per keystroke, dirty paths,
  iterations) is set from a probe on the mounted code path, recorded under `verification/020/planning/`, or the limb is written as a
  property. Every count limb above is a cross-size equality, a ratio with a stated basis, or a floor tied to N; none is a per-kind
  literal.
- **Walk scripts reused.** QA Phase 1 and UAT start from 019's scripts (`verification/019/qa/phase1-rev21/walk/run-K*.js`,
  `verification/019/qa/phase1-rev24/walk/`, M6's `walk/run-paste.js`, `run-drag.js` and `fix/browser/gt-caret-walk.js`, UAT's
  `walk/b1-firefox.js`), through the record's pinned browser runner if one exists by then, with `tools/uat-local-stack.sh`.

**Re-derivation gate.** M2 changes product behaviour (the changes § Objective lists). It shipped on the chain branch at website
`e97cc3b` (QA Phase 2 QA Complete, R-28), which marked M3 `PREMISE-STALE`. M3's premise is re-argued at revision 9 (M3, "Premise
against M2's behaviour"), with its limb corrected at revision 10. The marking lifts when the critic approves revision 10.

**Rollback.** Before release: revert M2's commits on the chain branch (`git -C /usr/local/bin/hooks/website revert --no-edit
<first>^..<last>`), by the implementer. After release: M3's rollback.

### M3 — Release

`PREMISE-STALE` until the critic approves revision 10 (M2's Re-derivation gate).

**Premise against M2's behaviour** (revision 9; reads in `verification/020/planning/m3-rederivation/README.md`, run 2026-11-27).
M2 changed what the editor does: emoji decided per line, the quote marker hidden and stored beside the text, curly quotes kept, the
caret after Delete of an emoji's escape, a drop inserting the copy's text, and the named defects fixed (§ Objective). M3 still does
what that behaviour does not do for itself: it moves `master` and names the move. Origin's `master` is still `48eb60a`, the branch
is 13 commits on it with no merge, and the dry run to `e97cc3b` passes. The record updates are still owed: `withNormalizeNode.ts`
is gone at `e97cc3b`, so A-11's mechanism is superseded, and code state still keeps the fence count (implementation document,
AC-2.8), so the hand-regex Problem Area stays open. The rollback's claim holds: no stored representation changed. M2's new line shape
(`codeBlock` retired for a `code` attribute; `empty` dropped; accepted by code review) is the editor's in-memory value only. The
mounts still pass a string in and take a string out (AC-2.17), and no storage API appears in the editor or its mounts at `e97cc3b`.
One premise did not hold. The backtick observation below was meant to tell the rebuild apart. QA's register row B-8 predicts it reads
the same at `48eb60a`, so it is a health check only, and nothing in M3 showed production serving M2's behaviour. The curly-quote
limb below supplies that.

The fix round (D-10, D-11) changes product behaviour again: a click on an emoji selects it, arrows cross it in one press (D-12,
D-13), and the update-depth loop is removed. Argued at revision 13, before the round ships, so that M3 is not marked again when it
lands. None of those changes touches a stored representation: they move the selection, and a typed key's text reaches the message
through the same string out. None changes what M3's two post-deploy limbs read. The deploy still moves `master` from `48eb60a` to the
tip, and the rollback is the same range revert. Its run at `e97cc3b` does not cover the fix's commits, so devops re-runs it at the
release tip. This holds if the fix's diff stays inside AC-2.17's scope (`src/components/SlateEditor/**` and `src/@types/slate.d.ts`)
and adds no storage call. Code review reads that at the fix's SHA, and where it does not hold, M3 is marked `PREMISE-STALE` again.
Read: code review found it holding at `7345e2b` on both path sets (R-41). At `4dcbf7d`, `git -C website diff --name-only e97cc3b
4dcbf7d` outside `__tests__` names 5 files, all under `src/components/SlateEditor/`, and no added line names a storage API (`grep
-c` 0). So M3 is not marked again.

- Name what the deploy moves: website `master` from `48eb60a` to the chain tip; Vercel deploys it to production.
- The tip-moving housekeeping (any record or comment sweep) lands in one commit before QA Phase 3.
- QA runs `pnpm test:discord` at Phase 2 and Phase 3, under the workspace `CLAUDE.md` table for a chain touching the region.
- Record updates, proposed in this chain and landed by their owners: A-11's restatement or retirement (the architect); the Problem
  Area rows named in Header notes (the architect's closing pass).
- **Post-deploy observable.** On production hooks.gg, as the test account in the test-account browser, compose without saving an
  embed description of 200 `a🙂` lines whose last line ends in a backtick and type a backtick at the end of the first line: no console
  error, and the JSON view holds the backtick. QA registers it. Its instrument is the browser's page-error event in the test-account
  browser, the instrument QA's 019 walk K4 read this error class through as a page error in Chrome (record `5a9af9be`, quoted in 019's
  AC-6.9). It is a health check against a regression of 019's D-28 class. It reads the same at `48eb60a` (QA's B-8 prediction), so
  it cannot show which editor production serves.
- **Post-deploy observable, the deploy moved (D-8; curly quotes kept; AC-2.15).** On production hooks.gg, as the test account in the
  test-account browser, compose without saving an embed description and type `it’s` (U+2019). The JSON view's description holds
  U+2019 under the rebuild. Under `48eb60a` it holds `'` (U+0027), because a typed curly quote there is rewritten at once. That
  premise comes from P-6 and steering's refutation run (block 13:12Z), both on the mounted editor through `editor.insertText`, never
  a browser `beforeinput`. The instrument is the JSON view's text, read by code point. It is walked before release on UAT's local
  build (AC-2.15's `it’s`, § Testing Strategy).
  - **Registration and base reading.** QA adds this limb to B-8 as an amendment of its open Phase 2 register
    (`qa/020-slate-editor-rebuild-qa.md`, Status `QA Complete`), once the critic approves revision 10. It takes the base reading on
    production in the same amendment, as the instrument's live value at minting, while origin `master` is still `48eb60a`. Both
    come before devops Stage 1 step 8, which writes B-8's handoff from the row and closes the QA document.
  - **Base reading shows U+2019.** The instrument does not read the defect on production, so the limb cannot discriminate. It drops
    to a stated limit: no post-deploy observation shows the rebuild serving, and devops's platform read carries serving state
    alone. QA records that in B-8, and the planner records it by a registration row. The release is not held.
  - **Post-deploy reading.** It is read only after devops's platform read (`vercel ls --prod`, devops.md "Deploy evidence") shows the
    deployment built from the release tip serving the production alias. That read governs serving state. A `'` read after it is a
    disagreement between the two instruments, or a defect of the rebuild in a real browser. The reader reports it to steering as a
    block, naming both readings, and steering routes it. It does not reopen the release, since B-8 never gates the release act.
- **Rollback.** Revert the release push: `git -C /usr/local/bin/hooks/website revert --no-edit 48eb60a..<tip>` on `master`, then a
  push, by devops on his approval (a production push). It was run on a clone at `e97cc3b`: exit 0, 13 revert commits, and the
  tree is `48eb60a`'s exactly (`f50f8aa`; `verification/020/planning/m3-rederivation/README.md`). The rebuild changes no stored
  representation (emoji stay saved as typed, the quote marker as stored), so a revert returns 019's editor and leaves every saved message readable by it. Curly quotes the rebuild
  saved stay curly after a revert; 019's editor straightens a line's quotes the next time that line is edited (P-6), as it does for
  any curly quote today. AN-8 found Discord's box keeps them, so the rebuild re-saves no straightened quote and no stored text is
  lost to a revert.

## Testing Strategy

The standard is the workspace `CLAUDE.md` "Test Conventions (`website`)", canonical in `agent-output/CLAUDE.md`. Test work binds
to it: placement under `__tests__/` with the positive name form and no ID token; helpers under
`src/components/SlateEditor/__tests__/helpers/`; DOM tests mount with `createRoot` and `act`; Axioms A to E; the class table for
every retired file.

- **Expected test types.** Pure-logic tests of the passes and the builder (`node`); mounted-editor tests through `onChange` for the
  write, caret, round-trip and edit-class properties (`dom`); the timed bench outside `pnpm test`; the Discord comparisons in
  `discord-dom` under `pnpm test:discord`.
- **Critical scenarios.** The edit class over the sized texts at 200 and the top size; the fence, `>>>` and inline-code members of
  019's class; the unclean-fence and B1 texts; undo and redo of each; the quote table; per-line emoji with its divergence control;
  the drop and foreign-fragment members; mounts with the engine rejected.
- **Commands.** `pnpm test` (offline, projects `node` and `dom`), green under `unshare -rn` with loopback up, with its exit code
  recorded beside the counters; `pnpm test:discord` at QA Phase 2 and Phase 3; `pnpm run typecheck`; eslint over the directory;
  `next build` in an export. Every run in an export, never in the shared tree, until the chain branch is cut.
- **Hosts.** One host, this box. The browser walks use the test-account browser (`discord-test-browser` skill), which QA and UAT
  have. UAT's local build follows the workspace `CLAUDE.md` "Local builds of `website`" steps before any save, and records the id
  range the walk wrote.
- **Probe against post-landing gate.** AN-7's base readings and the analysis questions need no landed tree, so they run in M1. The
  timed limbs (AC-2.10, AC-2.11) need the tip, so they run at the fix round and QA Phase 2.
- **Walks.** UAT walks, from 019's scripts where one exists (the seeds; M2 Stops): 019's B-4 (AC-2.13, the picker), B-9 (AC-2.9,
  with the Shift+Enter column, UAT-1's cell and the code-line and quote-line look of the class contract), B-10 (AC-2.10) and B-11
  (AC-2.11); 019's B-1 (its AC-2.5), its rejected state only, editor side (AC-2.19 and the engine-rejected table; the pending
  state shows no editor, which is the mounts' behaviour, X-15) and B-3 (its AC-5.5, the colouring in Chrome: AC-2.14); AC-2.7's divergence look; AC-2.15's `it’s`; AC-2.6's drop row,
  which jsdom cannot drive (a drag within the editor and a drop from outside it). Those are SL-15's editor
  members (019 plan, `planning/closed/019-slate-formatting-discord-engine.md`, M2 AC-2.5 and M5 AC-5.5, read this pass); its other
  members walk the preview (X-13). No stage has run 019's scripts against `48eb60a`; UAT owns that check at its first walk on the local build (QA Phase 1,
  § Assumption Not Checked).

## Validation

- `release-move.js` dry run and report at `48eb60a` (Header notes; run this pass).
- At `48eb60a`, run by QA Phase 1 in an export on 2026-11-26 (`qa/020-slate-editor-rebuild-qa.md`, record `e49f2bf1`; captures
  `verification/020/qa/phase1/`): the offline suite 4,785 of 4,785 passed, exit 0; `pnpm test:discord` 41 of 41; eslint over the
  directory 8 errors and one warning (`utils/onChange.ts` `max-len`). The lint is red before the chain opens, and in scope (AC-2.18).
  This planning pass ran nothing in the website tree beyond `git` reads.
- The typecheck in a bare export exits 2 at `48eb60a` for want of `next-env.d.ts` (QAF-6); AC-2.21 orders the build first.
- `48eb60a`'s timed readings for AC-2.10 and AC-2.11 are M1's (analysis § AN-7, record `a8ab8798`; `verification/020/analysis/an7/`,
  run 2026-11-26 under one-minute load 1.5 to 5.5 on 18 cores). Two limits the analysis states: on 12 base keystroke cells (Backspace
  and Delete on the `> ` and fenced-quote texts) the base editor's undo did not restore the text between samples, AN-1's merge-undo
  defect, so those base medians are in doubt; and six base rows on 4,097 empty lines ran at 3 samples a round instead of 25.

## Risks

- **RK-1. The passes design meets a crash class 019 did not.** The proof of concept has no React, no history and a one-character
  emoji test (research Appendix B). Falsifier: any member of the edit class raising an error on the mounted editor (AC-2.4).
  Class-recurrence stop applies.
  - Member seen: UAT-2, React error #185 in the browser during 019's caret walk. It appeared in 2 of 4 runs at `e97cc3b` (UAT) and 2
    of 6 on production (`verification/020/steering/uat2-production-walk/`; the commit production served was not read). So it
    predates the rebuild, and it is not a class 019 lacked. It is carried by the fix round (D-11) under AC-2.4's update-depth
    member. Outcome at `4dcbf7d`: the member holds, B-15 0 of 20 at the fix against 8 of 20 at the base (R-43), with no #185 in any
    UAT walk (R-44). The desktop mount's second hop stays a stated limit (X-23).
- **RK-2. The worst keystroke stays expensive.** While emoji are elements, a keystroke that changes a thousand lines costs thousands
  of operations in any Slate design (research P3-4: 672 ms headless at 1,000 `a🙂` lines). Opening a fence over 4,097 empty lines read
  161.5 to 210.4 ms in plain Slate with no React (architect AF-3). Observed in M1: AN-7's stop fired on the four fence members over
  `a🙂` lines, 3.4 to 6.4 times `48eb60a` on the prototype's per-range insert form. On `48eb60a`'s whole-line form with code state
  folded in (Design constraints, The passes' line write), those members read 0.38 to 0.57 times `48eb60a` for edits, and 0.92 to
  1.01 for undo and redo (AN-9 point 8, ABBA). Steering's refutation run read at most 1.04 on the plain and empty fills
  (`verification/020/steering/an7-stop-refutation.md`). The prototype lacks M2's input wrappers. Undo and redo take 0.1 to 1.6 s at
  1,000 `a🙂` lines at `48eb60a` too, and up to 9.2 s on 4,097 empty lines (the report's base column), which is Slate's replay cost
  (point 8, profiled). Quote lines stay on the range-transform write (X-18). Falsifier at the tip: AC-2.11's ceiling and its undo
  and redo limb, read as their miss rule states, and 019's B-11 walk (QA's B-4).
- **RK-3. The stored quote marker keeps part of 019's C4 bug family** (D-3's option text says so). Falsifier: AC-2.9's table and the
  round trip.
- **RK-4. What node cannot drive.** IME composition, the browser's native input path and real-browser cost are walked only. Falsifier:
  UAT's walks; a user report, recorded on handoff `slate-formatting-unwalked-browser-behaviour-2026-11-25.md` (612ecc22), which stays the
  report carrier.
- **RK-5. Undo under passes.** `slate-history` replays batches as recorded, so a pass operation outside its edit's batch rewrites
  history silently (AN-1 point 5's third row). AN-1 found it holds on every member run, with the strip on the input path and nothing
  applied after an undo or redo. Falsifier: AC-2.24 and AC-2.2's undo members on the tip.
- **RK-6. The counts are the planner's.** The sizing's file counts come from a grep predicate, not a read of each file (common brief
  hazard 1), and P-4 shows one file it misplaced; revision 1's own P-2 count was one high (critique F-8). Falsifier: AC-2.17 and
  AC-2.20, which read every changed and deleted path.

## Exclusions

| ID | Exclusion | Reason | Carrier |
|---|---|---|---|
| X-1 | The preview, the engine, the adapter and the oracle under `src/utils/markdown/**`; `src/@types/jsdom.d.ts` | Scope statement (block 02:15Z); sizing OQ-4: untouched by the rebuild | Stated limit; an edit there is a re-scope |
| X-2 | project-utils and preview-image-generator | Scope statement: 0 hits on every predicate of the code sweep | Stated limit |
| X-3 | The other contenteditable surfaces (`components/ContentEditable.tsx`, `JsonModalBody.tsx`, `Mobile.tsx`'s focus-fix element) | Scope statement: none keeps a structure in normalisation | Stated limit |
| X-4 | Handoff 260045f1 (engine and oracle follow-ups), items 1 to 6 | Every item is on `src/utils/markdown/**` or `src/@types/jsdom.d.ts` (X-1) | `handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md`, which stays open |
| X-5 | Plan 019's Planner batch rows on the preview, the engine, the oracle and their tests (§ Carried, group P) | Out of scope by X-1 | `handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md` (written this pass) |
| X-6 | Handoff ffab0db5 case 1 (an emptied embed author name), and handoff `bug-evaluation-fixes-unclosed-assumptions-2026-11-08` | Outside the editor (`EmbedAuthor.tsx`; `getFromUrl`, `/generate`, preview images, upload, sign-out) | Those handoffs, which stay open |
| X-7 | Handoff ffab0db5 case 2 | AN-6 point 5 (run, 276 texts; the conclusion an inference, since the stored message was not read): the leftover is inferred not to be in the content the editor writes, so it is outside the editor | That handoff, which stays open |
| X-15 | The editor's behaviour if mounted while the engine is pending | No production mount renders it then (Design constraints, Engine state; critique F-19). The mounts are outside the scope and held unchanged (AC-2.17) | Stated limit. A chain that changes a mount's engine gate re-opens it |
| X-17 | Undo and redo cost of edit-class members other than AC-2.11's four fence members over `a🙂` lines | AN-9 points 7 and 8 read `48eb60a`'s undo and redo for those four on `a🙂` lines. Steering's refutation run also read them for the same four members on plain lines to 2,048 and empty lines to 4,097 (`verification/020/steering/an7-refutation/own/summary.txt`): worst ratios 1.04 and 1.01, base undo up to 9,202 ms (QA's QAF-17). The limb leaves those fills out of the bench because one base sample there costs 2 to 9 s, so a reading by the limb's method takes hours a fill (about two for the empty fill, QA's estimate), and the prototype already reads at parity. Redo replays the edit's batch, so on those fills AC-2.11's operations-per-changed-line limb holds the batch to the form steering timed. The other members' undo and redo have no count of their own beyond AC-2.11's work-per-line limb on the `a🙂` texts | Stated limit. A user report of a slow undo is recorded on handoff 612ecc22 (RK-4) |
| X-18 | The cost of a fence opened or closed over `blockQuote` lines that hold emoji (critique F-22) | The line write leaves quote lines on the range-transform form, which AN-9 point 4 read at 3.4 to 6.4 times `48eb60a` over `a🙂` lines. AN-9 did not fold quote lines or measure them folded, and no base reading exists for that text. The input is uncommon: a long run of quoted lines with emoji under a fence. AC-2.11's ceiling texts are plain, `a🙂` and empty | Stated limit. A user report of a slow fence over quoted emoji lines is recorded on handoff 612ecc22 (RK-4) |
| X-19 | A wrapper keyed on an expanded selection rather than on the original's write (QA's QAF-19, NM-29), and the caret copy and cut class's other direction | They differ from the stated form only on a collapsed selection on a void: one emoji picture dragged alone, or a caret on an emoji copied or cut (`48eb60a`: copy sends `🙂`, cut removes the emoji; `onDragStart` on the picture selects the void, collapsed). No member revision 7 names decides that case. Under NM-29 a dragged emoji picture would drop as a line break. In a real browser a picture on its own starts no drag (UAT-4, X-22), so the picture-drag member guards the wrapper's write on a dispatched `dragstart` only | Stated limit under block 13:33Z, carried to code review and QA Phase 2. QA Phase 2 runs both members on the tip: the picture drag expecting `text/plain` `🙂`, written by hand and red under NM-29, and the caret-on-emoji copy and cut (`qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 7, record `10cfd2c2`) |
| X-16 | The caret after an undo or redo of an edit-class member outside AC-2.6's captured undo domain | No base selection is captured for those members. `48eb60a` cannot run at the tip, and AN-1 and AN-9 captured the domain the row names (critique F-20) | Stated limit. A user report of a misplaced caret after undo is recorded against AC-2.6 on handoff 612ecc22, the report carrier (RK-4) |
| X-8 | Discord's native path seen running (research G-1; 019's X-13) | The test account is on the older path | The optional owner step in M1; a stated limit if no account |
| X-9 | A Slate upgrade, and the two handoffs it would fire (`website-trpc-batch-size-and-deps-review-leftovers-2026-11-20`; `website-018-standing-risks-save-toast-and-lint-stack-2026-11-20` RK-5) | Not taken (OQ-5); `package.json` is out of scope unless taken | Those handoffs, unfired |
| X-10 | Handoff 612ecc22 items 1 (timestamp locale in the preview) and 5 (the native box) | Item 1 is the preview (X-1); item 5 is X-8 | That handoff, which stays the report carrier |
| X-11 | Handoff 5b19c3e4 item 2 (mobile IME) | Not drivable on this box | That handoff (an optional owner phone walk) |
| X-14 | A code-state reading from the engine's parse, shared with the colouring (the analysis's gap 2), and the code-line labels the native run would draw on 9 frozen texts (gap 5) | The fence count with 019's run meets every timed limb, and the engine's reading as its own parse misses AC-2.10 on 33 of 74 cells (AN-7 point 5); code lines are outside AC-3.2's compared domain (AN-4) | Handoff b8d8f875, which stays open on its 12 members |
| X-13 | 019's SL-15 walk list beyond the editor's members: the walks of 019's AC-4.2 (links) and AC-4.4 (mentions), and the `/preview` half of its AC-2.5 | They walk the preview (019's M4), which this chain does not change (X-1) | Stated limit; the preview's next chain |
| X-12 | Handoffs that matched the entry sweep and did not fire: `preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24`, `slate-formatting-rollback-stored-emoji-read-2026-11-25`, `fix-desktop-draft-as-typed-residue-2026-11-21`, `hydrated-recent-ids-not-canonicalised-2026-11-21`, `mutant-equivalence-by-argument-unverified-2026-11-19`, `project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22`, `pusher-message-update-channels-are-public-2026-11-19`, `qa-014-bc7-closing-observation-and-test-inventory-2026-11-10`, `send-check-validity-excluded-toast-and-file-upload-2026-11-11`, `statbot-api-key-env-schema-2026-11-21`, `website-leftovers-outside-the-formatting-region-2026-11-25` | Each trigger names a file, event or effort this chain does not reach (`verification/020/planning/entry/handoff-matches.md`). `qa-014-bc7` fires on "the next website test effort"; this is an editor effort | Those handoffs |
| X-20 | Withdrawn at revision 12. UAT-2 (React error #185) is not excluded: it joins the fix round (D-11) under AC-2.4's update-depth member, and RK-1 records it | — | — |
| X-21 | The browser cost of a keystroke that changes only its own line: 46 to 63 ms from keydown to paint at 2,000 lines, with long animation frames of 51 to 61 ms, against production's 60 to 83 ms (UAT-3, MEDIUM; register B-3). AC-2.10's one-frame limb holds in node only, without the page's render | M2's cap (Decisions Register, constraints; block 14:09Z). Not a regression: at the release tip `4dcbf7d`, alternating runs read 72.05 ms against production's 72.0 ms (UAT-6, walk F), so the two are at parity. The earlier figures were single readings at `e97cc3b`, not taken in one session with production's. The Value Statement states it so (D-14) | Stated limit. A user report of typing lag is recorded on handoff 612ecc22 |
| X-22 | Dragging an emoji picture by a range (UAT-4, MEDIUM; register B-13): a selected range holding a picture, pressed on the picture, moves only the picture (`a🙂b c` saves `ab c🙂`). Pressed on a letter, the whole range moves correctly. UAT-4's other limb, a picture on its own starting no drag, no longer arises at `4dcbf7d`: the picture drags and the emoji moves (UAT fix-round pass, `E8-observed.json`) | M2's cap, as X-21. It reads the same on production `48eb60a` (UAT `walk/c/C4-observed.json`), so it is not a regression. On the tip a `z` typed after the drop lands, where production loses it | Stated limit. A user report of an emoji drag is recorded on handoff 612ecc22 |
| X-23 | The desktop content editor's second effect hop: `src/components/DiscordContentEditor/Desktop.tsx` stores the editor's value through the shared hook `usePassedProp` (`src/utils/hooks/index.ts`; 4 call sites in 4 files). The editor-side loop behind UAT-2 is fixed inside `SlateEditor/index.tsx`. In jsdom at the fix, the hop alone still drives 3 update-depth messages per 200 keys delivered one per task, and 0 with the hook's effect removed by a test double. In the browser at the fix it did not reproduce: 0 in 6 of 6 development runs (`implementation/020-slate-editor-rebuild-m2-implementation.md`, the UAT-2 elimination tables), and B-15 read 0 of 20 at `4dcbf7d` against 8 of 20 at the base (QA Phase 2, plan R-43) | M2's cap (rulings block 22:07Z). The hook and the mount are outside the scope statement unless the editor's props contract changes, so an edit there is a re-scope | Stated limit. A #185 report is recorded on handoff 612ecc22. A chain that touches `usePassedProp` or the desktop mount re-opens it |
| X-24 | The editor's `descendants` state (`SlateEditor/index.tsx` `SlateEditor`, `useState<Descendant[]>`) is written on every change and read only at mount, so each keystroke schedules a component update that drives nothing (code review CR-8 LOW, Round 2, record `45b7bfb5`) | M2's cap. It costs time only, and no criterion reads it | Stated limit; the next chain touching `SlateEditor/index.tsx` |
| X-25 | Caret moves outside AC-2.6's click and arrow rows that no stage walked: Shift+Arrow and Ctrl+Arrow across an emoji, a key other than a character, Backspace or Delete after a click, and the undo of a click replacement (QA's residue, Phase 1 re-key on revision 13; the critic's stated limit, cycle 7 pass 1, record `2570ba0`). Up and Down onto an emoji line, the implementer's residue, were walked at `4dcbf7d` and pass (UAT B-14 (vi)) | M2's cap. Shift+Arrow and Ctrl+Arrow go through `Transforms.move` and so through the same element skip, which is read from code and not run (the implementer's document) | Stated limit. A user report of a lost key or a misplaced caret beside an emoji is recorded against AC-2.6 on handoff 612ecc22 |

## Fired handoffs (entry disposition)

| Handoff | Disposition |
|---|---|
| `slate-code-line-emoji-load-normaliser-disagree-2026-11-25` (b8d8f875) | In scope: AC-2.1 and AC-2.2 (its 12 members load as they type). Not discharged: code state keeps the fence count (AN-3, AN-7), so on its 12 members the editor still shows code where the preview does not (AC-2.8's residue; X-14). It stays open. |
| `slate-smart-quote-repair-untested-2026-11-24` (c9255485) | In scope: AC-2.15. Under D-7 and AN-8 the repair is removed: the editor keeps every curly quote, as Discord's box does. Discharged at release. |
| `slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24` (67001740) | In scope: AC-2.18. |
| `fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23` (5b19c3e4) | Item 1 in scope (AC-2.13, a signed-in walk). Item 2: X-11. |
| `slate-editor-rebuild-retrospective-019-seeds-2026-11-25` | In scope: the three seeds are M2's Stops. Discharged by this revision. |
| `slate-formatting-unwalked-browser-behaviour-2026-11-25` (612ecc22) | Item 2 (Shift+Enter) in scope: AC-2.9. Item 3 (colouring cost in Chrome) in scope: AC-2.10's walk. Item 4 (an unsettled emoji after an unclean fence) in scope: AC-2.2. Items 1 and 5: X-10. It stays the report carrier. |
| `slate-formatting-engine-and-oracle-follow-ups-2026-11-25` (260045f1) | X-4. |
| `typed-back-edit-leaves-saved-message-draft-2026-11-21` (ffab0db5) | Case 2: X-7 (AN-6 point 5); AC-2.16 stays as a property the rebuild keeps. Case 1: X-6. |
| `bug-evaluation-fixes-unclosed-assumptions-2026-11-08` | X-6. |

## Carried from the sizing and plan 019

This plan cites `planning/closed/slate-editor-rebuild-sizing-2026-11-25.md`, whose Status-Detail said the plan that cites it closes
it; this pass closed it Superseded (its row R-6).

- **F-63.** The register quotes the ledger blocks' words (D-1 to D-3), not the rulings' paraphrase.
- **F-64.** The rollback sentence for stored emoji holds for the rebuild too: it does not change how emoji are saved (M3).
- **F-65.** Plan 019's Planner batch was read row by row at revision 26's text, not counted. Every row whose disposition records no
  discharge, or a partial one, is dispositioned below by group.
- **UAT-1 (LOW, pre_existing).** "In the content editor, Ctrl+A then Delete over `> pq` leaves an empty quote line. The message's
  content saves as `> `, not empty. Pasting `> pq` into that line then saves `> > pq`. A Backspace removes the quote." (UAT document's
  words, quoted from the sizing.) In scope: AC-2.9's select-all cell (OQ-6) and AC-2.2's select-all members.

Plan 019's batch, by group (row names as 019 gives them):
- **Group E, editor rows folded into this plan's criteria:** AC-6.5's 22 members (AC-2.7); QAF-42 (AC-2.9); F-43 SL-17 (AC-2.7);
  CF-22 and CF-23 (design guidance to the implementer and the architect; AC-2.9 decides, P-5 adds Shift+Enter); F-42 SL-16 (AC-2.9's
  cells); CF-21 (M2 Mirrors: live, not frozen); F-49 and QAF-45 SL-22, F-50 SL-23 and the SL-23 observation (AC-2.10's outside-the-count
  property); CF-28 (AC-2.10's many-unit text); F-46 (2) (AC-2.11 by effect); F-47 SL-20 (the bench's home); CF-29, F-51 SL-24 and F-54
  SL-27 (growth probes); QAF-46 (AC-2.7); QAF-48 and Fix Round 3 Outstanding 1 (AC-2.2's members); AC-3.3's count and the knob
  (AC-2.3); CR-22 (AC-2.10's red mode); CR-24 (AC-2.20); F-53 SL-26 (the edit class by effect); QAF-53 (b) (AC-2.11); F-57 SL-29 and
  the 20:58Z yardstick (AC-2.11's ceiling against `48eb60a`); QAF-54 (AC-2.11's floor); F-58 (`>>>` over `a🙂` lines in AC-2.11's
  class); CR-26's shared fresh-load failures (AC-2.2, as the 81 the probe fails on at `48eb60a`, QAF-1); Fix Round 4 Outstanding 5, `empty` (AC-2.2); Fix Round 5's caret change and inputs 237
  and 238 (AC-2.6); CR-28's off-selection and drag routes and CR-31 (the edit class); CR-30 (AC-2.15); Fix Round 5 Outstanding 5's
  engine-not-ready conjuncts (AC-2.19, re-aimed at the rejected state; the pending window is X-15) and code-line skip (AC-2.8); QAF-56 (AC-2.10's five rounds); F-62 (the class by effect); CR-7
  (AC-2.20); CF-32 (design guidance: key settled state on line objects; one drain for a paste).
- **Group R, retired with the mechanism they describe** (no carrier owed): AC-6.5 "Which text it hands the engine" (per-line lift);
  CF-24 (the oracle helper is out of scope, X-1); CF-25, CF-27, CF-30, CF-31, CF-33's admitted reading, CF-34, CF-35, R-111's
  sub-limb (no `normalizeNode` upkeep and no suppression); D-28's six members and SL-30 as members of "changes other lines" (controls
  in AC-2.7 under D-2).
- **Group P, preview, engine and oracle rows, out of scope (X-5):** QAF-27; CF-16; CF-17; F-34 SL-11; the custom emoji `alt` row; the
  large emoji row; CF-20 and F-38 SL-12; M4 Outstanding 0a (e), (g) and (h); QAF-37; CR-17; CR-16; CR-15's Risks line; CR-12; CR-14;
  the critique cycle 3 assumption on `dayjs.locale()`; AN-8 limb 5's RK-2 text; QAF-47 (its own handoff); CR-21 (`emoji-regex`, the
  next change that owns the lockfile). Their text is copied into the X-5 handoff.
- **Retired as 019's own wording or record** (critique F-15; `verification/020/critic/019-batch-vs-020-groups.md`): F-39 (SL-13);
  the `jumboable` wording of AC-6.5's reader list; the second M6 fix round's hand-off figures; F-55 SL-28 limbs (3) and (4). Each is
  wording on 019's closed text, or a record 019's fix rounds already made, and binds nothing in this chain.
- **Discharged in 019** (no clause open): every other row, by its own disposition cell.

## Planner batch

| Item | Source row | Disposition |
|---|---|---|
| QAF-13 LOW: the emoji image's class `discord-visualizer__emoji` (`website@48eb60a src/components/SlateEditor/utils/renderElementFactory.tsx`, styled by `src/app/_styles/visualizer.scss`, read this pass) joins the Design constraints' class contract and AC-2.23's assertion | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 3 (record `cee99732`); R-4 | Discharged at revision 4: the Design constraints' class contract and AC-2.23 |
| NM-21 (a pass applying an operation after an undo or redo) owes a criterion | same; R-4 | Discharged at revision 4: AC-2.24 |
| Steering's disposition of the analyst's iPhone/iPad keyboard item: D-7 decides the route; no autocorrect attribute change | `steering/020-rulings.md` block 03:55Z, item 1 (record `379adf04`); R-6 | Discharged at revision 4: AC-2.15's iPhone and iPad member; D-7's consequence cell |
| Steering's disposition of the `> > pq` item: AC-2.9's select-all cell is worded to tell the sequence with Delete from the one without; a cell setting the rebuild apart from both Discord's box and `48eb60a` goes to him through steering | same block, item 2; R-6 | Discharged at revision 4: AC-2.9's two select-all cells, neither setting the rebuild apart from both Discord's box and `48eb60a`; OQ-6 |
| AF-8 MEDIUM: a fourth input path, Slate's fragment insert (internal drag and drop, or a paste carrying `application/x-slate-fragment` or `data-slate-fragment`), brings session state past the strip; close it by (a) `insertFragmentData` returning false (Discord's choice, research P1-6; architect recommends it) or (b) a strip on `insertFragment`, with a node drive for the drop member either way. Mechanism re-derived at source this pass (read, not run): slate-dom 0.123.0 `dist/index.js` `withDOM` `e.insertData` calls `e.insertFragmentData` first, which decodes either source and calls `e.insertFragment`; slate-react 0.123.0 `Editable` `onDragStart` calls `setFragmentData(…, 'drag')` and `onDrop` calls `ReactEditor.insertData`; `website@48eb60a src/components/SlateEditor/index.tsx` overrides only `onCopy`, `onCut` and `onPaste`, and its `onPaste` only refuses input, so a paste also reaches `insertData` | `architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 4 (record `2fa71fa4`); R-7 | Discharged at revision 5: Design constraints, Fragments (option (a), with the drag writing the copy's text); the edit class's drop and foreign-fragment members; AC-2.2; AC-2.6's drop row |
| QAF-14 LOW: AC-2.6's undo row takes its expected selection from `48eb60a`'s history, the defective tree on the merge-undo and engine-not-ready redo members; wanted: hand-written expected selections for those members, literals frozen from AN-1's captured base run (named by path) for the rest | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 4 (record `2a7cdcca`); R-8 | Discharged at revision 5: AC-2.6's undo row (frozen base literals by path; the merge-undo member written by hand) |
| F-19 HIGH: no production mount renders the editor while the engine is pending; re-derive AC-2.19's window at the mounts and retire or re-aim what rests on it (OQ-8; AC-2.19; the Engine-ready constraint; the Engine not ready table; the edit class's engine-ready member; AC-2.2's second `48eb60a` defect; AC-2.24 over it; AN-9 (b) and (c); the Objective's lines; Testing Strategy's B-1), stating what the `rejected` state requires. Premise re-derived at source this pass: `website@48eb60a src/components/DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` render `null` while `engine === 'pending'` and are the only importers of `components/dynamics/SlateEditor` (`git grep -n "dynamics/SlateEditor" 48eb60a -- src`, tests left out: 2); `src/utils/markdown/engine.ts` `startEngine` settles once, and no export resets `state` | `critiques/020-slate-editor-rebuild-critique.md` § Cycle 2, F-19 (record `1d6c5802`); R-9 | Discharged at revision 5: Design constraints, Engine state; the engine-rejected table; AC-2.19; OQ-8 closed; AN-9 (b) and (c) withdrawn; AC-2.2's engine member and the Objective's line removed; X-15; Testing Strategy's B-1 |
| F-20 LOW: AC-2.6's undo row has a captured value for AN-1's seven members only; the row names its domain or the plan names the capturing step | same, F-20; R-9 | Discharged at revision 5: AC-2.6's undo row names its captured domain; X-16 |
| F-21 LOW: X-7/OQ-7's leftover claim and AC-2.9's select-all paste step carry their sources' labels (inference; unmeasured) | same, F-21; R-9 | Discharged at revision 5: OQ-7, X-7, AC-2.16 and AC-2.9's select-all cell carry their sources' labels |
| F-22 LOW: `blockQuote` lines stay on the range-transform write, which AN-9 point 4 read at 3.4 to 6.4 times `48eb60a` over `a🙂` lines, and no timed limb or Exclusions row names a fence over quote lines holding emoji; an Exclusions row with reason and carrier, or a text class that binds it (the planner's choice) | `critiques/020-slate-editor-rebuild-critique.md` § Cycle 2, F-22 (record `bfbeaa82`); R-10 | Discharged at revision 6: X-18 (an Exclusions row), cited from the line write and RK-2 |
| AF-9 MEDIUM: the drag's `text/plain` write is placed by wrapping `editor.setFragmentData` in the plugin (call the original, then set `text/plain` to `flattenNodeText(editor.getFragment())`), never an `onDragStart` prop; plus a mounted `dom` member (dragstart over a range holding an emoji element, `text/plain` read) seen red against the prop form, run first by QA Phase 1, walked if jsdom does not drive it. Premise re-derived at source this pass (read): slate-react 0.123.0 `Editable` `onDragStart` sets `state.isDraggingInternally` and calls `setFragmentData(…, 'drag')` only when `isEventHandled(event, attributes.onDragStart)` is false, and `isEventHandled` calls the prop first; slate-dom 0.123.0 `DOMEditor.setFragmentData` returns `editor.setFragmentData(data, originEvent)` | `architecture/020-slate-editor-rebuild-architecture-findings.md` § Delta pass, revision 5 (record `8a06b60c`); R-11 | Discharged at revision 6: Design constraints, Fragments (the wrapper); the edit class's drag half; AC-2.2's red-line against the prop form |
| AF-10 MEDIUM: the line write replaces every non-quote, non-selection line whose code state changes, so plain and empty fills pay two operations a line where a `set_node` paid one, untimed on the folded form; (a) replace only where the emoji set changes, code state folded in, and a code-state-only change is one `set_node`, or (b) an ABBA edit and redo reading on AN-7's empty and plain fills. Premise re-derived at source this pass (read): `verification/020/analysis/prototype/src/passes.ts.txt` `foldedLine` returns a replacement for any `line` whose code state changes, with no test of the emoji set; `codePass` otherwise calls `Transforms.setNodes`, as `passes.before-fold.ts.txt` does for every line. Planner's lean: (a), since it returns plain and empty lines to the `set_node` form AN-7 timed within (AN-7 point 4) | same; R-11 | Discharged at revision 6 by (b): steering's refutation run times edit, undo and redo on the plain and empty fills on the stated form, all within (`verification/020/steering/an7-stop-refutation.md`, record `363c4197`), cited in the line write; the form is unchanged |
| QAF-15 MEDIUM: the drop member's drag half cannot run in node (slate-dom 0.123.0 `setFragmentData` calls `DOMEditor.toDOMRange` and `cloneContents`), so a stub either bypasses the override, leaving NM-25 unable to redden, or throws. Wanted: the drag half through `ReactEditor.setFragmentData(…, 'drag')` on the mounted editor in the `dom` project, the drop consuming what it wrote, the expected text by hand; the drop half may stay in node. Folds with AF-9's mounted member | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 5 (record `cd63a812`); R-12 | Discharged at revision 6: the edit class's drop member in two halves; AC-2.2's red-lines |
| QAF-16 LOW: AC-2.11's undo and redo limb names its walk as "B-11's walk" (019's B-11, this QA register's B-4) and its figures by "member order above", which AC-2.11 does not state; name each member beside its figures and the walk unambiguously | same; R-12 | Discharged at revision 6: AC-2.11's undo and redo figures by member; the walk named as 019's B-11 (QA's B-4), there and in RK-2 |
| QAF-17 LOW: X-17's reason (only the four `a🙂` fence members have a `48eb60a` undo and redo reading) is false at revision 6: steering's refutation run (`verification/020/steering/an7-refutation/own/summary.txt`) holds base undo and redo readings for the four fence members on plain to 2,048 and empty to 4,097 (base undo up to 9,202 ms). Extend the limb to those fills with bases named by member, or X-17 states the readings and why the limb leaves them out | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 6 (record `a16c67c0`), and its reconcile note under QAF-17 (record `47f29fc`); R-14 | Discharged at revision 7: X-17 states steering's readings and the cost reason; AC-2.11's operations-per-changed-line limb, red under NM-26 |
| QAF-18 LOW: neither drop half makes a move. slate-react 0.123.0 `Editable` `onDrop` deletes the dragged range only under `state.isDraggingInternally`, which only `onDragStart` sets; the node drop half calls `insertData` alone, and the drag half calls `setFragmentData` directly, bypassing `onDragStart`, so a handled `onDragStart` prop (NM-28) reddens nothing. Wanted: the drag half driven by a dispatched `dragstart` (shown working at `48eb60a`); the drop half's removal of the dragged range named as slate-react's `onDrop` step, stated as the drive and not as evidence of the move; the move itself on B-13's walk, with NM-28 named there | same; R-14 | Discharged at revision 7: the edit class's drag half by a dispatched `dragstart`; the drop half's deletion named as the drive; the move and NM-28 on B-13's walk; AC-2.2's red-lines |
| F-23 MEDIUM: the drag wrapper as stated writes `text/plain` on the original's two no-write paths (no selection; a collapsed selection off a void), so a copy or cut with a caret overwrites the clipboard where `48eb60a` writes nothing | `critiques/020-slate-editor-rebuild-critique.md` § Cycle 3, F-23 (record `bff5892b`); R-15 | Discharged at revision 7: Design constraints, Fragments (writes only where the original wrote; the copy sentence covers a caret); the edit class's caret copy and cut member; AC-2.2 |
| F-24 LOW: the drag half named QA Phase 1 as the jsdom premise's first runner where QA's record names the implementer; X-18 promised a measurement with no carrier | same, F-24; R-15 | Discharged at revision 7: the drag half cites QA Phase 1's run at `48eb60a` (record `a16c67c0`) and the implementer's red run; X-18's clause dropped |
| QAF-19 MEDIUM: "only where the original wrote" and a wrapper keyed on `Range.isExpanded` (NM-29) differ only on a collapsed selection on a void, and no member decides it. Under NM-29 a dragged emoji picture drops as a line break (base: `onDragStart` selects the void, collapsed; slate-dom writes `text/plain` `⏎`), where `48eb60a` moves the emoji. Wanted: a drag-half member dragging one emoji picture, expected `text/plain` `🙂` by hand, red under NM-29; and the caret copy and cut class's other direction (a caret on an emoji copies `🙂`; cut removes it), observed at `48eb60a` | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 7 (record `10cfd2c2`); R-18 | Discharged as a stated limit: X-19 (block 13:33Z) |
| AN-9 point 9: on the plain `a` and empty fills at 200 lines, `rebuild-clean-sel-fold` applies 2.00, 2.00, 1.99 and 1.99 pass operations per changed line (197 or 100 changed lines, counted by hand), so the limb holds. NM-26's stand-in (`rebuild-clean-sel`) applies 1.00 on all four, because with no emoji the separate `set_node` is the only write, so AC-2.11's "Seen red under QA's NM-26" is false on the fills the limb names. On `a🙂` at 200 (outside the limb), `-sel` reads 3.00, 3.00, 2.98 and 2.98, and `-fold` reads 2.00, 2.00, 1.99 and 1.99. Command: `sh verification/020/analysis/an9/run-an9a-opcount.sh.txt`, all four runs exit 0; captures `an9/an9a-opcount-*.jsonl` | `analysis/020-slate-editor-rebuild-analysis.md` § AN-9 (a) point 9 (record `8e7c9eb7`); R-21 | Discharged at revision 8: AC-2.11's operations-per-changed-line limb (route A, block 13:41Z) |
| UAT-2 MEDIUM, provisional on `src/components/SlateEditor/**`. UAT's words: "During 019's `gt-caret-walk.js`, React error #185 ("Maximum update depth exceeded") was raised as a page error in two of four runs", walk B run 1 and walk C run 2; "Every row of those runs passed, and the error fell outside any row's window"; the stack ends in `e.onChange` and `r.onChange`. "Not established. Whether production raises it (not run there), which step raises it, and whether the page then loses state." | `uat/020-slate-editor-rebuild-uat.md` § Findings, UAT-2 (record `105686e2`); M2's cap, `steering/020-rulings.md` block 14:09Z | Discharged at revision 12, re-aimed from X-20 (revision 11) by his selection of 17:21Z (D-11; critique F-28): AC-2.4's update-depth member, carried by the fix round; RK-1's member line. Post-closure carrier for a user report: handoff `handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md` (612ecc22, RK-4) |
| UAT-3 MEDIUM, on the Value Statement ("one display frame", AC-2.10's human form) and register B-3. UAT's words: "In a 2,000-line embed description, a keystroke that changes only its own line takes 46 to 63 ms from keydown to paint, with long animation frames of 51 to 61 ms. Production reads 60 to 83 ms on the same probe." "The value statement's "one display frame", and B-3's prediction of no frame over 16 ms, are not met in the browser." UAT routes the choice between restating the claim and making the mounted cost a criterion to him | same document, UAT-3; block 14:09Z | Discharged at revision 11: X-21 and the Value Statement's sentence, his selection of 16:31Z (D-9). Carrier as UAT-2's |
| UAT-4 MEDIUM, on the emoji element's drag and register B-13. UAT's words: "(a) An emoji picture on its own starts no native drag, so it cannot be moved by dragging. The plan's drag member (X-19, QAF-19) says one picture dragged moves the emoji. (b) A selected range holding a picture, when the press lands on the picture, moves only the picture: `a🙂b c` saves `ab c🙂`." "Both read the same on production … so neither is a regression." | same document, UAT-4; block 14:09Z | Discharged at revision 11: X-22; X-19's picture-drag clause re-aimed. Carrier as UAT-2's |
| QAF-22 LOW: AC-2.4's update-depth member reads the page-error event alone, so a fix that defers the looping update out of React's nested-update count, or catches it, passes while the loop still runs; AC-2.4's hiding clause names Slate's error only. Property wanted: the change handler reaches a fixed point after the walk's sequence, read as zero `onChange` calls and commits over an idle window. QA's instruments carry it (QA's limb (b), register B-15) | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 12 (record `94ad70b1`); R-34 | Discharged at revision 14: AC-2.4's update-depth member, its "Not met by hiding the update" limb |
| QAF-23 LOW: the member's "under 2%" figure is computed from steering's `walk.js` on production (2 of 6), not from the member's own `gt-caret-walk.js` (UAT's 2 of 4, exact 95% lower bound 0.068, at which ten clean runs occur by chance 0.497 of the time). Property wanted: the member says the deterministic red is the discriminator, and the ten-run read is the real-browser health check beside it | same; R-34 | Discharged at revision 14: AC-2.4's update-depth member names the deterministic red as the discriminator and the ten-run read as the health check |
| QAF-24 LOW: AC-2.6's click row has no oracle reading for its Backspace and Delete limbs. D-13 names Backspace from the option text, unwalked in Discord's box, and the row adds Delete. Discord's readings are one run each, returned inline with screenshots only | `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 13 (record `d9a52874`); R-36 | Discharged at revision 14: UAT walked Discord's box, and Backspace or Delete after a click gives `ab` (`walk/d/oracle-ii-iii.json`). D-13's cell records it, and the click row holds as written |
| F-30 LOW: M3's fix-round paragraph names code review as the reader of its condition (the fix stays inside the editor's directory and adds no storage call), but neither the code-reviewer's Reading Order row nor revision 13's Owed re-verdicts row routes code review there. The condition's path set is also narrower than AC-2.17's: it leaves out `src/@types/slate.d.ts`, with no reason given. The critic's stated limit: modified arrow presses, and what follows a click other than a character, Backspace or Delete, have no AC-2.6 row | `critiques/020-slate-editor-rebuild-critique.md` § Cycle 7 (record `2570ba0`); R-37 | Discharged at revision 14: code review's Reading Order row names M3, the path set is AC-2.17's with `src/@types/slate.d.ts`, and M3 records code review's read at `7345e2b` (R-41) and this pass's at `4dcbf7d`. The critic's stated limit is X-25 |
| UAT-2's residue outside the editor (candidate; not re-derived except its call-site count). The editor-side loop is fixed inside `src/components/SlateEditor/index.tsx`: 0 warnings in 6 of 6 browser development runs; jsdom red 3 of 3 at `e97cc3b` and green 3 of 3 at the fix. The desktop content editor (`src/components/DiscordContentEditor/Desktop.tsx`) adds a second effect hop through the shared hook `usePassedProp` (`src/utils/hooks/index.ts`). In jsdom, under one-key-per-task delivery, that hop alone still passes React's nested-update count (3 messages per 200 keys). In the browser it did not reproduce at the fix (6 of 6 clean). Call sites re-derived here: `git -C website grep -n usePassedProp HEAD -- src` gives 4 uses (`JsonModalBody.tsx`, `Desktop.tsx`, `EmbedAuthor.tsx`, `EmbedFooter.tsx`) and the definition | `steering-020`'s message of 22:1xZ, relaying `implementer-hooks-020`'s fix-round work; evidence under `verification/020/implementation/fix-uat/` (`passed-prop-only/`, uncommitted when read); the implementer's document and rulings block 22:1xZ not yet committed; R-38 | Discharged at revision 14: X-23, re-derived from the implementer's committed document (record `16f200ff`, the UAT-2 elimination tables) and QA's B-15 reading (R-43) |
| CR-8 LOW: the editor's `descendants` state (`src/components/SlateEditor/index.tsx` `SlateEditor`, `useState<Descendant[]>`, set by `storeValue` in `changeValue` and by `utils/onChange.ts`) "is written on every change and read only at mount", so each keystroke schedules a component update that drives nothing. Its readers at `5b06c2e` are the declaration, `reported`'s initial value and `Slate`'s `initialValue` memo | `code-review/020-slate-editor-rebuild-code-review.md` Round 2 (record `45b7bfb5`; plan R-39); steering-020's disposition under M2's cap | Discharged at revision 14: X-24 |
| UAT-1's residue: "a caret the browser itself drops inside an emoji is a residue. This covers Up and Down, and any DOM caret that lands in the void's spacer without a click; `onDOMSelectionChange` maps it inside the element." It sits outside AC-2.6's click and arrow rows, under the other-route row ("after the element"), and it was not probed. The implementer names the risk: "a key typed after such a move may be dropped, as at the base" | `implementation/020-slate-editor-rebuild-m2-implementation.md` § Outstanding Items (record `39b37702`); steering-020's disposition under M2's cap | Discharged at revision 14: Up and Down were walked at `4dcbf7d` and pass (UAT B-14 (vi)), so no limit is owed for them. What stays unwalked is X-25 |
| UAT-6 MEDIUM, on the Value Statement (D-9) and X-21. UAT's words: "At the release tree, a keystroke in a 2,000-line description costs the same as production. On alternating runs, the medians were 72.05 ms local and 72.0 ms production (walk F)." The plan's figures "were `e97cc3b`'s single readings, not taken in one session with production's; the cause of the difference is not established." "The sentence is wrong, and the release notes must not claim faster typing" | `uat/020-slate-editor-rebuild-uat.md` § UAT-6 (plan R-44); steering-020's brief for this fold | Discharged at revision 14 for X-21's reason. The Value Statement's sentence was OQ-10, put to him through steering. Discharged at revision 15 by D-14 |
| F-32 LOW, holding nothing. Three sentences are stale against revision 14: X-19 still says "In a real browser a picture on its own starts no drag (UAT-4, X-22)", where X-22 now records that a picture drags at `4dcbf7d`; the Objective's list of behaviour changes has no line for a picture that now starts a drag; and X-21's first cell still describes the limit by 46 to 63 ms against 60 to 83 ms | `critiques/020-slate-editor-rebuild-critique.md` § Cycle 8 (record `1b1ae183`); R-45 | Parked under M2's cap, with no revision before release. Until a planning pass rewrites them, these readings govern. At `4dcbf7d` a picture on its own drags and its emoji moves (X-22; UAT `E8-observed.json`). That is a behaviour change from `48eb60a` and belongs in the Objective's list. X-21's figures are superseded by the parity reading (72.05 against 72.0 ms; D-14). It folds at the next planning pass of this plan. If none comes before closure, this row is the correction, read beside those three sentences. Nothing post-closure is owed, since no criterion or stage reads them |

## Version Management

The website `package.json` carries no `version` field, so no version or CHANGELOG milestone is written. Devops names what the deploy
moves.
