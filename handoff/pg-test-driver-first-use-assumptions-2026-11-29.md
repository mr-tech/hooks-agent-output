---
UUID: 98ae799f
Status: Open
Status-Detail: "Three assumptions the pg-test-driver chain left unchecked: the tool at the other runners' commits, the store packages surviving until next use, and a reader of run.json error beside signal. Each is falsified or confirmed by the first use named in the trigger; nothing blocks on it."
Owning-Stage: the first stage that runs tools/pg-test-driver at a new commit
Review-Trigger: when a stage next runs the record's tools/pg-test-driver at a website commit other than d597734 or b663b35, or when this box's pnpm store is pruned, or when a reader of run.json's `error` field is written
---

# Handoff: first-use assumptions of tools/pg-test-driver

## What is seeded

The record tool `tools/pg-test-driver.js` (chain `pg-test-driver`, released with the record's `master` at `e693b242`) was verified at
website commits d597734 and b663b35 only, with the store as it stood at release. Three assumptions stay open. The first stage to meet
one checks it and writes the result into this note's changelog.

**(a) The other runners' commits.** The tool's offline install and its fixed vitest invocation (`--project node`, the export's own
`vitest.config.ts`, the test placed at `src/server/__tests__/<basename>`) are assumed to serve the runners' other commits as they serve
d597734 and b663b35 (and 787bec5, from the fixer's run). Untested: 12bcd75 and 2e50cd9, the `fix-recent-message-ids` commit, and the
four `017` runners' commits.
- Falsity signature: at one of them, the tool exits 3 at `pnpm install` with `ERR_PNPM_NO_OFFLINE_TARBALL`, or vitest reports no test
  files or a status list different from that runner's record.
- Owner: the first stage that runs the tool at a new commit. The tool's Limits line already states the store dependence.
- Production instrument: none applies (a record tool; nothing deploys).
- Source: `qa/closed/pg-test-driver-qa.md`, "Assumption Not Checked".

**(b) The store fill survives.** The tool's offline install is assumed to find, until the tool is next used, the packages the online
store fill added under the 19:51:13Z selection (`steering/pg-test-driver-rulings.md`). The store is shared box state, and a `pnpm store
prune` would empty it of them.
- Falsity signature: `ERR_PNPM_NO_OFFLINE_TARBALL` at d597734 or b663b35 in a later run.
- Owner: the first stage that runs the tool after the release push. The Limits line already names the store dependence.
- Production instrument: none (nothing deploys).
- Source: `qa/closed/pg-test-driver-release-2026-11-29.md`, "Assumption Not Checked".

**(c) `run.json` `error` beside `signal`.** The only signal-exit text an operator reads is `stopped by <SIGNAL>`; `run.json` `error`
still carries the stopped step's message beside `signal`. No reader of `run.json` `error` exists at the release tip. This is a stated
limit for the first consumer.
- Falsity signature: a caller or tool that reads `run.json` `error` alone and reports a signal exit as a staging failure.
- Owner: the stage that writes the first reader of `run.json`.
- Source: `code-review/closed/pg-test-driver-code-review.md`, "Assumption Not Checked", sub-entry 2 (dispositioned at
  `qa/closed/pg-test-driver-release-2026-11-29.md`: no reader exists at the tip).

## Evidence

The three source documents above, each at its closed path; the tool and its test at `tools/pg-test-driver.js` and
`tools/pgTestDriver.test.js` (`git ls-tree e693b242 tools/`).

## Origin

Fixer chain `pg-test-driver`, closed 2026-11-29 by `steering-hooks-cleanup`: QA Phase 2, QA Phase 3 and the code review's last note.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T22:50 | steering-hooks-cleanup | Created at the chain's closure, carrying the three open assumptions from their closed documents. |
