# Brief common — fixer chain walk-harness-production-writes

Read whole before your own brief's lines. Written by `steering-hooks-cleanup`, 2026-11-29.

- **Determination, stage set, scope, hazards:** `/usr/local/bin/hooks/agent-output/steering/walk-harness-production-writes-rulings.md`,
  block 2026-11-29T08:35:07Z, read whole, and every later block. Stage set: fixer → code reviewer → QA Phase 2 → QA's verdict at the
  tip steering pushes → steering's push (deploys nothing).
- **His words:** `/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, blocks 2026-11-29T08:18:23Z (his standing ruling)
  and 08:24:24Z (his selection). Read the premises block 08:23:25Z there too: the refutation that found the `about:blank` beacon.
- **The tool's history:** the released chain `record-walk-harness`: `implementation/closed/record-walk-harness-implementation.md`,
  `code-review/closed/record-walk-harness-code-review.md`, `qa/closed/record-walk-harness-qa.md`, and its rulings
  `steering/record-walk-harness-rulings.md`. The guard's bound is ruled there (blocks 02:51:24Z and 03:26:13Z). Its method notes stand:
  controls through `verification/record-walk-harness/controls-driver.py`, sharded, because `mutation-run.py` refuses this record (two
  tracked `.pyc` files were untracked at `68f4ca7e`; whether it still refuses is yours to read).
- **Where the code lives:** the shared record repository `/usr/local/bin/hooks/agent-output`, on `master`, over the chain's paths alone.
  No branch is created or switched. `git -C <repo>` always. Commit by pathspec, with `git diff <path>` read before each commit.
- **Precedent for the webhook check:** `verification/016/corpus/resend.py` lines 22 and 62 (the test server's guild id; the `guild_id`
  read before a send). The test server is `servers[0]` of `~/.claude/skills/discord-test-browser/test-estate.json`. Read key names there,
  never a credential.
- **Architecture citations:** none. `architecture/` names no walk tooling (the scope sweep, section 4). Standing prohibitions relied on:
  `~/.claude/CLAUDE.md` § "Outbound messages" (a message that reaches a real person is the owner's to send; the Discord test server is
  the agents'), and the workspace `CLAUDE.md` § "Local builds of `website`".
- **Not checked by this brief:** whether a live write on production passes today; the shape of Discord's webhook GET response at today's
  API version; whether `mutation-run.py` still refuses the record.
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage. No status reports.
- **Fan-out work** (guidance composed by steering, on the owner's command in `steering/hooks-cleanup-rulings.md`, block
  2026-11-29T15:34:32Z): before you launch work that splits into independent runs (mutant shards, probe or suite matrices), send
  `steering-hooks-cleanup` its size and your planned split. Steering consults the `parallelizer` session about dividing it, possibly
  across other machines, and replies.
- **Record writes:** record documents are written with the Edit or Write tool only (the record-write gate). A changelog stamp comes from
  `date -u` (the stamp gate).
