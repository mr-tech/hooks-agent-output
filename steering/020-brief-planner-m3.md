# Brief — planner, plan 020 after M2's QA Phase 2

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole.

- **You:** session `planner-hooks-020` (category `slate-editor-rebuild`), cwd `/usr/local/bin/hooks` (the workspace root), spawned fresh. Resume
  from the plan's § Resumption State (`planning/020-slate-editor-rebuild.md`).
- **The seam:** QA Phase 2 is QA Complete for M2 (`qa/020-slate-editor-rebuild-qa.md`, record `95d3309e`; plan row R-28, `db74215e`).
  M2 is the last code milestone. Two plan obligations meet here, each read in the plan itself:
  - M2's **Re-derivation gate** (the paragraph "Re-derivation gate" closing M2): M3 is `PREMISE-STALE` until re-argued.
  - The **Planner batch fold** your Resumption State names, at "the seam after the last milestone's QA Phase 2".
- **Concurrent:** UAT (`uat-hooks-020`) walks M2 from QA's document at the same time. A UAT finding that reaches the plan comes to you
  through the record.
- **Deliver to:** the critic, per the next-act table (the fold's gate read); steering then starts the architect's closing pass. Send
  owner-needing items (`OPEN QUESTION`s, a milestone-level scope delta) and spawn cues to `steering-020` by SendMessage.
