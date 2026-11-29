---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Status: Active
Status-Detail: "Symptomatic issue review of the browser-write class (CR-1, CR-4) at 3970bd50. The design generates the class, so closing it is a design change. Consumed by fixer-walk-harness-production-writes; steering-hooks-cleanup rules between a fixer round and a re-scope."
Reviewed-At: "3970bd50 — repos=agent-output"
---

# Architecture findings: walk harness — writes the browser guard does not see

**Review mode**: symptomatic issue review (architect.md, Reviews). The trigger is `steering/walk-harness-production-writes-rulings.md`,
block 2026-11-29T11:11:18Z.
**Code read**: `tools/walk-harness/walk-harness.js` at `3970bd50` (`git show`; `git diff --quiet 3970bd50 HEAD -- tools/walk-harness`
exit 0 at the start of this pass), and `runWalk` throughout. Pinned `playwright-core` 1.65.1, `lib/coreBundle.js` in
`tools/walk-harness/node_modules`.
**Records read**: `code-review/walk-harness-production-writes-code-review.md` (CR-1 through CR-4, the sub-entry at `3970bd50`) and its
instruments under `verification/walk-harness-production-writes/code-review/`;
`implementation/walk-harness-production-writes-implementation.md` (Diagnosis, Change).
**Own instruments**: `verification/walk-harness-production-writes/architecture/` (its README). Everything ran on loopback, with
nothing sent to Discord or production.

## Changelog

| Date (UTC) | Handoff context | Outcome |
|---|---|---|
| 2026-11-29T11:18 | `steering-hooks-cleanup`, brief `steering/walk-harness-production-writes-brief-architect.md`, after code review REJECTED twice on one class (`fd0c8a14`, `001981df`) | The guard's design generates the class (AR-1, AR-2). Closing it is a **design change**: Discord sends must fail closed and the count must be checked against a network-layer record. CR-4's own member can be closed inside the present design. The instrument is a NetLog check of the count, run on every walk, and it was measured on loopback: it sees 4 of 4 CR-4 leaks that the harness counted 0, and it records none of the refused writes. |

## The question, and the answer in short

Does the guard's design generate "a browser write the interception does not see"? **Yes.** Both guarantees depend on one point where
requests are paused: every write counted, and a Discord write leaving only to the test server. When a request is not paused there,
it is not counted, not judged, and it leaves. So the guard fails open on coverage. Chrome's internal wiring decides which requests
that point sees, and the harness can neither read nor assert it. Two rounds moved the point three times. Each time a different set
of requests went unseen, and none of those sets was empty (AR-1). In the two profile modes a document always exists before the point
is set up, because of how Playwright launches a persistent context (AR-2).

Closing CR-4's member alone fits inside the present design. Closing the class does not: it needs (a) Discord sends that fail closed
whether or not the interception saw them, and (b) a second record of the browser's writes, below the interception, that the count is
reconciled against on every run. Both are additions to one file. Adding them changes the guard from "the observer is the
gate" to "the network refuses Discord by default, and the observer is audited", so they are a design change. Whether that fits a
fixer round or needs a plan is steering's ruling, and a re-scope is the owner's.

## What the evidence shows, per mechanism and mode

The same write forms were measured against each browser-guard mechanism the chain has had. "Leaks" means delivered to the loopback
Discord as a foreign webhook write with a count of 0.

| Mechanism (commit) | Clean context (`signed-out`) | Persistent context (`kept`, `second-account`) | Source |
|---|---|---|---|
| Playwright `context.route` (`17fe01ba`) | Blank first page's keepalive leaks. Unload-time keepalive and shared worker leak. | Blank first page routed. Unload-time keepalive and shared worker leak. | implementation Diagnosis (`first.js`, `fix.js`, `probes/unload.js`); `attack-17fe01ba.json` |
| `route` plus a per-page `Fetch` re-enable (`5fe0955c`) | Blank page closed. 4 unload-time and shared-worker forms leak (CR-1). | Blank-page forms refused or send nothing. | `attack-5fe0955c.json`; `attack2-5fe0955c-persistent.json` |
| One `Fetch.enable` on the browser target (`3970bd50`) | 25 of 25 forms counted, 0 leaks. | The blank first page, its `window.open('')` popup (both forms) and its iframe leak, 4 of 4 and 3 of 3 again (CR-4). A page the step opens with `newPage` is counted. | `attack2-3970bd50-clean.json`, `-persistent.json`, `-persistent-repeat.json` |
| The same, re-run by this pass | 8 of 8 forms counted, 0 leaks. | The same 4 forms leak again, 4 of 4. | `architecture/netlog-3970bd50-{clean,persistent}.json` |

