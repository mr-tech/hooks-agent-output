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
