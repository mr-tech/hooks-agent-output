---
UUID: 82da58e8
Status: Open
Status-Detail: "A walk-harness run whose process gets SIGTERM or SIGHUP mid-step can end 'pass', exit 0, against a browser Playwright already closed. Owed: a scoping of whether a signalled run stops with its own stop kind; blocks nothing released."
Owning-Stage: steering (the hooks record's steering thread, to scope as record-tool work)
Review-Trigger: when tools/walk-harness/walk-harness.js's runWalk stop handling or its browser launch options are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first
---

# Handoff: a walk-harness run signalled mid-step can end `pass`

## What is seeded

`tools/walk-harness/walk-harness.js` launches Chrome through the pinned `playwright-core` 1.65.1 with Playwright's default signal
handling (`handleSIGINT`, `handleSIGTERM`, `handleSIGHUP` all true; `runWalk` passes none of them). In the pinned bundle
(`lib/coreBundle.js`):
- `sigintHandler` closes the browser, then ends the process with `processExit(130)`.
- `sigtermHandler` and `sighupHandler` only call `gracefullyCloseAll()`. They close the browser and **leave the process running**.

So when the harness's process gets SIGTERM or SIGHUP mid-step, the step goes on against a closed browser. A step that does not touch
the page again returns its own result, and its screenshot fails into `row.error`, which does not change `row.result`. If that result is
`pass`, the run ends `status: "pass"`, exit 0. Its result reads as a passing walk, though the walk was cut short.

The work: scope whether a signalled run should stop. One option is a stop kind of its own (for example `signalled`), set from a handler
the harness installs for SIGTERM and SIGHUP, with the status `stopped` and exit 1. Another is to pass `handleSIGTERM` and `handleSIGHUP`
as `false` and handle both itself. Whichever form is chosen:
- the network-log reconciliation must still run on that path, reading the log after the browser has closed and removing the log
  directory, as the run does today;
- a case or probe must show a SIGTERM and a SIGHUP mid-step each ending `stopped`, non-zero, its log directory removed;
- a SIGINT must still exit 130.

This changes the run's stop status, not what it counts. On this path the network log is still read, so a write is not left
uncounted by it.

## Evidence

- Exit probe, `verification/walk-harness-production-writes/netlog-round/probes/exitprobe.py`, run on a `git archive` export of record
  `18f85e04` (the harness as at `9eff083f`): `probes/exitprobe-fix.json` shows SIGTERM exit 0, SIGHUP exit 0, SIGINT exit 130, the
  run's own log directory removed after each. Its step waits 60 s after loading the page, then returns `pass`.
- The pinned bundle (`lib/coreBundle.js` of `playwright-core` 1.65.1 as `npm ci` installs it beside the harness, untracked): `sigintHandler`, `sigtermHandler`,
  `sighupHandler`, and `addProcessHandlerIfNeeded`, read at the fixer's design round.
- The signal path is unchanged since `3970bd50`. The design round added only the log read and removal on it.

## Origin

`implementation/walk-harness-production-writes-implementation.md`, "Found on the way, outside the five items", item 5, raised in the
design round by `fixer-walk-harness-production-writes`. Ruled a handoff, option (b), by `steering-hooks-cleanup`:
`steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T13:19:35Z.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T13:20 | fixer-walk-harness-production-writes | Opened on steering's ruling (block 2026-11-29T13:19:35Z), from found-on-the-way item 5. |
