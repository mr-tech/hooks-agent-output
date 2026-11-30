# hooks-cleanup — rulings in force

Rewritten whole at every touch; declarative; each entry points into `steering/hooks-cleanup-rulings.md` by block heading time.

As of: 2026-11-30T23:41Z (rulings file through block 2026-11-30T23:41:36Z)

## In force

- The 98% `weekly_all` close of steering.md's Usage gates is lifted until the weekly reset (read as 2026-12-05T17:00Z). The 90%
  session-limit hold stands. His words, relayed by the coordinator: "lift the 98% gate until it resets."
  (`statbot:steering/coordinator-rulings.md` block 2026-11-30T23:41:14Z; this file's block 2026-11-30T23:41:36Z)

- Work that cuts future work time (PI008) goes first wherever it competes for a shared resource: the parallelizer, the 12 local CPUs,
  a shared tree, steering attention. PI008's asks of the hooks record come first. Other chains keep moving on what it leaves. His
  words, relayed by the coordinator: "orchestrate all the efforts and agents to prioritize work that decreases the time of future work
  (i.e., PI008) …" (`statbot:steering/coordinator-rulings.md` block 2026-11-30T08:02Z). (block 2026-11-30T08:03:24Z)

- A test step may file save, delete or send on production hooks.gg as a test account, as a standing rule. His words: "a test step may file
  save, delete or send on production hooks.gg as a test account as a standing rule". Read as already bounded: a send reaches only the
  agents' Discord test server, and the kept profile stays test account 1's. (block 2026-11-29T08:18:23Z)
- Local test, suite and mutation runs are allowed, with all local runs together using at most 12 workers. His words, relayed by the
  coordinator: "I'm allowing runs on this machine of no more than 12 CPUs" (`statbot:steering/coordinator-rulings.md` block
  2026-11-30T07:48Z). Before any local run over 1 worker, the stage asks `parallelizer` directly, naming its worker count. The
  parallelizer keeps the local total at 12 or under and decides local or off-box. His words: "the parallelizer should be the one
  deciding, not you" (coordinator block 2026-11-30T07:49Z). Builds and installs run one at a time and count as 2, and the memory terms stand. Off-box runs through
  the parallelizer stay available. This replaces the 4-worker local limb of the 05:45:46Z ruling, which itself replaced the
  `$(( $(nproc) - 4 ))` cap. Every later brief of a stage that runs tests cites the block. (blocks 2026-11-30T05:46:29Z,
  2026-11-30T07:48:47Z, 2026-11-30T07:49:20Z)
- Before a stage launches work that splits into independent runs (mutant shards, probe or suite matrices), steering consults `parallelizer`
  by SendMessage, and each brief says such a stage sends its plan first. His words: "In the future, consult with `parallelizer` on this kind
  of work." While the session is not running, the consult goes through the coordinator. (blocks 2026-11-29T15:34:32Z, 2026-11-29T23:12:56Z)
- Steering stays light. His words: "steering agents should be notoriously light, as they're mostly about steering." A fast-filling thread
  has its cause evaluated and mitigated. Reads are kept to the tail needed; larger reads, publish cycles and screenshot viewing go to a helper
  subagent that returns the conclusion. (block 2026-11-29T22:02:48Z)
- M-001 (8 conditional axios advisories under paracord) is carried to the next website change; no deploy now. The next website chain takes the
  `pnpm.overrides` `"paracord>axios": "^1.18.0"` entry with it, via `handoff/website-paracord-axios-override-2026-11-29.md`. A website `master`
  push deploys production and takes his approval. (block 2026-11-29T08:48:07Z)
- `handoff/backfill-valid-guard-has-no-db-backed-instrument-2026-08-26.md` stays open; it comes up again when the backfill script changes or a
  harness is proposed for it. (block 2026-11-29T18:12:29Z)

## Open items held by this thread

- None. The record-tool builds he chose (block 2026-11-28T22:10:50Z) are all released, and their carrier is closed
  (`handoff/closed/record-tool-builds-chosen-2026-11-28.md`).

## Sentences removed from briefs

None recorded.
