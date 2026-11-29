# Brief common — fixer chain pg-test-driver

Read whole before your own brief's lines. Written by `steering-hooks-cleanup`, 2026-11-29.

- **Determination, stage set, scope, exclusions, paths, hazards:** `/usr/local/bin/hooks/agent-output/steering/pg-test-driver-rulings.md`,
  block 2026-11-29T18:12:29Z, read whole, and every later block. Stage set: fixer → code reviewer → QA Phase 2 → QA's verdict at the tip
  steering pushes → steering's push of the record's `master` (deploys nothing).
- **His words:** `/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, blocks 2026-11-28T22:10:50Z (he chose the build)
  and 2026-11-29T18:12:29Z (he placed it in the record). The scoping's evidence: `verification/pg-test-driver/scoping/` (four files).
- **The runners it replaces the staging of:** `verification/fix-personal-message-access/{pg,pg-read-race-983681c,qa,code-review}/`,
  `verification/fix-get-one-absent-not-found/`, `verification/fix-recent-message-ids/`, and in `verification/017/` the
  `code-review/m5/attack`, `m5-pg`, `qa-m5/pg-lane` and `steering-refute-access` runners (`scoping/site-sweep.md` §2b). Read; never edit.
- **Where the code lives:** the shared record repository `/usr/local/bin/hooks/agent-output`, on `master`, over the chain's paths alone.
  No branch is created or switched. `git -C <repo>` always. Commit by pathspec, with `git diff <path>` read before each commit.
- **Vitest runs:** every vitest run passes `--maxWorkers=$(( $(nproc) - 4 ))` (his ruling, `steering/hooks-cleanup-rulings.md`, block
  2026-11-29T11:19:13Z). The tool's own vitest invocation carries it too (scope item 1).
- **Architecture citations:** none. `architecture/` names no test-database tooling (`scoping/record-read.md` item 2). Standing
  prohibitions relied on: the workspace `CLAUDE.md` § "Local builds of `website` — before the first save" (move `"Messages_id_seq"` past
  production's range; `.env.local` holds credentials: read key names, hosts and ports only, never a value) and § "Builds and lints run in an
  export" (`pnpm install --frozen-lockfile --offline --ignore-scripts` in a `git archive` export, never the shared tree).
- **Not checked by this brief:** whether every one of the ten runners' tests passes through one tool unchanged; whether the schema each
  runner loaded matches its commit's pinned schema; whether this box's pnpm store still holds every lockfile's packages offline.
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage. No status reports.
- **Fan-out work** (guidance composed by steering, on the owner's command in `steering/hooks-cleanup-rulings.md`, block
  2026-11-29T15:34:32Z): before you launch work that splits into independent runs (mutant shards, probe or suite matrices), send
  `steering-hooks-cleanup` its size and your planned split. Steering consults the `parallelizer` session about dividing it, and replies.
- **Background runs:** every container and process you start is removed by the run that started it, and every long run is capped
  (lifecycle `SKILL.md`, Background work). The kernel log's OOM count is read by steering at each check.
- **Record writes:** record documents are written with the Edit or Write tool only (the record-write gate). A changelog stamp comes from
  `date -u` (the stamp gate).
