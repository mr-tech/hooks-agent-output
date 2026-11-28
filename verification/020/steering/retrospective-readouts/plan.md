# Plan 020 extraction (file: /usr/local/bin/hooks/agent-output/planning/closed/020-slate-editor-rebuild.md, 1343 lines)
Line numbers are the file's. Times are UTC-ish as written (changelog "Date" column).

## 1. Value Statement, milestones, release target
- Front matter (l.1-11): Status Released; Revision 15; Lane full. Target-Release (l.8): "website master -> Vercel production, from 48eb60a to the chain tip; one release". Epic: opened on his word (rulings block 2026-11-26T02:12Z), follows plan 019; no roadmap epic.
- Value Statement (l.172-174) verbatim: "As a Hooks user editing a Discord message, I want the message editor to keep its code blocks, quote lines and emoji right after every edit, without an error, a lost keystroke or a long pause, and to show a loaded message exactly as it shows the same text typed, so that a long message is as safe to edit as a short one and the editor shows what I wrote whichever way it arrived."
- l.176-179: serves D-1 ("Agent: rebuild after 019 (Recommended)"); "No part is deferred." l.181-186 restated twice by owner selection: D-9 (one display frame, node only) and D-14 (l.183 "about 72 ms from key to screen, the same as the released editor"). AC-2.11 limb: "no slower than 019's released editor plus a quarter"; RK-2 stated limit.
- Objective (l.240-265): rebuild Slate layer (`src/components/SlateEditor/**`, `src/@types/slate.d.ts`) on Discord's model: flat lines, code-state attribute, hidden stored quote marker, per-line emoji elements, passes after each change (not `normalizeNode`), one builder. Behaviour kept as 019 released it except: per-line emoji, hidden quote marker, curly quotes kept (D-7), caret after Delete of `\` escape, drop inserts copy's text, click selects emoji / arrow crosses in one press (D-12, D-13), named defect fixes.
- Milestones:
  - M1 (l.366) Analysis before code, "REQUIRES ANALYSIS; REQUIRED before implementation approval": analyst's document AN-1..AN-9 (undo under passes, Slate 0.123->0.147 read, code-state reading, colouring run, per-line emoji set, released-behaviour reads, base timings AN-7, curly quotes AN-8, OQ-8/9 premises AN-9) plus a throwaway unreviewed prototype of the passes in an export, never committed.
  - M2 (l.481) The Slate layer on Discord's model: one milestone; model, one builder, passes, input paths, colouring glue, retirement of replaced modules; criteria AC-2.1..AC-2.24 (l.693-1055); Stops (l.1063: class-recurrence stop, probe-first literals, walk scripts reused); Re-derivation gate (l.1075); rollback = revert on chain branch.
  - M3 (l.1082) Release: names what the deploy moves (master 48eb60a -> tip), housekeeping commit, QA runs `pnpm test:discord` Phase 2 and 3, record updates (A-11, Problem Areas) by owners, two post-deploy limbs (backtick health check; curly-quote limb per D-8), rollback = `git revert --no-edit 48eb60a..<tip>` + push on his approval (run on a clone: exit 0, 13 reverts, tree = 48eb60a).
- Lane/architecture (l.135-151): full lane; "rewrites a core path" so architect conformance pass is a named step. Stage set quoted from block 02:15Z (l.153-157): planner -> critic -> architect conformance -> QA Phase 1 -> analysis milestone -> implementer (Opus at high) -> code-reviewer -> QA Phase 2 -> UAT -> devops (+QA Phase 3) -> retrospective. No security stage.

