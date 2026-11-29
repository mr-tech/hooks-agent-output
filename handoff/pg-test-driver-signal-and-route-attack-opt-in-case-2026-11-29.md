---
ID: n/a
Origin: fixes-2026-11-29-steering-hooks-cleanup-3
UUID: 083ba5f9
Status: Open
Status-Detail: "Lift the code review's real-daemon signal sweep and parse re-attack, and the demonstration's status-list comparison, into opt-in commands of tools/pgTestDriver.test.js, each with its red control. Nothing blocks on it."
Owning-Stage: planner
Review-Trigger: when tools/pg-test-driver.js's signal handling (`finish`, `run`, the signal handler) or its argument parsing (`parseArgs`, `testSpec`, `assertLoopback`) is next edited, or when a hooks steering thread next scopes record-tool work in tools/pg-test-driver, whichever comes first
---

# Handoff: opt-in attack cases for tools/pg-test-driver

## What is seeded

The chain `pg-test-driver` found its two HIGH findings (CR-1, a container leaked by a signal during `docker run`; CR-2, the loopback
refusal bypassed by `--env DATABASE_URL=…`) only through the code reviewer's hand probes, and QA and the fixer re-ran those probes by
hand at later SHAs. The standing suite holds one case per finding, at one timing and one input form. The attacks themselves are not
in the suite:
- `verification/pg-test-driver/code-review/probe-real-signal.js`: a real-daemon sweep of 21 signal delays (0–2500 ms), counting
  containers left. Round 1 left 3 of 13; the fix left 0 of 21 (`probe-real-signal-sweep-6fa2451b.txt`).
- `verification/pg-test-driver/code-review/probe.js` and `parse-reattack-6fa2451b.txt`: the wider refusal input set (four `--env`
  keys, seven destination forms, an absent `--schema-sql`).
- The demonstration comparison (sorted `status fullName` lists `cmp` against the runner's JSON), done by hand by the fixer, QA Phase 2
  and QA Phase 3.

The next chain on this tool lifts each into an opt-in case under `PGTD_REAL_DOCKER=1` (the sweep, the demonstration) or the default
suite (the parse re-attack, which needs no daemon), each shown red against the pre-fix tool at `645ad192` or a one-line mutant.

## Evidence

`code-review/closed/pg-test-driver-code-review.md` (CR-1, CR-2, CR-3 and their re-attacks); `qa/closed/pg-test-driver-qa.md` (C3);
`qa/closed/pg-test-driver-release-2026-11-29.md` (step 3); `retrospectives/fixes-2026-11-29-steering-hooks-cleanup-3-retrospective.md`,
Testing by Hand.

## Origin

Retrospective `fixes-2026-11-29-steering-hooks-cleanup-3`, Recommendation 7.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T22:58 | retrospective | Created from the retrospective's Testing by Hand section. |
