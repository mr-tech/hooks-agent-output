---
UUID: 0b52b2b4
Status: Open
Status-Detail: "The walk harness's guard attack (28 browser and Node-side write forms in three context modes) exists only as stage-local probe copies. Owed: one opt-in command that runs it with its red control. Blocks nothing released."
Owning-Stage: planner (the stage that writes the next walk-harness chain's work; where steering routes that chain to a fixer, the fixer)
Review-Trigger: when tools/walk-harness/walk-harness.js's browser guard (decide, browserArgs, relay, readNetLog, unseenOf) is next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first
---

# Handoff — the walk harness's guard attack as one opt-in command

## What is seeded

The walk harness's write guard (`tools/walk-harness/walk-harness.js`, released at the hooks record's `f4dbd512`) was attacked by a
matrix of write forms in each chain stage that judged it. The standing suite has one case per form, but not the matrix. So each stage
copied and extended the previous stage's probe:
- `verification/walk-harness-production-writes/code-review/attack.js` (20 forms);
- `verification/walk-harness-production-writes/code-review/re-review-3970bd50/attack2.js` (25);
- `verification/walk-harness-production-writes/code-review/round-2-9eff083f/attack3.js` (29);
- `verification/walk-harness-production-writes/architecture/attack3-probe.js` (27);
- `verification/walk-harness-production-writes/qa/refute-probe.js` (28: the architect's 27 plus steering's `blank-keepalive-fetch`).

Owed, at the trigger:
1. One opt-in command runs the 28 forms of `verification/walk-harness-production-writes/qa/refute-probe.js` against a loopback TLS Discord stand-in, in the clean context, a
   fresh persistent profile and a persistent scratch profile seeded on loopback. The relay reaches the stand-in through
   `internal.discordNet`. Node-side targets use loopback names only. No test account's profile is copied. Two places would fit: a
   case in `tools/walkHarness.test.js` behind an environment switch, as `WALK_HARNESS_TIMED` gates the time-based cases, or a script
   under `tools/walk-harness/`.
2. It passes when every form in every context has no foreign webhook write delivered, no browser connection to a Discord host, no
   token in `result.json`, and the expected `writes.unseen`. It reports a per-form table.
3. Its red control is the harness with a guard fix reverted: QA's red row at `3970bd50`, where 2 of 2 refutation forms were delivered
   uncounted. The command shows that control failing before it is relied on.
4. The usage or the README row names the command, so the next change to the guard runs it as one command and does not rebuild the
   matrix.

## Evidence

- `qa/closed/walk-harness-production-writes-qa.md`, "Refutation probes and the webhook check, both directions": the 28-form table in
  three contexts at `07781013`, and the red row at `3970bd50`.
- `architecture/closed/walk-harness-production-writes-architecture-findings.md`, "Instrument whose result shows the class closed",
  item 3: the three contexts and the pass condition.
- The probe files listed above, under `verification/walk-harness-production-writes/`.

## Origin

`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-2-retrospective.md`, Testing by Hand and Recommendation 7, written by
`retrospective-walk-harness-production-writes` for the fixer chain `walk-harness-production-writes`.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T16:25 | retrospective-walk-harness-production-writes | Opened from the retrospective's Recommendation 7; Owning-Stage planner. |
