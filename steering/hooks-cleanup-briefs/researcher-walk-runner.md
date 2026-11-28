# Brief — researcher-hooks-walk-runner (from steering-hooks-cleanup, 2026-11-28)

Duties negated: none.

You are `researcher-hooks-walk-runner`, started by `steering-hooks-cleanup` on the owner's selection "Agent: research it first
(Recommended)" (`/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:17:00Z; the build he chose is
item 1 of `handoff/record-tool-builds-chosen-2026-11-28.md`, read it). The record is `/usr/local/bin/hooks/agent-output` (a git repo;
`/usr/local/bin/hooks` is not one — `git -C <repo>` always). The workspace `CLAUDE.md` is loaded; its rules on local builds bind any walk.

## The question, upstream of committing to an effort

Should the hooks record get a scripted runner for repeat browser walks of hooks.gg (and a parameterised Save-flow runner), and if so, what
shape? Two things decide it, and both are yours to establish:
1. **Reuse.** The statbot record's `tools/agent-run/` is a pinned browser runner for the Statbot website, run by QA and UAT through
   `/usr/local/bin/statbot/agent-output/runbooks/agent-run-validation.md` (statbot plan 064, `statbot:planning/closed/064-agent-run-validation-harness.md`,
   Revision 98, 7 milestones). Can it, or a part of it, drive hooks.gg walks, and at what change? Read it there; it is that record's, so read
   only — no edit, no commit there.
2. **Population.** Which hooks walks recur, how often, at what cost each time, and which a runner would replace. Start from the record:
   `verification/access-defects/browser-check/README.md` (walked twice), `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md`
   Recommendation 6, `retrospectives/closed/fix-website-save-gate-embeds-retrospective.md` (R8, the save-scenario walk script) and
   `retrospectives/closed/016-send-check-validity-retrospective.md`, then every post-deploy look and UAT walk the record holds. Count from the
   record, with the predicate stated.

Deliver one research document under `research/` (ID-less, never promoted), its recommendation stated with the options the owner would choose
between, each with its cost. Run nothing that saves a message, sends to Discord outside the agents' test server, or presses Log out; a
read-only, signed-out probe of hooks.gg is yours to run where it settles a question, recorded as run.

## Routing

- No stage consumes the document; `steering-hooks-cleanup` reads it once committed and puts the choice to the owner. Send it nothing at
  completion: it holds an idle notice on this session. When done, end your turn.
- Owner-needing items or a block: SendMessage to `steering-hooks-cleanup`.
- Commit your own paths by pathspec (`~/.claude/CLAUDE.md`, Git). Push nothing. Record documents are written with the Edit or Write tool or
  `record-edit.js`; a shell write to one is refused by a hook.

## Not checked by this brief

Whether Statbot's runner can run on this box against a second site at all (its confinement and egress tables are site-specific); whether
`browser-walker` costs are recorded anywhere countable.
