# 020 M2 implementation and code review: extraction

Sources (line numbers refer to these):
- IMPL = /usr/local/bin/hooks/agent-output/implementation/closed/020-slate-editor-rebuild-m2-implementation.md (816 lines)
- CR = /usr/local/bin/hooks/agent-output/code-review/closed/020-slate-editor-rebuild-code-review.md (1182 lines)

Both files were read whole with Read. Counts below come from `grep -n -E '^\*\*CR-[0-9]+ (CRITICAL|HIGH|MEDIUM|LOW|INFO)'` over CR (12 hits, listed in section 3) unless a line cites otherwise.

## 1. IMPL header and changelog

Header (IMPL 1-8): ID 020, UUID 4b7e19c2, Status Released. Status-Detail: website master 4dcbf7d pushed 2026-11-28T04:16:44Z, Vercel dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d Ready. Handoff-At 8aa08a7 (line 7). Plan revision 8, milestone M2 (line 14); revisions 12 and 13 later (333, 480). Date field 2026-11-26 (line 24). Chain branch `chain/020-slate-editor-rebuild`, from 48eb60a.

Changelog rows (IMPL 30-39; no TZ stated in the table, CR is labelled UTC):

| Line | Timestamp | Agent | Gist |
|---|---|---|---|
| 30 | 2026-11-26T17:25 | implementer-hooks-020 | Opened; plan In Progress (R-25). Stamp gate refused typed stamp; replaced by `date -u` minute. |
| 31 | 11-26T18:55 | implementer | Checkpoint 3184bbb; TDD rows, two deviations; red evidence and sweep handed to a helper. |
| 32 | 11-27T00:50 | implementer | Sweep at 3184bbb read (named 28/31, generated 186/259, 76 survivors); tests added at e7034bc; suite 5,335. |
| 33 | 11-27T02:04 | implementer | Re-run 9/18 killed; AC-2.21 build; website 5bdb967, suite 5,357; Handoff-At set; to code review. |
| 34 | 11-27T03:07 | implementer | Resumed after /clear; Round 1 fix for CR-1..CR-6, test files only, 6d30cf3 and e75fb7c; 14/14 mutants killed; suite 5,368. Disclosed ad-hoc python write of Resumption State. |
| 35 | 11-27T23:09 | implementer | UAT fix round (fresh session on Opus): UAT-2 React #185 fixed at 1879fb1/dfaec3c/5b06c2e; Handoff-At 5b06c2e; two gate refusals. |
| 36 | 11-28T00:17 | implementer | Resumed after /clear; UAT-1 D-12/D-13 at 7345e2b; CR-9 fixed; CR-10 corrected; stamp refused; python-write disclosure. |
| 37 | 11-28T00:29 | implementer | CR-11 fix test-only at 8aa08a7; red on `toBe` in 4.4 s; foreign hunks left alone; Handoff-At 8aa08a7. |
| 38 | 11-28T03:50 | devops-hooks-020 | Closed at Stage 1, Committed for master 4dcbf7d. |
| 39 | 11-28T04:20 | devops-hooks-020 | Released; master 48eb60a -> 4dcbf7d at 04:16:44Z. |

## 2. Implementation facts

