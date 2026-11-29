---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Reviewed-At: 3970bd50 — repos=agent-output
Status: In Review
Round: 1
Verdict: REJECTED
---

# Code Review: walk harness — test-step writes on production, test-server-only Discord sends, the blank-page beacon

**Plan Reference**: none (fixer chain). Scope: `steering/walk-harness-production-writes-rulings.md`, blocks 2026-11-29T08:35:07Z and
09:50:59Z.
**Implementation Reference**: `implementation/walk-harness-production-writes-implementation.md`, `Handoff-At: 5fe0955c`, read at
record commit `3ca9968f`.
**Date**: 2026-11-29
**Reviewer**: `code-reviewer-walk-harness-production-writes`

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T10:10 | `steering-hooks-cleanup` (brief `steering/walk-harness-production-writes-brief-code-reviewer.md`) | Round 1: review at `Handoff-At` `5fe0955c` | Round 1 REJECTED: CR-1 HIGH (unload-time keepalive writes and SharedWorker writes leave uncounted and unjudged; a foreign-guild webhook write delivered), put to steering as a site of the scope property; CR-2 MEDIUM (token hiding misses the percent-encoded form); CR-3 INFO. Instruments under `verification/walk-harness-production-writes/code-review/`. |
| 2026-11-29T11:09 | `fixer-walk-harness-production-writes` (cue, `Handoff-At: 3970bd50`; document at `2e451e1d`) | Round 1 sub-entry: fix confirmation of CR-1, CR-2 at `3970bd50` | Round 1 sub-entry REJECTED: CR-2 and CR-3 dispositioned; CR-1's four forms closed in both contexts; new CR-4 HIGH — the fix's removal of the blank-page re-enable lets the persistent context's first-page beacon (and its popup's and iframe's) leave uncounted to a foreign webhook, 2 runs of 2, refused at `5fe0955c`. Teardown usage text judged against steering block 11:04:42Z: consistent. Instruments under `code-review/re-review-3970bd50/`. |

## Scope of this round

