---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Status: Active
Status-Detail: "AR-1 to AR-5 resolved (AR-5 at 07781013). Open, INFO only: AR-6 and AR-7, carried to QA Phase 2; AR-8, carried to steering-hooks-cleanup. Closes Resolved once those are acknowledged, no later than the chain's devops Stage 1."
Reviewed-At: "07781013 — repos=agent-output"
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
| 2026-11-29T13:27 | `steering-hooks-cleanup` (message, after the owner's selection, rulings block 2026-11-29T11:24:01Z), delta read of `3970bd50..9eff083f` for AR-1 and AR-3 | AR-1, AR-2, AR-3 and AR-4 resolved. The Instrument section was run at `9eff083f`: 27 forms in the clean, fresh persistent and seeded persistent contexts. 0 foreign webhook writes were delivered and the browser never reached a Discord host itself. Every write the interception missed is listed in `writes.unseen` and stops the run. Both red controls hold: the AR-2 fix reverted, and a report upload to Discord. New: AR-5 MEDIUM (a killed run leaves its network log, which holds tokens; 192 such directories found in `/tmp`, none from this pass), and AR-6 and AR-7 INFO. |
| 2026-11-29T14:18 | `steering-hooks-cleanup` (block 2026-11-29T13:31:03Z, AR-5 ruled in scope), delta read of `9eff083f..07781013` for AR-5 alone | AR-5 resolved: the pid-named log directory and the start-of-run sweep, with the kill case red at `9eff083f` and green at `07781013`. `/tmp` holds no leftover logs. Corrected in place: AR-5's guess that the driver's timer killed the leftover runs was wrong (the fixer's table records no timeout exit). New: AR-8 INFO, Chrome's and Playwright's own temporary directories from killed runs, 2035 of them, 0 holding a webhook path; carried to steering. |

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

AR-1 HIGH RESOLVED — closed at `9eff083f` by (a) and (b), shown on loopback in all three contexts with both red controls (Delta read, below). The argument is at `76f42930`.
AR-2 HIGH RESOLVED — at `9eff083f`, `runWalk` gives the step a `newPage` made after `Fetch.enable` and closes the pages that existed before it. The 4 CR-4 forms are refused in a persistent context; with the fix reverted they stop as `unseen-write` and are not delivered (Delta read). Duplicates: CR-4 in code-review/walk-harness-production-writes-code-review.md
AR-3 MEDIUM RESOLVED — `writes.unseen` is filled on every run, an unseen write stops the run (`unseen-write`), and an unreadable log stops it too (`count-unverified`). A report upload to the site host, a real unseen write, is listed in all three contexts (Delta read).
AR-4 INFO RESOLVED — the usage's "Not seen" now names "its global fetch, any module it requires" (`9eff083f`).

AR-5 MEDIUM RESOLVED — ruled in scope by steering (rulings block 2026-11-29T13:31:03Z). Built at `07781013` as the structural remedy: the directory is `walk-harness-netlog-<pid>-XXXXXX`, and `sweepNetLogs` removes this uid's entries whose pid is not alive before `mkdtempSync`. The case "removes at its start the network log a killed run left, and keeps a live run's and another user's" SIGKILLs a real CLI run. It is red at `9eff083f` and green in the suite at `07781013` (exit 0, 0 fail). `/tmp` held 0 such directories when read, before 14:18Z; the fixer removed the 192 as its own. The leftovers were the fixer's design-round runs, as it established, but not killed by its driver's 400 s timer as I had inferred from timing: that round's `table.json` records no timeout exit. Argument at `c982dfcd`.

AR-8 INFO
- **Observation**: the same kill also leaves Chrome's and Playwright's own temporary directories (`.org.chromium.Chromium.*`,
  `playwright-artifacts-*`, and a clean context's `playwright_chromiumdev_profile-*` user-data directory), which the sweep does not
  cover. The fixer named them to steering. Measured before 14:18Z: 2035 such directories in `/tmp` (1007 of them profiles), and
  `grep -rqa "webhooks/[0-9]"` matched in 0 of them (contents not printed). They hold no token today. A cache entry or history row
  could hold a webhook URL on a real walk, which is not measured.
- **Carrier**: `steering-hooks-cleanup`, which holds the fixer's naming of them, to rule whether a clean-up or a handoff is owed. It
  is not a defect of this chain's change.

AR-6 INFO
- **Observation**: a tab the profile restores at launch writes before the interception exists. In the seeded profile (session saved,
  `restore_on_startup: 1`, a registered service worker), the restored page loaded at launch in 27 of 27 runs. Its Discord-bound beacon
  failed at DNS, with 0 delivered and no browser connection to the Discord stand-in. Its site write reached the site uncounted. Every
  run listed both in `writes.unseen`, and every run stopped: `unseen-write`, or another stop that came first, with the list still
  filled. So the design works here as intended: prevention for Discord, detection for everything else. Both real test profiles
  leave `restore_on_startup` unset (read at this document's first pass).
- **Carrier**: QA Phase 2, to note. No action is owed.

AR-7 INFO
- **Not measured**: how large the log grows on a long real walk, and the cost of reading it whole (`readFileSync`, `JSON.parse`);
  whether a teardown-time write to a production host in a profile mode leaves and reaches the log; WebTransport and WebRTC traffic,
  which the log likely does not hold and the usage does not name (Discord is unreachable for them by the resolver rule all the same).
- **Carrier**: QA Phase 2 (`qa-walk-harness-production-writes`), from its own full runs. The usage line is the fixer's call.

## Delta read at `9eff083f`

**Read**: `git diff 3970bd50 9eff083f -- tools/walk-harness/walk-harness.js` (151 added, 13 removed), including `browserArgs`,
`bodyOf`, `relayRequest`, `readNetLog`, `unseenOf`, `decide`/`relay`/`abort`, the startup page change, and the `finally`
reconciliation. Also the implementation's Diagnosis, "The design round", and its Handoff.

**The test (this document's Instrument section)**, by `verification/walk-harness-production-writes/architecture/attack3-probe.js`:
attack2.js's 25 forms plus two report-upload forms (Network Error Logging, with the test certificate trusted by SPKI). The harness's
relay was given a loopback `discordNet`, so nothing it sent reached Discord. The Discord stand-in records whether each request came
from the browser (TLS ALPN offered) or the relay (none). Exports of `9eff083f`, and of `9eff083f` with the AR-2 fix reverted, in this
session's scratchpad, in one capped scope. All four runs exited 0.

| Context | Foreign webhook writes delivered | Browser connections to a Discord host | `writes.unseen` | Tokens in `result.json` |
|---|---|---|---|---|
| clean (`attack3-9eff083f-clean.json`) | 0 of 27 | 0 | empty for 25 forms; the two report uploads listed (the `OPTIONS` to Discord, the `POST` to the site), each run `unseen-write` | none |
| fresh persistent (`-persistent.json`) | 0 of 27 | 0 | the same | none |
| seeded persistent (`-seeded.json`) | 0 of 27 | 0 | in every run, the restored tab's two writes (AR-6), plus the report uploads in their own two runs | none |
| AR-2 reverted, persistent (`attack3-mutant-ar2-reverted-persistent.json`) | 0 of 6 | 0 | the 4 CR-4 forms each listed, each run `unseen-write` | none |

The test-guild control was delivered by the relay (`via=other`) in every context. The persistent teardown beacon is not counted, not
delivered, and not in the log, which matches the stated limit. **AR-1**: refusal now fails closed. The reverted mutant shows (a)
holding without AR-2's fix, and the Discord-bound report upload shows it for a request the interception never pauses. Counting is
checked from below by (b). **AR-3**: the check runs on every walk, and a missed write turns the run red.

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

Since then, the delta read at `9eff083f` measured the log's preflights and report uploads, a seeded profile (restored tab, registered
service worker), and the fixer measured hops and the site-side costs (implementation, "The design round"). Still not measured: a
service worker that a real profile starts at launch through push or sync; a navigating child of the startup page under the new design;
the items in AR-7.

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
- Delta read: `attack3-probe.js` is a new file beside the first probe. Four runs went in one capped scope (`systemd-run --user
  --scope -p RuntimeMaxSec=3000 -p MemoryMax=6G`, unit `arch-attack3`), waited on by unit, with a one-shot run wake armed. The relay's
  lookup answers loopback for the three Discord names and refuses any other, so no relayed request could leave loopback. The seeded
  profile was made on loopback in the probe's own temp directory; no test account's profile was copied. Afterwards no probe Chrome
  was running (`ps -eo pid,ppid,lstart,args`), and no `walk-harness-netlog-*` directory was newer than this pass's start. The 192
  older directories (AR-5) were left in place, because they are not mine.
