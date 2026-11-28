---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Open
Status-Detail: "Cycle 8 pass 2 on plan revision 15: APPROVED, as the critic's gate on the fold (revision 14) and on his answer's landing (revision 15, D-14). No open question. F-32 LOW is open: X-22's change is not carried to X-19 or the Objective, and X-21's first cell keeps the superseded figures. It holds nothing and is with the planner; this document stays Open until its landing is recorded in the plan. F-30 is resolved, and F-31 is declined by his selection."
Artifact-Revision: 15 — the delta from revision 14, read as git diff 9fdeb4b6..bce6bf1e
Reviewed-At: "bce6bf1e,4dcbf7d — repos=agent-output,website; the website as read at pass 1"
Verdict: APPROVED
---

# Critique — Plan 020, the editor rebuild

**Artifact**: `planning/020-slate-editor-rebuild.md`, revision 4 (`b544dabc`), the M1 fold. Revision 1 (`37b92171`) was read
whole in cycle 1 pass 1; every pass since read the delta. **Analysis**: `analysis/020-slate-editor-rebuild-analysis.md` at
`a8ab8798` (AN-1 to AN-8), read whole in cycle 2 pass 1. **Roadmap**: `roadmap/` holds only `.gitkeep`, so alignment
is judged against the rulings file and the architecture record. **Date**: 2026-11-26.

