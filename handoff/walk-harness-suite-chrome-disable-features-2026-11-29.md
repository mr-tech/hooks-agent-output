---
UUID: 7019765f
Status: Open
Status-Detail: "The walk-harness suite's Chrome runs without Playwright's own disabled features: the fixture's one --disable-features switch replaces Playwright's list. Owed: a scoping of the fix; blocks nothing released."
Owning-Stage: steering (the hooks record's steering thread, to scope as record-tool work)
Review-Trigger: when tools/walkHarness.test.js's browser launch arguments (its --disable-features line) are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first
---

# Handoff: the walk-harness suite's Chrome loses Playwright's disabled features

## What is seeded

`tools/walkHarness.test.js` (line 136 at record `5fe0955c`) launches Chrome with
`--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable`. Chrome honours only the **last** `--disable-features` switch on
its command line, and Playwright puts its own `--disable-features=<list>` first, so the fixture's switch replaces Playwright's whole
list rather than adding to it. Playwright's list includes, among others, `AvoidCorsURLLoaderRestartOnRedirect`, which it disables
because Chromium aborts preflighted cross-origin redirects under Fetch interception — the interception the harness's write guard runs
on. So the suite's browser differs from the one a production run of the harness gets (a production run passes no such switch): a case
on a redirect path under interception can pass or fail in the suite for a reason a real run does not share.

The work: make the suite pass one merged switch — Playwright's own list, read from the pinned `playwright-core` (not copied by hand
from memory), plus `HttpsUpgrades,HttpsFirstBalancedModeAutoEnable` — or an equivalent that keeps Playwright's list intact; show the
suite's counts and exit code unchanged before and after, and show one redirect-path case's behaviour under both launches. It is the
suite's fidelity, not the harness's behaviour: `walk-harness.js` itself passes no `--disable-features`.

## Evidence

- Probe `order.js` (fixer-walk-harness-production-writes, session scratchpad, quoted in
  `implementation/walk-harness-production-writes-implementation.md`, Diagnosis, the rejected `KeepAliveInBrowserMigration` fix): with a
  second `--disable-features` switch alone, a plain `goto('http://hooks.gg/')` failed `net::ERR_BLOCKED_BY_CLIENT`; with the flags
  merged into one switch it did not. That run is what shows Chrome reads only the last switch here. The probe file itself was not kept
  (the scratchpad was cleared before the chain's next round); its output stands only as quoted there.
- The launch line: `tools/walkHarness.test.js` line 136, present since the `record-walk-harness` chain.

## Origin

`implementation/walk-harness-production-writes-implementation.md`, "Found on the way, outside the five items", finding 2; ruled out of
scope to a handoff by `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T09:50:59Z.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T09:57 | fixer-walk-harness-production-writes | Opened on steering's ruling (block 2026-11-29T09:50:59Z). |
