# Brief — implementer, plan 020, M2 fix round for UAT-1 (the lost keystroke) and UAT-2 (React error #185)

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole. Rulings: `steering/020-rulings.md`, its
standing index `steering/020-standing.md`, and the log from block "2026-11-27T14:09Z" to the tail.

From `steering-020`, written 2026-11-27T16:3xZ. Your session name is `implementer-hooks-020`. You are a fresh session: your M2
document `implementation/020-slate-editor-rebuild-m2-implementation.md` (last commit `306951f6`) is your record; read it whole.

## What you fix

- **UAT-1 HIGH**, `uat/020-slate-editor-rebuild-uat.md` § Findings (record `105686e2`, UAT Failed at website `e97cc3b`): in the
  content editor holding `a🙂b`, a click on the emoji picture puts the caret in the void's zero-width text, and a `z` typed next is
  not inserted. AC-2.6's row "a caret placed inside an emoji element" and register B-14 predict `a🙂zb`. Production `48eb60a` does
  the same; the plan claims the behaviour. His ruling: a fix round, on Opus (rulings block "2026-11-27T16:3xZ" names the selection).
- The plan: `planning/020-slate-editor-rebuild.md`, M2, **revision 12** (record `fe796902`; D-10 this round, D-11 UAT-2 joining it),
  approved by the critic (cycle 6 pass 2, `0adaea16`; plan R-33 `55ea0044`). Read the plan's `Revision` at your start; a later one
  is this thread's to tell you about. Its Decisions Register, constraints and Exclusions bind as before.
- **QA's coverage obligations for both reds** are in `qa/020-slate-editor-rebuild-qa.md` § Phase 1 re-key on revision 12 (record
  `94ad70b1`), with QAF-22 and QAF-23. Read that section before writing either red; it governs what counts as a red and as a fix.
- **The red is browser-faithful.** UAT's routing: QA's headless node drive covers a path the browser does not take
  (`verification/020/qa/phase2/caret/probe-base-48eb60a.out.txt`, `qaprobe.caret-in-void.test.ts.txt`). The failing test drives the
  path a real pointer click takes (the selection landing in the void's `data-slate-zero-width` text, then a typed key), is seen red
  at `e97cc3b`, and green at your fix. Where the DOM project cannot reproduce that path faithfully, say so in your document and
  record the browser run that is the red (Test Conventions, environment-fidelity convention).
- **UAT-2 MEDIUM joins this round, by his selection** (rulings block "2026-11-27T17:21Z"): React error #185 ("Maximum update depth
  exceeded") raised as a page error during UAT's caret walk, its stack ending in an editor `onChange` (`uat/020-slate-editor-rebuild-uat.md`
  lines 129-135; `verification/020/uat/walk/c/C3-run2-observed.json`). Production raises it too: 2 of 6 runs of the same walk on
  hooks.gg, every error in the build phase (typing, Enter, Control+Home), `verification/020/steering/uat2-production-walk/`. Reproduce
  it on a development build so the loop is named, fix it with a red that is seen to fail, and record the run at the base beside it.
  The plan's X-20 is being re-folded by the planner to match.
- **M2's cap** (block 14:09Z) holds otherwise. UAT-3 and UAT-4 are Planner batch stated limits (plan R-31), not this round's work. A
  further gap below HIGH you find goes to this thread as a candidate stated limit, not a fix. A class sweep for UAT-1's class is owed
  as on every fix round.
- The flow is decided (AC-2.6, B-14: Discord's behaviour, D-7). A fix that would need a different flow decision comes to this thread
  before code.

## The tree

- Website, `/usr/local/bin/hooks/website`, chain branch `chain/020-slate-editor-rebuild`, HEAD `e97cc3b` (read 16:3xZ), local only.
  Your first act there is `git branch --show-current`; if it is not the chain branch, ask this thread. An untracked `.playwright-mcp/`
  is carried there and is not yours.
- Every test run is capped and in the background (lifecycle `SKILL.md`, Background work; memory caps, block 11-26 17:35Z): one heavy
  job at a time, `--maxWorkers` on every vitest run, `MemoryMax` sized to `free -m` available. Name the projects on every offline run
  and record the exit code beside the counters.

## Context

V-123 runs you on Opus at high effort. His words on the trial: "the implementer fills up in context an order of magnitude faster than
other agents, and a switch to opus mandates that it not do that." Long output, sweeps and mutation runs go to files or helper
subagents.

## Delivery

- Your fix round's report goes to the code reviewer, `code-reviewer-hooks-020`, by SendMessage while that session is live; when no
  reviewer session is live, to `steering-020`, which starts one.
- Owner-needing items, `BLOCKED:` and spawn cues go to `steering-020` by SendMessage.
