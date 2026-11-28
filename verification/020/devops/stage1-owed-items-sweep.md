# Plan 020: owed-item sweep before stage documents close

Read-only sweep, 2026-11-28. Record repo `/usr/local/bin/hooks/agent-output`; every path below is relative to it.
Instruments: `grep -n -i -E` over each document for "Assumption Not Checked", the Outstanding / Open items / Next Steps / Residue headings, and the routing-phrase set in the brief (results written to scratchpad files, then read: `plan-route.txt`, `route2.txt`, `impl-route.txt`, `sections.txt`); every carrier checked with `ls -d` and a `grep -c` for a distinctive phrase.

Verdict tokens: CLOSED IN RECORD / CARRIED / UNCARRIED. Rows marked NOT OWED are stated limits or residues that name no forward ask. They are listed for completeness and are not in the three counts.

## Owed items

| doc:line | item (short quote) | verdict | evidence (line or path + grep phrase) |
|---|---|---|---|
| plan:128-129 | Owed re-verdicts, revisions 14 and 15: "Open: architect" | CLOSED IN RECORD | architecture/closed/...-architecture-findings.md:569 "APPROVED. No new finding". The plan's row text is stale and still says "Open" |
| plan:151-163, 1125-1126 | A-11's restatement and the Header notes' Problem Areas, "for the deployment record to route" / "landed by their owners" | CLOSED IN RECORD | arch:495-519 and 571-577 (A-11 re-read at `4dcbf7d`, rows re-anchored) |
| plan:156-158 | highlight.js Problem Area: "the architect decides whether its closing pass retires the row" | CLOSED IN RECORD | arch:513 "stays in the resolved record" |
| plan:162 | Problem Area for the editor's missing production error signal "stays open" | CARRIED | architecture/system-architecture.md, grep -c "Editor exceptions in production leave no signal" = 4; also listed in handoff/plan-020-release-architecture-reconciliation-2026-11-27.md. The carrier is a Problem Area row, which is not in the brief's carrier list |
| plan:1185 | "No stage has run 019's scripts against `48eb60a`; UAT owns that check" | CLOSED IN RECORD | uat:250 "B-7's scripts still drive the pages: TRUE" |
| plan:990 | AC-2.13: if sign-in fails, "handoff 5b19c3e4 item 1 stays its carrier" | CLOSED IN RECORD | uat:80 and uat:212-215 B-5 signed in, PASS |
| plan:1115-1117 | Rollback re-run at the release tip by devops | CLOSED IN RECORD | deployment/020-slate-editor-rebuild-deployment.md:6 "rollback re-run at the tip" |
| plan:1123-1124 | Tip-moving housekeeping commit before QA Phase 3; QA runs `pnpm test:discord` at Phase 3 | CARRIED | deployment/020-slate-editor-rebuild-deployment.md:6 "Next: QA Phase 3 on 4dcbf7d"; qa:1318. The carrier is an open stage document, which is not in the brief's carrier list |
| plan:1127-1149, qa:344, uat:101, uat:151 | B-8 post-deploy observables (backtick limb and curly-quote limb) | CARRIED | Known (devops). handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md exists (`ls -d`), committed in 9326b109 |
| plan:222 (D-14) | "the release notes claim no faster typing" | CLOSED IN RECORD | deployment:47-48 "The release notes must not claim faster typing" |
| plan:1206-1210 (RK-1) | "The desktop mount's second hop stays a stated limit (X-23)" | CARRIED | plan:1259 X-23 row |
| plan:1224 (RK-4) | user reports of browser-only behaviour go to 612ecc22, "the report carrier" | CARRIED | handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md exists Open. Caveat: its text names no 020 item (grep -c for "020", "X-21", "X-23", "#185", "usePassedProp", "undo" = 0 each), its Owning-Stage is `steering-hooks-fixer`, and its Review-Trigger ("the editor rebuild's scoping") has already fired |
| plan:1240 (X-4) | handoff 260045f1 items 1 to 6 | CARRIED | handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md, Open |
| plan:1241, 1306-1309 (X-5) | 019 Planner batch group P rows: "Their text is copied into the X-5 handoff" | CARRIED | handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md: grep -c QAF-27 = 1, CF-16 = 1, CR-21 = 2, dayjs = 2 |
| plan:1242-1243 (X-6, X-7), plan:363-365 OQ-7 | ffab0db5 cases 1 and 2; bug-evaluation-fixes-unclosed-assumptions | CARRIED | handoff/typed-back-edit-leaves-saved-message-draft-2026-11-21.md Open, grep -c "case 2" = 2; handoff/bug-evaluation-fixes-unclosed-assumptions-2026-11-08.md exists Open |
| plan:1250 (X-9) | the two Slate-upgrade handoffs, "unfired" | CARRIED | handoff/website-trpc-batch-size-and-deps-review-leftovers-2026-11-20.md and handoff/website-018-standing-risks-save-toast-and-lint-stack-2026-11-20.md both exist Open |
| plan:1251-1252 (X-10, X-11); crit:917 | 612ecc22 items 1 and 5; 5b19c3e4 item 2 (mobile IME), "an optional owner phone walk" | CARRIED | both handoffs exist Open; 5b19c3e4 grep -c -i -E 'IME\|item 2' = 4 |
| plan:1253, 848 (X-14); analysis:726, 729 (gaps 2 and 5) | b8d8f875: AC-2.8's residue on 12 members; engine-parse gap 2; code-line labels gap 5 | CARRIED | X-14 row names "the analysis's gap 2" and "gap 5". handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md Open. Re-aim is INBOX.md:67-69 (known) |
| plan:1255 (X-12) | 11 handoffs that did not fire | CARRIED | all 11 exist Open (`[ -e handoff/<name>.md ]`, each yes) |
| plan:1254 (X-13) | 019's SL-15 preview walks: "Stated limit; the preview's next chain" | CARRIED | the X-13 row itself. No handoff carries it |
| plan:1244-1248, 1257-1261 (X-15 to X-19, X-21, X-22, X-24, X-25) | stated limits, each with a 612ecc22 report route or a re-open trigger | CARRIED | the X-rows themselves. The 612ecc22 caveat above applies: the handoff's text carries none of them |
| plan:1267 | b8d8f875 "stays open" | CARRIED | handoff Open; INBOX.md:67-69 re-aim (known) |
| plan:1268 | c9255485 smart-quote handoff: "Discharged at release" | UNCARRIED | handoff/slate-smart-quote-repair-untested-2026-11-24.md is Status Open, grep -c "020" = 0. The discharge is recorded only in the closing plan, and no carrier names the act of closing this handoff |
| plan:1269 | 67001740 lint handoff: "In scope: AC-2.18" (met, qa:1024) | UNCARRIED | handoff/slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md is Status Open, grep -c "020" = 0, and its Review-Trigger has fired. The discharge exists only in the plan |
| plan:1271 | retrospective-019-seeds: "Discharged by this revision" | UNCARRIED | handoff/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md is still Status Open, grep -c "020" = 0 |
| plan:1270 | 5b19c3e4 item 1 (picker) in scope; walked PASS at uat:80 | UNCARRIED | handoff/fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md is Open, grep -c "020" = 0. The item-1 discharge is written nowhere outside the plan. Item 2 is carried by X-11 |
| plan:1272 | 612ecc22 items 2, 3 and 4 in scope (walked: uat:185 Shift+Enter, uat:204 colouring) | UNCARRIED | the handoff still lists items 2 to 4 as unwalked (its lines 17-22). The discharge is recorded only in the plan |
| plan:1350 (F-32) | three stale sentences, "Parked… Nothing post-closure is owed" | CARRIED | the Planner batch row itself (plan:1350) |
| plan:1319-1349 | Planner batch rows | CLOSED IN RECORD | each row reads "Discharged at revision N"; plan:92 "The batch holds no undischarged row" |
| analysis:727 | gap 3, the iPhone residual "if ever wanted" | CLOSED IN RECORD | closed in its own row; D-7 plan:215 |
| analysis:728 | gap 4, the settle rule after engine-ready | CLOSED IN RECORD | plan:343 OQ-8 [CLOSED] |
| analysis:730 | gap 6, ffab0db5 case 2's real leftover | CARRIED | X-7 (plan:1243) and the ffab0db5 handoff |
| analysis:731 | gap 7, Discord's native path (G-1) | CARRIED | X-8 (plan:1249) |
| analysis:707-708 | "Possible asks: `blockQuote` lines folded (point 8, not measured)" | CARRIED | X-18 (plan:1246) |
| analysis:738-739 | merge-undo defect: "whether it qualifies as escaped … is QA's to state" | CLOSED IN RECORD | qa:440-442 "Yes, for both" |
| impl:728 | AC-2.19 instrument deviation, for code review | CLOSED IN RECORD | qa:1023 "instrument deviation accepted on a re-derived premise"; qa:885 |
| impl:736 | line-shape deviation, for code review | CLOSED IN RECORD | CR:1109 "both deviations hold on read"; plan:1105 "accepted by code review" |
| impl:738-740, 131 | "AN-9's four fence members at 30 points are not frozen yet" | CLOSED IN RECORD | qa:908 `historySelectionsFences.json` 30 points; qa:31 QAF-20 closed |
| impl:744-747, 131; CR:280, 1101, 1191 | AC-2.7's link-URL, url-variant and 22 link groups "not added" | CLOSED IN RECORD | qa:32 QAF-21 closed at website `d6593c8`, 84 members |
| impl:748-750 | AC-2.12's line-attribute limb "is not added" | CLOSED IN RECORD | qa:1023 AC-2.12 "Met by the suite and its recorded reds" |
| impl:751-756, 131 | timed limbs not run beyond smoke cells | CLOSED IN RECORD | qa:986-1010 AC-2.10 and AC-2.11 met |
| impl:757-765 | key cases run the no-`beforeinput` branch; "Its walk is UAT's" | CLOSED IN RECORD | uat:192 and uat:255 "unhandled keys behave as in jsdom: TRUE" |
| impl:766-772 | load failure shipped in `6d30cf3` | CLOSED IN RECORD | fixed in `e75fb7c` (impl:715, exit 0) |
| impl:782-784 | "Assumption, unverified: `withPasses`'s `known` set starts empty for the mounted editor…" | UNCARRIED | grep -n "known` set" over plan, CR, QA and UAT: 0 hits outside impl:782. No later line closes it and no carrier names it. Arguably bounded by QA's AC-2.10 bench (qa:990), but no line says so |
| impl:786-791 | desktop `usePassedProp` hop, stated limit | CARRIED | X-23 (plan:1259) |
| impl:792-795 | browser evidence is a development build, not production | CLOSED IN RECORD | qa:1248 and 1263, B-15 on production builds, 0 of 20 |
| impl:796-800 | the red's environment: a loop that needs the desktop hop passes the red | CLOSED IN RECORD | qa:1263; X-23 |
| impl:801-803 | Control+Home rows | CLOSED IN RECORD | qa:1259-1262, a key-delivery race of the walk |
| impl:804-806 | UAT-1 not delivered in the UAT-2 hand-off | CLOSED IN RECORD | superseded in its own line; delivered at `7345e2b` (CR:31) |
| impl:807-811 | Up and Down caret residue; "Validation: UAT's or QA's browser read" | CLOSED IN RECORD | uat:62 B-14 (vi) PASS; plan:1348 |
| impl:812-813; CR:790, 901, 1003 | Shift+Arrow, Ctrl+Arrow, word moves, undo of a click replacement: not walked | CARRIED | X-25 (plan:1261) |
| impl:814-815 | Backspace and Delete after a click have no Discord reading | CLOSED IN RECORD | uat:65 oracle limb PASS |
| impl:816-821 | emoji-guard kill was a process exit | CLOSED IN RECORD | CR:973 "CR-11: closed" |
| impl:822-823 | UAT-1's browser evidence is a development build; "B-14's walk is UAT's" | CLOSED IN RECORD | uat:56-64 |
| impl:144, 148, 231, 235-236 | owed reds and benches in the TDD and test-file tables | CLOSED IN RECORD | impl:233 benches exist; qa:953 NM-15 closed; qa:1023 AC-2.20 met |
| CR:375, 1131, 1190-1192 | CR-7, an extra render: "Routed to UAT's B-10 and B-11 walks" | CLOSED IN RECORD | uat:76-77 B-4 PASS; uat:253 and X-21 |
| CR:379-391, 1184, 1190 | 14 residue groups, to QA Phase 2's sweep | CLOSED IN RECORD | qa:960-982 every survivor dispositioned |
| CR:322-323 | `named-members-fresh-load`'s red, "QA Phase 2's to confirm" | CLOSED IN RECORD | qa:852 routed; qa:1023 AC-2.2 met |
| CR:53, 453, 1019 | "QA's document naming `<sha>` is owed" | CLOSED IN RECORD | qa:6-7 Status-Detail names `4dcbf7d` |
| CR:648-650, 756 | microtask-deferral mutants as residue, to QA's sweep | CLOSED IN RECORD | qa:1216-1217 |
| CR:651-657 | desktop hop: "registered at R-38 … with the planner's batch as its carrier" | CARRIED | plan:1346 discharged to X-23 (plan:1259) |
| CR:661-686, 802, 982 | CR-8 `descendants` state, parked | CARRIED | X-24 (plan:1260) |
| CR:688-702 | CR-9 dead selection branch | CLOSED IN RECORD | CR:796 "CR-9: closed" |
| CR:704-721 | CR-10 record correction | CLOSED IN RECORD | CR:800; impl:364 "supersequence" |
| CR:729-736 | Round 2 Assumption Not Checked (desktop hop #185) | CLOSED IN RECORD | Known; qa:1263 "also closes code review Round 2's Assumption Not Checked" |
| CR:825-826, 901, 1003 | `withPasses.ts:314:not` timeout kill, a note for QA | CLOSED IN RECORD | qa:1226 "recorded as a kill by hang … as code review asked" |
| CR:877-884, 985-991, 1165-1179 | Round 3, sub-entry and Round 1 Assumption Not Checked lines | CLOSED IN RECORD | Known; uat:62-64, 191-192, 254-255. No contrary line seen |
| CR:1195 | `secret-file-gate-hook` refusal, to the owner through steering | CLOSED IN RECORD | steering/020-rulings.md:611-616 "both refusals … closed as false positives. Nothing more is owed on 020" |
| CR:1118-1129 | Required Actions CR-1 to CR-6 | CLOSED IN RECORD | CR:1099 "CR-1 to CR-6 are closed" |
| CR:31-33 (INBOX.md:72-77 (2), (3)) | changelog row order and row-vs-commit stamp failures | CARRIED | INBOX.md:75-77. Still unfixed: CR:32 row `2026-11-27T11:31` still sits below 31's `2026-11-28T00:20` |
| qa:732, 817, 1120, 1286 | Assumption Not Checked headings | CLOSED IN RECORD | Known; uat:249-255, uat:104 (E10, TRUE). No contrary line seen |
| qa:1127-1133 | re-key assumptions, revisions 5 to 7 | CLOSED IN RECORD | qa:1129 (rev 5); uat:251-252 (rev 6, rev 7) |
| qa:1135 | Phase 2 node-timing assumption | CLOSED IN RECORD | uat:253 (FALSE, closed into UAT-3, then X-21) |
| qa:1027, 1300 | to UAT: CR's two Assumption Not Checked lines, CR-7 at B-3 and B-4, rows B-1 to B-14 | CLOSED IN RECORD | uat:96-104 every pre-release row terminal |
| qa:341 | B-5's fallback to 5b19c3e4 item 1 | CLOSED IN RECORD | uat:80 PASS |
| qa:1195, 1323 (INBOX.md:74 (1)) | LINKS: `qa/phase2/sweep/run-sweep.sh` resolves to no file | CARRIED | INBOX.md:74. Still unfixed: grep finds the short path at qa:1195 and qa:1323 |
| qa:1314; qa:704-720, 801-810 | QAF-1 to QAF-25 | CLOSED IN RECORD | plan:115-127 Owed re-verdicts; plan:1342-1344 (QAF-22 to QAF-24); qa:1233 QAF-25 closed |
| qa:1318 | "Phase 3 comes when devops requests it at release readiness" | CARRIED | deployment/020-slate-editor-rebuild-deployment.md:6 "Next: QA Phase 3 on 4dcbf7d". The carrier is an open stage document, which is not in the brief's carrier list |
| uat:111, 152 | UAT-6 to the planner | CLOSED IN RECORD | plan:1349 discharged at revision 15 by D-14 |
| uat:115, 152, 369 | UAT-7 to the owner; "a later pass records that line under UAT-7" | CLOSED IN RECORD | uat:369 itself records the standing ruling (rulings block 2026-11-27T11:48Z, cited at 2026-11-28T03:32Z). The UAT-7 finding text at uat:115 was never updated |
| uat:198, 244, 308 | B-13 drop from outside, "not executed" / "Unverified" at `e97cc3b` | CLOSED IN RECORD | uat:69 PASS at `4dcbf7d` |
| uat:117 | UAT-1 to UAT-4 | CLOSED IN RECORD | uat:117; X-21, X-22 |
| crit:128, 525 | cycle 8 pass 2 Assumption Not Checked: no claim of faster typing, "Devops owns it, at Stage 1" | CLOSED IN RECORD | deployment:47-48 |
| crit:128, 537 | cycle 8 pass 1 Assumption Not Checked: "the fix round did not itself slow a keystroke… Nobody owns it before release… 612ecc22 (X-21)" | CARRIED | X-21 (plan:1257). The 612ecc22 caveat applies |
| crit:558 | cycle 7 Assumption Not Checked | CLOSED IN RECORD | crit:560 "The assumption held" |
| crit:578, 593 | cycle 6 Assumption Not Checked lines (one defect; error on the editor's path) | CLOSED IN RECORD | impl:371-417 (loop named on a dev build at `e97cc3b`); plan:1206-1210 RK-1 outcome |
| crit:611, 624 | cycle 5 Assumption Not Checked lines (B-8 amendment; base reads U+0027) | CLOSED IN RECORD | crit:595 "both of that cycle's assumptions held" |
| crit:644 | cycle 4: NM-26 on the tip | CLOSED IN RECORD | qa:1025 "NM-26 and NM-30 killed in stage A" |
| crit:655 | cycle 3 pass 2: jsdom copy and cut reach `setFragmentData` | CLOSED IN RECORD | qa:1023 AC-2.2 met; qa:1026 X-19's members closed |
| crit:669 | cycle 3 pass 1: a browser replaces the clipboard on a cancelled copy | CLOSED IN RECORD | moot after F-23 RESOLVED at revision 7 (crit:114); qa:600-602 |
| crit:688, 702 | cycle 2 Assumption Not Checked lines (AN-9 and AN-1 captures) | CLOSED IN RECORD | qa:485-486 (QA re-keys read the captures) |
| crit:717-727 | pass 3 and pass 2 assumptions | CLOSED IN RECORD | crit:717 "moot"; crit:724 and arch:246 AF-7 resolved |
| crit:879-882 | "Stated limit, cycle 3 pass 2": copy or cut with a caret has no caret row; "a user report of a moved caret after such a copy is a report against AC-2.6" | UNCARRIED | No X-row names it. X-19 (plan:1247) covers the clipboard content, not the caret. X-25 covers caret moves "beside an emoji". 612ecc22 grep -c -i "copy" = 0. Its only carrier is AC-2.6's rule in the closing plan's body |
| crit:883-887 | "Stated limit, cycle 7 pass 1": modified arrows; a key other than a character, Backspace or Delete after a click | CARRIED | X-25 (plan:1261) |
| crit:6, 799-801 | F-32 "DEFERRED … to the plan's Planner batch" | CARRIED | plan:1350 |
| arch:183-185, 524-525 | architect-obligations limbs (2) and (4), entries before 2026-11-25 | CARRIED | handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md Open; lines 141 (limb 2, "Preview images show no guild-resolved display") and 143 (limb 4) |
| arch:6, 526-528, 577 | release reconciliation when `master` moves to the tip | CARRIED | handoff/plan-020-release-architecture-reconciliation-2026-11-27.md Open; grep -c "4dcbf7d" = 6, "Controlled values" = 1 |
| arch:520, 529 | b8d8f875 re-aim | CARRIED | INBOX.md:67-69 (known) |
| arch:560-564, 580 | the `usePassedProp` class "is carried by its Problem Area" | CARRIED | system-architecture.md grep -c "Controlled values are mirrored into local state by an effect" = 2. The desktop instance is X-23. The carrier type (a Problem Area row) is not in the brief's carrier list |

### NOT OWED (stated limits or residues with no forward ask; not counted)

| doc:line | item | note |
|---|---|---|
| impl:741-743 | AC-2.8: an unclosed fence is outside the comparison "by its property" | scope statement, not an ask |
| impl:773-778 | CR-5: "Unmeasured: how many inputs the old filter removed" | historical; CR:430 accepted the fix |
| impl:779-781; CR:249, 426 | touch handlers unreached, "a stated limit, not a test owed (the review's ruling)" | ruled at CR:426; no report route named |
| CR:823, 841; qa:1230 | `event.target instanceof Node` guard, named residue | no ask |
| qa:1028, 1300 | "the 23 named survivors and the AC-2.10 pooled-median limit" | residue named, not accepted as equivalence; no owner named |
| qa:993 | AC-2.10: the median over the eight-step cycle bounds no single slow kind | stated limit |
| qa:1216-1227 | Q-2, Q-3, Q-6 and R-1 residues | no ask |
| plan:333 (P-8) | "What it is for is unread" | premise note; the line is rewritten in M2 |

## Verdict counts

The owed table's 99 rows were extracted to `scratchpad/rows.txt` with awk, and each verdict was counted with `grep -c -F "| <verdict> |"`: CLOSED IN RECORD 59, CARRIED 33, UNCARRIED 7. The three sum to 99. NOT OWED: 8 rows, not counted.

## Handoff paths the eight documents name

From `grep -o -h -E 'handoff/[A-Za-z0-9._/-]+\.md'` over the eight documents, `sort -u` (5 paths). Each was checked with `[ -e handoff/<b> ]` and `[ -e handoff/closed/<b> ]`:

| path | open | closed/ |
|---|---|---|
| handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md | yes | no |
| handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md | yes | no |
| handoff/plan-020-release-architecture-reconciliation-2026-11-27.md | yes | no |
| handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md | yes | no |
| handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md | yes | no |

Handoffs named by bare name or dated basename, without the `handoff/` prefix, checked the same way. All exist open; none is under `closed/`; none is missing:
slate-code-line-emoji-load-normaliser-disagree-2026-11-25, slate-smart-quote-repair-untested-2026-11-24, slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24, fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23, slate-editor-rebuild-retrospective-019-seeds-2026-11-25, typed-back-edit-leaves-saved-message-draft-2026-11-21, bug-evaluation-fixes-unclosed-assumptions-2026-11-08, website-trpc-batch-size-and-deps-review-leftovers-2026-11-20, website-018-standing-risks-save-toast-and-lint-stack-2026-11-20, and the 11 X-12 names (preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24, slate-formatting-rollback-stored-emoji-read-2026-11-25, fix-desktop-draft-as-typed-residue-2026-11-21, hydrated-recent-ids-not-canonicalised-2026-11-21, mutant-equivalence-by-argument-unverified-2026-11-19, project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22, pusher-message-update-channels-are-public-2026-11-19, qa-014-bc7-closing-observation-and-test-inventory-2026-11-10, send-check-validity-excluded-toast-and-file-upload-2026-11-11, statbot-api-key-env-schema-2026-11-21, website-leftovers-outside-the-formatting-region-2026-11-25).

Two dated basenames are not handoffs and are not under `handoff/`: `slate-editor-design-2026-11-25.md` is at research/closed/, and `slate-editor-rebuild-sizing-2026-11-25.md` is at planning/closed/. Both exist.

## Side observations

- The devops brief cites the critique's Assumption Not Checked at "line 446". That line is inside the cycle 2 pass 2 verdict. The section heading is at crit:523, so the brief's pointer is off.
- Two INBOX entries are stale: INBOX.md:57-60 (the steering/020-rulings.md:319 link; verification/020/steering/an7-stop-refutation.md now exists) and INBOX.md:62-64 (CR:525's link, now correct at CR:529). They are closed in fact, but the entries remain.
- INBOX.md has uncommitted modifications in the shared tree (`git status --porcelain -- INBOX.md` shows ` M`), consistent with uat:377.
