# Brief common — fixer chain local-stack-extras

Read this whole file before your own brief's lines. Written by `steering-hooks-cleanup`, 2026-11-29.

- **Determination:** `/usr/local/bin/hooks/agent-output/steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, read whole,
  and every later block. It holds the stage set, the scope's five items, the exclusions, the paths, what was and was not checked, and the
  hazards.
- **Stage set:** fixer → code reviewer → QA Phase 2 → devops for the record's `master`, with QA Phase 3 on the tip it assembles. The push
  deploys nothing, because the record has no workflows.
- **His words:** `/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, blocks 2026-11-28T22:10:50Z (he chose the build)
  and 2026-11-29T23:12:56Z ("continue").
- **Scoping evidence:** `verification/local-stack-extras/scoping/sweep.md`.
- **Sources of the three parts:** read them; never edit them.
  - `retrospectives/closed/fix-website-save-gate-embeds-retrospective.md` line 129 (R5);
  - `retrospectives/closed/fixes-2026-11-23-steering-hooks-fixer-3-retrospective.md` lines 216 and 261-264;
  - `retrospectives/closed/fix-uat-local-stack-id-sequence-retrospective.md` lines 78 and 103.
- **Where the code lives:** the shared record repository `/usr/local/bin/hooks/agent-output`, on `master`, over the chain's paths alone.
  No branch is created or switched. Always use `git -C <repo>`. Commit by pathspec, and read `git diff <path>` before each commit.
- **Standing prohibitions relied on:** the workspace `CLAUDE.md` (`/usr/local/bin/hooks/agent-output/CLAUDE.md`):
  - § "Local builds of `website` — before the first save", read whole: move `"Messages_id_seq"` past production's range; `.env.local`
    holds credentials, so read key names, hosts and ports only, never a value; a local walk never presses Log out.
  - § "Builds and lints run in an export": run `pnpm install --frozen-lockfile --offline --ignore-scripts` in a `git archive` export,
    never in the shared tree.
- **Architecture citations:** none. `architecture/` names no local-stack tooling (0 hits, `sweep.md` §5).
- **Not checked by this brief:** the determination's "Not checked" list.
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage. Send no status
  reports.
- **Fan-out work** (guidance composed by steering, on the owner's command in `steering/hooks-cleanup-rulings.md`, block
  2026-11-29T15:34:32Z): before you launch work that splits into independent runs (mutant shards, probe or suite matrices), send
  `steering-hooks-cleanup` its size and your planned split. Steering takes it to the `parallelizer` consult (through the coordinator
  while that session is not running) and replies.
- **Background runs:** every container, process and export you start is removed by the run that started it. Every long run is capped
  (lifecycle `SKILL.md`, Background work), a `next dev` above all. Steering reads the kernel log's OOM count at each check.
- **Record writes:** write record documents with the Edit or Write tool only (the record-write gate). Take a changelog stamp from
  `date -u` (the stamp gate).
