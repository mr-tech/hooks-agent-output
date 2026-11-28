# Extraction: qa/closed/020-slate-editor-rebuild-qa.md (1308 lines, 182,473 bytes; `wc -lc`)
Line numbers refer to that file. No token/cost figures appear anywhere in it (grep -c -i 'token|cost $|OOM|memory' = 4 hits, all unrelated: "ID token", "cost only"). No OOM/memory-cap incident text (grep OOM|out of memory|MemoryMax|rtk: 0 relevant hits).

## 1. Header and changelog
Header (1-9): ID 020, Origin 020, UUID 4b7e19c2, Status Released, Phase 2, Verified-At 4dcbf7d (repos=website; M2 + UAT fix round e97cc3b..4dcbf7d; production byte-identical to 8aa08a7; plan rev 13). Status-Detail (7): released to website master at 4dcbf7d, pushed 2026-11-28T04:16:44Z, Vercel dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d Ready; B-8 post-deploy carried by handoff; Phase 3 is a separate file qa/closed/website-4dcbf7d-release-tip-qa.md (NOT in this file; "Phase 3" has no section here).
Plan ref (13): rev 13 (223080f5), re-keyed 2026-11-27T22:04; rev 12 re-keyed 17:28. Captures: verification/020/qa/phase1/.

Changelog (lines 21-42), one line each:
- L21 11-26T02:40 steering-020: Phase 1 on rev 1; baselines at 48eb60a, census, SE register, B-1..B-9, QAF-1..8 to planner.
- L22 11-26T03:10 planner rev2: re-key; QAF-1..8 folded; QAF-9..12 new; NM-17..20; B-8 instrument -> page-error event; B-10..12.
- L23 11-26T03:15 planner rev3: QAF-9..12 folded; QAF-13 LOW; NM-21.
- L24 11-26T06:18 planner rev4 (M1 fold): QAF-13/NM-21 folded; Axiom B for M1 defects; QAF-14 LOW; B-13 added.
- L25 11-26T10:16 planner rev5: QAF-14 folded; NM-11/18 retired, NM-22..27; Discord box copy read 10:13Z; QAF-15 MED, QAF-16 LOW.
- L26 11-26T13:29 planner rev6: QAF-15/16 closed; jsdom drag probe run at 48eb60a; NM-28; QAF-17/18 LOW.
- L27 11-26T13:35 planner rev7: QAF-17/18 closed; caret probe run; NM-29; QAF-19 MED stated limit (steering 13:33Z).
- L28 11-26T13:43 planner rev8: AC-2.11 ops-per-changed-line re-derived; own error corrected; NM-30; no finding.
- L29 11-27T03:30 code-reviewer (APPROVED e75fb7c): Phase 2 opened; TDD gate passes; Testing In Progress.
- L30 11-27T03:47 qa: suites at e75fb7c exit 0; X-19 members committed 97ac1b1; sweep running.
- L31 11-27T03:54 qa: AC-2.19 accepted; QAF-20 MED closed by 464335b; 113/113, red under 3 mutants.
- L32 11-27T04:02 qa: QAF-21 MED closed by d6593c8; 84 members; 191/191; 168/170 red under 4 mutants.
- L33 11-27T09:07 qa: Stage A 19/22 killed; NM-15 closed 5a440e4; B-14 minted; Stage B 214/255; C running.
- L34 11-27T11:30 qa: Stage C 2/41, D 0/39; 236 and 158 closed (bb20d5a, e97cc3b); 36 survivors dispositioned; benches started.
- L35 11-27T13:02 qa: timed limbs hold (ceiling 1.056, growth <=17.7, undo/redo 1.11, AC-2.10 6.72 ms); 5,557/5,557; QA Complete e97cc3b.
- L36 11-27T14:10 planner rev10: B-8 curly-quote limb; base read on production 14:08:39Z U+0027; waited from 13:23Z for UAT idle notice.
- L37 11-27T17:28 planner rev12: re-key AC-2.4 update-depth member; B-15 minted; B-3/B-13 closed as X-21/X-22; QAF-22/23 LOW.
- L38 11-27T22:04 planner rev13: re-key AC-2.6 click/arrow rows; oracle read; B-14 re-specified; QAF-24 LOW.
- L39 11-27T23:18 code-reviewer Round 2 (5b06c2e): Phase 2 refresh opened; M2 verdict at e97cc3b expired; TDD gate passed.
- L40 11-28T02:39 code-reviewer Reviewed-At 4dcbf7d: PASS 4dcbf7d; 5,609/5,609; QAF-25 MED closed; B-15 executed PASS 0/20 vs 8/20; one gate stop.
- L41 11-28T03:50 devops Stage 1: closed, Committed for master at 4dcbf7d; B-8 post-deploy handoff.
- L42 11-28T04:20 devops Phase 2D: Released, master 48eb60a -> 4dcbf7d at 04:16:44Z.

