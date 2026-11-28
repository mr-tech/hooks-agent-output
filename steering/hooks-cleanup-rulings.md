# Rulings — steering-hooks-cleanup (project cleanup of the hooks record, 2026-11-28)

Thread: `steering-hooks-cleanup` (cwd `/usr/local/bin/hooks`). Coordinator: `steering-coordinator`.
Cleanup record: `steering/cleanup-2026-11-28.md`; captures under `verification/cleanup-2026-11-28/`.

## 2026-11-28T20:48:45Z — HIS COMMAND, relayed by the coordinator: run /project-cleanup on the hooks record

His words (typed in the coordinator's session): "start a steering session in the hooks project. Tell it to run /project-cleanup"
Source: `/usr/local/bin/statbot/agent-output/steering/coordinator-rulings.md` block 2026-11-28T20:47:35Z (read this turn, lines 1181-1185);
brief `/usr/local/bin/statbot/agent-output/steering/coordinator-briefs/steering-hooks-cleanup.md`. A command the coordinator relays from its
rulings file is acted on as his word here (steering.md, Approvals move verbatim). Per the project-cleanup skill, the request is his word for
the acts the skill names; everything else waits for one closing prompt.
Gates read at start: prompt gate on (`~/.claude/state/prompt-gate-off` absent, ls); usage live, weekly_all 47%, session 2%; OOM count 47.

## 2026-11-28T21:32:06Z — SELECTION (the cleanup's closing prompt, four questions), answered by selection

Put about 21:06Z, answered 21:31Z; ledger `steering/selection-ledger/2026-11-28.md` (this record), block "2026-11-28T21:31Z — steering-hooks-cleanup".
Words his: none beyond the labels; the option texts are this thread's.
1. Tool fixes — options: "Agent: fix both now (Recommended)" (one small fixer chain, fixer and code reviewer, each change under 20 lines
   with its own test; the record's push deploys nothing; the next 06:43 run reads advisories again) / "Agent: fix the audit only" / "Agent:
   leave both written down". **Chosen: "Agent: fix both now (Recommended)".**
2. 16 proposals — "Agent: ask me them now" (groups of up to four per prompt, about four prompts, each accepted change made) / "Agent: keep them
   till I ask (Recommended)" / "Agent: drop them all". **Chosen: "Agent: ask me them now".**
3. Research fix — "Agent: start a researcher now (Recommended)" (replace the two lines with a read that prints no environment values, then
   stop it) / "Agent: leave it for later". **Chosen: "Agent: start a researcher now (Recommended)".**
4. Old branches — "Agent: delete the six (Recommended)" (local only; commits all in master; GitHub copies stay) / "Agent: keep them".
   **Chosen: "Agent: delete the six (Recommended)".**
Words the prompt replaced: (1) `tools/website-dependency-audit.js` (`EXPORTED` needs `pnpm-workspace.yaml` and `patches`, deleted by website
`4897f1c`) and `tools/uat-local-stack.sh` (`rm -f`, lines 152, 297), carrier `handoff/record-tools-defects-carried-from-the-inbox-2026-11-28.md`;
(2) `handoff/record-decisions-carried-from-the-inbox-2026-11-25.md`; (3) `research/codebase-bug-evaluation-2026-11-08.md` lines 241, 253 and
`handoff/bug-evaluation-research-pm2-show-lines-2026-11-10.md`; (4) website `chain/019-slate-formatting-discord-engine`,
`chain/020-slate-editor-rebuild`, `external-message-api`, `redesign`, `regex-refactor`, `shareable-link` (`git branch --merged master`).
Premises read this turn: (1) the cron log's three failed runs and `git cat-file -e origin/master:pnpm-workspace.yaml` exit 128 (this thread);
a `general-purpose-sonnet` refutation ran the tool with its writes sent to scratch: CONFIRMED (exit 1, the same `git archive` error). The
volume limb was read from code (lines 152, 199, 297), not run; pi-batch's probe is cited, not re-run. (2) the handoff read whole.
(3) `grep -n 'pm2 show'` lines 241 and 253; researcher documents after 2026-11-10 by the handoff helper's `git log --diff-filter=A`.
(4) `git branch --merged master --format=… %(upstream:short)` at website `master` `4dcbf7d`: three carry an upstream.

## 2026-11-28T21:39:03Z — SELECTION, the sixteen proposals, group 1 of 4 (the record's own files), answered by selection

Put about 21:37Z, answered 21:38Z; ledger `steering/selection-ledger/2026-11-28.md`, block "2026-11-28T21:38Z — steering-hooks-cleanup".
Carrier: `handoff/record-decisions-carried-from-the-inbox-2026-11-25.md`. Words his: none beyond the labels; option texts this thread's.
1. Evidence logs — "Agent: keep them (Recommended)" (add Statbot's exception; commit the 554 existing logs once, about 1.7 MB) / "Agent: keep
   ignoring them". **Chosen: keep them.** Replaces: `.gitignore` line 21 `*.log`; the statbot record's `!verification/**/*.log`.
2. Inbox header — "Agent: reword the header (Recommended)" / "Agent: leave it as is". **Chosen: reword.** Replaces: `INBOX.md` line 11
   against `~/.claude/skills/inbox-entry/SKILL.md` "Committing it".
3. Red tool test — "Agent: switch both checks on (Recommended)" (from today; about 1 closure in 8 would have failed on 12 November) /
   "Agent: narrow the test instead" / "Agent: leave it failing". **Chosen: switch both on.** Replaces: `tools/check-repo.js` settings
   `headingInstant`, `resumptionStateInstant`; `tools/recordEntrypoints.test.js` line 117's case; planner-PI007's options (a), (b), (c).
4. Old records — "Agent: add correction notes (Recommended)" / "Agent: leave them". **Chosen: add notes.** Replaces:
   `implementation/closed/017-existing-items-backlog-m7-implementation.md` ("does not lint") and `code-review/closed/017-existing-items-backlog-code-review.md`
   ("30 modified or renamed files").
Premises read this turn, and a `general-purpose-sonnet` refutation (21:3xZ): (1) PARTLY — 554 `*.log` under `verification/`, 1,741,073
bytes, 0 tracked, all matched by `.gitignore:21`; the negation un-ignored two sample files in a scratch copy, not run on the record's
tree; two over 200 KB by this thread's python count. (2) CONFIRMED. (3) CONFIRMED (14 of 15 pass; the one failure is the "not armed"
assertion); the statbot record sets both instants (its `tools/check-repo.js` lines 20-21); "1 in 8" is planner-PI007's 11 of 84 (12
November, the statbot record's `verification/PI007/planning/rev3/recent-closures-rs-rerun.out`, not re-run). (4) PARTLY — the lint limb
holds (`verification/017/qa-m7/base-reproduction.out`: 454 files re-linted, 0 differing); the count is 31 modified or renamed (A 30,
M 27, R 4 by `git diff --name-status -M 1ad625e 4b8db9c`), 29 of them lintable — the carrier's own "M 25, R 4" is also wrong.