## 2. Changelog (l.17-81), one line per row. Row count: 63
Count command: `grep -c -E '^\| 20[0-9]{2}-[0-9]{2}-[0-9]{2}T' <file>` = 63; same pattern restricted to `sed -n 19,81p` = 63. (= 16 numbered revisions 0..15 + 47 R-rows R-1..R-47.) Planner author = planner-hooks-new (rev 0) then planner-hooks-020.
| l | time (2026-) | agent | row | gist |
|19|11-26T02:26|planner|Rev 0|Written on steering commission; ID minted 20->21; closes sizing document as carrier
|20|02:33|planner|Rev 1|Folds owner answers block 02:31Z: OQ-1 -> D-6, OQ-2 -> D-7, AN-8 added; correction of rev 0's OQ-2 option (c) text
|21|03:02|planner|Rev 2|One-pass fold of critique F-1..F-15 (REQUEST REVISION), architect AF-1..6, QA QAF-1..8; M1 prototype, M2 design constraints
|22|03:10|planner|R-1|Architect delta on rev 2: AF-7 MEDIUM
|23|03:10|planner|R-2|QA re-key on rev 2: QAF-9..12 new
|24|03:13|planner|Rev 3|Folds critique pass 2 (APPROVED for M1; F-16..18), AF-7, QAF-9..12; Undo constraint replaced; AC-2.23
|25|03:15|planner|R-3|Architect APPROVED rev 3, AF-7 resolved
|26|03:15|planner|R-4|QA re-key rev 3: QAF-13 LOW, NM-21 owes a criterion
|27|03:16|planner|R-5|Critique cycle 1 pass 3 APPROVED for M1, cycle closed
|28|03:56|planner|R-6|Steering disposition of analyst's two items (block 03:55Z) as batch rows
|29|06:15|planner|Rev 4|Folds M1 analysis AN-1..8 + 4 batch rows; OQ-3..7 resolved, OQ-8/9 opened; AN-9 added; AC-2.24
|30|06:20|planner|R-7|Architect delta rev 4: AF-8 MEDIUM
|31|06:20|planner|R-8|QA re-key rev 4: QAF-14 LOW
|32|06:22|planner|R-9|Critique cycle 2 pass 1 REQUEST REVISION: F-19 HIGH, F-20/21 LOW; AN-9 b/c held
|33|10:09|planner|Rev 5|Folds AN-9(a) + 5 batch rows (AF-8, QAF-14, F-19..21) + steering block 09:11Z; engine-ready member removed
|34|10:13|planner|R-10|Critique cycle 2 pass 2 APPROVED for implementation; F-22 LOW
|35|10:14|planner|R-11|Architect delta rev 5: AF-9, AF-10 MEDIUM
|36|10:17|planner|R-12|QA re-key rev 5: QAF-15 MEDIUM, QAF-16 LOW; rev 6 waits on steering refutation report
|37|13:25|planner|Rev 6|Folds critic/architect/QA verdicts on rev 5 + steering refutation report (AN-7 stop released 13:22Z)
|38|13:27|planner|R-13|Architect APPROVED rev 6; AF-9/10 resolved
|39|13:30|planner|R-14|QA re-key rev 6: QAF-17, QAF-18 LOW
|40|13:32|planner|R-15|Critique REQUEST REVISION (cycle 3 pass 1; plan's table had called it cycle 2 pass 3): F-23 MEDIUM, F-24
|41|13:32|planner|Rev 7|Folds F-23/24, QAF-17/18, architect; drag wrapper writes only where original wrote
|42|13:33|planner|R-16|Architect APPROVED rev 7; AF-9 reconcile note crediting F-23
|43|13:34|planner|R-17|Registers steering decision on drag/drop limb + AC-2.11 as constraint (block 13:33Z)
|44|13:35|planner|R-18|QA re-key rev 7: QAF-19 MEDIUM, parked
|45|13:36|planner|R-19|Critique cycle 3 pass 2 APPROVED, cycle closed
|46|13:36|planner|R-20|QAF-19 recorded as stated limit X-19, no revision
|47|13:40|planner|R-21|AN-9(a) point 9: limb's NM-26 red-line does not hold on named fills; put to steering (Standing check)
|48|13:42|planner|Rev 8|Folds point 9 via steering route A (block 13:41Z); AC-2.11 ops-per-changed-line limb gains `a🙂` fill
|49|13:43|planner|R-22|Architect APPROVED rev 8
|50|13:44|planner|R-23|QA re-key AC-2.11 limb: no finding; NM-30 named; QA's QAF-17 note corrected in place
|51|13:48|planner|R-24|Critique cycle 4 APPROVED for implementation, closed; Status-Detail: ready for implementation
|52|11-26T17:20|implementer|R-25|Status In Progress: M2 started on rev 8 under steering start (block 13:45Z), branch chain/020 at 48eb60a
|53|11-27T02:32|code-reviewer|R-26|CR Round 1 at 5bdb967 REJECTED: CR-1 MEDIUM (severity floor), CR-4 MEDIUM; test-only fix expected
|54|03:28|code-reviewer|R-27|CR Round 1 fix sub-entry e75fb7c APPROVED; probes 6/6 killed (both handler mutants survived at 5bdb967)
|55|13:02|qa|R-28|QA Phase 2 on M2: QA Complete at e97cc3b, rev 8; offline 5,557/5,557; QAF-20/21 closed; walks to UAT
|56|13:08|planner|Rev 9|Triggered by QA verdict; M2 Re-derivation gate + M3 re-argued; backtick limb cannot discriminate; curly-quote limb added
|57|13:17|steering-020|R-29|Owner selection confirming rev 9 delta = D-8; committed `git commit --only` on sanction (plan-row-commit.js refuses register row)
|58|13:21|planner|Rev 10|Folds critique cycle 5 pass 1 (F-25/26 MEDIUM, F-27); limb registration moved earlier; not put to him (block 13:18Z)
|59|13:23|planner|R-30|Critique cycle 5 pass 2 APPROVED; M3 PREMISE-STALE lifts
|60|14:24|planner|R-31|UAT-2/3/4 (MEDIUM) registered as batch rows under M2's cap; UAT-1 (HIGH) not registered, waiting on his answer
|61|16:34|planner|Rev 11|Folds his selections 16:31Z: Q3 -> D-9 (Value Statement), Q1 -> D-10; X-20..22; in-place script disclosure
|62|16:39|planner|R-32|Critique cycle 6 pass 1 REQUEST REVISION: F-28 HIGH (X-20 vs RK-1/AC-2.4), F-29 LOW
|63|17:23|planner|Rev 12|Folds F-28/29 + selection 17:21Z = D-11: UAT-2 joins fix round; X-20 withdrawn; cap becomes constraint entry
|64|17:25|planner|R-33|Critique cycle 6 pass 2 APPROVED, closed
|65|17:28|planner|R-34|QA re-key rev 12: B-15 minted, B-3/B-13 closed as stated limits; QAF-22/23 LOW parked
|66|21:44|implementer|R-35|In Progress: fix round for UAT-1 (D-10), UAT-2 (D-11) started on rev 12 at e97cc3b
|67|22:00|planner|Rev 13|Folds selections 21:59Z: D-12 (arrows), D-13 (click); AC-2.6 split into click/arrow/other rows
|68|22:04|planner|R-36|QA re-key rev 13: B-14 re-specified; QAF-24 LOW
|69|22:07|planner|R-37|Critique cycle 7 pass 1 APPROVED with stated limit; F-30 LOW; click/arrow limbs may be coded
|70|22:14|planner|R-38|UAT-2 residue outside editor (`usePassedProp`) as batch row; relayed, sources uncommitted when read
|71|23:16|code-reviewer|R-39|CR Round 2 at 5b06c2e APPROVED_WITH_COMMENTS; CR-8/9/10 LOW (CR-10 refutes the record's "same texts in same order")
|72|11-28T00:18|planner|R-40|Two stated limits under cap: CR-8, UAT-1 browser-dropped-caret residue
|73|00:22|code-reviewer|R-41|CR Round 3 at 7345e2b REJECTED: CR-11 MEDIUM (severity floor), one test owed; M3 fix-round condition holds
|74|00:36|code-reviewer|R-42|CR Round 3 sub-entry 8aa08a7 APPROVED; CR-11 closed
|75|02:40|qa|R-43|QA Phase 2 on fix round PASS at 4dcbf7d; offline 5,609 exit 0; B-15 0/20 vs 8/20 at base; QAF-25 MEDIUM closed
|76|03:29|uat|R-44|UAT APPROVED FOR RELEASE at 4dcbf7d, rev 13; UAT-6 MEDIUM: typing at parity (72.05 vs 72.0 ms), "faster" claim wrong
|77|03:34|planner|Rev 14|Folds Planner batch at fix-round seam + UAT-6; X-21 reason parity; X-23..25; OQ-10 opened (Value Statement figure)
|78|03:37|planner|Rev 15|Folds OQ-10 selection 03:36Z = D-14; Value Statement restated "same as the released editor"
|79|03:39|planner|R-45|Critique cycle 8 passes 1+2 APPROVED rev 14/15; F-31 declined by his selection; F-32 LOW parked
|80|03:50|devops|R-46|Stage 1 committed at 4dcbf7d (local); step 2c held at rev 15; B-8 carried by handoff, reader armed; Status Committed
|81|04:20|devops|R-47|Released (Phase 2D): QA Phase 3 Release Verified; his "release now"; master 48eb60a->4dcbf7d at 04:16:44Z; Vercel dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d Ready

## 3. Decisions Register (l.188-236) - all D-rows are owner decisions (selection or typed words); "agent-authored" option/question text noted by the plan
- D-1 (l.197, 2026-11-25) rebuild on Discord's model as own effort after 019 - owner selection "Agent: rebuild after 019 (Recommended)"; withdrawal only.
- D-2 (l.198, 11-25) emoji per line - owner selection; reopened if native path shows otherwise.
- D-3 (l.199, 11-25) quote marker hidden, stored beside text - owner selection.
- D-4 (l.200, 11-25) 019 does not carry rebuild - owner words "019 will not carry the new work", witnessed.
- D-5 (l.201, 11-26) rebuild opens now - owner words relayed by steering-coordinator.
- D-6 (l.202, 11-26) per-line emoji reading wording; narrows 019's D-13 - owner selection "Agent: confirm the wording" (= OQ-1).
- D-7 (l.203, 11-26) curly quotes: do what Discord does - owner typed words "In all cases, do what Discord does, if able" (= OQ-2). Plan notes steering's wider reading ("In all cases" as standard for every question) "is not his words". "If able" met on every route; none returned to him.
- D-8 (l.204, 11-27T13:12Z) add post-deploy curly-quote check to M3 - owner selection (rev 9 scope delta).
- D-9 (l.205, 11-27T16:31Z) restate "without a long pause" (one frame, node) - owner selection "planner's wording".
- D-10 (l.206, 11-27T16:31Z Q1) UAT-1 fixed in fix round, implementer on Opus - owner selection.
- D-11 (l.207, 17:21Z) UAT-2 (#185) joins fix round, overrides M2's cap for it alone - owner selection; raised by critique F-28.
- D-12 (l.208, 21:59Z) arrow crosses emoji in one press - owner selection; evidence one oracle run.
- D-13 (l.209, 21:59Z) click selects emoji; Backspace deletes - owner selection; later UAT-walked in Discord's box.
- D-14 (l.210, 11-28T03:36Z) browser figure "about 72 ms ... same as the released editor" - owner selection "Agent: same speed (Recommended)" (= OQ-10).
- Constraints (agent/steering rulings, not owner decisions; l.212-236): scope statement (block 02:15Z, steering, he vetoes from record); drag/drop + AC-2.11 "three revisions running" (block 13:33Z; steering-020 under steering.md Standing check; applied once to QAF-19; spent); AC-2.11 ops-per-changed-line limb last round (block 13:41Z, route A); M2's cap (block 14:09Z: review+QA time passed implementation time so sub-HIGH gaps become stated limits, no round).
- Open questions (l.323-362): OQ-1, OQ-2 resolved by owner; OQ-3..OQ-7 resolved by analyst in M1 (no owner); OQ-8 closed (critique F-19, never put to him); OQ-9 resolved by measurement (steering refutation re-run, block 13:22Z); OQ-10 resolved by owner D-14. Premises P-1..P-8 (l.278-321) read at 48eb60a.
- Other register id families: AF-1..10 (architect), QAF-1..25, F-1..32 (critic), CR-1..11 (code review), UAT-1..6, X-1..X-25 (Exclusions l.1221-1249), RK-1..6 (Risks l.1189), NM-21/26/29/30 (mutants), B-3/B-8/B-13/B-14/B-15 (QA register rows), AN-1..9, AC-2.1..2.24. Planner batch (l.1303-1338) rows each carry a disposition "Discharged at revision N" or X-row; last row F-32 "Parked under M2's cap, with no revision before release" (three stale sentences left in the closed plan; "this row is the correction").
- Owner-involving UAT rows: UAT-1 HIGH -> D-10/D-12/D-13; UAT-2 -> D-11; UAT-3 -> D-9; UAT-4 -> X-22 (cap); UAT-6 -> D-14.

## 4. Revisions: 16 rows (Rev 0..15), 15 after the first. Driver classification (my judgement; quoted phrases from rows)
| Rev | time | driver | basis |
|0|11-26T02:26|scope delta (initial)|"first revision", steering commission
|1|02:33|owner answer|"Folds his answers ... block 02:31Z" OQ-1, OQ-2 (also self-correction of rev 0 OQ-2 option (c) text)
|2|03:02|critic finding (+architect, QA Phase 1 findings)|critique REQUEST REVISION F-1..15, AF-1..6, QAF-1..8; also an owner item F-1 disposed by steering
|3|03:13|critic finding (+architect AF-7, QA QAF-9..12)|pass 2 APPROVED with LOW findings; AF-7 MEDIUM
|4|06:15|downstream-stage finding (analysis M1)|"Folds M1's analysis ... AN-1 to AN-8"; plus batch rows from QA/architect
|5|10:09|critic finding (F-19 HIGH) + downstream (analysis AN-9a)|REQUEST REVISION cycle 2 pass 1; AF-8, QAF-14
|6|13:25|architect/QA findings (AF-9, AF-10, QAF-15/16) + steering refutation report|critic had APPROVED; revision driven by architect+QA MEDIUM
|7|13:32|critic finding (F-23 MEDIUM) + QA QAF-17/18|REQUEST REVISION cycle 3 pass 1
|8|13:42|downstream-stage finding (analyst AN-9(a) point 9)|"NM-26 red-line does not hold"; steering route A
|9|11-27T13:08|downstream-stage finding (QA Phase 2) / scope delta|triggered by QA Phase 2 verdict; B-8 prediction showed M3 backtick limb cannot discriminate; owner then confirmed (D-8)
|10|13:21|critic finding (F-25, F-26 MEDIUM, F-27)|cycle 5 pass 1
|11|16:34|owner answer (UAT findings routed through steering)|"Folds his selections of 16:31Z" D-9, D-10; UAT-2..4 rows (downstream: UAT)
|12|17:23|critic finding (F-28 HIGH) + owner answer (D-11)|cycle 6 pass 1 REQUEST REVISION
|13|22:00|owner answer (D-12, D-13) driven by UAT-1 / steering oracle walk|scope delta to open M2 criterion AC-2.6
|14|11-28T03:34|downstream-stage finding (QA Phase 2, UAT-6, code review) -- batch fold at seam|"Folds the Planner batch ... UAT-6"; opens OQ-10
|15|03:37|owner answer (D-14)|"Folds his OQ-10 selection"
Tally by driver: critic finding 5 (2,3,7,10,12; with 5 and 2 also critic); owner answer 5 (1,11,13,15 + part of 12); downstream-stage finding 5 (4 analysis, 6 architect/QA, 8 analysis, 9 QA Phase 2, 14 QA/UAT/CR); scope delta only 1 (0); self-correction: none standalone (rev 1 carries one embedded correction). Dual-driven: 2,5,12 (critic + others).
Clustering: (a) 11-26 02:26..13:48, nine revisions (0..8) in about 11 hours, all before implementation, with 5/6/7/8 repeatedly re-opening one area (drag/drop + AC-2.11): the plan itself says "those limbs were revised at revisions 5, 6 and 7, and each fold opened a new sub-HIGH item" (l.222) and AC-2.11 was revised at 5,6,7,8 -> steering imposed two constraints (13:33Z, 13:41Z). Critic cycles 1-4 ran in that window. (b) 11-27T13:08..23:xx revisions 9-13 in about 9 hours, driven by QA Phase 2 / UAT findings plus four owner questions. (c) 11-28T03:34, 03:37 revs 14,15 minutes apart, after UAT. Counts of critic cycles: 8 (cycle 1..8; rev 4 was cycle 2; cycle numbering differed once).

## 5. Process facts lodged
- Corrections/errors in plan's own text: rev 1 "Correction: revision 0's OQ-2 option (c) called keeping every character 'how Discord's box behaves by the research's read'; the research only lists no rewrite pass, which is not a test" (l.20). OQ-2's premise "repair's reason was unknown was wrong: the source records it (P-6)" (l.328). Revision 1's own P-2 count was one high (critique F-8, l.1218). Sizing's file count misplaced one file (P-4, RK-6). R-15: "the plan's table called it cycle 2 pass 3" (critic numbering cycle 3). R-23: "QA's QAF-17 note corrected in place". R-16: AF-9 "reconcile note crediting F-23". QAF-17 had a "reconcile note, record 47f29fc" (l.41,1321). Rev 10 note: "Revision 9's changelog row stays as written, as history" (l.58).
- False/withdrawn claims: X-17's reason "only the four a🙂 fence members have a base reading" was false at rev 6 (QAF-17, l.1321). AC-2.11's "Seen red under QA's NM-26" false on its named fills (R-21, l.1326). Value Statement/X-21 "faster" figure wrong (UAT-6; D-14; l.76,1337). "Critic's ...F-19: no production mount renders editor while engine pending" retired the engine-ready member and X-15..17, AN-9 (b),(c) withdrawn (l.331). X-20 withdrawn at rev 12 (l.1244). M3's backtick limb "cannot show which editor production serves" (QA B-8 prediction; l.1095-1097, 1119). CR-10 refuted the code-review record's own "same texts in the same order" (R-39). UAT-3 figures (46-63 ms vs 60-83) were single readings superseded by parity (X-21).
- Disclosure (rev 11, l.61): "three batch dispositions, two Owed re-verdicts rows and the Revision field were written by an in-place script of exact unique replacements, where the record asks for the file-editing tools or record-edit.js; the text is as an Edit would have written it." Header disclosure l.166-168: open-handoff sweep tool absent from this record (ran statbot copy read-only); one `release-move.js --report` form failed exit 2 (usage) and was re-run.
- Control/gate events: `plan-row-commit.js` refuses a register row, so R-29 committed by `git commit --only` "on his sanction (block 13:17Z)" (l.57). Rev 10 "Not put to him, by his ruling of block 13:18Z". Steering rule "Standing check: a criterion limb revised in three consecutive revisions is decided by this thread before the next fold" fired twice (blocks 13:33Z and 13:41Z). AN-7's stop fired in M1 (four fence members over a🙂 3.4-6.4x base) and was held (block 09:11Z) until steering's refutation re-run "NOT REFUTED, stop released (block 13:22Z)" (l.107). Critic REQUEST REVISION five times: R-9 (F-19 HIGH), R-15 (F-23), cycle 5 pass 1 (F-25/26, in rev 10 row), R-32 (F-28 HIGH), and cycle 1 pass 1 (rev 2). Code review REJECTED twice at the severity floor (R-26 CR-1/CR-4, R-41 CR-11), both fixed test-only as sub-entries (R-27, R-42); no production-line change in either fix.
- Caps/limits: M2's cap (block 14:09Z; l.231-236): sub-HIGH gaps go to Planner batch as stated limits "with no round". Applied to UAT-3, UAT-4 (X-21, X-22), then QAF-22/23/24, F-30, CR-8, residue rows, F-32; overridden for UAT-2 by D-11 (owner). Plan reads the cap as expiring "when M2 closes, at UAT's approval of the fix round's SHA"; "The block states no expiry" (l.235). Stated limits X-15..X-25 cited above; M2 production-size statements "unchanged" in rev rows 3-13 ("Size against the ask").
- Rework items: UAT-1 HIGH (dropped key after emoji click) found by UAT after QA Complete, driving D-10, D-12, D-13, fix round (R-35..R-43), M2 reopened; UAT-2 React #185: "2 of 4 runs at e97cc3b and 2 of 6 on production" so "predates the rebuild"; fix B-15 0/20 vs 8/20 at base. Desktop `usePassedProp` second hop left as stated limit X-23 (jsdom reproduces 3 messages per 200 keys; browser 0/6).
- Near-miss/stale record items: R-46 notes "Owed re-verdicts rows for revisions 14 and 15 still read the architect open; the architect approved at f19b01da" (stale table rows l.116-117 still say "Open: architect" in the closed plan). F-32 three stale sentences left uncorrected on closed plan. R-38 evidence "uncommitted when read" and "not re-derived beyond its call-site count" (re-derived at rev 14). M3 marked PREMISE-STALE at QA Complete (R-28, l.1084) until rev 10 approved. R-31: UAT-1 HIGH "not registered while it waits on his answer". Rev 9: "AC-2.19's instrument deviation was not folded" (accepted by code review and QA on existing text).
- Owner question count: distinct owner questions reaching him via steering, each answered once and not re-put: block 02:31Z (OQ-1, OQ-2); block 03:02Z F-1 item disposed by steering "his answer holds and is not re-put"; 13:12Z (D-8); 16:31Z Q1 and Q3 (D-10, D-9); 17:21Z (D-11); 21:59Z two questions (D-12, D-13); 03:36Z (D-14); release answer ("release now", R-47). Same question twice: OQ-2/curly quotes was argued at critique F-1 and steering declined to re-put it. The Value Statement's speed sentence reached him twice (D-9 at 16:31Z, D-14 at 03:36Z) because the first figure was later found wrong (UAT-6). UAT-2 reached him once as selection after critic F-28 flagged that the plan had wrongly parked it as X-20 against RK-1/AC-2.4.
- Test/verification figures lodged: QA Phase 1 baseline at 48eb60a: offline 4,785/4,785, `pnpm test:discord` 41/41, eslint 8 errors + 1 warning (l.1179-1181); QA Phase 2 e97cc3b offline 5,557/5,557 (R-28); fix round 4dcbf7d offline 5,609 exit 0 (R-43). Plan says typecheck at base exits 2 for want of next-env.d.ts (QAF-6).

## 6. Stage timestamps (changelog dates)
- Plan approval: critic APPROVED for implementation first at R-10 2026-11-26T10:13 (rev 5, cycle 2 pass 2), then stale-ed by later revs; last pre-implementation critic approval R-24 2026-11-26T13:48 (cycle 4, rev 8, "ready for implementation"). Earlier: "APPROVED for M1 to start" R-5 11-26T03:16.
- Implementation start: R-25 2026-11-26T17:20 (steering start block 13:45Z; chain branch cut 13:46:37Z, l.132). Fix round start R-35 2026-11-27T21:44.
- Code review approved: Round 1 REJECTED 11-27T02:32, fix APPROVED 03:28 (R-27); Round 2 APPROVED_WITH_COMMENTS 11-27T23:16 (R-39); Round 3 REJECTED 11-28T00:22 (R-41), APPROVED sub-entry 11-28T00:36 (R-42).
- QA complete: Phase 2 on M2: 11-27T13:02 at e97cc3b (R-28); Phase 2 fix round PASS 11-28T02:40 at 4dcbf7d (R-43). QA Phase 3 Release Verified at 4dcbf7d: before R-47 (11-28T04:20), record 83505c41, no separate changelog row.
- UAT approved for release: R-44 2026-11-28T03:29 at 4dcbf7d (earlier UAT findings recorded by R-31 at 11-27T14:24).
- Architect closing pass: approved at f19b01da before R-46 (11-28T03:50); no own changelog row.
- Stage 1 Committed: R-46 11-28T03:50. Release: R-47 row 2026-11-28T04:20; origin push 04:16:44Z (master 48eb60a -> 4dcbf7d).
- Elapsed (derived from these stamps): creation 11-26T02:26 to release 11-28T04:16:44Z.