Each move closed the forms it targeted and opened or left others. The unseen set is a product of three things: the attach point, when
the document was created relative to that point, and the request's initiator. None of the three is a value the harness owns.

## Findings

AR-1 HIGH
- **Weakness**: the browser guard fails open on coverage. In `runWalk`, `decide` runs only for a `Fetch.requestPaused` event, and the
  code has no path for a request that never produces one. Such a request is outside `result.writes`, outside `judge`, and leaves the
  browser. Counting (scope item 3) and the Discord refusal (item 2, the property his selection bounds) both rest on the interception
  seeing every request.
- **Why this generates the class**: what a DevTools `Fetch` session pauses depends on Chrome's request plumbing. The table above
  shows it changes with the attach point, with when the document was created, and with whether a request is moved to the browser
  process as its document unloads. A guard that can only count what it was shown cannot show that it saw everything. Each round
  can only test a list of forms, and the next attach point brings its own list.
- **Not the root cause**: the evidence does not show why Chrome leaves these requests unpaused. The fixer's reading (a session's
  `Fetch.enable` re-applies interception to a page's existing loaders) is inferred from its runs and not read from Chrome's source.
  This pass adds nothing to it. The design weakness stands without it.
- **Carrier**: `fixer-walk-harness-production-writes`, or the plan if steering re-scopes. Remedy: the Recommendation below, parts (a)
  and (b).

AR-2 HIGH — Duplicates: CR-4 in code-review/walk-harness-production-writes-code-review.md
- **Weakness**: in both profile modes a document always exists before any harness code can set up interception. Read in the pinned
  bundle, Chromium `defaultArgs`: a persistent launch passes the startup URL `about:blank`, while a clean launch passes
  `--no-startup-window`. `_innerDefaultArgs` throws "Arguments can not specify page to be opened", so the harness cannot change the
  startup page. `runWalk` then hands that page to the step as `ctx.page` (`context.pages()[0]`). The clean context has no page until
  `newPage`, which runs after `Fetch.enable`. That launch difference is why the same code leaks in one mode and not the other.
  `kept` and `second-account` share one code path (`resolved.profile` → `launchPersistentContext`), so one measurement covers both.
- **Measured boundary**: the pre-interception document leaks, and so do the documents it opens without navigating (an `''` popup and
  an iframe). A `newPage` opened after the interception is counted. **Not measured**: a child of the blank page that navigates, and
  other contexts in a real profile that may start before the interception. Read this pass, key names and counts only: both test
  profiles leave `session.restore_on_startup` unset (Chrome's default, no tab restore) and both have a `Sessions` directory. Test
  account 1's profile has 7 service-worker `ScriptCache` files and test account 2's has 4. Whether a registered service worker starts
  at launch (push or sync) and sends before `Fetch.enable` is not measured. Playwright's own switches prune several browser-started
  initiators: `--disable-extensions`, `--disable-background-networking`, `--disable-back-forward-cache`, `--disable-component-update`.
- **Remedy inside the present design**: CR-4's preferred action. Enable interception first, give the step a page made by
  `context.newPage()`, and close every page that existed at enable before any step runs. That makes it a rule that no document from
  before the interception is handed to a step. It is preferred to re-adding the per-page `Fetch` re-enable beside the browser
  target, because that keeps two mechanisms whose coverage would have to stay in step. This closes the measured member only, and
  AR-1 remains.
- **Carrier**: the fixer's CR-4 round. It is owed whichever way steering rules.

AR-3 MEDIUM
- **Weakness (observability)**: a real walk has nothing that would notice a write the interception missed. `result.json` records only
  what `decide` saw, so a count of 0 in a real run with a real profile cannot be told apart from a leak. The review's and fixer's
  evidence is a list of attack forms run on fresh profiles. It cannot show the absence of an initiator nobody listed, and a CR-4 in
  production would read as "writes 0".
- **Telemetry required**: an always-on record of the browser's non-GET requests, below the interception, reconciled against
  `result.writes` at the end of every run. Measured as feasible this pass (the Instrument section). Normal telemetry is the
  reconciliation's result in `result.json`. Debug telemetry, if kept at all, is opt-in and holds no token or cookie (Hazards).
- **Carrier**: the same as AR-1, part (b).

AR-4 INFO
- **Observation**: the usage's Node-side "Not seen" list gives `require` of `http`, `https`, `net` or `child_process` as its examples.
  A step's global `fetch` needs no `require`, and neither does a `require('playwright-core')` of its own `request.newContext()` (it is
  a require, but not one named). Both sit under the broader clause "code a step file runs outside the Playwright objects ctx hands
  it", so nothing is wrong, but a reader may take the list as complete. This is outside the browser class.