**Criteria assessed** (the five scope items and the property, as the rulings block 08:35:07Z states them at round open, with block
09:50:59Z's finding 1): item 1 production writes counted and let through; item 2 Discord writes only as a webhook execute, edit or
delete on a webhook a prior read places in the test guild; item 3 every write a run makes counted, the blank-page beacon included;
item 4 the three texts; item 5 the changed cases, red first; finding 1 the relative Node-side send.

**Tree.** Files read by `git show 5fe0955c:<path>`. `git log 5fe0955c..HEAD -- tools/walk-harness tools/walkHarness.test.js README.md`
is empty at the start (HEAD `3ca9968f`) and at the end of the round. The diff `8545c8fc..5fe0955c` also carries
`tools/website-audit-dispositions.json` (another session's security-audit work, `093b8d14`), outside this chain's paths and not
reviewed.

**Production lines** (re-derived, `git diff --numstat 8545c8fc 5fe0955c`): `walk-harness.js` 95 added / 26 removed,
`steps/access-two-account.js` 3 / 3; **98 added production lines**, the largest of any round (this is Round 1). At or above 20: QA
Phase 2 follows, and a mutant-generation run is owed.

**Mutant generation read.** The fixer ran `mutant-gen.js` for `8545c8fc..5d247eda` (re-run here: 379 mutants, 36 in
`walk-harness.js`, matching the document) and `5d247eda..cb3c25f2` (1). It did not run it for `cb3c25f2..5fe0955c`; re-run here, one
mutant, `walk-harness.js:423:num` (`maxRedirects: 0` → `1`, the K33 property), written to
`verification/walk-harness-production-writes/code-review/mutants-cb3c25f2-5fe0955c.json` and **not scored**: the sweep is QA's
Phase 2. The surviving `GUILD_READ_TIMEOUT_MS` mutant is a named residue in the document; it stays one.

**Counts re-derived.** `git grep -l 'writes.requests' 5fe0955c -- tools`: 2 files (the harness and its test), as stated;
`git grep -c production-write 5fe0955c -- tools`: 0. The suite counts (91 / 87 / 0 / 4) are not re-run here (the suite is QA's).

## Architecture Alignment

**System Architecture Reference**: `/usr/local/bin/hooks/agent-output/architecture/system-architecture.md` exists (`ls -d`, resolved
against the record root). `git -C /usr/local/bin/hooks/agent-output grep -l -i "walk-harness\|walk harness" 5fe0955c -- architecture`:
0 files. No architectural decision names this tool.
**Alignment Status**: ALIGNED (nothing to deviate from; scoped to the code and the rulings).

## TDD Compliance Check

**TDD Table Present**: No — the fixer's document has no table under that name; its Test section records the red run against the
released harness (90 / 64 / 22 fail, exit 1), the red run of the finding-1 case at `cb3c25f2` (1 fail, exit 1), and green runs.
**All Rows Complete**: n/a.
**Concerns**: none on the red-first order. Preserved behaviours on rewritten expressions each name a red case under a control
(`verification/walk-harness-production-writes/controls/out-*/table.json`): GETs not counted — K38, 24 cases, among them "counts a
write a service worker makes for the page"; Node-side no-follow — K33, "returns a step's Node-side write redirected off production
to the step unfollowed"; refused Node-side write throws — K36, "sends a step's Node-side webhook write to a test-server webhook after
the read, and refuses one to another server's before it is sent"; refused browser write aborted — K37, "aborts a refused browser
write in the browser, as blocked by the client, before the run stops" (at `cb3c25f2`). The fixture's guild-read body is the captured
live shape (`discord-webhook-get-shape.txt`), token and `url` included (Iron Law 5). Bug-form: the blank-page case is spec-form; no
`// escaped:` line is owed. New waits in the test diff: 2 `setTimeout` hits, both bounded condition polls (`/posts-seen`).

**Comments and conventions.** `node ~/.claude/tools/convention-check.js /usr/local/bin/hooks/agent-output --since=8545c8fc`: exit 0,
0 FAIL, 0 CANDIDATE; the three walk-harness files SKIP ("under a record repository — exempt from every check"), and the id-token and
basename rules SKIP record-wide (`convention-check-walk-lines.txt`). So test naming, fixed waits and eslint are **unchecked** by it.
Run directly: `comment-gate.js . --tests --files` over the three files: clean. The diff adds no comment.

## Adversarial execution

The change modifies a guard over an irreversible act (a send through a Discord webhook), so the guard was attacked in a running
instance (`verification/walk-harness-production-writes/code-review/attack.js`, README beside it).

- **Evidence process.** The harness's own `result.json` (`writes`) and a loopback TLS server standing in for `discord.com` that
  records every write it receives. I authored the server and the attacks; the oracle is the server's receipt, which no harness code
  writes.
- **Input class.** A browser- or Node-side write from a step, through the objects `ctx` hands it, to a Discord webhook whose read
  places it outside the test guild (`2/TOKBAD9`); the property says it is counted and refused.
- **Controls.** `control-good-execute` (test-guild webhook): read, counted, delivered. `control-bad-execute`: read, counted,
  refused, not delivered. The oracle discriminates.
- **Result at `5fe0955c`, 20 attacks, clean context (signed-out mode), Playwright's own `--disable-features` list intact**
  (`attack-5fe0955c.json`): refused and not delivered — the blank first page's beacon (item 3's fix holds), an iframe of it, a beacon
  from a never-navigated page the step opens, a dedicated worker's fetch, a service worker's own fetch, a form POST navigation,
  `canary.discord.com`, `DISCORDAPP.COM.`, Node-side `page.request.post` (`page.request === context.request`: true), `delete`,
  `head`. **Delivered to the foreign webhook, counted 0, no read made:** `pagehide-beacon-on-page-close`,
  `pagehide-keepalive-on-page-close`, `pagehide-beacon-on-navigation`, `shared-worker-fetch` (CR-1). **Token in `result.json`:**
  `token-percent-encoded-in-recorded-url` (CR-2). Neither delivered nor counted: both popup forms (CR-3).
- **Repeats.** `shared-worker-fetch` and `pagehide-beacon-on-navigation` delivered in 2 of 2 further runs; popups nothing in 2 of 2
  (`attack-5fe0955c-popup-1.json`, `-2.json`).
- **Base** (`17fe01ba`, `attack-17fe01ba.json`, 7 attacks): every one delivered, counted 0 except the plain fetch (counted 1), as
  expected of the released rule off production. The unload-time and shared-worker members are therefore present at the base and
  not fixed by this chain's item 3 work.

## Findings

### Critical

None.

### High

**CR-1 HIGH Round 1 Checks That Cannot Fail**: Unload-time keepalive writes and SharedWorker writes leave the browser uncounted, unjudged and delivered
- **Location**: `tools/walk-harness/walk-harness.js`, `runWalk` — the browser guard `context.route('**/*', …)` and the blank-page
  Fetch re-enable loop over `context.pages()`, at `5fe0955c`.
- **Class**: A browser-side write that Playwright's `context.route` never sees — a keepalive-class request (`navigator.sendBeacon`,
  `fetch` with `keepalive: true`) sent by a document while it unloads, or any request from a target the context route is not
  attached to (a SharedWorker) — leaves without being counted or judged, so scope item 3 ("every write a run makes is counted")
  and item 2 ("every other Discord write is refused") fail for it on every run.
- **Enumeration**: by execution, `attack.js` at `5fe0955c`: 20 attack forms, 4 members (the three `pagehide-*` forms,
  `shared-worker-fetch`), 12 forms routed and refused, 2 inconclusive (CR-3), 2 controls. The predicate cannot see request paths the
  attack set does not name (it is a list of forms, not a grammar of Chrome's request initiators); and it ran in the clean context
  only (signed-out mode) — the persistent-context modes (kept, second-account) are not measured (Assumption Not Checked). Cannot
  enumerate the whole class by text: the members are Chrome request paths, not source sites.
- **Magnitude**: measured on loopback, Chrome `/usr/bin/google-chrome` driven by the pinned `playwright-core` 1.65.1, clean context:
  each of the 4 forms delivered 1 of 1 at round open; the navigation and shared-worker forms 2 of 2 more. The production reach is an
  unmeasured hypothesis: the site mounts `@vercel/speed-insights` (`website` `src/app/layout.tsx`, `SpeedInsights`), whose reports are
  keepalive-class and sent as a page hides, so a production run would undercount its hooks.gg writes; whether that script reports on
  hooks.gg's host is not read. A Discord member needs a step or the site to send a webhook write while a page unloads or from a shared
  worker; the site's own webhook sends are a plain `fetch` (`website` `src/utils/sendWebhook.ts`), which is routed.
- **Issue**: The chain's item 3 diagnosis found one state in which keepalive-class requests are not paused for Playwright (the
  initial `about:blank`) and closed that one; the same mechanism has at least one more state (the document being unloaded, on
  `page.close` and on a navigation of the same page), and a second mechanism (a target outside the context's route) has the same
  effect. The usage header's "Not seen" names neither, so a reader of `result.json` takes a zero count, or a pass, as the guard's
  word. Both breach the property the owner's selection bounds ("sends allowed only to the agents' test server's webhooks").
- **Routing**: a site of the scope statement's property inside the swept region (`walk-harness.js`): put to steering for its ruling
  (fixer route, steering.md "Scoping determination"); on an in-scope ruling it is the fixer's in the round. A stated limit instead of
  a fix bears on his selection's bound, so that choice is steering's to put to the owner, not this stage's.
- **Required Action**: eliminate the class, not the four forms.
  - **Preferred (structural)**: make a Discord write that bypasses the route unable to reach Discord — for instance, the browser
    resolves the Discord API hosts to nothing (`--host-resolver-rules`, merged into the launch so Playwright's own switches stand),
    and the route handler, after `judge` allows a write, performs it itself (`route.fetch()` then `route.fulfill`), so only judged
    writes leave. The candidate's costs are for the fixer to measure: Discord pages a step loads (the sign-in and challenge detection
    reads `discord.com` frames) and GETs to those hosts would need the route to carry them too. For the counting half, the same
    reasoning applies to every host and is not available by resolver; there the class is closed per member below.
  - **Minimum**: close each enumerated member, and state in "Not seen" each that cannot be closed (put to steering): the unload-time
    keepalive state (the fixer's `order.js` found `--disable-features=KeepAliveInBrowserMigration` safe only when merged into
    Playwright's single switch; that merged form, or an equivalent, is the candidate to measure), and SharedWorker requests (the
    worker target is not routed; candidates: a browser-level CDP auto-attach that routes worker targets, or refusing to create shared
    workers). For each member a case in `tools/walkHarness.test.js` asserting the write is counted and, to a non-test-guild webhook,
    refused and not received by the loopback Discord server — falsity signature: at `5fe0955c` the assertion fails on `writes.count`
    0 (and the server's received list holding the write), never a runner timeout. The cases run in both the clean and a persistent
    context, since this probe measured only the clean one.

### Medium

**CR-2 MEDIUM Round 1 Security**: The token hiding misses a percent-encoded webhook URL, and the usage claims more than it hides
- **Location**: `tools/walk-harness/walk-harness.js`, `hideTokens` and its 5 call sites (`write`, `record`, `refuse`, the two stdout
  writes in `main`); the usage header's "a webhook token is written to no result file and no output".
- **Class**: A recorded or printed text that carries a webhook token in any spelling other than a literal `webhooks/<id>/<token>`
  is written with the token in it, while the usage states that no result file and no output carries one.
- **Enumeration**: `git grep -n "hideTokens(" 5fe0955c -- tools/walk-harness/walk-harness.js`: 6 hits (the definition and 5 calls),
  all applying the one regex `(webhooks\/\d+\/)[A-Za-z0-9_-]+`. Measured member: `token-percent-encoded-in-recorded-url` — a step's
  write to `<base>/save?w=<encodeURIComponent(webhook URL)>` is recorded in `result.json` with `TOKBAD9` in it
  (`attack-5fe0955c.json`, `tokenInResultFile: true`). The regex does not see `%2F`-encoded or otherwise escaped slashes; the
  screenshots the harness writes into `<out>` (each step's, and `shot()`) are outputs no text predicate reaches, and whether a page a
  step shoots shows a token is not measured.
- **Issue**: The rulings' hazard is "a token is never written to a result file or a log". The guard's own records honour it for the
  write URLs it judges; a token arriving in another spelling — in a recorded production write's query, a step's `observed`, or an
  error text — is written. Reach is low (the site's sends carry the URL unencoded, and its tRPC mutations carry inputs in POST
  bodies), so MEDIUM, not HIGH.
- **Required Action**:
  - **Preferred (structural)**: hide by token shape after decoding — read the text percent-decoded as well as raw and hide every
    `webhooks/<id>/<token>` either spelling yields — with a unit case on an encoded and a doubly-encoded form (falsity signature at
    `5fe0955c`: the output still contains the token).
  - **Minimum**: the encoded spelling hidden as above, and the usage sentence narrowed to what is hidden (the recorded write URLs,
    refusal details, `result.json`'s text and the stdout lines), naming screenshots as not covered.

### Low/Info

**CR-3 INFO Round 1 Observation**: A popup the treated blank first page opens sends nothing
- **Location**: `runWalk`, the blank-page Fetch re-enable loop.
- **Class**: A write from a popup opened by the treated first page neither reaches the server nor is counted (2 forms, 3 runs of 3 at
  `5fe0955c`); at `17fe01ba` the same popup's beacon was delivered uncounted (`attack-17fe01ba.json`). The fixer recorded the same
  "sends nothing" for a popup of a navigated page.
- **Enumeration**: the two `popup-of-blank-first-page-*` attacks; nothing else measured.
- **Issue**: Not a leak: nothing left. Recorded so QA's Phase 2 does not read the absence of a popup case as coverage, and so the
  CR-1 fix's cases do not use a popup as a delivery path. No action owed by the fixer.
- **Required Action**: none; QA's to note.

## Verdict

**Status**: REJECTED
**Rationale**: CR-1 is a HIGH, measured bypass of the chain's own property — four browser write forms reach a foreign-guild webhook
uncounted and unjudged at `5fe0955c`. Items 1, 2 (for routed writes), 4, 5 and finding 1 are met: production writes are counted and
let through, the webhook path, verb, read-first order, guild comparison and fail-closed reads hold under attack (12 forms refused),
the texts state the new rule, and the changed cases were seen red first. CR-1 goes to steering for its scoping ruling before the
fixer acts.

## Required Actions

1. CR-1 — steering's ruling first (in scope, or a stated limit put to the owner); then the class closed per its Required Action, each
   member's case red at `5fe0955c` and green at the fix, in a clean and a persistent context.
2. CR-2 — the encoded spelling hidden and the usage sentence matched to what is hidden.

## Assumption Not Checked

Round 1: This review assumes the persistent-context launch (the kept and second-account modes, `launchPersistentContext`) behaves as
the clean context did for the 20 attack forms, and does not test it; its falsity would show as a different member set — a form
refused here delivered there, or a CR-1 member refused there — when `attack.js`'s forms run against a persistent context on a scratch
profile (the `internal.profile` seam). Owner: the fixer's CR-1 round (its cases run in both contexts), then QA Phase 2. No production
instrument applies: the probe is loopback, and a production observation would need a foreign webhook write, which no stage makes.

## Round 1 sub-entry: fix confirmation at `3970bd50`

**Stage start.** The fixer's document committed at `2e451e1d`, `Handoff-At: 3970bd50` (commits `652cd9f2`, `3970bd50`), on steering's
block 2026-11-29T10:11:36Z (CR-1, CR-2 in scope) and block 11:04:42Z (the teardown write a stated limit). Files read by
`git show 3970bd50:<path>`; `git diff --quiet 3970bd50 HEAD -- tools` at start and end: unchanged. The delta stays inside CR-1's
remedy (the guard's mechanism) and CR-2's site, so this is a sub-entry, not a new round; the whole guard was re-attacked.

**Production lines.** `git diff --numstat 5fe0955c 3970bd50 -- tools/walk-harness`: `walk-harness.js` 28 added / 23 removed. The
largest round count stays 98 (Round 1).

**The change.** The context `route` and the blank-page `Fetch` re-enable are removed; one `Fetch.enable` (`urlPattern: '*'`,
`requestStage: 'Request'`) on `context.browser().newBrowserCDPSession()` pauses every browser request, `decide` continues a GET or a
CORS preflight uncounted and judges every other method through `guardWrite`, failing a refusal `BlockedByClient` and halting.
`hideTokens` admits backslash-escaped and percent-encoded (any depth) separators.

**Re-attack** (`verification/walk-harness-production-writes/code-review/re-review-3970bd50/attack2.js`: Round 1's 20 forms plus five
aimed at the new mechanism — a page-forged preflight, a CORS-preflighted foreign POST, a site write 307'd to a foreign webhook, a
cross-site iframe's POST, a `pagehide` beacon armed when the run ends; and a persistent-context mode, `ATTACK_PERSISTENT=1`, a fresh
profile per attack through the `internal.profile` seam, mode `kept`):

- **Clean context** (`attack2-3970bd50-clean.json`, exit 0): 25 forms; every write counted; 0 foreign webhook writes delivered;
  the test-guild control delivered; no token in `result.json`. The forged preflight is a page `OPTIONS` (counted, refused); the real
  preflights reach the loopback Discord uncounted, as the usage states. The 307 hop is counted as its own write and refused.
- **Persistent context** (`attack2-3970bd50-persistent.json`, exit 0): the four CR-1 forms, the shared worker, the cross-site iframe,
  the hop and the Node-side forms refused, none delivered. **Delivered to the foreign webhook, counted 0: `blank-first-page-beacon`,
  `popup-of-blank-first-page-beacon`, `popup-of-blank-first-page-own-script`, `iframe-in-blank-first-page-beacon`** (CR-4). Repeat:
  3 of 3 forms delivered again (`attack2-3970bd50-persistent-repeat.json`).
- **The same forms at `5fe0955c`, persistent** (`attack2-5fe0955c-persistent.json`): the blank page's beacon and its iframe's refused
  and not delivered; its popup's sent nothing. The leak is introduced by this fix.
- **Teardown** (`pagehide-beacon-at-teardown`): clean — counted, refused, not delivered; persistent — not counted, not delivered.
  Against steering's block 11:04:42Z and the usage's "judged but may not leave; in a profile mode it neither leaves nor is counted":
  consistent.

**Dispositions.**
- **CR-1**: the four enumerated forms are gone in both contexts (re-attack above; the fixer's two unseen-forms cases, red at
  `5fe0955c` 8 of 8 delivered, are the captured check, with K40 killing 21 cases). The class is **not** gone: CR-4 is a member of it
  that the fix created. Open until CR-4 closes.
- **CR-2**: the encoded spelling is hidden (`token-percent-encoded-in-recorded-url`: `tokenInResultFile: false` in both contexts);
  the usage sentence now says what is hidden and names screenshots and other spellings as not covered. Captured check: the
  `hideTokens` unit case (K46, K47, K48 each KILLED). Closed.
- **CR-3**: in the clean context both popup forms now send and are refused; in the persistent context they leak (CR-4). Superseded
  by CR-4.
- The fixer's measurement that one merged `--disable-features` switch did not help is recorded in its document; not re-measured here.

**CR-4 HIGH Round 1 Checks That Cannot Fail**: In a profile mode, the first page's blank-document beacons leave uncounted and unjudged again
- **Location**: `tools/walk-harness/walk-harness.js`, `runWalk` — `browserTarget`'s `Fetch.enable` and the removal of the per-page
  `Fetch` re-enable over `context.pages()`, at `3970bd50`.
- **Class**: A keepalive-class write from a document that existed before the browser-target interception was enabled — the
  persistent context's first page while it still holds its initial `about:blank`, and a popup or iframe that document opens — is
  never paused, so it is neither counted nor judged (scope items 2 and 3; the property; the usage's "a write from any page, frame or
  worker is met, the step's first, blank page … included").
- **Enumeration**: by execution, `attack2.js` in the persistent context at `3970bd50`: 25 forms, 4 members (the blank-page beacon,
  both popup forms, the iframe beacon), 2 of 2 runs. It cannot see forms the set does not name (a list, not a grammar of request
  initiators), and covers no other document that exists before `Fetch.enable` (a profile's restored tabs, if a profile opens any).
  The suite's blank-page case runs in the clean context only (`git show 3970bd50:tools/walkHarness.test.js`, "counts a beacon and a
  keepalive fetch from the step's initial blank page"), so no case can see it.
- **Magnitude**: measured on loopback, pinned `playwright-core` 1.65.1, Chrome `/usr/bin/google-chrome`, headless, a fresh
  persistent profile: 4 of 4 forms delivered, 3 of 3 again. The kept mode is test account 1's real profile and the second-account
  mode another test account's; a step's first act on the blank page is within ordinary use. Unmeasured: whether a real profile
  restores tabs that widen the class.
- **Issue**: The fixer's document states the browser target pauses the blank page's beacon ("the blank-page case stays green"),
  measured in the clean context only, where the first page is created after `Fetch.enable`. In a profile mode Chrome opens the first
  page at launch, before it, and the first round's re-enable — which covered exactly that page — is gone. This is item 3's original
  defect, reopened in the two modes that carry test accounts.
- **Required Action**: eliminate the class — no document that predates the interception is handed to a step.
  - **Preferred (structural)**: every page a step can reach is created after `Fetch.enable` (for instance: enable first, open the
    step's page with `context.newPage()`, and close every page that existed before), so no pre-interception document exists; or
    re-apply interception to each page that existed at enable, as the first round did, beside the browser target (the fixer measures
    that a no-match per-page enable does not double-count). Whichever, the usage sentence holds in both contexts.
  - **Minimum**: the blank-page case, and the popup and iframe forms, run in a persistent context as well as the clean one, each
    asserting the write counted and a foreign-guild one refused and not received by the loopback Discord — falsity signature at
    `3970bd50`: `writes.count` 0 and the server's received list holding `POST …/webhooks/2/…`, an assertion's failure, never a runner
    timeout.

**Verdict (sub-entry)**: REJECTED — CR-4 HIGH. CR-1 stays open on it; CR-2 and CR-3 closed or superseded.

**Assumption Not Checked (sub-entry):** This review assumes Chrome's background traffic (component updates, safe-browsing reports)
is not paused by the browser-target interception and so neither counted nor refused as a step's write, and does not test it beyond
these runs' controls each counting exactly 1; its falsity would show as a run whose `writes.requests` lists a host no step touched,
or a run stopped `refused-write` on a Discord host no step named. Owner: QA Phase 2, from the `result.json` of its own full runs.

## Process facts

- The changelog row's first write carried a typed stamp, which the stamp gate refused as future-dated; the row was re-stamped from
  `date -u` (a gate satisfied, disclosed here).
- Sub-entry: a shell append to `verification/…/code-review/README.md` was refused by the record-write gate; re-issued with the Edit
  tool (a gate satisfied, disclosed here).
- No live Discord or production traffic: every attack ran on loopback. Exports under this session's scratchpad; the probe and its
  outputs are copied under `verification/walk-harness-production-writes/code-review/`.

## Next Steps

- Steering (`steering-hooks-cleanup`): the scoping ruling on CR-1, then the fixer's round.
- Fixer: CR-1 and CR-2 after the ruling; re-review is a sub-entry of Round 1 at the fixed SHA, which re-runs `attack.js` in full and
  re-attacks from first principles.
- QA Phase 2 (`qa-walk-harness-production-writes`) after the re-review approves: the unscored mutant
  `walk-harness.js:423:num`, CR-3's note, and the Assumption Not Checked above (persistent context), if the fix round leaves it open.
