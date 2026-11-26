# Brief — implementer, plan 020 (the editor rebuild)

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole. Rulings: `steering/020-rulings.md`.

From `steering-020`, written 2026-11-26T13:4xZ. Your session name is `implementer-hooks-020`.

## What you implement

- The plan: `/usr/local/bin/hooks/agent-output/planning/020-slate-editor-rebuild.md`, **revision 8** (record `2db817c6`), milestone
  **M2**. M1, the analysis, is done (`analysis/020-slate-editor-rebuild-analysis.md`). Read the plan's Decisions Register, the
  constraints that narrow what may be reconsidered (R-17 and the block-13:41Z row among them), Exclusions X-1 onward and the "Owed
  re-verdicts" table before code.
- Pre-code gates on revision 8, each read by this thread at its document: critique `critiques/closed/020-slate-editor-rebuild-critique.md`
  APPROVED (record `057392ad`); architecture findings `architecture/020-slate-editor-rebuild-architecture-findings.md` APPROVED
  (record `dbd0f2a0`); QA Phase 1 `qa/020-slate-editor-rebuild-qa.md`, Awaiting Implementation (record `489678f3`). The start is
  recorded in rulings block "2026-11-26T13:45Z".
- The stage set and scope are the common part's (block 02:15Z governs). A change outside the scope statement, a `package.json` edit,
  or a touch of `src/utils/markdown/**` comes to this thread before you make it.

## The tree

- Website, `/usr/local/bin/hooks/website`, on the chain branch `chain/020-slate-editor-rebuild`, cut by this thread from `48eb60a`
  (`origin/master`). Your first act there is `git branch --show-current`; if it is not the chain branch, ask this thread.
- The lockfile is `48eb60a`'s; nothing changed across the switch.
- Every test run is capped and run in the background (lifecycle `SKILL.md`, Background work): this box took two box-wide
  out-of-memory kills today from another chain's uncapped vitest suite (rulings block 10:46Z). Name the vitest projects on every
  offline run (`--project node --project dom`), and record the exit code beside the counters (Test Conventions).

## Before code on a user-visible flow

M2 changes the message editor, a user-visible surface. Send this thread your flow questions for the flows that hold a decision, by
SendMessage. Record the rest in your document. The flows that hold a decision wait for his answers.

## Context

V-123 runs you on Opus at high effort (`~/.claude/agents/TODO.md` row V-123). His words on the trial: "the implementer fills up in
context an order of magnitude faster than other agents, and a switch to opus mandates that it not do that." Long suite output, sweeps
and mutation runs go to files or helper subagents, and your context reads their summaries.

## Delivery

- Your report goes to the code reviewer, `code-reviewer-hooks-020`, by SendMessage when that session is live. When no reviewer
  session is live, send it to `steering-020`, which starts one.
- Owner-needing items, `BLOCKED:` and spawn cues go to `steering-020` by SendMessage.