## 2. Phases
Findings total: 25 QAF (grep '^QAF-N (LOW|MEDIUM|HIGH)' gives 24 lines at line start + QAF-25 as bold line 1234 = 25). By severity (read from headings): MEDIUM 11 (QAF-1,2,3,8,10,12,15,19,20,21,25); LOW 14 (4,5,6,7,9,11,13,14,16,17,18,22,23,24); HIGH 0.
Sent back: Phase 1 QAF-1..8 to planner as one batch (L1294, 1062-1120); QAF-9..12 to planner (rev2, 387-399); 13 (429), 14 (475), 15/16 (530-534), 17/18 (575-590), 19 (627, stated limit, no revision), 22/23 (708-719, planner's to fold, do not hold red), 24 (805, B-14 carries). Phase 2 findings QAF-20, 21, 25 were closed by QA's own test-only commits and sent to code review (not to implementation). QAF-19 was run at Phase 2 as X-19 and closed by commit 97ac1b1.

Phase 1 (re-keys; Verified-At SHA = base 48eb60a for runs; plan revs 1..8, then 12, 13): passes: rev1 (02:40Z 11-26), rev2 (03:10), rev3 (03:15), rev4 (06:18), rev5 (10:16), rev6 (13:29), rev7 (13:35), rev8 (13:43), rev12 (11-27 17:28), rev13 (22:04). Verdict: none; Status Awaiting Implementation (L21). Section line refs: 69, 353, 403, 432, 482, 536, 592, 634, 652, 741.
Phase 2 pass 1 (L826-1046): M2 at e75fb7c, tree moved 97ac1b1 -> 464335b -> d6593c8 -> 5a440e4 -> bb20d5a -> e97cc3b. Verdict QA Complete at e97cc3b, plan rev 8, 2026-11-27T13:02 (L35, 1024). Six test-only QA commits.
Phase 2 pass 2 (L1139-1290): UAT fix round e97cc3b..4dcbf7d, plan rev 13; opened 11-27T23:18, written 11-28T02:39; PASS at 4dcbf7d, QA Complete. Trees tested 5b06c2e, c993b19, 4dcbf7d.
Phase 3: not in this file (Status-Detail names qa/closed/website-4dcbf7d-release-tip-qa.md). No Phase 3 timestamps here.

## 3. Hand-run activity (per item: what / when / how long / runner / repeated in another pass?)
Fact: the record shows no agent-driven step-by-step browser walks by QA other than the items below. All register walks B-1..B-7, B-10..B-14 are UAT's (L1029). No cost/tokens recorded for any item.

3a. Baseline suite re-runs at 48eb60a in a git-archive export with own pnpm install, systemd-run --user --scope caps, unshare -rn (L52-67): offline suite, tsc both programs, eslint, pnpm test:discord, census probe, 019 paste differential (15,966 pastes). 11-26 ~02:39Z. Duration not recorded. Scripted: yes (vitest/tsc/eslint commands; probe files in verification/020/qa/phase1/). Repeated: same release commands re-run in Phase 2 pass 1 at e75fb7c/e97cc3b (L859-868, 1015) and pass 2 at 5b06c2e, c993b19, 4dcbf7d (L1168-1174, driver run-suites.sh, verification/020/qa/phase2/fix-uat2/suites/). Repetition: yes, 3 times plus re-keys; already scripted by a driver, but the driver was a per-pass helper.
3b. Test-account browser instrument checks on production hooks.gg (L241-245, 373): planted console.error captured 02:38Z; planted setTimeout throw captured 03:08Z; browser closed, caches emptied, lock read. Tool mcp__playwright__*. Short. Repeated: B-8 row says liveness control repeats at the release read (L346); also the curly-quote base read 3d. Repetition: yes (same planted-error control per use).
3c. Discord box copy read, test browser on test guild, 10:13Z 11-26 (L514; capture verification/020/qa/phase1/rev5/discord-box-copy-types.md). One-off; text/plain only.
3d. jsdom drag probe (rev6, L546-551, verification/020/qa/phase1/rev6/) and caret copy/cut probe (rev7, L602-609, rev7/): run at 48eb60a export under unshare -rn in a capped scope; probe source saved as .txt. Not later part of suite as such; X-19 members later added (97ac1b1).
3e. B-8 curly-quote base reading on production, 2026-11-27T14:08:39Z (L36, 346): typed it’s, read JSON view by code point, control U+2019 in CodeMirror. Waited from 13:23Z to ~14:08Z for UAT's idle notice because UAT's walk held the browser profile. Manual browser read; capture verification/020/qa/phase2/b8-curly-quote-base/README.md. B-8 also has a post-deploy read open (carried by handoff, reader "armed"). Repetition: same B-8 steps are planned for base and post-deploy; fallback named is a browser-walker run of same steps. Signal: yes, repeated across two reads.
3f. Mutation work (agent-run, scripted via ~/.claude/tools/mutant-gen.js and mutation-run.py, L247; runner verification/020/qa/phase2/sweep/run-sweep.sh; driver sweep/run-named/ etc.): at 97ac1b1 Stage A 03:47Z-05:20Z (19/22); Stage B 05:20Z-08:31Z (214/255); Stage C 2/41; Stage D 0/39 at 5a440e4. Per-commit hand-driven red/green mutant runs with python drivers (x19-run.py.txt, history-run.py.txt, controls-run.py.txt, caret runs). Pass 2: mutant-gen ranges, hand mutants Q-1..Q-7 (make-qa-mutants.py), R-1..R-4 (make-r3-mutants.py): 4/9, 0/5, 11/15, 0/4, Q-5/Q-7 re-run (L1204-1210). Repetition: yes, sweep done in both Phase 2 passes plus per-commit mini mutation runs (6 + 3 commits); scripted by a runner, but per-pass drivers rewritten each time. Stage B had two kills at the 1,200 s cap read by hand; one mutant killed by timeout 1,200 s exit -9 (L1228).
3g. Timed benches (11:30Z-13:3xZ 11-27, verification/020/qa/phase2/bench/, bench-run.py.txt, ABBA base/tip/tip/base, one run at a time, capped scope, unshare -rn): scripted via bench-run.py.txt and vitest bench. Base re-read on bench's own probe as a modified copy fence-bench-base.bench.ts.txt. NM-27a/b on bench. Only in pass 1. Not repeated in pass 2.
3h. B-15 ten-run browser read, executed by QA in pass 2 (L1244-1265, verification/020/qa/phase2/fix-uat2/b15/): scripted runner b15-walk.js (runs UAT's gt-caret-walk.js sha256 51f7a110…, path verification/020/uat/walk/b/scripts/gt-caret-walk.js), run-b15.sh, rebuild-public-env.sh, clear-probe.js; headless Chromium, production builds (next build + next start) from git-archive exports, loopback-only namespace; base e97cc3b and fix alternate. First read 00:23Z-00:43Z (fix 5b06c2e, 10+10 runs); second read 02:13Z-02:32Z (fix c993b19, 10+10 runs); totals 40 runs, plants fired 40/40. Results: base 8/20 #185, fix 0/20. Repeated twice in this chain (once per fix tree) and the walk was already run by UAT (C3 runs) and steering (uat2-production-walk prod-1..6.log.txt). Already scripted; the signal is the same scripted walk run in 3 stages (steering, UAT, QA).
3i. Rev12 re-key hand checks: grep -c 'error #185' over prod-1..6 logs (0,0,5,2,0,0); sha256 compare of three gt-caret-walk.js copies (L660-667).
3j. Environment rebuilds: each run in a fresh git-archive export with own pnpm install (L52-54, 861). Local stack (agent-output/tools/uat-local-stack.sh up) probed 02:37Z (L236-240): QA did not stand it up; UAT's. No local DB/container built by QA in this file.
3k. Owner checks: none in this file. B-9 (owner optional step) withdrawn at minting (L350); no question put to owner (L1295 "Nothing here needs the owner").
3l. pnpm test:discord runs: baseline 48eb60a (41/41, 02:39Z, no drift); e75fb7c; pass 2 at 5b06c2e, c993b19, 4dcbf7d (41/41 each). Duration not recorded. Required at each gate; repeated 5 times in this file alone, scripted command.
Judgement (repetition signal): (1) the planted-error liveness control in the test browser (3b, B-8 twice, B-15 per run) repeats and is scripted only inside b15-walk.js; (2) the suites driver (3a/3l) repeats per tree - a standing script exists in the per-round driver run-suites.sh but is per-pass; (3) mutation sweep repeats per pass (3f); (4) B-15 walk repeats (3h) but already on a pinned script; (5) B-8 base/post-deploy read (3e) is manual with a named fallback, not scripted, and repeats; (6) probes 3d are one-off per criterion. No pinned browser runner under tools/ is named; runner paths named are under verification/020/ (above).

## 4. Memory, contention, tooling, stalls
- Capped scopes used (systemd-run --user --scope, sized from free -m, one heavy job at a time, verification/020/qa/phase2/suites/box.txt) (L53, 861). No OOM or kill incident recorded.
- Stage B: two mutants hit the 1,200 s cap (168:&&, 169:&&), count unknown, saved output read before crediting (L964); withPasses.ts:314:not killed by timeout exit -9 (L1228).
- Load on box during benches 1.6-5.3 (L1004); one-minute load 2.6-4.2 at AC-2.10 limb (L994).
- Base typecheck exits 2 in a bare export (next-env.d.ts gitignored) (L60, 1103-1106); recurred pass 2: driver ran typecheck before next build at 5b06c2e, exit 2, driver reordered (L1180).
- lint script `pnpm lint` runs --fix, not usable as instrument; eslint run without --fix with JSON read (L61, 1108-1112).
- Browser profile contention: QA read of B-8 waited from 13:23Z while UAT's walk held the browser profile (L36).
- No rtk filter defect mentioned in the file.

## 5. Process facts lodged
- Own error corrected: QAF-17 note claiming NM-26 reddens on plain/empty fills was wrong, corrected 13:43 11-26 (L28, 583, 643).
- Own slip disclosed: ad0d18e imported SlateEditor before env mock; file failed in clean export; caught by overlay run at 5b06c2e; fixed c993b19; no verdict read ad0d18e (L1242).
- Own wording corrected: rev13 re-key said every click/arrow member seen red at e97cc3b; true only by mutation for Backspace/Delete limbs (L1166).
- Own CR-12 LOW: third copy of attach sequence lifted at 4dcbf7d (L1195).
- Code review blind spot on 464335b answered (L951). QAF-1 count corrected 246 -> 81 (L125).
- Gate satisfaction (disclosed, L1276-1278): built-in destructive-command check (removal-check-gate-hook) stopped a probe cleanup rm using shell variables; reissued with literal full path; heredoc had not run, so file written via Write tool.
- Deviation accepted: AC-2.19 instrument (startEngine mocked, state pending not rejected) accepted on a re-derived premise via git grep (L887-898).
- Dropped row: node caret-in-void row failed at tip and at 48eb60a; not committed; minted B-14 (L961).
- Steering sent no Phase 2 brief (L828); no brief for the fix round (L1149). Steering ruling 13:33Z (QAF-19 stated limit) and block 22:14Z (B-15 QA's read).
- First sweep mutant for QAF-21 widened after leaving 36 cases green; first result kept in record (L947).
- B-9 withdrawn at minting (L350). B-3, B-13 closed as stated limits X-21, X-22.
- No idles recorded except the wait on UAT's idle notice (L36). No control blocks other than the one gate above.

## 6. Standing suite vs by-hand
Standing suite (offline, vitest): 4,785 cases at base 48eb60a (L58); 5,368 at e75fb7c; 5,557 at e97cc3b; 5,609 at 4dcbf7d. Discord lane 41/41 each run. Added by QA as standing tests: X-19 members (drag of one emoji picture, caret copy/cut, 97ac1b1), AN-9 history selection (464335b, 113), 84 emoji controls (d6593c8, 191), NM-15/236/158 caret rows, latest-onChange case (ad0d18e). Implementer-added standing: click-selects-emoji (25), arrows-cross-emoji (23), typed-keys-settle (2). Benches (vitest bench) outside pnpm test.
By hand/walk only: AC-2.13 picker, AC-2.14 colouring in Chrome, caret placed inside emoji (B-14), B-1..B-7, B-10..B-14 (UAT), B-8 (post-deploy), B-15 (browser, QA scripted run), native browser drag/drop point and move (B-13), blocked-wasm walk (B-11) (L1029). Timed limbs read only from node benches, not a mounted render (L1137). Open residue: 23 survivors (L1030); AC-2.10 pooled-median limit.