- **Carrier**: the fixer, at its discretion with the usage edit the CR-4 round makes. It holds no gate.

## Recommendation: close the class, not the member

**(a) Discord sends fail closed.** The browser must have no route to Discord's write-capable hosts that it does not get through the
harness. Candidate: a `--host-resolver-rules` entry, merged into `launch.args`, that maps the API hosts (`discord.com`,
`*.discord.com`, `discordapp.com`) to nothing, while keeping the media and CDN hosts (`cdn.discordapp.com`, `media.discordapp.net`)
in case the site's pages render them (not read this pass). When `judge` allows a write, `decide` sends it itself and answers the paused request with
`Fetch.fulfillRequest`. A write the interception never sees then fails at DNS and is never delivered, whatever initiated it. The
reviewer's attack drivers already pass a `--host-resolver-rules` switch beside Playwright's own list, and the guard and Playwright ran
with it in every attack: Playwright's switches stood, as attack2.js's controls showed. Costs the fixer measures before choosing:
- the request body of a paused write (`postData` in the paused event, or `Network.getRequestPostData` for large or multipart bodies;
  whether the site's sends with attachments are multipart is not read this pass);
- which `discord.com` GETs the site's browser code makes. Those must also be fulfilled by the harness, without the browser's cookies.
  Not read this pass;
- what a step that navigates to a Discord page now sees: a DNS error page in place of the sign-in page, so `classifyFrameUrl`'s halt
  no longer fires on that frame. Nothing would leave, but the stop reason would change.

**(b) The count is reconciled against the network.** Launch Chrome with `--log-net-log=<private temp file>` and
`--net-log-capture-mode=Default`. At the end of the run, read every non-GET `URL_REQUEST_START_JOB` in the log. Fail the run, with a
new stop kind and the list, when any such write was not counted and continued by `decide`. Preflights (`OPTIONS`) and 307/308 hops
need a matching rule, which the fixer defines and measures. This catches what (a) cannot: production writes are let through by
design, so no resolver rule can stop an unseen one. It catches it after the fact, which is enough for a count. Its limits are
NetLog's own: it sees URL requests in the network service and does not see WebSocket frames or WebRTC, which the usage already lists
as not seen.

**Heavier alternative, considered and not recommended now**: a loopback proxy that decrypts TLS (`--proxy-server` plus a harness CA
trusted through `--ignore-certificate-errors-spki-list`). It would see method and path for every host from launch, and could refuse
and count in one place. It costs a CA, TLS handling and HTTP/2 on the harness's side. (a) and (b) together give the same guarantees
for this tool's property with switches Chrome already has.

**Inside the present design or a design change?** CR-4's member (AR-2) is inside it. The class (AR-1, AR-3) is a design change:
(a) changes how a Discord send is made, and (b) adds a second observer the run's verdict depends on. Neither changes the step-file
contract or the mode set.

## Instrument whose result shows the class closed

1. **On every run**: the NetLog reconciliation in (b), recorded in `result.json` (for instance `writes.unseen: []`), and the run's
   status depending on it. Each run then carries its own evidence of complete counting, for initiators nobody listed too, within
   NetLog's limits.
2. **Its red control, measured this pass at `3970bd50`**: in the persistent context, the NetLog records the foreign webhook POST for
   all 4 CR-4 forms that the harness counted 0 (`netlog.foreignWebhookWriteSeen: true`, `writesCounted: 0`). It records no write for
   the refused forms (`control-bad-execute`, `pagehide-beacon-on-page-close`, `shared-worker-fetch`), because a request failed at the
   pause never starts a network job. It records the allowed control's POST (`control-good-execute`). In the clean context it records
   no foreign write for 8 of 8 forms, matching the harness's count. Exit 0 both runs (`architecture/netlog-3970bd50-*.json`). So the
   check can fail and does not fire on refused writes. Not measured: preflights and redirect hops in the log, and how complete the log
   is when a run is halted mid-request.
3. **Across modes**: `attack2.js`'s 25 forms in three contexts. (i) clean; (ii) a fresh persistent profile; (iii) a persistent
   scratch profile seeded on loopback with a registered service worker and a stored session. Seed it; never copy a test account's
   profile, which would copy its credentials into scratch. The class is closed when every form in every context has
   `foreignWebhookWriteDelivered: false` and an empty `writes.unseen`. In addition, with (a) in place, a write deliberately sent from a
   pre-interception document fails at DNS and is not delivered. At `3970bd50` the AR-2 member remains as that control's natural red.
4. **The suite**: the blank-page, popup and iframe cases run in a persistent context as well as the clean one (CR-4's minimum), with
   one case asserting that the reconciliation fails a run on an unseen write.

## Integration requirements and hazards

- **A NetLog holds tokens and every URL a real profile loads.** `Default` capture mode drops cookies and credential headers, but it
  keeps URLs, so webhook tokens appear in it. Rulings hazard: "a token is never written to a result file or a log". The log is written
  outside `<out>` to a private (0700) temp path. It is read, reduced to `hideTokens`'d entries, and deleted on every exit path, and
  it never goes into the record. This pass's probe kept none.
- The resolver rule must be merged into `launch.args` without replacing Playwright's switches. This is the `--disable-features` trap
  the fixer measured (`order.js`); `--host-resolver-rules` is a separate switch, but the merged form is checked the same way.
- If `ctx.page` changes from the startup page to a fresh `newPage`, the start-up `framenavigated` watch and the `withhold` refusals
  have to cover that page as well. Both are wired at `context.on('page')` today.

## Not read or measured in this pass

Why Chrome leaves the CR-4 forms unpaused (AR-1); a navigating child of the startup page; whether a service worker starts at launch in
a real profile; NetLog for preflights, hops and halted runs; the site's browser-side `discord.com` GETs; what (a) and (b) cost on a real
walk. Not checked, as the brief says: whether Playwright or CDP has a browser-wide hook that sees every request, and whether the first
page could be replaced before any page script runs. (b) makes the first question unnecessary for the count, and AR-2's remedy makes
the second unnecessary.

## Architecture record

No master-record change is owed. No architecture record names walk tooling, and this tool is a record tool, not a product
component. The pattern this pass recommends is a gate that fails closed for an irreversible act, with an observer audited from below
for a count. It is recorded here and not as an ADR. If steering re-scopes to a plan, the plan's architecture review lands it.

## Process facts

- My probe is a copy of the reviewer's `attack2.js` plus a NetLog column. The copy is under
  `verification/walk-harness-production-writes/architecture/` (README beside it), because the lifecycle keeps run outputs under
  `verification/<chain>/`. Edits there are my own new files, and the reviewer's driver was not changed.
- Two runs, each in a capped scope (`systemd-run --user --scope -p RuntimeMaxSec=420 -p MemoryMax=4G`), on an export of `3970bd50`
  in this session's scratchpad. Afterwards no Chrome with the probe's temp prefix was running (`ps -eo pid,ppid,lstart,args`). The one
  `/tmp/cr-attack-*` directory present predates this session (11:12:23Z) and is not mine.
- Profile facts were read as key values and file counts only. No cookie, token or credential was read.