**Read for cycle 8 pass 2.** `git diff -U0 9fdeb4b6 bce6bf1e -- planning/020-slate-editor-rebuild.md`, all 9 hunks (15 lines added,
24 removed by `--numstat`; the range is revision 15's commit alone). `steering/020-rulings.md` block 2026-11-28T03:36Z and the
ledger `steering/selection-ledger/2026-11-28.md`, block "2026-11-28T03:36Z — steering-020", whole.

**Read for cycle 8 pass 1.** `git diff -U0 b7260638 9fdeb4b6 -- planning/020-slate-editor-rebuild.md`, all 13 hunks (65 lines
added, 26 removed by `--numstat`; the range holds R-38 to R-44 and revision 14, whose own commit is 57 added, 28 removed).
`b7260638` is the last plan commit this critique read, at cycle 7's close. From the plan at `9fdeb4b6`, as text: X-19's row and
the Objective's behaviour list, by search. `steering/020-rulings.md` blocks 2026-11-27T22:07Z to 2026-11-28T03:34Z. UAT's captures
`verification/020/uat/fix-round/walk/d/oracle-ii-iii.json` and `walk/e/E8-observed.json`. The QA register's B-15 row, its head
only. The website by `git` at `4dcbf7d`, the tree's HEAD: the name list and the production diff of `e97cc3b..4dcbf7d`, and
AC-2.17's command. `references/escalation.md` and the glossary's "Role-internal ask".

**Read for cycle 7 pass 1** (after a `/clear`; nothing is carried but this document). `git diff -U0 fe796902 223080f5 --
planning/020-slate-editor-rebuild.md`, all 10 hunks (34 lines added, 11 removed by `--numstat`; the range holds R-33 to R-35 and
revision 13, whose own commit is 27 added, 9 removed). From the plan at `223080f5`, as text: the Value Statement, AC-2.6 whole,
M3 from its head through the Rollback bullet, the Reading Order's role table, X-19. `steering/020-rulings.md` blocks 21:29Z to
22:01Z. The ledger `steering/selection-ledger/2026-11-27.md`, block "2026-11-27T21:59Z — steering-020", whole.
`verification/020/steering/arrow-oracle/README.md` and `repeat/README.md`, whole; no screenshot was opened. The implementer's
probe `verification/020/implementation/fix-uat/red/SlateEditor.probe-arrows.test.tsx.txt` with its output
`probe-arrows-e97cc3b.txt`. The B-14 rows of the QA and UAT documents as they stood before QA's re-key. `planner.md` from
Boundaries through Version Management. Nothing in the website tree was read or run.

**Read for cycle 6 pass 2.** `git diff -U0 0a8c9ce4 fe796902 -- planning/020-slate-editor-rebuild.md`, all 11 hunks (38 lines
added, 15 removed by `--numstat`; the range holds R-32 and revision 12). `steering/020-rulings.md` blocks 16:39Z and 17:21Z.
The six logs under `verification/020/steering/uat2-production-walk/`, by count only.

**Read for cycle 6 pass 1.** `git diff -U0 7942a664 0a8c9ce4 -- planning/020-slate-editor-rebuild.md`, all 9 hunks (26 lines
added, 12 removed by `--numstat`; the range holds R-30, R-31 and revision 11). From the plan at `0a8c9ce4`: AC-2.4's head and
RK-1. `steering/020-rulings.md` blocks 14:09Z to 16:32Z. The ledger `steering/selection-ledger/2026-11-27.md`, block
"2026-11-27T16:31Z — steering-020", whole. `uat/020-slate-editor-rebuild-uat.md` at `278545df`: § Findings whole, the B-3 and
B-7 rows and § Next Actions. UAT's captures `verification/020/uat/walk/b/B1-local-observed.json`, `B1-prod-observed.json` and
`walk/c/C3-run1-observed.json`, `C3-run2-observed.json`. The cap's sentence in `~/.claude/agents/steering.md` (Standing check).
`steering/020-brief-implementer-uat1.md`, by a search for UAT-2 only. The website tree was not read.

**Read for cycle 5 pass 2.** `git diff -U0 07fb1a01 7942a664 -- planning/020-slate-editor-rebuild.md`, all 9 hunks (31 lines
added, 17 removed by `--numstat`). `steering/020-rulings.md` block 13:18Z. The section headings of `~/.claude/agents/devops.md`.
Nothing in the website tree was read again; pass 1's reads stand.

**Read for cycle 5 pass 1** (a fresh session; nothing is carried from the earlier cycles but this document). The plan's
delta in three diffs: `git diff 2db817c6 3fcc40bc~1` (27 lines added, 3 removed by `--numstat`, 3 hunks), `git diff 3fcc40bc~1
3fcc40bc` (45 added, 24 removed, 6 hunks) and `git diff 3fcc40bc 07fb1a01` (2 added, 0 removed), every hunk. From the plan at
`07fb1a01`, read as text: the Resumption State through "Assumptions and open questions", and AC-2.15 through the end of the
file (M3, Testing Strategy, Validation, Risks, Exclusions, the Planner batch). `verification/020/planning/m3-rederivation/README.md`
whole. `steering/020-rulings.md` blocks 13:09Z, 13:12Z and 13:14Z. The QA register's rows B-1 to B-14 in
`qa/020-slate-editor-rebuild-qa.md` at `1e0bda66`. `~/.claude/agents/qa.md` (the register rules, and Phase 3),
`~/.claude/agent-skills/stage-procedures/qa-phase-3.md` and `~/.claude/agents/devops.md` (deploy evidence, Stage 1 steps 2 to
10, Phase 2A step 3). Website at `48eb60a` and `e97cc3b`, by `git` reads only (§ Assumption Not Checked). M2's criteria
before AC-2.15 were not read: the three diffs show no hunk there.

**Read for cycle 4 pass 1.** `git diff -U1 058fac70 2db817c6 -- planning/020-slate-editor-rebuild.md`, all 7 hunks (43 lines
added, 10 removed by `--numstat`). `steering/020-rulings.md` blocks 13:33Z and 13:41Z. The analysis's § AN-9 (a) point 9 at
`8e7c9eb7`, with its four captures `verification/020/analysis/an9/an9a-opcount-*.jsonl`.

**Read for cycle 3 pass 2.** `git diff -U1 517ac1f1 058fac70 -- planning/020-slate-editor-rebuild.md`, all 10 hunks (50 lines
added, 15 removed by `--numstat`). QA's § Phase 1 re-key on revision 6 at `a16c67c0`, from "Where a move is made" through QAF-17,
its reconcile note and the head of QAF-18. From the plan at `058fac70`: AC-2.6's text and table. No rulings block is newer than
13:25Z. Nothing in the website tree was read again; pass 1's reads of the Slate packages and `onCopy.ts` stand.

**Read for cycle 3 pass 1.** `git diff -U1 3e03c7ea 517ac1f1 -- planning/020-slate-editor-rebuild.md`, all 16 hunks (73 lines
added, 28 removed by `--numstat`). `steering/020-rulings.md` blocks 09:11Z to 13:25Z. `verification/020/steering/an7-stop-refutation.md`
whole, with its run files under `an7-refutation/own/`. The architect's § Delta pass, revision 5 (AF-9, AF-10) at `8a06b60c` and
QA's § Phase 1 re-key on revision 5 (QAF-15, QAF-16) at `cd63a812`. Website at `origin/master` `48eb60a`: `SlateEditor/utils/onCopy.ts`,
`flattenNodeText.ts`, the clipboard props of `SlateEditor/index.tsx`, and the installed `slate-dom` and `slate-react` 0.123.0
(`e.setFragmentData`, `DOMEditor.setFragmentData`, `Editable`'s `onCopy`, `onCut`, `onDragStart`, `onDrop`, `isEventHandled`).

**Read for cycle 2 pass 2.** `git diff -U1 b544dabc 3e03c7ea -- planning/020-slate-editor-rebuild.md`, all 29 hunks (183 lines
added, 97 removed by `--numstat`). The analysis's § AN-9 whole, at `88cc811e`. `steering/020-rulings.md` blocks 06:17Z to 09:11Z.
Website at `origin/master` `48eb60a`: `src/providers/MarkdownProvider.tsx`, `SlateEditor/utils/onCopy.ts`, and the installed
`slate-dom` 0.123.0 `withDOM` `e.insertData`.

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
| 2026-11-26T10:12 | planner-hooks-020 (message naming `3e03c7ea`) | cycle 2 pass 2: plan revision 5, delta-bounded | Artifact: revision 5 folds F-19 to F-21, the architect's AF-8, QA's QAF-14 and AN-9 (a); it closes OQ-8, resolves OQ-9, withdraws AN-9 (b) and (c) and re-aims AC-2.19 at the rejected state. Findings addressed: F-19, F-20 and F-21, each verified in the delta, RESOLVED. New finding: F-22 LOW, for the Planner batch. Verdict APPROVED for implementation, as this gate alone. No open question remains, so no selection is put. |
| 2026-11-26T10:14 | planner-hooks-020 (message naming `7dc84fca`) | Document closed | Status: Resolved. Read at `7dc84fca`: the plan's changelog row R-10 and the Planner batch row for F-22 (`git diff --numstat 3e03c7ea 7dc84fca` on the plan: 3 added, 1 removed, both registrations). F-22's landing stage is recorded in the plan, so it closes as landed by the planner when that row is discharged, not as verified by this critic. Carried by the plan: this pass's unchecked assumption (QA Phase 1's re-key against AN-9's captures) and AN-7's stop (Reading Order, "Owed re-verdicts", steering's row). A revision that changes a criterion, a milestone's scope or an instrument opens cycle 3. |
| 2026-11-26T13:29 | planner-hooks-020 (message naming `517ac1f1`, after a `/clear`) | resume, then cycle 3 pass 1: plan revision 6, delta-bounded | Resumed from this document's Resumption State at `39b3fc7d`; the cache-warm wake is armed again, and the state is discharged and removed. Re-read: the session-start reads, this document whole, the rulings file from block 09:11Z. Nothing written before the resume was re-verified except F-22's landing. Document reopened from `closed/`: Status Open. Artifact: revision 6 folds F-22 (X-18), the architect's AF-9 and AF-10, QA's QAF-15 and QAF-16 and steering's refutation report; AN-7's stop is released. Findings addressed: F-22, verified in the delta, RESOLVED. New findings: F-23 MEDIUM (the drag wrapper writes to the clipboard on a copy or cut with no selection), F-24 LOW. Verdict REQUEST REVISION, on F-23. No open question; nothing for the owner. |
| 2026-11-26T13:34 | planner-hooks-020 (message naming `058fac70`) | cycle 3 pass 2: plan revision 7, delta-bounded | Artifact: revision 7 folds F-23 and F-24 and QA's QAF-17 and QAF-18: the wrapper writes only where the original wrote, a caret copy and cut member, the drag half by a dispatched `dragstart`, the drop's deletion named as the drive, an operations-per-changed-line limb on AC-2.11, X-17's readings. Findings addressed: F-23 and F-24, each verified in the delta, RESOLVED. New findings: none. One stated limit under the edit-class property (the caret copy and cut has no caret row). Verdict APPROVED for implementation, as this gate alone. No open question, so no selection is put. |
| 2026-11-26T13:34 | critic-hooks-020 | Document closed | Status: Resolved. Every finding is verified landed. Carried by the plan: this pass's unchecked assumption, at AC-2.2's caret copy and cut member (its red run against the every-path wrapper, the implementer's, audited by QA Phase 2); the stated limit, by AC-2.6's rule for a kind with no row. A revision that changes a criterion, a milestone's scope or an instrument opens cycle 4; under rulings block 13:33Z a finding below HIGH on the Fragments drag write, the drop member or AC-2.11 folds as a stated limit with no gate round. |
| 2026-11-26T13:43 | planner-hooks-020 (message naming `2db817c6`) | cycle 4 pass 1: plan revision 8, delta-bounded, narrow; opened and closed in this pass | Artifact: revision 8 re-aims AC-2.11's operations-per-changed-line limb on AN-9 point 9 (the `a🙂` fill added, where NM-26 reddens; a mutant QA names on the plain and empty fills) and records steering's blocks 13:33Z and 13:41Z as constraints, with X-19. New findings: none. One stated limit, carried to QA: the plain and empty members have no named mutant yet. A reconcile note under cycle 3's verdict withdraws that pass's acceptance of the NM-26 red-line (this critic's error). Verdict APPROVED for implementation, as this gate alone. Status stays Resolved; the file was edited in `closed/` and not moved. Carried by the plan: this pass's unchecked assumption, at the limb's `a🙂` red-line (QA Phase 2's run of NM-26 on the tip), and the stated limit, at the limb's last bullet. No open question, so no selection is put. |
| 2026-11-27T13:18 | steering-020 (brief `steering/020-brief-critic-rev9.md`, record `e45270c7`) | cycle 5 pass 1: plan revision 9, delta-bounded | A fresh session at its pin; the cache-warm wake is armed. Document reopened from `closed/`: Status Open. Artifact: revision 9 (`3fcc40bc`) re-argues M3 under M2's re-derivation gate, records its rollback's run, rewords the backtick limb as a health check and adds a post-deploy curly-quote limb; R-29 (`07fb1a01`) registers his selection on that limb as D-8. Findings addressed: none were open. New findings: F-25 MEDIUM (the limb's register step is placed at QA Phase 3, which follows the devops step it must precede), F-26 MEDIUM (neither reading says what a wrong value does), F-27 LOW (the limb does not name D-8). Verdict REQUEST REVISION, on F-25. M3's premise paragraph and rollback are verified and draw no finding. No open question; nothing for the owner. |
| 2026-11-27T13:22 | planner-hooks-020 (message naming `7942a664`) | cycle 5 pass 2: plan revision 10, delta-bounded | Artifact: revision 10 folds F-25 to F-27 on M3's curly-quote limb: the limb cites D-8; its registration and base reading move to QA's open Phase 2 register, before devops Stage 1 step 8; both wrong-value outcomes have a next act; D-8's consequence cell is re-aimed. Findings addressed: F-25, F-26 and F-27, each verified in the delta, RESOLVED. New findings: none. Verdict APPROVED, as the critic's gate on the fold; M3's marking lifts. No open question, so no selection is put. |
| 2026-11-27T13:22 | critic-hooks-020 | Document closed | Status: Resolved. Every finding is verified landed. Carried by the plan: this pass's unchecked assumption (QA's amendment of B-8, at M3's "Registration and base reading" and the Reading Order's row for revision 10) and pass 1's (the base reading in a real browser, now with its disposition at "Base reading shows U+2019"). A revision that changes a criterion, a milestone's scope or an instrument opens cycle 6. |
| 2026-11-27T16:37 | planner-hooks-020 (message naming `0a8c9ce4`) | cycle 6 pass 1: plan revision 11, delta-bounded | Document reopened from `closed/`: Status Open. Artifact: revision 11 folds his 16:31Z selections as D-9 (the value statement's keystroke sentence) and D-10 (UAT-1 fixed in a fix round), and UAT-2 to UAT-4 as stated limits X-20 to X-22 under M2's cap, with X-19's picture-drag clause re-aimed. Findings addressed: none were open. Cycle 5's two unchecked assumptions are closed by QA's record `dacc399e` (B-8 amended; the base reading on production read U+0027). New findings: F-28 HIGH (X-20 against RK-1 and the value statement), F-29 LOW (the cap is not among the plan's constraints; D-9's reopening class names no instrument). Verdict REQUEST REVISION, on F-28. One owner-needing item, sent to steering: whether UAT-2 joins the fix round he chose for UAT-1 or ships as a limit. |
| 2026-11-27T17:24 | planner-hooks-020 (message naming `fe796902`) | cycle 6 pass 2: plan revision 12, delta-bounded | Artifact: revision 12 folds F-28 and F-29 with his 17:21Z selection, registered as D-11: UAT-2 joins the fix round under a new AC-2.4 member (no React error #185 over 10 runs of the caret walk at the fix's SHA), RK-1 records the member, X-20 is withdrawn, the cap becomes a constraint entry, and D-9 names UAT's B-3 probe. Findings addressed: F-28 and F-29, each verified in the delta, RESOLVED. New findings: none. Verdict APPROVED, as this gate alone; QA's re-key of the new member is still owed before the round's red. No open question, so no selection is put. |
| 2026-11-27T17:24 | critic-hooks-020 | Document closed | Status: Resolved. Every finding is verified landed. Carried by the plan: this pass's unchecked assumption, at RK-1's member line (whether the tip's error and production's are one defect, settled by the fix round's reproduction). A revision that changes a criterion, a milestone's scope or an instrument opens cycle 7. |
| 2026-11-27T17:53 | steering-020 (message asking for `/checkpoint`) | checkpoint, no pass | Resumption State written at a seam, with cycle 6 closed at `0adaea16`. No verdict or finding moved. The cache-warm wake is deleted. |
| 2026-11-27T22:05 | steering-020 (message after the clear, naming `223080f5`) | resume, then cycle 7 pass 1: plan revision 13, delta-bounded | Resumed from this document's Resumption State at `e8219e02`; the cache-warm wake is armed again, and the state is discharged and removed, which also removes the unresolved link the record check failed on. Re-read: the session-start reads and this document whole. Nothing written before the resume was re-verified. Document reopened from `closed/`: Status Open. Artifact: revision 13 folds his 21:59Z selections as D-12 (an arrow crosses an emoji in one press) and D-13 (a click on the picture selects the emoji), splits AC-2.6's row "a caret placed inside an emoji element" into a click row, an arrow row and a row for every other route, re-aims D-10's consequence, adds the Objective's behaviour line and argues M3's premise for the fix round. Findings addressed: none were open. New finding: F-30 LOW (M3's condition names code review as its reader, and nothing routes code review to it), for the Planner batch. One stated limit under the edit-class property. Verdict APPROVED, as this gate alone. No open question, so no selection is put. Nothing for the owner. |
| 2026-11-27T22:07 | planner-hooks-020 (message naming `b7260638`) | Document closed | Status: Resolved. Read at `b7260638`: the plan's changelog row R-37, the Owed re-verdicts row for revision 13 and the Planner batch row for F-30 (`git diff --numstat 28ec0155 b7260638` on the plan: 4 added, 2 removed, all registrations). F-30's landing stage is recorded in the plan, so it closes as landed by the planner at that fold. Carried by the plan: the stated limit, in the same batch row. A revision that changes a criterion, a milestone's scope or an instrument opens cycle 8. |
| 2026-11-28T03:37 | planner-hooks-020 (message naming `9fdeb4b6`) | cycle 8 pass 1: plan revision 14 (the Planner batch fold), delta-bounded | Document reopened from `closed/`: Status Open. Artifact: revision 14 folds every open Planner batch row at the seam after the fix round's QA Phase 2 (R-43) and UAT's approval (R-44): AC-2.4's member names the deterministic red as its discriminator and gains a no-hiding limb; D-13's cell takes UAT's Discord reading; M3 records its condition read at `4dcbf7d`; X-21 reads parity, X-22 narrows, X-23 to X-25 are new; the code-reviewer's Reading Order row gains M3; the Value Statement's speed figure becomes OQ-10. Findings addressed: F-30, verified in the delta, RESOLVED. New findings: F-31 MEDIUM (OQ-10's proposed sentence states an absolute figure that the record shows moving with load), F-32 LOW (X-22's change is not carried to X-19 or the Objective). Verdict APPROVED, as the gate on the fold. While the pass was being written, steering-020 sent word that he answered OQ-10 at 03:36Z; the rulings block and the ledger entry were read before this commit. He chose the proposed sentence with the load premise in the question, so F-31 is DECLINED by him and nothing is routed to the owner. |
| 2026-11-28T03:39 | planner-hooks-020 (message naming `bce6bf1e`) | cycle 8 pass 2: plan revision 15, delta-bounded | Artifact: revision 15 lands his 03:36Z selection as D-14: the Value Statement's browser sentence reads "about 72 ms from key to screen, the same as the released editor", OQ-10 is marked resolved, and X-21's reason and the UAT-6 batch row point at D-14. Findings addressed: none; F-32 was not yet with the planner when revision 15 was written. New findings: none. Verdict APPROVED, as this gate alone. No open question. F-32 LOW stays open and goes to the planner with this verdict. |

## Verdict

**APPROVED — cycle 8 pass 2, on revision 15 (`bce6bf1e`), as the critic's gate alone. With pass 1 it covers the Planner batch fold and the landing of his answer on the speed sentence.**

- **What this approves.** Revision 15's delta: the Value Statement's sentence, D-14, OQ-10 marked resolved, and the two
  pointers. Pass 1's approval of revision 14 stands beside it. This clears the critic's part of devops Stage 1 step 2c.
- **The sentence is the one he chose.** The body reads "about 72 ms from key to screen, the same as the released editor",
  which is the sentence in the ledger's option. D-14 names the selection, marks the sentence and the option wording as
  agent-authored, and gives a reopening class with its instrument (UAT's B-3 probe on alternating runs).
- **D-14's quotation is the rulings block's rendering**, which shortens the ledger's option text ("The rest of the sentence
  is unchanged. Release notes then claim no faster typing."). The substance is the same and no finding is raised.
- **The value statement changed by his word, as its own text.** The question was put apart from any release question, as
  planner.md requires for a restated value statement.
- **F-32 is not addressed**, and could not have been: revision 15 was written before pass 1's verdict reached the
  planner. X-19 still says a picture on its own starts no drag. It is LOW and holds nothing.
- **Boundary.** Delta-bounded: a revision pass inside the cycle, all 9 hunks read. No hunk touches M2's criteria or M3.
- **Pricing.** Sized to the ask. The revision restates one sentence and adds nothing.
- **Ladder.** Pass 2 of cycle 8. The stop authority did not fire.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 8 pass 1 verdict (on revision 14)

**APPROVED — cycle 8 pass 1, on revision 14 (`9fdeb4b6`), as the critic's gate on the Planner batch fold. OQ-10 was answered by him at 03:36Z, before this verdict was committed; the plan lands it next.**

- **What this approves.** The fold: AC-2.4's reworded member and its no-hiding limb, D-13's evidence cell, M3's recorded
  read, RK-1's outcome, X-21's reason, X-22 as narrowed, X-23 to X-25, the Reading Order's code-reviewer row and the batch's
  dispositions. It clears the critic's part of devops Stage 1 step 2c. The architect's closing pass follows.
- **OQ-10 is answered, not yet landed.** Revision 14 marks it open. His selection at 03:36Z (rulings block of that time; the
  ledger entry read whole) is "Agent: same speed (Recommended)", the planner's proposed sentence. No approval over an open
  question is being given by silence: the question has his answer, and the pass that writes it into the Value Statement
  is read here when it lands.
- **F-30 landed.** The code-reviewer's row names M3, the condition's path set is AC-2.17's, and M3 records both reads.
  Code review made its read at `7345e2b` (R-41), before the fold, so the timing gap noted at cycle 7's close did not bite.
- **M3's condition holds at the release tip, re-run here.** Over `e97cc3b..4dcbf7d` 10 paths changed, all under
  `src/components/SlateEditor/`; the 5 outside `__tests__` are the ones the plan counts. AC-2.17's command against
  `48eb60a` exits 0. No added production line names a storage API. The branch is 21 commits on `48eb60a` with no merge,
  so the range revert still applies; M3 gives devops its re-run at the tip.
- **AC-2.4's new limb states what was already read.** It is the property QA's QAF-22 asked for, and B-15's row reads it
  ("leaves the editor's change handler settled"). The member no longer rests on the ten-run arithmetic this critique
  accepted at cycle 6; QAF-23 showed that figure came from the wrong walk, and the correction is right.
- **The new limits are each a limit with a carrier.** X-23 (the desktop mount's second hop) is outside the scope
  statement, did not reproduce in a browser (0 of 6, then 0 of 20) and names what reopens it. X-24 costs time only. X-25
  carries cycle 7's stated limit and says which part was read from code and not run.
- **D-13's evidence is now a walk.** UAT's capture shows Discord's box giving `ab` on Backspace and on Delete after a
  click, then `azb`. The capture also shows the click leaving a non-collapsed selection, so "selects" is observed.
- **F-31 is declined by his selection.** It held that the proposed sentence's "about 72 ms" is a reading and not a
  property, since steering's check read 94 ms on production under load. The question put to him said so in plain words
  ("the ms figure moves with load"), and he chose the sentence with the figure. That is his decision, made with the
  premise this finding rests on, and it is not re-raised.
- **F-32 stays open.** X-22 now says a picture drags on its own, X-19 still says it does not, and the Objective's list
  of behaviour changes lacks the line. X-21's first cell still describes the limit by the superseded figures.
- **Why no revision is requested.** After implementation approval a revision is requested only on a HIGH finding. F-32
  is LOW and rides the pass that lands his answer, which is owed anyway.
- **Boundary.** Delta-bounded: a new cycle whose delta is fully readable in the diff, all 13 hunks read. No milestone is
  reshaped. X-19 is outside the diff and was read because X-22's hunk contradicts it.
- **Pricing.** Sized to the ask. The fold adds no work: one limb states a read already taken, and three limits are recorded.
- **Ladder.** Pass 1 of cycle 8. The stop authority did not fire. F-31's shape, a single reading stated as a property,
  appeared once before as UAT-6 itself, raised by UAT and not yet folded, since OQ-10 is its fold.
- **Open questions.** One is marked open in revision 14, OQ-10, and it has his answer (§ Unresolved Open Questions).
- **Routes to the owner.** Nothing from this pass.

## Cycle 7 verdict (closed at pass 1, on revision 13)

**APPROVED — cycle 7 pass 1, on revision 13 (`223080f5`), as the critic's gate alone, for the click and arrow limbs to be coded once QA's re-key has also passed this revision.**

- **What this approves.** AC-2.6's three rows in place of the one, D-12 and D-13, D-10's re-aimed consequence, the
  Objective's line and M3's fix-round paragraph. Everything else is as approved at revision 12.
- **The rows are his selection.** The ledger block was read whole. He chose "Agent: one press, like Discord (Recommended)"
  and "Agent: select it, like Discord (Recommended)". D-12 and D-13 quote those options, mark the wording as steering's and
  give each a reopening class with its instrument, a walk of Discord's box.
- **The rows are properties with hand-written values.** The arrow row states both directions and gives one sequence each.
  The click row states an effect (the typed key replaces the element; Backspace or Delete removes it) and leaves the
  selection's form to the implementer, in so many words. Delete is not in the option text; it follows from "selected" and
  draws no finding. The third row keeps the old value for every route the first two do not name.
- **The evidence is thin, and the plan says so.** Discord's behaviour rests on one walk. The repeat ran nothing. D-12 and
  D-13 both state that, and D-13 states that Backspace after a click was never walked in Discord's box. He was told "one
  walk, not repeated" in the question itself. Nothing more is asked here.
- **The arrow row has an instrument that sees the defect.** The implementer's probe on the mounted editor at `e97cc3b`
  shows one ArrowLeft or ArrowRight stopping inside the element and the next key dropped. Production in a browser reads
  the same at both stops (the walk's hooks.gg rows). So the node drive and the browser agree on this defect.
- **The input does not travel.** A caret on an emoji is also what X-19's copy and cut clause and AC-2.2's caret copy and
  cut member are functions of. X-19's values (copy sends the emoji, cut removes it) are what a selected emoji gives under
  either selection form the click row admits. AC-2.2's member is a caret on a non-void line and is untouched. M3's two
  post-deploy limbs read text the click cannot change: a backtick typed over a selected emoji is still in the JSON view.
- **M3's paragraph holds**, with F-30 against its routing. The fix moves a selection and stores nothing. The rollback is a
  range revert whose run at `e97cc3b` does not cover the fix, and the paragraph gives devops the re-run at the release tip.
- **The scope delta was not put to him again**, rightly. It is a criterion change on an open milestone that makes the
  criterion meet his selection of the same hour, and the changelog row names that selection.
- **Boundary.** Delta-bounded. A new cycle whose delta is fully readable in the diff: all 10 hunks read. The diff is git's,
  so a section absent from it is unchanged. A sweep for the old row's wording found no body line still placing a click
  after the element (§ Assumption Not Checked, the premises table).
- **Pricing.** Sized to the ask. The fix round's UAT-1 limb grows from one route to two, the click and the arrows, and
  both are his selection. Nothing else is added.
- **Stated limit, under the edit-class property** (§ Findings, "### LOW"). Two kinds have no row: an arrow press with a
  modifier (Shift extending a selection onto an emoji, a word move across one), and anything after a click on the picture
  other than a character, Backspace or Delete (Enter, a paste, an arrow). AC-2.6's own rule puts them outside the limb. The
  stop authority fired on this shape at cycle 1, so no revision is requested. QA keys no case for them. A user report of a
  key lost after such a press is a report against AC-2.6.
- **Open finding.** F-30 LOW. It takes no round under M2's cap and does not hold this approval.
- **Ladder.** Pass 1 of cycle 7. The stop authority's standing property met two more members with no row, recorded above.
  F-30 is a different shape and routes normally.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 6 verdict (closed at pass 2, on revision 12)

**APPROVED — cycle 6 pass 2, on revision 12 (`fe796902`), as the critic's gate alone. The cycle closes here.**

- **What this approves.** The fix round on M2 as revision 12 bounds it: AC-2.6's unchanged row for the lost keystroke
  (D-10) and AC-2.4's new update-depth member for the React error (D-11). QA's re-key of the new member reads revision 12
  too, and the round's red waits on it.
- **F-28 landed, by his selection.** He chose "Agent: add it to the fix round (Recommended)" at 17:21Z, and D-11 quotes
  the option. X-20 is withdrawn, RK-1 carries a "Member seen" line with its outcome open, and the value statement keeps
  "without an error" because the error is now to be fixed.
- **The base is read.** Steering's helper ran UAT's walk on production: the error appears in 2 of 6 runs, counted here
  from the six logs (0, 0, 5, 2, 0, 0 matching lines). So production raises it too, and RK-1 now says it predates the
  rebuild. The plan carries the run's own limit, that the commit production served was not read.
- **The new member is a sound criterion.** It names its instrument (the page-error event UAT read the error through), its
  window (10 runs at the fix's SHA on UAT's local build) and what shows the instrument can see the error (2 of 4 runs at
  `e97cc3b`, 2 of 6 on production). Its arithmetic holds: at 2 in 6 a run, ten clean runs happen by chance 1.7% of the
  time. A recurrence fails the criterion, so the read that had no consequence at revision 11 now has one.
- **F-29 landed.** The cap is a constraint entry with its date, reason, what voids it and an expiry, the last marked as
  the plan's reading because the rulings block states none. D-9 names UAT's B-3 probe.
- **Boundary.** Delta-bounded: a revision pass inside the cycle, all 11 hunks read.
- **Pricing.** M2 grows by one defect fix inside a round that was already open, by his selection. Nothing else is added.
- **Ladder.** Pass 2 of cycle 6. The stop authority did not fire.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 6 pass 1 verdict (on revision 11)

**REQUEST REVISION — cycle 6 pass 1, on revision 11 (`0a8c9ce4`), on F-28.**

- **What is sound.** D-9: the Value Statement's new sentence is the wording he chose, word for word as rulings block 14:25Z
  quotes it, and its figures are in UAT's captures (46 to 63 ms at the tip, 60 to 83 ms on production). D-10: the fix round
  for UAT-1 is his selection, and AC-2.6's row binds it unchanged. X-21 and X-22 each rest on a production reading that
  shows no regression. X-19's re-aimed clause says what UAT saw. None of these needs another look.
- **What blocks.** F-28. X-20 files UAT-2 as a stated limit: React error #185 ("Maximum update depth exceeded") was raised in
  2 of 4 runs of the caret walk at the tip, with a stack ending in an editor `onChange`. UAT's capture places it in a row's
  typing, Enter or Ctrl+Home, or at page close. Three things in the plan say this is not a limit to file quietly. RK-1's
  falsifier is "any member of the edit class raising an error on the mounted editor", and typing and Enter are members.
  The value statement promises editing "without an error". And nothing was run at `48eb60a` (0 runs), so nobody knows
  whether the rebuild introduced it or whether the page loses state. X-21 and X-22 could be filed because production
  reads the same or worse; X-20 has no such reading.
- **He was not asked.** His 16:31Z selection had three questions: the lost key, the `find` re-run and the speed sentence.
  The ledger's text for it does not mention the React error. Rulings block 14:13Z says the cap and the three limits were
  told to him in plain text with the lost-key question; that text is not in the record, so what it said of UAT-2 was not
  read here. In the same selection he chose to fix a lost keystroke that production already has, in preference to shipping
  it as a known limit.
- **Why this is HIGH, and outside the cap.** The cap sends gaps below HIGH to stated limits. This finding is on the plan's
  own text: revision 11 leaves its first risk's falsifier unrecorded against an observation that matches it, and leaves a
  value-statement limb standing against contrary evidence with no base. UAT rated its finding MEDIUM and called it
  provisional. The plan cannot rate it below HIGH until the base is read.
- **Boundary.** Delta-bounded. A new cycle whose delta is fully readable in the diff: all 9 hunks read. No M2 criterion
  and no M3 text is in it.
- **Pricing.** Sized to the ask. Revision 11 adds no work of its own; the fix round is D-10's. What F-28 asks is a read
  and a decision, not a new guard.
- **Ladder.** Pass 1 of cycle 6. X-20's last clause, "UAT re-runs the caret walk at the UAT-1 fix's SHA and records whether
  the error recurs", is a read with no stated consequence, the shape F-26 had. The stop authority applies to that limb, so
  no revision is requested for it by name: his answer on F-28 decides what a recurrence does. F-28 itself is a different
  shape, a risk's falsifier met and not recorded.
- **Open questions.** None is marked open in the plan, so no selection is put on that ground.
- **Routes to the owner.** One item, through steering: does UAT-2 join the fix round he is launching for UAT-1 (a run of the
  same walk on production to tell a regression from an existing defect, and a reproduction that names the loop), or does it
  ship as a known limit? If it ships as a limit, the value statement's "without an error" is his to restate, as "one
  display frame" was. My recommendation is the first: the round is already open on the same code, and the base run is
  one script UAT already holds.

## Cycle 5 verdict (closed at pass 2, on revision 10)

**APPROVED — cycle 5 pass 2, on revision 10 (`7942a664`), as the critic's gate on the fold. The cycle closes here, and M3's `PREMISE-STALE` marking lifts.**

- **What this approves.** M3 as re-argued at revision 9 and corrected at revision 10: its premise paragraph, its rollback
  and its two post-deploy observables. M2's criteria are as approved at revision 8; neither revision moved one.
- **F-25 landed.** QA adds the limb to B-8 as an amendment of its open Phase 2 register and takes the base reading in
  the same amendment, while origin's `master` is still `48eb60a`, before devops Stage 1 step 8. That step exists, QA is
  its runner, and the QA document is open (Status `QA Complete`). The Resumption State, the Reading Order's rows and D-8's
  consequence cell say the same. Changelog row 9 keeps its old wording as history, which is right.
- **F-26 landed.** A U+2019 at the base reading drops the limb to a stated limit, recorded by QA in B-8 and by a
  registration row, with the release not held. The post-deploy reading is taken only after devops's platform read shows
  the tip serving, and a `'` after that goes to steering as a block naming both readings. The limb also now says where its
  premise comes from and that no browser input event was driven.
- **F-27 landed.** The limb's head cites D-8.
- **Boundary.** Delta-bounded: a revision pass inside the cycle, all 9 hunks read. No hunk falls outside the header, the
  changelog, the Resumption State, the Reading Order, D-8's cell, M2's gate sentence and M3.
- **Pricing.** Sized to the ask, unchanged from revision 9. The revision moves one step earlier and states two failure
  branches. It adds no step, guard or criterion.
- **The scope delta was not put to him**, and the changelog row says why: his ruling of block 13:18Z, that a check of a
  class the plan already runs is not brought to him. That block was read here and says so in his words.
- **Ladder.** Pass 2 of cycle 5. The stop authority did not fire.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 5 pass 1 verdict (on revision 9)

**REQUEST REVISION — cycle 5 pass 1, on revision 9 (`3fcc40bc`, with R-29 and D-8 at `07fb1a01`). M3 stays `PREMISE-STALE`.**

- **What is sound.** M3's re-argued premise holds on every limb checked (§ Assumption Not Checked, the premises table):
  origin's `master` is still `48eb60a`, the branch is 13 commits on it with no merge, nothing outside the scope moved,
  `withNormalizeNode.ts` is gone, the line shape is as stated, and no storage API is in the editor or its mounts. The
  rollback command, re-run here on a second clone, returns `48eb60a`'s tree exactly. The backtick limb's new sentence agrees
  with QA's row B-8. None of this needs another look in the next pass.
- **What blocks.** F-25: the one step that puts the curly-quote limb into the QA register is placed "at Phase 3, before
  devops Stage 1 writes B-8's handoff". Phase 3 runs on devops's request during Stage 2, after Stage 1 has closed the QA
  document and written that handoff, and Phase 3's procedure bars amending the plan-level QA document. So 1 of 1 register
  steps has no place it can run, and both of the limb's readings (the base one and the post-deploy one) hang on it. F-26 and
  F-27 ride the same revision.
- **Why a revision and not the Planner batch.** A MEDIUM finding after implementation approval normally parks in the batch.
  This pass is the first verdict on M3's re-argued form, so no approval exists in this cycle to park behind, and the batch's
  fold seam is this revision. Parked rows would stop devops at Stage 1 step 2c and bring the same planner pass and critic
  read back on the release path. Taken now, they run while UAT walks M2 and delay nothing.
- **Boundary.** Delta-bounded. The cycle is new, and the delta is fully readable in the diff: it adds one limb and one
  paragraph to M3 and rewrites no M2 criterion. The boundary was checked, not accepted: between revision 8's commit and
  revision 9's parent the plan gained only registrations R-22 to R-28, two Status writes, a Resumption State and one
  re-verdict cell (`git diff 2db817c6 3fcc40bc~1`, all 3 hunks read). M3 and everything after it were also read as text.
- **Pricing.** Sized to the ask. Production size is unchanged. The delta is one more post-deploy read with a base reading
  before the release, which he confirmed by selection (D-8). The findings ask for no new guard or step: F-25 moves an
  existing step to where it can run, and F-26 and F-27 are one sentence each.
- **Ladder.** Pass 1 of cycle 5. The stop authority did not fire. F-24 (cycle 3) miscited which stage had first run a
  premise; F-25 is a planned step ordered after its own consumer, which no earlier finding of this critique has as its shape.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass. D-8 is terminal and is not re-raised: F-25 and F-26 concern where its
  two reads are registered and what a wrong value does, not whether they are taken.

## Cycle 4 verdict (opened and closed at pass 1, on revision 8)

**APPROVED — cycle 4 pass 1, on revision 8 (`2db817c6`), for implementation. The cycle opens and closes here.**

- **What this approves.** The critic's gate on the plan as a whole, as at revision 7. QA's re-key of the limb and the
  architect's delta read take revision 8 too.
- **Pass number.** Cycle 3 closed Resolved and revision 8 changes a criterion, so this is cycle 4 pass 1. The plan's table
  calls it the critic's narrow re-read.
- **Boundary.** Delta-bounded and narrow: all 7 hunks read. One changes a criterion, AC-2.11's operations-per-changed-line
  limb. The others are registrations R-16 to R-21, the two constraints from steering's blocks 13:33Z and 13:41Z, X-19 and two
  Planner batch rows.
- **Pricing.** Sized to the ask. Production size is unchanged; the limb gains four test members, the fence members on the
  `a🙂` fill.
- **The limb now has a mutant that reddens it.** On the `a🙂` fill at 200 lines the folded form reads 394 and 199 pass
  operations (2.00 and 1.99 a changed line) and NM-26's stand-in 591 and 298 (3.00 and 2.98), read here from the four capture
  files, not from the analysis's table. The changed-line counts, 197 and 100, are the captures' hand-worked field.
- **Stated limit, carried to QA.** On the plain and empty fills the limb's eight members are "seen red under a mutant QA
  names", and no such mutant is named yet: NM-26 reads 1.00 there, under the bound. Until QA's re-key names one that a run
  shows red, those eight are a bound with no evidence it discriminates. QA bears it: at Phase 2 a member no mutation reddens
  is removed under the workspace's never-red rule. Under the plan's 13:41Z constraint this takes no revision.
- **The two constraints** each carry a date, a reason and what voids them, and the premise they state (AC-2.11 and the drag
  limb revised at revisions 5, 6 and 7) is as the changelog shows. The first is spent on X-19.
- **X-19** records QA's QAF-19 as a stated limit with QA Phase 2's two members as its carrier. The case it names, a caret
  on an emoji, is the original's third return path, where F-23's wording keeps the write.
- **Ladder.** Pass 1 of cycle 4. The stop authority did not fire.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 3 verdict (closed at pass 2, on revision 7)

**APPROVED — cycle 3 pass 2, on revision 7 (`058fac70`), for implementation. The cycle closes here.**

- **What this approves.** The critic's gate on the plan as a whole, as at revision 5. It is one of the conditions and not the
  start: the architect's delta pass and QA Phase 1's re-key read revision 7 too.
- **Boundary.** Delta-bounded: a revision pass inside the cycle, all 10 hunks read. The delta is larger than pass 1 expected
  because QA's QAF-17 and QAF-18 ride it; it was read in full, and QA verifies its own two.
- **Pricing.** Sized to the ask. M2's production size is unchanged: the wrapper gains one condition. The test side gains two
  members, a caret copy and cut member (F-23) and an operations-per-changed-line limb on the plain and empty fills (QAF-17).
  Each answers a gate's finding, and the second replaces a timed bench QA priced at about two hours a fill.
- **F-23 landed as asked.** The wrapper writes only where the original wrote, the two no-write paths are named, and the copy
  sentence covers a caret. The new member's expected value is "no `setData` call", which the every-path mutant fails on both
  lines: it writes `> ` on a quote line and the empty string on a plain one. Pass 1's unchecked assumption (what a browser
  does with an empty `text/plain`) is moot on this form.
- **F-24 landed.** The drag half cites QA's jsdom run at `48eb60a` and its capture, both present, and X-18's clause is gone.
- **The new AC-2.11 limb** names its instrument (AC-2.10's spy on `editor.apply`, present at `48eb60a`), its bound (2 a
  changed line) and what reddens it (NM-26 at 3 a line). The excepted lines take one `set_node`, which is inside the bound.
  - Reconciled 2026-11-26T13:43: "what reddens it" was wrong on the fills the limb named, and the error was this critic's.
    The pass took the plan's "Seen red under QA's NM-26" as read and did not ask what NM-26 writes on a line with no emoji.
    AN-9 point 9 (`8e7c9eb7`) ran it: 1.00 a line on the plain and empty fills, under the bound. Revision 8 re-aims the limb
    (the verdict above). The class, a red-line this critique accepted without a run, was not swept; each test's red run at
    the tip is the implementer's, audited by QA Phase 2.
- **Ladder.** Pass 2 of cycle 3. The edit-class property (below, under "### LOW") met one more member with no caret row, the
  caret copy and cut. The stop authority fired on that shape at cycle 1, so it is recorded as a stated limit and no revision is
  requested: the member applies no operation, AC-2.6's own rule puts a kind with no row outside the limb, and QA keys no caret
  case for it.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 3 pass 1 verdict (on revision 6)

**REQUEST REVISION — cycle 3 pass 1, on revision 6 (`517ac1f1`).**

- **Pass number.** Cycle 2 closed Resolved at pass 2, and revision 6 changes criteria, so this is cycle 3 pass 1. The plan's
  "Owed re-verdicts" row and the planner's message call it cycle 2 pass 3; it is the same pass.
- **Boundary.** Delta-bounded: the delta is fully readable in the diff, no milestone is added, removed or re-cut, and all 16
  hunks were read. The range includes the registrations R-10 to R-12.
- **Pricing.** Sized to the ask. M2's production size is unchanged (the wrapper was counted at revision 5), and the test side
  gains one mounted member, asked for by the architect and QA.
- **What landed as asked.** F-22 is X-18. AF-10 is closed by measurement, and the plan's figures match the run files as
  recomputed here by a separate script (§ Assumption Not Checked). QAF-16's figures match the analyst's summary, member by member.
  AF-9's two failure modes of an `onDragStart` prop are as the plan states them, read at the installed `slate-react`.
- **F-23 is why a revision is requested.** The wrapper form the plan now states writes `text/plain` after the original
  returns. On 2 of the original's 3 return paths the original writes nothing: no selection, and a caret with no selection on
  a non-void node. Both are reached by Ctrl+C or Ctrl+X with a caret, where `48eb60a` leaves the user's clipboard alone. The
  plan says the wrapper "does not change what a copy writes", which was read for the third path only. The remedy is one clause
  of the Fragments constraint.
- **F-24 LOW** rides the same revision and would not hold an approval alone.
- **Next pass.** The fold is one sentence in Design constraints, Fragments, and at most one member line. If the delta is that
  and nothing else of this gate's, the next pass reads it and gives the implementation verdict.
- **Ladder.** Pass 1 of cycle 3. The stop authority did not fire: F-23 is a form's effect over the callers of a wrapped
  method, which no earlier finding of this critique has as its shape, and the edit-class property gained no residue.
- **Open questions.** None is open, so no selection is put.
- **Routes to the owner.** Nothing from this pass.

## Cycle 2 verdict (closed at pass 2, on revision 5)

**APPROVED — cycle 2 pass 2, on revision 5 (`3e03c7ea`), for implementation.**

- **What this approves.** The critic's gate on the plan as a whole: M1 is answered and folded, and M2 and M3 are fit to implement.
  It is one of the conditions and not the start. Implementation starts when the architect's delta pass and QA Phase 1's re-key
  have read revision 5 (neither has yet) and steering has released AN-7's stop, which it holds until its refutation re-run of
  AN-9's edit, undo and redo timings (rulings block 09:11Z). If that re-run moves a criterion, the revision that folds it comes
  back here.
- **Boundary.** Delta-bounded: a revision pass inside the cycle, all 29 hunks read.
- **Pricing.** Sized to the ask. M2's production size is unchanged and M1 is smaller by two items. What revision 5 adds to M2
  each answers a gate's finding or the analysis: the engine-state constraint (F-19), the line-write form (AN-9 (a), the form
  that meets the ceiling), the fragment rule with its drag handler (the architect's AF-8) and an undo and redo limb on the four
  measured fence members. One of them changes behaviour by the planner's choice: a drop inside the editor now inserts the text
  a copy writes. It is marked agent-authored in § Objective, and steering reads it from the changelog's scope line.
- **F-19 landed as asked.** The window is re-derived at the mounts, the settle and everything on it are retired, and AC-2.19
  now binds the one other state the mounts admit. That state was checked here as reachable: the mounts' second condition,
  `markdown`, is the parsers module's load and does not depend on the engine's state.
- **OQ-9 is resolved by measurement, not by relaxing anything.** On the folded write form the four fence members read 0.38 to
  0.57 times `48eb60a` for edits and 0.92 to 1.01 for undo and redo, and the ceiling stands for every member.
- **Ladder.** Pass 2 of cycle 2. The stop authority did not fire: the edit-class property gained no new residue (F-20's limit
  is now X-16 in the plan).
- **Open questions.** None is open: OQ-1 to OQ-7 and OQ-9 are resolved and OQ-8 is closed. No selection is owed.
- **Open finding.** F-22 LOW, for the Planner batch. It does not hold the approval.
- **Routes to the owner.** Nothing from this pass.

## Cycle 2 pass 1 verdict (on revision 4)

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

**Cycle 8 pass 2.** This pass assumes that the release's own text makes no claim of faster typing, and does not test it: D-14 carries that as a limb of his selection ("the release notes claim no faster typing"), and the deployment document was not read. If it is false, the deployment document or the release prompt devops writes at Stage 1 describes the rebuild as faster to type in. Devops owns it, at Stage 1, where it reads the Decisions Register.

Premises run in cycle 8 pass 2.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 9fdeb4b6 bce6bf1e -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 15 added, 24 removed, 9 hunks; all read |
| The plan file equals `bce6bf1e` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`; `git log -1 --format=%h` on the path | exit 0; `bce6bf1e` |
| His selection | the ledger block "2026-11-28T03:36Z — steering-020", read whole | one question, two options; answer "Agent: same speed (Recommended)". The question says "the ms figure moves with load" |
| Open questions | `grep -n 'OPEN QUESTION'` on the plan, lines marked resolved or closed left out | the two heading lines and changelog rows; OQ-10's entry is marked `[RESOLVED]` |
| X-19 is unchanged | `grep -c -E '^\| X-19 .*starts no drag'` on the plan | 1 |

**Cycle 8 pass 1.** This pass assumes that the fix round did not itself slow a keystroke, and does not test it: the 46 to 63 ms at `e97cc3b` and the 72 ms at `4dcbf7d` were never taken in one session, and OQ-10 says the cause of the difference is not established. X-21's "not a regression" is against production and holds either way. If it is false, a paired run of the two builds on one box shows `4dcbf7d` slower than `e97cc3b` by the gap the unpaired figures suggest, and the fix round's own changes are where it went. Nobody owns it before release: no criterion reads the browser figure, and AC-2.10's node limb passed at `4dcbf7d` in QA's suite run. A report of typing lag lands on handoff 612ecc22 (X-21).

Premises run in cycle 8 pass 1.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat b7260638 9fdeb4b6 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff; the same numstat over `9fdeb4b6~1..9fdeb4b6` | 65 added, 26 removed, 13 hunks, all read; revision 14's own commit is 57 added, 28 removed |
| The plan file equals `9fdeb4b6` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`; `git log -1 --format=%h` on the path | exit 0; `9fdeb4b6` |
| The website's tip | `git -C website rev-parse --short HEAD`; `branch --show-current` | `4dcbf7d` on `chain/020-slate-editor-rebuild` |
| The fix's paths | `git -C website diff --name-only e97cc3b 4dcbf7d` to a file; `grep -c ''`; `grep -v __tests__`; `grep -v -c -E` of AC-2.17's two paths | 10 paths; 5 outside `__tests__` (`index.tsx`, `utils/index.tsx`, `utils/onChange.ts`, `utils/onClick.ts`, `utils/withPasses.ts`); 0 outside the scope |
| AC-2.17 at the tip | `git -C website diff --quiet 48eb60a 4dcbf7d -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` | exit 0 |
| No storage call added, by a wider pattern than the plan's | the production diff of `e97cc3b..4dcbf7d` (tests excluded) to a file; `grep -c -i -E '^\+.*(storage\|indexeddb\|cookie\|idb)'` | 0 |
| The branch's shape | `git -C website rev-list --count 48eb60a..4dcbf7d`; the same with `--merges` | 21; 0 |
| Discord's Backspace and Delete after a click | `walk/d/oracle-ii-iii.json` | `ab` for each, then `azb`; "selection after click non-collapsed" |
| A picture drags on its own at the tip | `walk/e/E8-observed.json`, limb c | "walkA: no dragstart, text unchanged; this build: dragstart fired, text changed to ab c🙂" |
| X-19 still says otherwise | `grep -n -E '^\| X-19 '` on the plan | "In a real browser a picture on its own starts no drag (UAT-4, X-22)" |
| The Objective's list has no drag-start line | the Objective section filtered for `drag` and `drop` | one line, the drop's inserted text (AF-8); none on a picture starting a drag |
| The figure moves with load | rulings block 2026-11-28T03:34Z | UAT's pooled medians reproduce (72.05 and 72.0 ms); production re-run under load reads a 93.95 ms median over 5 runs |
| B-15 reads the settle | `grep -n` for B-15's row in the QA document, its head | "raises no React error #185 and leaves the editor's change handler settled" |
| Open questions | `grep -n 'OPEN QUESTION'` on the plan, lines marked resolved or closed left out | OQ-10 at its own entry and at the Value Statement's pointer; the two heading lines; the Status-Detail, changelog and batch mentions |

**Cycle 7 pass 1.** This pass assumes that QA's re-key of revision 13 writes B-14 with the arrow sequences beside the click, and does not test it: the re-key was not read before this pass's commit, and B-14 as read here still holds the click alone with `a🙂zb`. D-12's consequence cell names B-14, but the arrow row itself names no place where it is walked in a browser before release. If it is false, B-14 after the re-key holds the click alone, and the arrow row's first browser read is production after the deploy. QA owns it, at the re-key; UAT meets it at B-14's re-walk at the fix's SHA.

Closed at this pass's seam, after the commit `7f64be47`: QA's re-key (`d9a52874`, registered in the plan as R-36 at `28ec0155`) re-specifies B-14 with five walks, of which (iv) End, Left, Left, `y` and (v) Home, Right, Right, `w` are the arrow row's. The assumption held. The same re-key parks QAF-24 LOW, on the click row's Backspace and Delete having no Discord reading, which this pass's verdict noted and drew no finding on.

Premises run in cycle 7 pass 1.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat fe796902 223080f5 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff; the same over `223080f5~1..223080f5` | 34 added, 11 removed, 10 hunks, all read; revision 13's own commit is 27 added, 9 removed, 9 hunks, as the brief says |
| The plan file equals `223080f5` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`; `git log -1 --format=%h` on the path, at the start of the pass | exit 0; `223080f5`. At the write the path's tip was `28ec0155`, a later commit not read in this pass |
| His selection | the ledger block "2026-11-27T21:59Z — steering-020", read whole | two questions; answers "Agent: one press, like Discord (Recommended)" and "Agent: select it, like Discord (Recommended)". The click option's text: "typing replaces it and Backspace deletes it"; Delete is not in it |
| Discord's box | `arrow-oracle/README.md`, the Discord rows | End, Left, Left, `y` gives `ay🙂b`; Home, Right, `x`, Right, `w` gives `ax🙂wb`; a click on the picture then `v` gives `avb`. One run |
| The repeat | `arrow-oracle/repeat/README.md` | "NOT RUN": the helper had no browser tools |
| The arrow defect is visible on the mounted editor | the implementer's `probe-arrows-e97cc3b.txt` and its test text, four cases | one press from either side leaves the caret at `[0,1,0]` offset 0 and `z` gives `a🙂b`; two presses cross. The walk's hooks.gg rows read the same in a browser |
| No body line still places a click after the element | `grep -n -i -E 'caret placed inside\|P1-9\|click\|inside an emoji\|picture'` on the plan, written to a file, each of its 25 lines read | the old row's name survives only in changelog rows 11 and 13 and in D-10's cell, each as history or as the re-aim; the other-route row keeps P1-9 |
| Who is routed to M3 | the Reading Order's role table; the Owed re-verdicts row for revision 13 | devops alone reads M3; the row names the critic, QA, UAT and the architect |
| AC-2.17's path set | `grep -n 'AC-2.17'` on the plan, the criterion's head | the predicate excludes `src/components/SlateEditor` and `src/@types/slate.d.ts`; M3's paragraph names the first alone |
| Open questions | `grep -n 'OPEN QUESTION'` on the plan, lines marked resolved or closed left out, counted with `grep -v -c` | 2, both heading lines ("none open" and the resolved list) |
| The release target | the diff | no hunk touches `Target-Release` or the Header notes |

**Cycle 6 pass 2.** This pass assumes that the error at the tip and the error on production are one defect, and does not test it: both are minified, neither capture names the loop, and no development build was made. RK-1's new line ("it predates the rebuild, and it is not a class 019 lacked") rests on it. If it is false, the fix round's reproduction at `e97cc3b` names a loop in code that `48eb60a` does not have, and the rebuild has a member of its own beside production's. The implementer owns it, at the reproduction AC-2.4's new member requires; RK-1's outcome is written from that.

Pass 1's assumption is carried by the same reproduction.

Premises run in cycle 6 pass 2.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 0a8c9ce4 fe796902 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 38 added, 15 removed, 11 hunks; all read |
| The plan file equals `fe796902` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`; `git log -1 --format=%h` on the path | exit 0; `fe796902` |
| Production's runs | `grep -c -i '#185'` on each of `prod-1.log.txt` to `prod-6.log.txt` under `verification/020/steering/uat2-production-walk/` | 0, 0, 5, 2, 0, 0: 2 of 6 runs |
| The ten-run chance | `(2/3)^10` | 1.73% |
| His selection | rulings block 17:21Z, read whole | chosen: "Agent: add it to the fix round (Recommended)"; D-11 quotes the option text as the block gives it |
| QA's re-key of the new member | `git log -2` on `qa/020-slate-editor-rebuild-qa.md` | last commit `dacc399e`; no re-key on revision 12 yet |

**Cycle 6 pass 1.** This pass assumes that the React error UAT saw is raised on the editor's own path during a user's keystroke, and does not test it: no browser was driven and no development build was made. F-28's weight rests on it. UAT's capture cannot place the error ("raised in the build phase (type/Enter/Control+Home) of some row or at page close; the script does not time-stamp it"), and its stack is minified. If it is false, a development-build reproduction names a component outside `src/components/SlateEditor/**`, or shows the error only at page teardown, and the same walk on production raises it too. Whoever runs the reproduction owns it: the implementer in the fix round if he so rules, and otherwise nobody, which is F-28's point.

Closed from cycle 5: QA amended B-8 with the curly-quote limb before any Stage 1 (`dacc399e`), and its base reading on production read U+0027, so both of that cycle's assumptions held.

Premises run in cycle 6 pass 1.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 7942a664 0a8c9ce4 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 26 added, 12 removed, 9 hunks; all read |
| The plan file equals `0a8c9ce4` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`; `git log -1 --format=%h` on the path | exit 0; `0a8c9ce4` |
| The Value Statement's sentence is the chosen wording | the diff's hunk against rulings block 14:25Z's quotation and the ledger's Q3 option | the same three sentences; the plan adds "(D-9; UAT-3, X-21.)" |
| The browser figures | `keydownToPaintMs` in `walk/b/B1-local-observed.json` and `B1-prod-observed.json`, ten keys each | tip 45.9 to 63.1 ms; production 60 to 83 ms; no page error in either |
| The React error's runs and place | `walk/c/C3-run1-observed.json`, `C3-run2-observed.json`; the UAT document's B-7 row | run 1 of walk C: none. Run 2: one "Minified React error #185", stack through `e.onChange`, place not identified. The B-7 row counts 2 of 4 runs across walks B and C; walk B's capture was not opened |
| What he was asked | the ledger block "2026-11-27T16:31Z — steering-020", read whole (23 lines) | three questions: lost key, `find` re-run, speed claim. No mention of the React error or of the emoji drag |
| The fix round's brief leaves UAT-2 out | `grep -n -i -E 'UAT-2\|#185\|X-20' steering/020-brief-implementer-uat1.md` | one line: UAT-2 to UAT-4 are "not this round's work" |
| The cap's rule | `grep -o 'once a milestone.{0,900}'` on `steering.md` | "each further gap below HIGH, a gate's severity-floor finding excepted, goes to the plan's Planner batch as a stated limit without a round — and tells him at its next prompt" |
| QA's B-8 amendment | `git show --stat dacc399e` | subject: "B-8 amended with M3's curly-quote limb (D-8); production base reading U+0027 at 48eb60a, control fired" |

**Cycle 5 pass 2.** This pass assumes that QA makes the B-8 amendment the plan now gives it, the limb and its base reading, before devops Stage 1 step 8, and does not test it: the QA document's last commit is still `1e0bda66`, and no amendment exists yet. The plan starts it "once the critic approves revision 10", so this pass's seam sends QA the approval. If it is false, B-8's cell at Stage 1 step 8 holds the backtick limb alone and no base value, and the carrier handoff is written without the curly-quote read. QA owns it; devops meets it at step 8, where each carried row's instrument is shown working.

Premises run in cycle 5 pass 2.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 07fb1a01 7942a664 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 31 added, 17 removed, 9 hunks; all read |
| The plan file equals `7942a664` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`, with `git log 07fb1a01..HEAD` on the path listing `7942a664` alone | exit 0 |
| No body text still places B-8's amendment at Phase 3 | `grep -n 'Phase 3'` on the plan, written to a file and each line read | 6 lines: changelog row 9 (history), the stage set's quotation, AC-2.10's generator count, M3's housekeeping and `pnpm test:discord` lines, and Testing Strategy's commands. None places the limb |
| The devops section the limb names | `grep -n -i 'deploy evidence'` on `devops.md` | the heading "Deploy evidence — the platform's state, else the push" |
| The QA document is open | its header's `Status` line | `QA Complete`, a working token; last commit `1e0bda66` |
| The ruling the changelog row cites | `steering/020-rulings.md` block 13:18Z | his words: "this additional check is in the same class of checks that are already occurring" |

**Cycle 5 pass 1.** This pass assumes that on production hooks.gg today, in a real browser, a typed `’` (U+2019) reaches the JSON view as `'` (U+0027), and does not test it. The limb's base reading rests on it. The plan's evidence is P-6 and steering's refutation run (rulings block 13:12Z), both on the mounted editor under vitest through `editor.insertText`; that block states the limit itself: no browser `beforeinput` event was driven. If it is false, QA's base reading on production shows U+2019 before the release, and the post-deploy reading then cannot tell the rebuild from `48eb60a`. QA owns it, at the base reading D-8 gives it. It was not run here: this session has no browser instrument (a tool search for one returned none), and D-8 assigns the read to QA.

Premises run in cycle 5 pass 1. Website reads are `git` reads of `/usr/local/bin/hooks/website`, whose HEAD is `e97cc3b` on `chain/020-slate-editor-rebuild`.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat` on the plan over `2db817c6..3fcc40bc~1`, `3fcc40bc~1..3fcc40bc` and `3fcc40bc..07fb1a01`; `grep -c '^@@'` on the first two saved diffs | 27 added, 3 removed, 3 hunks; 45 added, 24 removed, 6 hunks; 2 added, 0 removed; all read |
| The plan file equals `07fb1a01` | `git diff --quiet HEAD -- planning/020-slate-editor-rebuild.md`, with `git log -1` on the path naming `07fb1a01` | exit 0 |
| Origin's `master` | `git -C website ls-remote origin refs/heads/master` | `48eb60a0…`, read 2026-11-27 |
| The branch's shape | `git -C website rev-list --count 48eb60a..e97cc3b`; the same with `--merges`; `merge-base --is-ancestor 48eb60a e97cc3b` | 13; 0; exit 0 |
| Nothing outside the scope moved (the mounts included) | AC-2.17's command at `e97cc3b`: `git -C website diff --quiet 48eb60a e97cc3b -- . ':(exclude)src/components/SlateEditor' ':(exclude)src/@types/slate.d.ts'` | exit 0 |
| `withNormalizeNode.ts` is gone | `git -C website cat-file -e e97cc3b:src/components/SlateEditor/utils/withNormalizeNode.ts`; `git -C website log --diff-filter=D 48eb60a..e97cc3b -- <that path>` | exit 128 at `e97cc3b` (exit 0 at `48eb60a`); deleted in `8de3c54` |
| The quote repair is gone with it | `git -C website grep -c -E '\\u201[89CDcd]\|[‘’“”]\|BAD_APOSTROPHE\|straighten'` over `src/components/SlateEditor` at each commit; the escaped forms over the rest of `src` at `e97cc3b`, tests left out | `48eb60a`: 9 lines in `withNormalizeNode.ts`, 2 in a test. `e97cc3b`: 2 test files, no production file. Outside the editor: no match (exit 1) |
| The line shape | `git -C website grep -n -E 'code\??:\|quotePrefix\|type:' e97cc3b -- src/@types/slate.d.ts`; `grep -c -E 'codeBlock\|empty'` on the same file | `type: 'div' \| 'blockQuote'`, `code: boolean`, `quotePrefix?: string`; no `codeBlock` or `empty` line |
| No storage API, by a wider pattern than the plan's | `git -C website grep -n -i -E 'storage\|indexeddb\|cookie\|idb' e97cc3b` over the editor, `DiscordContentEditor` and `dynamics/SlateEditor.tsx`, tests left out | 3 lines, all in `onCopy.ts`: a local `Map` named `storage` standing in for a data-transfer object. No storage API |
| The rollback | in a fresh clone under this session's scratchpad: `git checkout -b master-sim e97cc3b`; `git revert --no-edit 48eb60a..e97cc3b`; `git rev-list --count e97cc3b..HEAD`; `git rev-parse '48eb60a^{tree}' 'HEAD^{tree}'` | exit 0; 13; `f50f8aa4…` twice. The clone was removed after the run |
| B-8's prediction | the QA register's row B-8, read at `1e0bda66` | "Predicted the same under `48eb60a`", and "It never gates the release act", as the plan's backtick sentence says |
| Where Phase 3 sits | `grep -n 'Phase 3'` over `qa.md`, `devops.md` and `GLOSSARY.md`; `qa-phase-3.md` step 1; `devops.md` Stage 1 step 8 and Phase 2A step 3 | Phase 3 is "on the devops agent's request only", at Phase 2A step 3 of Stage 2. Stage 1 step 8 closes the QA document and creates the post-deploy rows' carrier handoff. Phase 3 step 1: "Do not reopen or amend any plan-level QA document" |
| Open questions | `grep -n 'OPEN QUESTION'` on the plan, each line read | every one is marked `[RESOLVED]` or `[CLOSED]`, or is a heading saying none is open |

**Cycle 4 pass 1.** This pass assumes that the prototype's `rebuild-clean-sel` form stands in faithfully for QA's NM-26 applied to the implementation, and does not test it: no implementation exists, and the prototype's `passes.ts.txt` was not read this pass. The limb's `a🙂` red-line rests on it. If it is false, NM-26 on the tip reads 2 or fewer pass operations a changed line on the `a🙂` fill and the four new members stay green under it. QA Phase 2 owns it, when it runs NM-26 on the tip.

Premises run in cycle 4 pass 1.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 058fac70 2db817c6 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 43 added, 10 removed, 7 hunks; all read |
| The plan file equals `2db817c6` | `git diff --quiet 2db817c6 -- planning/020-slate-editor-rebuild.md` | exit 0 |
| The limb's figures | an inline script printing `fill`, `member`, `passOps` and `ratio` from each row of `verification/020/analysis/an9/an9a-opcount-*.jsonl` | 24 rows. Folded form: 394, 394, 199, 199 on each of the three fills. `rebuild-clean-sel`: 591, 591, 298, 298 on `a🙂`; 197, 197, 100, 100 on plain and on empty |
| The cited rulings blocks exist | `grep -n '^## 2026-11-26T13:[34]' steering/020-rulings.md`; `git cat-file -e 744faef^{commit}` | blocks 13:33Z and 13:41Z; exit 0 |

**Cycle 3 pass 2.** This pass assumes that a `copy` or `cut` event dispatched in jsdom on the mounted editor, with a caret and a data-transfer object, reaches `Editable`'s own `onCopy` or `onCut` and its `ReactEditor.setFragmentData` call on that object, and does not test it: QA's run at `48eb60a` (`verification/020/qa/phase1/rev6/`) dispatched a `dragstart`, not a copy. AC-2.2's caret copy and cut member rests on it. If it is false, that member is green against the wrapper that writes on every return path. The implementer owns it, at the member's red run, which AC-2.2 requires ("Seen red against a wrapper that writes `text/plain` on every return path"); QA Phase 2 audits that run.

Premises run in cycle 3 pass 2.

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 517ac1f1 058fac70 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 50 added, 15 removed, 10 hunks; all read |
| The plan file equals `058fac70` | `git diff --quiet 058fac70 -- planning/020-slate-editor-rebuild.md` | exit 0 |
| The cited records exist | `git cat-file -e <sha>^{commit}` for `47f29fc`, `a16c67c0`, `cd1e6ce8`; `git ls-files verification/020/qa/phase1/rev6` | exit 0 each; three capture files |
| X-17's figures | pass 1's script over the refutation's run files (the table below) | 1.04 and 1.01 worst, base undo 9,202 ms at 4,097 empty lines |
| AC-2.6's rule for a kind with no row | `awk` from `- **AC-2.6` in the plan | "A member kind not in a row is outside the limb"; no row names a copy or cut with a caret |
| Open questions | `grep -n "OPEN QUESTION"`, lines marked resolved or closed left out, counted with `grep -vc` | 2, the same two heading lines as at revision 6 |
| A mounted cut is already driven at the base | `git ls-tree -r --name-only origin/master -- src/components/SlateEditor` | `utils/__tests__/onCopy.cut.test.tsx` |

**Cycle 3 pass 1.** This pass assumes that a browser replaces the system clipboard when a cancelled `copy` or `cut` event's data holds a `text/plain` item, an empty one included, and does not test it: no browser was driven, and the rule is the Clipboard API's write step as this critic recalls it, not read this pass. F-23's impact on a plain line rests on it. If it is false, Ctrl+C with a caret on a plain line leaves the clipboard unchanged on the stated wrapper form, and F-23's impact narrows to a caret on a quote line, where the written text is the non-empty `> `. QA Phase 1 owns it, at its re-key of revision 6, in the stage browser it used for Discord's box copy.

Premises run in cycle 3 pass 1. All website reads are at `origin/master` (`48eb60a`, equal to the tree's HEAD).

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat 3e03c7ea 517ac1f1 -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 73 added, 28 removed, 16 hunks; all read |
| The plan file equals `517ac1f1` | `git diff --quiet 517ac1f1 -- planning/020-slate-editor-rebuild.md` | exit 0 |
| The refutation's worst ratios, edit / undo / redo | a script of this pass over `an7-refutation/own/*.jsonl` (mean of the two prototype medians over mean of the two base medians), not the report's `summary.py` | `a🙂` 0.551 / 0.925 / 0.953; plain 0.625 / 1.035 / 1.044; empty 0.699 / 1.013 / 1.010, as the plan's rounded figures |
| No cell over 1.25; no fresh-load difference | the same script | 28 member-and-size rows, 0 cells over 1.25, 0 non-zero `freshDiffs` |
| AC-2.11's base figures by member | `awk 'NR>=10 && NR<=22' verification/020/analysis/an9/an9a-abba2-summary.txt`, the mean of each row's two base runs | undo 1,572, 529, 145, 392; redo 519, 1,561, 390, 142, each beside the member the plan names |
| The wrapper sees every caller | `grep -n setFragmentData node_modules/slate-dom/dist/index.js` | `DOMEditor.setFragmentData` returns `editor.setFragmentData(data, originEvent)` |
| The original's return paths | `awk` of `e.setFragmentData` in `slate-dom` 0.123.0 | returns with nothing written when `!selection`, and when the selection is collapsed off a void; otherwise writes the fragment, `text/html` and `text/plain` |
| Who calls it on a copy with a caret | `git show origin/master:…/utils/onCopy.ts`; `Editable` `onCopy` and `isEventHandled` in `slate-react` 0.123.0 | `onCopy.ts` prevents the default only when the dummy data holds a fragment; otherwise the prop returns `undefined` with the event unprevented, so `Editable` calls `event.preventDefault()` and `ReactEditor.setFragmentData(editor, event.clipboardData, 'copy')`. `onCut` is the same |
| What the stated form would write there | `node -e` on `slate` 0.123.0 `editor.getFragment()`; `git show origin/master:…/utils/flattenNodeText.ts` | a caret in a quote line gives a `blockQuote` with empty text, flattened to `> `; a caret in a plain line, and no selection, flatten to the empty string |
| AF-9's two prop failure modes | `Editable` `onDragStart` and `onDrop` in `slate-react` 0.123.0 | `isDraggingInternally` and the `'drag'` write sit behind `!isEventHandled(event, attributes.onDragStart)`; `onDrop` deletes the dragged range only under `isDraggingInternally` |
| X-18's carrier is open | `sed -n 1,7p handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md` | UUID `612ecc22`, Status Open |
| Open questions | `grep -n "OPEN QUESTION" planning/020-slate-editor-rebuild.md`, lines marked resolved or closed left out | two heading lines, "none open" and the resolved list |

**Cycle 2 pass 2.** This pass assumes that the correctness captures of the folded write form are as the analysis reports them (AN-9 point 8: the selection equal to `48eb60a`'s on 30 of 30 points, fresh-load lines after the edit, the undo and the redo, 0 operations from a forced `Editor.normalize`), and does not test it: `an9a-forms-rebuild-clean-sel-fold.jsonl` and `an9a-settled-rebuild-clean-sel-fold.jsonl` were not opened. If it is false, AC-2.4's settled limb or AC-2.2 is red on the fence members at the first M2 tip that uses the Design constraints' line write. QA Phase 1 owns it, at its re-key against those captures. Steering's refutation re-run covers the timings only.

Premises run in cycle 2 pass 2. All website reads are at `origin/master` (`48eb60a`).

| Premise | Command | Figure |
|---|---|---|
| The delta's size | `git diff --numstat b544dabc 3e03c7ea -- planning/020-slate-editor-rebuild.md`; `grep -c '^@@'` on the saved diff | 183 added, 97 removed, 29 hunks; all read |
| The plan file equals `3e03c7ea` | `git diff --quiet 3e03c7ea -- planning/020-slate-editor-rebuild.md` | exit 0 |
| The mounts render the editor when the engine is rejected | `git show origin/master:src/providers/MarkdownProvider.tsx`, `useValue` | `markdown` is set by `import('~/utils/markdown')`, independent of the engine's state, so only `pending` keeps the editor out |
| AN-9's folded-form figures | `grep -n "third backtick at the end of line 2" verification/020/analysis/an9/an9a-abba2-summary.txt` | edit 0.39 at 200 and 0.54 at 1,000, undo 0.99, redo 0.96, each `within`, as the plan and the analysis state |
| A settled-document criterion exists for the line write's "already normal" | `grep -n "Editor.normalize" planning/020-slate-editor-rebuild.md` | AC-2.4: after every member, a forced `Editor.normalize` over the whole document applies no operation |
| `insertData` tries the fragment first | `awk` of `e.insertData` in `node_modules/slate-dom/dist/index.js` (0.123.0 by its `package.json`) | `if (!e.insertFragmentData(data)) { e.insertTextData(data); }` |
| The copy helper the drag mirrors | `git show origin/master:src/components/SlateEditor/utils/onCopy.ts \| grep -n flattenNodeText` | `copy(flattenNodeText(parsed), …)` |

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

**At revision 15: none.** OQ-10 is marked resolved by D-14.

**At revision 14: one marked open, OQ-10** (the Value Statement's speed sentence; UAT-6; D-9's reopening class fired), and answered. His selection at 2026-11-28T03:36Z chose "Agent: same speed (Recommended)" (`steering/020-rulings.md`, block of that time, record `75c3d7fc`; ledger `steering/selection-ledger/2026-11-28.md`, block "2026-11-28T03:36Z — steering-020", read whole). So the selection this gate would owe, approve with it unresolved or have it answered first, is not put: he has answered it. The plan's text still marks it open until the planner's next pass.

**At revision 13: none.** The delta opens no question; D-12 and D-13 record his answers on the two it turned on.

**At revision 12: none.** His 17:21Z selection (D-11) answers the one F-28 raised.

**At revision 11: none marked open.** F-28 holds that one should be: UAT-2's disposition, which goes to him through steering.

**At revision 10: none.** The delta opens no question.

**At revision 9: none.** The delta opens no question, and D-8 records his answer on the one it raised.

**At revisions 6, 7 and 8: none.** No delta opens a question.

**At revision 5: none.** OQ-8 is marked closed (never put to him, under F-19) and OQ-9 resolved (AN-9 point 8). The paragraphs below are the record of earlier revisions.

**At revision 4.** Two open questions are not marked resolved or closed, both for him: OQ-8 (when lines settle after the engine loads, and the first undo after it) and OQ-9 (AN-7's fired stop on the four fence members over emoji lines). The plan states it is not approved for implementation while they are open, and this pass requests a revision, so the selection is not put. F-19 bears on whether OQ-8 is a question at all. OQ-3 to OQ-7 are resolved by the analysis. What follows is cycle 1's record.

The plan has five open questions not marked resolved or closed: OQ-3 (the colouring's run, AN-4), OQ-4 (undo, AN-1), OQ-5 (the
Slate version, AN-2), OQ-6 (select-all then Delete over a quote line, AN-6) and OQ-7 (the type-back leftover, AN-6). Each is
bound to an M1 step. The selection "approve for implementation with these unresolved, or have the planner address them first"
is not put to him now, because this pass does not approve implementation and the plan already takes the second course: M1
answers them before implementation approval. If any of the five is still open in the revision that folds M1, the selection is
put at that pass. No implementation approval is given over them by silence.

## Findings

Finding IDs are this critique's. Plan 019's critique findings F-63 to F-65, which the plan cites, are a different series.

### Cycle 7

F-30 LOW cycle 7 pass 1 RESOLVED — the Reading Order's code-reviewer row names M3's fix-round condition, the condition's path set is AC-2.17's with `src/@types/slate.d.ts`, and M3 records code review's read at `7345e2b` (R-41) and the planner's at `4dcbf7d`; verified in the delta at `9fdeb4b6`. The argument is in this document at `2570ba0`.

### Cycle 8

F-31 MEDIUM cycle 8 pass 1
- **Title**: OQ-10's proposed sentence states an absolute figure that the record shows moving with load.
- **State**: DECLINED, by the owner. His 03:36Z selection chose the proposed sentence, and the question told him "the ms
  figure moves with load" (ledger block "2026-11-28T03:36Z — steering-020"). The finding was written before that
  answer was known here. Its X-21 limb moves to F-32.
- **Location**: the plan at `9fdeb4b6`, OQ-10, "Proposed text"; X-21's first cell.
- **Description**: The proposed text says a 2,000-line description "takes about 72 ms from key to screen, the same as the
  released editor". Steering's check of UAT-6 (rulings block 2026-11-28T03:34Z, written a minute before the revision's
  commit) reproduced UAT's medians and then read production at a 93.95 ms median under higher load. Its reading is that
  "neither 72 ms nor the plan's 46-63 / 60-83 ms is a property of the code". So the paired half of the sentence is
  supported by 1 paired measurement, and the figure by none that holds across load. That is the fault UAT-6 found in the
  sentence being replaced. X-21's first cell still gives 46 to 63 ms against 60 to 83 ms as the limit's description.
- **Impact**: If he selects the proposed text, the Value Statement states a figure the next reading can contradict, and
  the sentence comes back to him a third time.
- **Recommendation**: The text offered to him makes the paired claim alone, or gives the figure as one reading with the
  box's load beside it. X-21's first cell takes the same form when his answer lands.

F-32 LOW cycle 8 pass 1
- **Title**: X-22's change is not carried to X-19 or to the Objective, and X-21's first cell keeps the superseded figures.
- **State**: OPEN. No round: it rides the pass that lands OQ-10's answer.
- **Location**: the plan at `9fdeb4b6`, the Exclusions rows X-19 and X-22; § Objective, the behaviour list.
- **Description**: X-22 now says a picture on its own drags at `4dcbf7d` and the emoji moves (UAT's `E8-observed.json`,
  limb c, read here). X-19 still says "In a real browser a picture on its own starts no drag (UAT-4, X-22), so the
  picture-drag member guards the wrapper's write on a dispatched `dragstart` only". The two rows contradict each other in
  1 clause. The Objective lists every behaviour change against `48eb60a` with its authority (F-13), and a picture that
  now starts a drag is such a change with no line.
- **Impact**: A reader of X-19 takes the picture drag as unreachable in a browser, where it is now a live path that
  X-19's member guards.
- **Recommendation**: X-19's clause is re-aimed at X-22's current text, and the Objective gains the line with its
  authority (a consequence of D-13's click selection, if that is what the implementer's record shows). X-21's first cell
  describes the limit by the paired reading its reason cell now gives, in place of 46 to 63 ms against 60 to 83 ms.

### Cycle 6

Resolved in revision 12, each verified in the delta at `fe796902`. The arguments are in this document at `371590e8`.

F-28 HIGH cycle 6 pass 1 RESOLVED — by his 17:21Z selection (D-11) UAT-2 joins the fix round: AC-2.4 gains the update-depth member (no React error #185 over 10 runs of the caret walk at the fix's SHA, with a reproduction that names the loop as its red), RK-1 records the member with production's 2 of 6, X-20 is withdrawn, and the value statement keeps "without an error".
F-29 LOW cycle 6 pass 1 RESOLVED — Decisions Register, constraints: "M2's cap" carries its date, reason, what voids it and an expiry (the plan's reading, marked so); D-9's reopening cell names UAT's B-3 probe.

### Cycle 5

Resolved in revision 10, each verified in the delta at `7942a664`. All three were on M3's limb "Post-deploy observable, the deploy moved". The arguments are in this document at `84f9b5f8`.

F-25 MEDIUM cycle 5 pass 1 RESOLVED — M3, the limb's "Registration and base reading": QA amends B-8 in its open Phase 2 register and takes the base reading in the same amendment, before devops Stage 1 step 8; the Resumption State, the Reading Order's rows and D-8's consequence cell are re-aimed.
F-26 MEDIUM cycle 5 pass 1 RESOLVED — M3, the limb's "Base reading shows U+2019" (the limb drops to a stated limit, the release not held) and "Post-deploy reading" (read only after devops's platform read; a `'` after it goes to steering as a block naming both readings).
F-27 LOW cycle 5 pass 1 RESOLVED — the limb's head cites D-8.

### Cycle 3

Resolved in revision 7, each verified in the delta at `058fac70`. The arguments are in this document at `bff5892b`.

F-23 MEDIUM cycle 3 pass 1 RESOLVED — M2 Design constraints, Fragments: the wrapper writes only where slate-dom's original wrote, the two no-write paths are named, and the copy sentence covers a copy and a cut with a caret; the edit class and AC-2.2 gain the caret copy and cut member, expected "no `setData` call", red against a wrapper that writes on every return path.
F-24 LOW cycle 3 pass 1 RESOLVED — the edit class's drag half cites QA Phase 1's jsdom run at `48eb60a` (record `a16c67c0`, capture `verification/020/qa/phase1/rev6/`) and the implementer's red run; X-18's measurement clause is dropped.

### Cycle 2

F-22 LOW cycle 2 pass 2 RESOLVED — X-18, an Exclusions row with its reason and handoff 612ecc22 as carrier, cited from the line write and RK-2; verified in the delta at `517ac1f1`. Its last clause is F-24. The argument is in this document at `f5ca8735`.

Resolved in revision 5, each verified in the delta at `3e03c7ea`. The arguments are in this document at `1d6c5802`.

F-19 HIGH cycle 2 pass 1 RESOLVED — M2 Design constraints, "Engine state", cites the two mounts and `startEngine`; the engine-rejected table and AC-2.19 bind the rejected state; OQ-8 is closed, AN-9 (b) and (c) withdrawn, the engine-ready member, its settle and the second "released defect" removed; the pending window is X-15. The withdrawal of this critique's F-5 premise stands (this critic's error).
F-20 LOW cycle 2 pass 1 RESOLVED — AC-2.6's undo row names its captured domain by path (AN-1's 28 cells, AN-9's 30 points), with the merge-undo member written by hand; the rest is X-16.
F-21 LOW cycle 2 pass 1 RESOLVED — OQ-7, X-7 and AC-2.16 mark the leftover conclusion an inference; AC-2.9's select-all cell marks the paste step the plan's expectation.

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
- **Stated limit, cycle 3 pass 2.** Revision 7 adds a member to the class, a copy and a cut with a caret and no selection.
  Fresh load and write hold for it (AC-2.2: the text is unchanged). The caret limb has no row for it. It applies no operation,
  so the caret is the one before it, and AC-2.6's rule puts a kind with no row outside the limb. QA keys no caret case for it;
  a user report of a moved caret after such a copy is a report against AC-2.6.
- **Stated limit, cycle 7 pass 1.** Revision 13 gives AC-2.6 a click row and an arrow row. Two kinds beside them have no
  row: an ArrowLeft or ArrowRight with a modifier (Shift extending a selection onto an emoji, a word move across one), and
  what follows a click on the picture other than a character, Backspace or Delete (Enter, a paste, an arrow). AC-2.6's rule
  puts a kind with no row outside the limb. QA keys no case for them, UAT's walk sees them as a user would, and a user
  report of a key lost after such a press is a report against AC-2.6.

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

4. **Moot at revision 5** (the ceiling is met with nothing relaxed, so the value statement's sentence stands). As put at cycle 2 pass 1: The value statement says an edit that changes other lines "is held to no slower than 019's released editor plus a quarter". If he accepts a measured figure above that for the four fence members, that sentence changes, and a changed value statement is put to him as its own text.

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
- **Cycle 2.** No helper was spawned in either pass. Nothing was built or run in the website tree; it was read at `origin/master` by `git`, and the installed `slate-dom` under `website/node_modules` was read with `awk`. At the close (`f5ca8735`) the record check failed on three items in other stages' documents, none in this one: two citations of `verification/020/steering/an7-stop-refutation.md`, which did not exist yet (`steering/020-rulings.md`, the architect's findings), and a `.gitignore` under `verification/020/steering/an7-refutation/ex/`. They were left for their authors.
- **Cycle 3 pass 1.** No helper was spawned. Nothing was built or written in the website tree; it was read at `origin/master` by `git`, the installed `slate`, `slate-dom` and `slate-react` under `website/node_modules` were read with `awk` and `grep`, and one `node -e` call ran `editor.getFragment()` in memory. The refutation's run files were re-summed by an inline script, not saved. Record check during the pass: PASS, 256 baselined; its one warning is the plan's "Engine state" line, unchanged by revision 6. Seen and not this document's: the refutation report says 11 counted runs and `an7-refutation/own/` holds 12 `.exit` files, all `exit=0`; no plan line carries the count.
- **Cycle 3 pass 2.** No helper was spawned and nothing was run in the website tree. While this pass was being written, `steering-020` sent word of rulings block 13:33Z (findings below HIGH on the drag and drop limb or AC-2.11 fold as stated limits with no gate round). This pass raises no finding, so the block moved nothing in it; the block's presence was read at the seam.
- **Cycle 8 pass 1.** No helper was spawned. Nothing was run in the website tree beyond `git` reads at `4dcbf7d`. Record check at the start of the pass: FAIL on 3 items, 256 baselined, none in this document.
- **Cycle 7 pass 1.** No helper was spawned and nothing was run in the website tree. The saved diffs are in this session's scratchpad and are removed at the seam. Record check at the start of the pass: FAIL on 2 links, 256 baselined; the one in this document was a backticked probe path in the Resumption State, removed with that section.