### Hand-off SHAs and timestamps
- Round-0 hand-off: 5bdb967, Handoff-At set in row at 11-27T02:04 (line 33). Earlier checkpoints 3184bbb (18:55 on 11-26), e7034bc (line 32).
- Round 1 fix: 6d30cf3 (13 paths, test files only, 0 production lines; line 296), then e75fb7c; Handoff-At moved to e75fb7c (line 34), row 11-27T03:07.
- UAT-2 limb: 1879fb1, dfaec3c, 5b06c2e; Handoff-At 5b06c2e (line 35), row 11-27T23:09.
- UAT-1 limbs: 7345e2b (one commit, 5b06c2e..7345e2b; line 482); row 11-28T00:17.
- CR-11: 8aa08a7 (test-only, +8 -5 in one file; line 606); row 11-28T00:29.
- Release: 4dcbf7d (QA's CR-12 fold; IMPL 6, CR 36). IMPL itself does not list the QA commits between 8aa08a7 and 4dcbf7d.

### Rounds of rework and triggers
1. After Round 1 REJECTED at 5bdb967 (CR-1..CR-7): trigger code review finding. Fix at 6d30cf3/e75fb7c (line 295).
2. Own discovery within that round: load failure shipped in 6d30cf3 (two mounted files "Invalid environment variables"; suite counters 5,270/5,270 but exit 1), fixed in e75fb7c (lines 696, 748-754).
3. Own discovery within that round: first key driver form (`key` without `which`) gave 14 failures in typed-text file, 5 in preview comparison (placeholder `-1` literals), 1 in drag test (line 692).
4. UAT-2 (React #185): trigger UAT finding. Fix 1879fb1; dfaec3c and 5b06c2e add tests. The case at 5b06c2e covers a dedupe-guard mutant that survived (lines 441-444).
5. UAT-1 click and arrow limbs (D-12, D-13): trigger UAT finding, re-aimed by owner selections and plan revision 13 (lines 343, 480). Held, then coded at 7345e2b.
6. CR-9 (dead `utils/onChange.ts`, from Round 2): code review finding, fixed by deleting the file in 7345e2b (lines 519-529).
7. CR-10 (neutrality claim "same texts in same order"): code review finding; record text corrected (line 36, 346-350).
8. CR-11 (Round 3): code review finding, test-only case at 8aa08a7 (lines 602-669).
9. CR-8 parked under M2's cap pending steering (msg `73ebc820`; lines 531-532).
10. Own discovery, not triggered by review: 3 sweep survivors with real gaps got tests at e7034bc (line 32; lines 246-255).

### TDD evidence
- Reds recorded as JSON captures with exit codes. Examples: builder line-shape 9/9 red at 48eb60a (line 208); UAT-2 settle test 4/4 red at e97cc3b, 4/4 green at fix (404); UAT-1 click and arrow 25 of 47 red at both 5b06c2e and e97cc3b, 47/47 green (512, 584-585).
- Rows marked "Test Written First? No": `withPasses` plugin row (209), `normalizeBackspace` (213), class contract (214). Their red cells are filled by a stub tree plus named mutants (238-240).
- Rows marked "Red owed" at first hand-off: AC-2.7 controls (217), AC-2.8 and history (218). The CR-3/CR-4 findings later cite these.
- Mutation checks: sweep at 3184bbb named 28/31 killed, generated 186/259, 76 survivors vs whole suite 24 killed 52 survived (232-236); re-run at e7034bc 9/18 killed (269); Round 1 tip 14/14 killed (307-310); UAT-2 named 4/6, generated 1/2, survivors 0/3 then 2/3 (431-444); UAT-1 named 9/11, generated 8/9, survivors 0/3 (547-553); CR-11 1/1 and 1/1 killed on assertion (636-637).
- Instrument finding: `mutant-gen.js` `if-false` operator writes `if (false && A || B)` which drops the first disjunct, not the branch (242-244).
- Self-diagnoses lodged by the implementer: NM-21 equivalence call was "the wrong question" (280-288); `6d30cf3` load failure from re-running edited files, not importers (748); "took a mutant's KILLED outcome as red without reading how it was killed" (801-803); walk's start state not read (806); first red's control could not fail (809).
- Class sweeps recorded per finding (lines 316-329, 410-415, 534-540, 622-637).

### Memory, OOM, tooling incidents
- 17:33:55Z on 11-26: kernel killed a 0.9 GB MainThread box-wide while the stage's whole-suite run was heaviest job (line 134). Run was capped at 6 GB with no worker limit and still wrote its report (exit 1, 237 files); 10 failures outside the editor read as load-skewed (load 75 on 18 cores, swap 4,086/4,095 MB; lines 134-139). That run not used as an offline-suite reading.
- Driver `run-vitest.sh` then waited for load under 18 and 256 MB free swap; correction at 18:2xZ: the wait was the implementer's misreading of steering. Probe `probe/typed` refused after 20 minutes (exit 75, no run) (lines 140-145).
- Round 1 fix runs under restated caps (swap full, 9 MB free at 02:54Z), one heavy job at a time, `--maxWorkers` set (147-151). None cut short.
- Build: `next build` exits 1 on env validation alone, 0 with `SKIP_ENV_VALIDATION=1` (684).
- Infrastructure: dev servers as capped user units (MemoryMax=3G), stopped after walks (472-476, 598-600).

### Model tier
- Only note: UAT fix round was "a fresh session on Opus" (line 35). The string "V-123" and "high" effort do not appear in IMPL or CR (grep for `V-123|opus|sonnet` over both returned only line 35 of IMPL).

### Lines changed (as stated)
- Round 1 fix: 13 paths, 0 production lines (296); later stated 14 paths under `__tests__/` (701).
- UAT-2: `index.tsx` +13 -3 and two test files (463).
- UAT-1 unit: `onClick.ts` +17, `withPasses.ts` +4 -1, `index.tsx` +4 -4, `utils/index.tsx` +1 -1, `onChange.ts` -40, three test files (591).
- CR-11: one test file +8 -5 (606).
- Original M2 numstat table references `git diff --numstat 48eb60a e7034bc` (155) without totals; CR says 55 paths in `48eb60a..5bdb967` (CR 54).

### By-hand browser checks (headless Chromium, dev build)
- UAT-2 reproduction: 8/8 base runs raised update-depth warnings, 0 in 6/6 at the fix (373-379). Times/tokens not stated.
- UAT-1 walk: 30/30 at the fix, 15/30 at 5b06c2e (571-574); first fix run 29/30 from a failed clear, script changed to repeat clear (576-578).
- Not production build; stated as a limit (774-777, 804-805). No wall-clock durations or token counts are stated for any of these.

### Suite counts by hand-off
5,335 (e7034bc) -> 5,357 (5bdb967) -> 5,368 (e75fb7c) -> 5,559 (1879fb1) -> 5,560 (5b06c2e) -> 5,607 (7345e2b) -> 5,608 (8aa08a7), each exit 0 (lines 675-697, 458-459, 586, 650).

## 3. Code review facts

### Header and changelog (CR 1-38)
Header: ID 020, UUID 4b7e19c2, Reviewed-At 4dcbf7d (line 5), Status Released, Round 3, Verdict APPROVED (8-9). Reviewer code-reviewer-hooks-020. Implementation Reference record 805bb498, Handoff-At 5bdb967 (15-16).

| Line | Timestamp (UTC) | Agent | Gist |
|---|---|---|---|
| 24 | 11-27T02:18 | steering-020 | Round 1 opened at 5bdb967 (impl at `805bb498`). |
| 25 | 11-27T02:32 | reviewer | Round 1 REJECTED at 5bdb967: CR-1 and CR-4 MEDIUM; CR-2,3,5,6 LOW; CR-7 INFO. secret-file-gate refusal disclosed. |
| 26 | 11-27T03:27 | implementer | Round 1 fix sub-entry APPROVED at e75fb7c; 0 production lines; 6/6 probes killed; stamp-gate refusal disclosed. |
| 27 | 11-27T03:45 | qa | QA test-only 97ac1b1; no finding; QA document did not yet name SHA. |
| 28 | 11-27T03:55 | qa | QA test-only 464335b; 10/10 fixture cells match; no finding. |
| 29 | 11-27T04:03 | qa | QA test-only d6593c8; 84/84 match; no finding. |
| 30 | 11-27T09:08 | qa | QA test-only 5a440e4; one table row; no finding. |
| 31 | 11-27T23:14 | implementer | Round 2 APPROVED_WITH_COMMENTS at 5b06c2e; CR-8, CR-9, CR-10 LOW; record-write-gate refusal disclosed. |
| 32 | 11-28T00:20 | implementer, steering | Round 3 REJECTED at 7345e2b; CR-11 MEDIUM; M3 condition holds. |
| 33 | 11-27T11:31 | qa | QA test-only e97cc3b (bb20d5a, e97cc3b); no finding. Out of chronological order in the table (placed after the 11-28T00:20 row). |
| 34 | 11-28T00:36 | implementer | CR-11 sub-entry APPROVED at 8aa08a7; python heredoc write disclosed; follow-up `sed` refused by record-write-gate. |
| 35 | 11-28T02:15 | qa | QA test-only ad0d18e, c993b19; CR-12 LOW (third copy of attach sequence); non-blocking. |
| 36 | 11-28T02:37 | qa | CR-12 folded at 4dcbf7d; tests alone; CR-12 closed. |
| 37 | 11-28T03:50 | devops | Closed at Stage 1; mentions changelog-order and link failures stay with INBOX entry (uat-hooks-020). |
| 38 | 11-28T04:20 | devops | Released. |

### Rounds, SHAs, verdicts, counts
Grep result (line numbers of finding headings): CR-1 184 MEDIUM, CR-4 238 MEDIUM, CR-2 273 LOW, CR-3 297 LOW, CR-5 319 LOW, CR-6 343 LOW, CR-7 356 INFO, CR-8 648 LOW, CR-9 675 LOW, CR-10 691 LOW, CR-11 820 MEDIUM, CR-12 1029 LOW. Critical and High sections read "None" (176-180). Total 12 findings.

| Round | Reviewed-At | Verdict | Findings | Timestamp |
|---|---|---|---|---|
| 1 | 5bdb967 (M2) | REJECTED (1092) | 2 MEDIUM, 4 LOW, 1 INFO (7) | 02:32 on 11-27 (opened 02:18) |
| 1 fix sub-entry | e75fb7c | APPROVED (1086) | none new (432) | 03:27 |
| 1 QA sub-entries | 97ac1b1, 464335b, d6593c8, 5a440e4, e97cc3b | no finding each (460, 491, 530, 552, 577) | 0 | 03:45 to 09:08 (row 33 stamped 11:31) |
| 2 | 5b06c2e (UAT-2) | APPROVED_WITH_COMMENTS (712) | 3 LOW | 23:14 on 11-27 |
| 3 | 7345e2b (UAT-1) | REJECTED (856) | 1 MEDIUM | 00:20 on 11-28 |
| 3 sub-entry CR-11 | 8aa08a7 | APPROVED (968) | none new | 00:36 |
| 3 QA sub-entries | c993b19, 4dcbf7d | tests alone; no verdict word | 1 LOW (CR-12), then closed | 02:15, 02:37 |

Header Verdict APPROVED at 4dcbf7d (lines 5, 7).

### Recurring finding classes (own words, ids)
A. A claim of behaviour preserved or covered that no failing test could back (CR-1 handler wiring unreached, survived 5,357/5,357; CR-2 red under a mutant that cannot redden it; CR-3 no recorded red; CR-11 guard whose only red was a process exit). This is the dominant class: four of seven blocking or MEDIUM-or-lower TDD findings. CR-10 (neutrality stated from mechanism, refuted by differential) is the same pattern applied to prose.
B. A test expected value or filter not independent of the code under test (CR-4 controls compare sources not ranges; CR-5 exclusion computed by production code).
C. Duplicated test helper past the third copy (CR-6 Backspace stub, 7 files; CR-12 attach sequence, 3 files). Recurs across Round 1 and Round 3 QA sub-entry.
D. Dead or no-op production state or logic (CR-8 `descendants` written per change, read only at mount; CR-9 `onChange.ts` selection branch unreachable; CR-7 extra flush). All in code the implementer added or left.

### Late catch versus new code (per round)
- Round 1 (CR-1..CR-7): all findings in code first read this round (M2 whole). Not a late catch. Round 1 was the first review of 5bdb967 (CR 46-57).
- Round 1 fix sub-entry: no new finding.
- Round 2 (CR-8..CR-10): CR-8 is in the Round 2 diff (`index.tsx` fix); CR-9 is pre-existing code at 48eb60a (CR 683-684) that Round 1 had read (`onChange.ts` listed among files read, CR 57), so CR-9 is a late catch of reviewed code; CR-10 is a claim in the new record text, new. CR-8 is new code.
- Round 3 (CR-11): in `onClick.ts`, new code in the round's diff. New.
- CR-12: in QA's new test commit c993b19 (ad0d18e). New.

### Withdrawn or wrong
- No CR finding was withdrawn. Corrections: CR claims "3 outside" count was wrong, from rtk filter, superseded by file count 14/0 (CR 390-391). CR changelog link to QA's `probe.json` corrected (line 32). Reconcile note on stage start for 97ac1b1 (441-443). CR-10 itself corrects IMPL's wording. `:302:<:2` has no site at 5bdb967 (380-381, a correction of implementer's survivor list).
- Implementer-side: IMPL wrongly called NM-21 flag-removal an equivalence (280-288); `afterHistory` described as no-driven-effect defence.

## 4. Process facts lodged

Controls and gates:
- IMPL 30, 36: stamp gate refused typed stamp; replaced by `date -u` (twice, 11-26T17:25 and 11-28T00:17).
- CR 26: stamp-gate-hook refused typed stamp ahead of clock; replaced.
- IMPL 419-422, CR 61-65: secret-file-gate-hook refused a relative-path command naming `preview-image-generator/.github/workflows/prod.yml`; each re-issued as literal absolute path (satisfaction of owner ruling 11-27T11:48Z, IMPL 421). CR 65: reported to owner via steering.
- IMPL 423-424: record-write-gate-hook refused a python in-place write of plan Status; re-issued with Edit and `plan-row-commit.js` (f0ff33ec).
- CR 31, 602-605: record-write-gate-hook read unexpanded `$S/impl.md` as an agent-output path; re-issued with literal scratchpad path.
- CR 34: reviewer wrote header, changelog and Resumption State by python3 heredoc; no hook stopped it; a follow-up `sed` fix was refused by record-write-gate; re-issued with Edit tool; read back in diff.
- IMPL 34, 36: implementer ad-hoc python writes (Resumption State; Handoff-At, Milestones Completed, Next Steps) against the rule; anchors asserted unique and diffs read back.

Errors and near-misses:
- 6d30cf3 shipped with two mounted files failing to load; counters green, exit 1 (IMPL 696, 748-754).
- Ad-hoc misreading of steering's cap rule produced a 20-minute wait and a refused probe (IMPL 143-145).
- Walk script first run at fix read 29/30 from an uncleared box; fixed (IMPL 576-578).
- IMPL's M2 test-execution table lost its heading and header; restored (line 36).
- First `git grep` form missed `src/components/SlateEditor/__tests__/` without `:(glob)` (IMPL 325).
- CR 1081-1082: record commit `11a0bde5` landed without the CR-12 fold section because its edit had failed to apply; added in next commit.
- CR 27, 35, 1079: QA documents did not name the website SHA at read time (97ac1b1, c993b19, 4dcbf7d); results bound to the SHA, QA's document owed.
- CR 37: devops notes changelog-order and link failures remain with an INBOX entry; CR row 33 out of order.
- Foreign hunks: 00:26Z during CR-11 round, two test files modified by another session (qa-hooks-020's work in progress); left untouched, kept out of runs (IMPL 665-669; CR 986, 992-995).
- Waits and idles: none stated beyond the 20-minute driver wait and the `/clear` resumptions (IMPL 34, 36; CR 899 for the reviewer).
- Commits not made: none lodged. CR-8 parked, not fixed (IMPL 531, CR 789).

## 5. Time from implementation start to final code-review approval

Start: IMPL changelog row 30, 2026-11-26T17:25.
- To Round 3 sub-entry APPROVED at 8aa08a7 (CR row 34, 2026-11-28T00:36): 31 h 11 min (computed by subtraction).
- To the last review entry that closes a finding, the CR-12 fold at 4dcbf7d (CR row 36, 2026-11-28T02:37): 33 h 12 min.
- Header Verdict APPROVED at Reviewed-At 4dcbf7d. The reviewer's last explicit verdict word is the 00:36 APPROVED; the 02:37 row records "tests alone" and CR-12 closed with no verdict word.
- Includes the 11-27 overnight gap between Round 1 (done by 09:08) and the UAT fix round (row at 23:09 and Round 2 at 23:14); the stated time in the UAT hold is not broken down in either file.
- Round 1 sub-cycle: opened 02:18, REJECTED 02:32, fix approved 03:27: 69 minutes from open to fix approval.

## 6. Judgement

- Recurring classes: (A) claimed evidence that could not fail (CR-1, CR-2, CR-3, CR-11, and CR-10 in prose); (B) oracle not independent of the code under test (CR-4, CR-5); (C) helper copied past its third copy (CR-6, CR-12); (D) dead state left behind (CR-7, CR-8, CR-9).
- Late versus new, as above: only CR-9 was in code an earlier round had read; all other findings were in code or text first seen in that round.
