# Brief — UAT, plan 020 (the editor rebuild)

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole.

- **You:** session `uat-hooks-020` (category `slate-editor-rebuild`), cwd `/usr/local/bin/hooks` (the workspace root; use `git -C <repo>`).
- **Start on** QA Phase 2's committed document, `qa/020-slate-editor-rebuild-qa.md` (record `95d3309e`, Status QA Complete,
  `Verified-At` as its header gives it), and the plan `planning/020-slate-editor-rebuild.md` at the revision its header names. Its UAT
  register (blocking release conditions, B-1 to B-14, and the Assumption Not Checked lines it routes to you) is the walk list; read it
  there.
- **Walk scripts:** the plan's M2 "Stops for this milestone", item "Walk scripts reused", names 019's scripts and `tools/uat-local-stack.sh`.
- **Box memory** (rulings block "2026-11-26T17:35Z"): one heavy job at a time; `--maxWorkers` on every vitest run and `MemoryMax`
  sized to `free -m` available on any capped run. Other chains share this box.
- **Concurrent:** a planner pass on the plan (M3's re-derivation gate and the Planner batch fold) runs beside your walk; it touches no
  M2 code or criterion.
- **Deliver to:** devops, per the next-act table. Send owner-needing items, a walk he must perform, and spawn cues to `steering-020`
  by SendMessage.
