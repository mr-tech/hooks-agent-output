---
UUID: 75cdecd4
Status: Open
Status-Detail: "A killed walk-harness run leaves Chrome's and Playwright's own temporary directories in /tmp, which the harness's start-of-run sweep does not remove. None held a webhook token when measured; on a real walk a cache entry or history row might, which is not measured. Owed: measure that, and if it can, scope a clean-up; and decide the sweep's bare-pid key (item 4). Blocks nothing released."
Owning-Stage: steering (the hooks record's steering thread, to scope as record-tool work)
Review-Trigger: when tools/walk-harness/walk-harness.js's sweepNetLogs or its browser launch options are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first
---

# Handoff — a killed walk-harness run leaves the browser's own temporary directories

## What is seeded

When a `tools/walk-harness/walk-harness.js` run is killed (SIGKILL, or a supervisor's timeout kill of its process group), the harness's
own network log is removed at the next run's start by `sweepNetLogs`, whose remedy covers only `walk-harness-netlog-<pid>-XXXXXX`
directories. The browser the run launched also leaves its own temporary directories, which nothing removes:
`.org.chromium.Chromium.*`, `playwright-artifacts-*`, and in a clean context a `playwright_chromiumdev_profile-*` user-data directory.
In a real walk, a page's cache entry or history row could hold a Discord webhook URL, whose path carries the webhook's token.

Owed, at the trigger:
1. Measure whether a real walk's leftover browser directories hold a webhook URL (`webhooks/<digits>/<token>`) after a kill, without
   printing contents. Such a walk is one that sends through the harness's relay to a test-server webhook.
2. If they can, scope a clean-up the harness can attribute to its own run: for example, the launch's temporary directories named
   or rooted under the run's pid directory, so that the same sweep removes them. Directories that other sessions' browsers made are
   not this tool's to remove.
3. If they cannot, close this handoff as Addressed, citing the measurement.
4. The sweep's own liveness key (code review CR-7 LOW, `code-review/walk-harness-production-writes-code-review.md` at `d9bc5949`):
   `sweepNetLogs` judges a `walk-harness-netlog-<pid>-XXXXXX` directory's run by its bare pid. (a) Under pid reuse, a dead run's log
   is kept, past "the next run's start" the usage states, until the unrelated process holding that pid ends. (b) A run in another
   pid namespace sharing `/tmp` can read a live run's pid as dead and remove its log, and that run stops `count-unverified`, which
   fails closed. Nothing on the box runs the harness that way today. At the trigger, decide whether to key the directory with the
   pid's start time and namespace, or to state (a) and (b) in the usage.

## Evidence

- `architecture/walk-harness-production-writes-architecture-findings.md`, AR-8 INFO (record `a010bd1`): measured before 14:18Z on
  2026-11-29, 2035 such directories in `/tmp` (1007 of them profiles); `grep -rqa "webhooks/[0-9]"` matched in 0 of them (contents
  not printed).
- `implementation/walk-harness-production-writes-implementation.md` at record `595dea49`: the fixer named 1025
  `.org.chromium.Chromium.*` and `playwright-artifacts-*` directories, owner `dev`, dated from 2026-11-19 on, and did not attribute
  them one by one.
- Most of these directories come from every browser-driving session on the box, not only this harness, so they are not removed here
  (`steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T14:16:48Z).

## Origin

Fixer chain `walk-harness-production-writes`: the fixer's AR-5 round (Handoff-At `07781013`) and the architect's AR-5 delta read
(AR-8). Ruled to a handoff by `steering-hooks-cleanup` (rulings block 2026-11-29T14:19Z).

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T14:19 | steering-hooks-cleanup | Opened from AR-8 INFO (architecture findings, `a010bd1`); Owning-Stage steering. |
| 2026-11-29T14:20 | steering-hooks-cleanup | Item 4 added: CR-7 LOW (the sweep's bare-pid liveness key), routed here by steering's rulings block 2026-11-29T14:20:23Z; the trigger already names `sweepNetLogs`. |
