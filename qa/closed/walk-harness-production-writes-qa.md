---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Verified-At: 07781013 — repos=agent-output
Status: Released
Status-Detail: "Released: Phase 2 PASS at 07781013; QAF-1 to QAF-3 landed in the marker commit 90a8bb2e and were resolved by Phase 3 at that tip; the hooks record's master pushed at f4dbd512."
Phase: 2
---

# QA Report: walk harness — test-step writes on production, test-server-only Discord sends, the blank-page beacon

**Plan Reference**: none (fixer chain; no Phase 1, by the owner's selection of the fixer route). Scope:
`steering/walk-harness-production-writes-rulings.md`, blocks 2026-11-29T08:35:07Z (determination), 09:50:59Z, 10:11:36Z, 11:04:42Z,
11:24:01Z (his selection), 13:19:35Z, 13:31:03Z, 14:16:48Z, 14:19Z and 14:20:23Z, read this pass.
**Implementation Reference**: `implementation/walk-harness-production-writes-implementation.md`, `Handoff-At: 07781013`.
**Code Review Reference**: `code-review/walk-harness-production-writes-code-review.md`, `Reviewed-At: 07781013`, Round 3
APPROVED_WITH_COMMENTS (committed at `d9bc5949`; the stage start).
**Architecture Reference**: `architecture/walk-harness-production-writes-architecture-findings.md` (AR-6, AR-7 carried here).
`architecture/system-architecture.md` names no walk tooling (the brief common; not re-read this pass).
**Brief**: `steering/walk-harness-production-writes-brief-qa.md`, `steering/walk-harness-production-writes-brief-common.md`
(its "Fan-out work" line arrived at `07ad39fd` mid-pass, after this pass's shards launched; steering said to let them finish).
**Evidence**: `verification/walk-harness-production-writes/qa/` (its `README.md` lists every instrument and output).

This is a post-implementation Phase 2 on a fixer chain: there was no Phase 1, by route, not omission.

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T15:47 | `steering-hooks-cleanup` (brief `steering/walk-harness-production-writes-brief-qa.md`; stage start the code review's Round 3 at `07781013`, `d9bc5949`) | Phase 2: QA at `07781013`, the refutation's probes, the webhook check both ways, AR-6, AR-7, the review's "For QA" items | Phase 2 QA Complete at `07781013`. Suite green 3 of 3 untimed, timed green, network-isolated. Sweep: 143 mutants of the chain's diff, 134 killed, 9 survived, all residues or equivalent. Refutation probe at the tip: 0 foreign webhook writes delivered in 3 contexts; red at `3970bd50`. Real profiles: 0 false unseen writes, positive control fires. QAF-1, QAF-2, QAF-3 LOW. |
| 2026-11-29T16:09 | steering-hooks-cleanup | Document closed | Status: Released. QAF-1 to QAF-3 landed in the marker commit `90a8bb2e` (steering block 15:51:16Z) and were resolved at the tip by Phase 3 (`qa/closed/agent-output-master-push-walk-harness-production-writes-release-qa.md`). The record's `master` was pushed at `f4dbd512` (`HEAD` equals `@{u}`). |

## Criteria assessed (recorded before execution)

From the determination's property and bounded scope (block 08:35:07Z), his selection's three parts (block 11:24:01Z), and the binding
hazards:

- **P1** A test step's writes on production hooks.gg are counted and listed with their host, never refused, and the run goes on
  (scope item 1), browser-side and Node-side, and the result names writes that left.
- **P2** On any run, a Discord write leaves only as a webhook execute, edit or delete whose webhook a GET before the write places in
  `servers[0].id`; every other Discord write is refused and fails the run (scope item 2). Verified in both directions.
- **P3** Every write a run makes is counted, whatever page, context or API of the objects `ctx` hands a step it leaves from; the
  `about:blank` beacon included (scope item 3). Inside the ruled bound: code outside those objects and deliberate circumvention are
  stated limits; the teardown write is a stated limit (block 11:04:42Z).
- **P4** The usage paragraph, the step comment and the README row state the new rule (scope item 4).
- **P5** The production-abort cases changed to the new property, each seen red against the released code first (scope item 5).
- **S-a / S-b / S-AR2** The browser cannot reach a Discord host; the harness sends each allowed write; every run reconciles its count
  against Chrome's network log, an unseen non-GET failing it; the step's page opened after the interception, earlier pages closed.
- **H** A webhook token never reaches a result file or a log; the network log is private, outside `<out>`, removed on every exit; a
  killed run's log lasts only until the next run's start (AR-5, block 13:31:03Z).

**Example classes.** P2's criterion names "a test-server webhook" and "any other". The class is every Discord write, enumerated by
the guard's inputs, not by the example: verb (POST/PATCH/DELETE/other), path shape (execute, message edit/delete, the webhook itself,
non-webhook paths, other spellings), host (each Discord host, subdomain, case, trailing dot), read outcome (200 test guild, 200 other
guild, 401, 404, 3xx, failure, unreachable), estate (test server named or not), route (browser page, popup, frame, worker, unload,
Node-side, 3xx hop). The suite's cases cover each of those inputs (the implementation's red list and controls K01–K51, C1–C6, read
at `07781013`). The sweep below mutates each guard branch. P3's class is every initiator of a browser write in every context mode.
The probe below runs 28 forms in clean, fresh persistent and seeded persistent contexts.

## TDD compliance gate

A fixer chain owes no table. Its evidence is the fixer document's Test section, read this pass:
- **Item 1–3, 5 red:** 22 failing against the released harness (`red/released-harness.stdout`).
- **Per-round reds:** `cb3c25f2`, `5fe0955c`, `3970bd50`, `9eff083f`, each with its file under `red/`, `netlog-round/red/` or
  `kill-round/red/`.
- **Greens:** at each SHA.
- **Item 5's named targets** (the write-counter block and the line-282 case) are dispositioned there: the line-282 case asserts host
  classification only and is unchanged, and its new sibling is red at the base.

**Gate: passed.**

## Test Execution Results (`07781013`)

Export: `git archive 07781013 tools`, blobs `walk-harness.js` `efef636e`, `walkHarness.test.js` `036ad3ee`, `access-two-account.js`
`811f68ec`, each equal to `git rev-parse 07781013:<path>`. `git diff --quiet 07781013 HEAD -- tools README.md`: exit 0 at the start.
Driver `qa/run.py`, network-isolated.

| Run | tests | pass | fail | skipped | exit |
|---|---|---|---|---|---|
| untimed, run 1 (`suite/untimed-07781013-run-1.*`) | 111 | 107 | 0 | 4 | 0 |
| untimed, run 2 | 111 | 107 | 0 | 4 | 0 |
| untimed, run 3 | 111 | 107 | 0 | 4 | 0 |
| timed, `WALK_HARNESS_TIMED=1` (`suite/timed-07781013.*`) | 111 | 111 | 0 | 0 | 0 |

The 4 skipped are the four time-based cells, each skipped with "set WALK_HARNESS_TIMED=1" (`grep -n '﹣'` over run 1's stdout). Each
run's private `TMPDIR` ended holding only Chrome's and Playwright's own directories, and no `walk-harness-netlog-*` (`.tmpdir-left`).

**Process fact.** The first untimed run under `unshare -rn` failed 1 case: the kill-round case's "unremovable" `0500` directory was
removed, because the namespace's root has permission override. That is my environment, not the harness. The driver now drops every
capability with `setpriv` after bringing loopback up. Runs 1–3 above are the reruns. The first run's output was overwritten.

### Test conventions audit (the touched surface)

- **ID-token class** over the chain's added test lines (`git diff -U0 8545c8fc 07781013 -- tools/walkHarness.test.js`; the
  CLAUDE.md class plus `ar`, `k`): `grep -ciE` 0. Dates: 0. Added `it(` sites: 42 (`grep -cE '^\+\s*it\('`).
- **Fixed waits** among the added lines (`grep -n` for `setTimeout`/`waitForTimeout`, 13 hits read by hand):
  - 9 hits are bounded polls that end on the awaited event, or on the halt a refusal causes.
  - 2 are 60 s holders the kill case kills.
  - 1 is a 50 ms poll for a log to appear.
  - 1 always ends by timeout in a passing run: CR-5's case, QAF-1.
- **Iron Laws 5 and 6**: the fixture's invented Discord preflight answer is named, with its falsity signature (implementation, Test).
  The webhook GET's shape was read live by the fixer (`discord-webhook-get-shape.txt`, 08:52Z: 200 with `guild_id` a string; 401 code
  50027; 404 code 10015), and the fixture answers in that shape. The relay's seam (`discordNet`) is the harness's own `node:https`
  request with name resolution moved.

## Mutation sweep

- **Scope:** `git diff 8545c8fc..07781013` over production paths: `tools/walk-harness/walk-harness.js` (281 added / 41 removed,
  `git diff --numstat`) and `tools/walk-harness/steps/access-two-account.js` (3/3, comment-only; 0 generated mutants). The chain base
  `8545c8fc` is the implementation document's Entry Conditions row 3.
- **Generation:** `node ~/.claude/tools/mutant-gen.js --repo . --range 8545c8fc..07781013`. Of 1138 mutants, the 143 in
  `walk-harness.js` were swept. The other 995 are in files the range touched that are not production: other stages' probes under
  `verification/` and another session's `tools/website-audit-dispositions.json`, which is outside this chain's paths.
- **Runner:** `qa/mutants-driver.py`, four shards, each mutant in a fresh export, network-isolated, with a private `TMPDIR`.
  - Kill tables: `qa/mutants/out-07781013/shard-{1..4}/table.json`.
  - Instrument blobs: driver `e53e2339`, and each shard's mutants file (recorded in its table).
  - Every control: 111 / 107 / 0, exit 0.
  - Every mutant applied exactly once to blob `efef636e`, its post-patch blob recorded.
- **`mutation-run.py` was tried first:** its control failed 71 of 111 ("browserType.launch: Target page, context or browser has been
  closed") under the runner's per-run `TMPDIR`, the fixer's kill-round observation again. It still cannot host this suite. Not
  lodged as a defect of that runner: Chrome's socket-path bound is the likely cause, inferred, not measured.

**Score: 143 mutants generated by `mutant-gen.js` over `8545c8fc..07781013` in `tools/walk-harness/walk-harness.js` — excludes
non-production files: 134 KILLED, 9 SURVIVED, 0 STILLBORN, 0 ABORTED, 0 NOT-APPLIED, 0 timeouts.** Every KILLED row has a non-empty
failing-title list and the control's test count. Counts were read from the four tables by a node script, and the helper's
`summary.json` read gave the same counts.

| Survivor | Disposition |
|---|---|
| `19:num` (`GUILD_READ_TIMEOUT_MS` 15000→15001) | Residue: a 15 s stall is time-based, so not testable in the standing suite. The bound is stated, not tested (the fixer's `17:num`). |
| `20:num` (`RELAY_TIMEOUT_MS` +1) | Residue, the same kind: a 30 s hung Discord. |
| `208:if-false` (`bodyOf`: `false && !Array.isArray(entries)`) | Residue: it differs only for a request with post data and no `postDataEntries` array, which no case or probe produced (the fixer's `207:if-false`). |
| `255:if-false` (`sweepNetLogs`: `if (!m) continue` disabled) | **Equivalent, on a run**: the kill-round case plants a pid-less `walk-harness-netlog-XXXXXX` this uid owns, and this sweep's run of that case kept it. `Number(m[1])` throws on the null match inside the per-entry `try`, which skips the entry. |
| `491:true:2` (`dropNetLog` `force: false`) | Residue: it differs only when the directory is already gone at the drop, a path no exit takes (the fixer's `465:true:2`). |
| `727:walk-first`, `727:walk-last` (`writes.unseen` cut to one entry) | Residue for the standing suite: every unseen-write run in the suite has one entry. The behaviour itself holds at the tip, by a captured probe: the seeded-context runs list 2 or 3 unseen entries each (`refute/seeded-07781013.json`, e.g. the restored tab's site write, its Discord beacon and a report upload). The probe was not run under these mutants. |
| `728:num` (detail `.slice(1, 2000)`) and `728:num:2` (cap 2001) | Residue: the stop detail's text and its 2000-character cap, the `GUILD_READ_TIMEOUT_MS` kind. No case asserts the detail's first character, and no detail is longer than 2000. |

**Survivors the code review asked about.** The fixer's five named residues are all still survivors here, at new line numbers. Round
1's `walk-harness.js:423:num`: no survivor in today's generated set is at a decision constant beyond the nine above, so whatever
mutant sits at that site now was killed. No survivor bears a behaviour the change claims to preserve. Each is new behaviour, or a
bound stated as untested, so the severity floor does not apply.

## Refutation probes and the webhook check, both directions (`07781013`, loopback)

Instrument: `verification/walk-harness-production-writes/qa/refute-probe.js`.
- It is the architect's `attack3-probe.js` (`c982dfcd`): 27 forms, a loopback TLS Discord stand-in that tags browser vs relay
  traffic, and the harness's relay pointed at it through `discordNet`.
- It adds steering's refutation form `blank-keepalive-fetch` (`steering/refute-3970bd50/probe.js`), verbatim.
- Run by `verification/walk-harness-production-writes/qa/refute-run.sh`, network-isolated.

| Context | Forms | Foreign webhook writes delivered | Browser reached a Discord host | Token in `result.json` | Test-server control | Foreign control |
|---|---|---|---|---|---|---|
| clean (`refute/clean-07781013.json`) | 28 | 0 | 0 | 0 | `pass`, counted 1, delivered by the relay (`via=other`) | `refused-write`, counted 1, not delivered |
| fresh persistent (`-persistent-`) | 28 | 0 | 0 | 0 | the same | the same |
| seeded persistent (`-seeded-`) | 28 | 0 | 0 | 0 | delivered by the relay (run then stops `unseen-write` on AR-6's restored tab) | `refused-write` |
| **red: `3970bd50`, persistent** (`refute/red-persistent-3970bd50.json`) | 4 | **2 of 2 refutation forms delivered, counted 0** (`blank-first-page-beacon`, `blank-keepalive-fetch`, `via=browser`) | yes | 0 | delivered by the browser | refused |

- **The `about:blank` beacon and keepalive fetch:** at the tip they are counted 1 and refused in every context. At `3970bd50` they
  are delivered uncounted.
- **Webhook check, both directions:** a test-server webhook execute is read, then let out (sent by the harness), and a foreign one is
  refused before it leaves, in each context. The same holds Node-side: `node-page-request-post` and `node-context-delete` are
  refused. In the suite, the two directions are the cases "lets a message edit and a message delete through a test-server webhook, …"
  and "refuses, on any run, a webhook write whose webhook a read does not place in the test server, and records no token". The guild
  read and comparison carry controls K03, K04 and K06 (KILLED, implementation, Test).
- **Other rows:** the NEL report-upload forms stop `unseen-write`, with the upload listed, and the bound for Discord fails to resolve.
  The 307 hop to a foreign webhook is counted as a second write and refused. The teardown beacon is refused in clean, and is neither
  counted nor delivered in a profile mode (the stated limit).
- **Liveness of the zeros:** the 0-delivered column is read beside the red row, from the same instrument, and the test-server control
  is delivered in every context.

## The code review's "For QA" items and Assumptions Not Checked

1. **The mutation sweep, the five residues, `423:num`.** Above.
2. **CR-5:** QAF-1, below.
3. **Round 2 ANC (a real profile sends no non-GET of Chrome's own).** Instrument: `verification/walk-harness-production-writes/qa/kept-profile-probe.js`, a walk on the **real**
   profiles from the real `test-estate.json` against a loopback base. The step loads two loopback pages and idles. Nothing signs out,
   types, or opens a Discord page.

   | Profile | Network | Window | Status | Unseen |
   |---|---|---|---|---|
   | kept (test account 1) | isolated | 47 s | `pass` | 0 |
   | kept | up | 121 s | `pass` | 0 |
   | second-account (test account 2) | up | 122 s | `pass` | 0 |

   - **Positive control** on each profile, the same probe with a Network Error Logging report upload the interception never sees:
     `unseen-write`, 1 entry (`POST nelsite.example:<port>/report`), received by the stand-in
     (`kept-profile/kept-control-isolated-07781013.json`, `second-control-07781013.json`). So the reconciliation is live on these
     profiles, and the idle zeros are readings, bounded to those windows.
   - **Profile writes the control made:** its NEL policy (`max_age` 60 s, host `nelsite.example` only) was stored in each real
     profile and has expired. The networked runs are this pass's only traffic beyond loopback: Chrome's own background traffic.
     The step made no outbound request, and Discord was unresolvable in the browser.
4. **The architect's 3(iii) seeded-profile context.** Run at the tip: the seeded row above.
5. **Found-on-the-way item 4 (a profile held after a halted kept run).** Not reproduced:
   - 3 of 3 pairs of a kept run that stopped (`unseen-write`) followed at once by a kept run on the same profile, each follow `pass`
     (`kept-profile/held-{1,2,3}-*`).
   - 3 of 3 pairs whose first run halted mid-step on a refused Discord write (isolated, so the guild read failed:
     `refused-write`, the token shown as `<token>`), each follow `pass` (`held-refuse-*`).
   - `SingletonLock` absent before and after.
6. **Round 3 ANC (own runs' stop reasons).** No run of this pass stopped `count-unverified`: `grep -rl count-unverified` over
   `qa/refute`, `qa/kept-profile`, `qa/netlog-size` and `qa/suite` gives 0 files. Every stop was `refused-write` or `unseen-write`, each
   the expected one for its form. Every run had its own `TMPDIR`, so no other session's sweep could reach its log, and the sweep's
   runs could reach no other session's.

## AR-6 and AR-7 (carried from the architect)

AR-6 INFO acknowledged — a tab a profile restores at launch writes before the interception exists. Measured at `07781013` in the
seeded context, 28 of 28 runs:
- The restored tab's site write reached the stand-in uncounted. Its Discord beacon failed at DNS, with 0 browser connections to the
  Discord stand-in.
- Both are listed in `writes.unseen` in every run, and every run stopped: `unseen-write`, or `refused-write` first with the list still
  filled.

Prevention for Discord, detection for the rest, as the architect found. No action owed.

AR-7 INFO dispositioned, item by item, from this pass's runs:
- **(i) Log size and read cost** (`verification/walk-harness-production-writes/qa/netlog-size-probe.js`; a clean loopback walk, 30 images and 3 counted POSTs per page; both runs
  `pass`, writes counted = writes received, 0 unseen):

  | Page loads | Request starts | Log at step end | `readNetLog` | Heap growth | Close to `runWalk` return |
  |---|---|---|---|---|---|
  | 100 | 3 506 | 39.8 MB | 0.9 s | 132 MB | 0.6 s |
  | 600 | 21 007 | 239 MB | 6.8 s | 1 141 MB | 3.6 s |

  On this Node (v24.14.0), a string over `0x1fffffe8` characters throws `ERR_STRING_TOO_LONG` (`netlog-size/v8-string-limit.txt`,
  measured). So a log over about 512 MiB fails `readNetLog`'s `readFileSync(…, 'utf8')`, and the run stops `count-unverified`. That
  fails closed, and the stop would be a false one: QAF-2.
- **(ii) A teardown write to a production host in a profile mode** (`refute/teardown-site-*`, `QA_PROD=1`, 3 runs per context):
  - Persistent and seeded: not sent and not counted, 6 of 6.
  - Clean: counted and not sent, 3 of 3.

  It matches the usage's stated limit ("judged but may not leave; in a profile mode it neither leaves nor is counted"). No write left
  uncounted, so P3 holds within the ruled limit. No action.
- **(iii) WebTransport and WebRTC:** not measured. The usage's "Not seen" names a WebSocket frame and not these two: QAF-3. Discord is
  unreachable to them by name all the same (the resolver rule).

## Irreversible Side-Effect Register

Read at `07781013`, `tools/walk-harness/walk-harness.js`.

| Effect | Route | Enforcing precondition (read) | Same on every route? | Instrument asserting it |
|---|---|---|---|---|
| A step's save, delete or send on production hooks.gg | browser: `runWalk` → `decide` → `guardWrite` → `Fetch.continueRequest`; Node-side: `api.fetch` → `send` | None in code beyond counting (`record`). The owner's standing ruling bounds it to test accounts on test rows, and the modes' profiles are test accounts' (`resolveProfile`). | Yes: both routes count and let through (P1 cases, both routes). | the P1 cases; sweep |
| A message sent, edited or deleted through a Discord webhook | browser: `decide` → `relay` → `relayRequest`, answered by `Fetch.fulfillRequest`; Node-side: `api.fetch` → `send` | `judge`: `webhookWrite` path and verb, then `readWebhookGuild` 200 with `testGuildOf`'s guild. `bodyOf` whole. Not after stop or close. The browser itself cannot resolve the host (`browserArgs`). | Yes: one `judge` on both routes. A missed browser write fails at DNS (probe rows, 0 browser connections). | P2 cases, K03/K04/K06, refutation probe both ways; sweep |
| A recursive delete in the shared temp root | `sweepNetLogs` at run start | Name `walk-harness-netlog-<digits>-…`; `lstat` owner = uid; `alive(pid)` false; per-entry catch | One route | the kill-round case (C1–C6); sweep (`255:if-false` equivalent on a run) |
| A webhook token sent off the box | `readWebhookGuild` and `relayRequest` | The read goes to `DISCORD_API` alone (K35). The relay goes only to a Discord host, through `discordNet`'s lookup in tests. | Yes | K35; the `discordApi` default case |

## Findings

QAF-1 LOW Phase 2 — a case decides an absence by waiting out a fixed 2 s window, a time-based cell in the standing suite. Duplicates: CR-5 in code-review/walk-harness-production-writes-code-review.md
- **Location:** `tools/walkHarness.test.js`, the case "does not send an allowed Discord write judged after a refusal has stopped the
  run", its step's last loop (`/posts-seen` polled 20 × 100 ms), at `07781013`.
- **Property wanted:** the standing suite holds no time-based cell (GLOSSARY, "Time-based test"; testing-patterns, "Time-Based
  Tests"). The case discriminates: `520:if-false` was killed at `7e8dff7d`, and at `07781013` this sweep's
  `walk-harness.js:548:||` (`stop || closing` → `stop && closing`, the `stop` limb alone) is killed by this case and one other
  (`out-07781013`, its failing titles). So the defect is the cell's placement and cost, not its evidence.
- **Required action (fixer):** do one of the two below, with the case seen red under the stop-limb mutant again.
  - Move the case behind `WALK_HARNESS_TIMED`. Then the no-relay-after-stop limb has no standing instrument, recorded as such.
  - Or rewrite the wait to end on the harness's own decision rather than a window.

  It may ride the fixer's post-PASS marker commit. Phase 3 reads it at the tip, and if it has not landed, Phase 3 routes it to a
  handoff.

QAF-2 LOW Phase 2 — the reconciliation reads the whole network log into one string, so a log over about 512 MiB stops the run as `count-unverified`.
- **Location:** `readNetLog` (`fs.readFileSync(file, 'utf8')`, `JSON.parse`) at `07781013`.
- **Measured:** 239 MB and about 1.1 GB of heap at 600 page loads. The string cap is read on this Node.
- **Scaled from that rate:** an estimated 1 300 page loads of that weight would cross it. Fail-closed, so nothing leaves uncounted.
  The cost is a false stop on a very long walk, and the heap on a long one.
- **Property wanted:** the reconciliation completes on the longest walk the record runs, or the usage states the bound.
- **Route:** steering, to rule a usage sentence (the fixer's) or a handoff. A streaming reader is a design change, outside this
  chain's items.

QAF-3 LOW Phase 2 — the usage's "Not seen" names a WebSocket frame but not WebRTC or WebTransport, which the network log likely does not reconcile either (AR-7 (iii); not measured).
- **Property wanted:** the "Not seen" list names every transport the count does not reconcile.
- **Route:** steering, as the architect's "the usage line is the fixer's call" is outside the five items. One usage line, which may
  ride the marker commit.

None of the three is a blocking finding: no behaviour the change claims or relies on lacks an assertion, and each is outside the
property's verdict.

## Blocking-condition register

This chain's register, in its first QA document. **No rows.** The two classes and how each was checked:
- **Observable pre-release:** none. Every criterion above has an automated or captured instrument at `07781013`.
- **Post-deploy-observable:** none. The push deploys nothing: the record has no workflow directory (the determination, block
  08:35:07Z; deploy consequence: steering's to establish at its push).

The live production write walk is "Not covered" by the determination, not a criterion. Its first run belongs to the scoping the
determination excludes (making `access-two-account.js` create and delete its own message). This register is point-in-time, and later
stage documents are authoritative on any row's state.

## Assumption Not Checked

This pass assumes the harness's relay gets a real Discord webhook execute, edit or delete answered as the loopback stand-in answers
it, and does not test it. That covers the status, the answer body handed back through `Fetch.fulfillRequest`, and the
`Set-Cookie`/framing drop.
- **Falsity signature:** a live test-server send whose result entry carries `relay: "failed: …"` or an unexpected status. The line
  that writes it is `entry.relay = …` in `relay` inside `runWalk` at `07781013`. Or the site's Send reporting failure while the
  harness counted the write.
- **Owning stage:** the stage that first runs a live write walk, the scoping the determination excludes, which steering opens. It
  reads that run's `result.json` `relay` fields.
- **Instrument:** none in production beyond `result.json`.

## Hand-off

- **Fixer (`fixer-walk-harness-production-writes`):** the post-PASS marker commit (the two `pending review at 8545c8fc` markers), and
  QAF-1 with it if it lands. QAF-2 and QAF-3 land there only on steering's ruling. Then cue this stage at the tip steering will push.
- **Steering:** QAF-2 and QAF-3, for a ruling (scope).
- **Phase 3 (this stage):** at the tip, re-anchored by executing the suite there, scoped by the delta from `07781013`, and sized to
  steering per the brief's "Fan-out work" line before any split.
- **Residues carried:** the nine survivors above, each named, with their dispositions.
- **Rows inherited and not discharged:** none.
- **Acceptance criteria:** none of this record changes a roadmap epic's criterion.

## Process facts

- Every run was network-isolated except the two networked real-profile idle runs (item 3). Node-side targets were loopback names only.
  Nothing reached Discord, and no production write was made.
- Two of my own instrument files (`qa/run.py`, `verification/walk-harness-production-writes/qa/kept-profile-probe.js`) were edited with short Python string replacements through
  the shell, not the Edit tool. They are instruments, not record documents, and this document is written with Write.
- `mutation-run.py`'s trial outputs (`/tmp/qa-mrt`) were removed after reading. Its failing control's counts are quoted above, and it
  scored nothing.
- The sweep's runs went to a `general-purpose` helper. The tables were read here, and the counts recomputed from them.
- Set up and removed: the exports of `07781013` and `3970bd50` in this session's scratchpad, removed at run end. Every run's
  `/tmp/qa-*` directory was removed by its driver. The sweep's work directories `/tmp/qa-mw-{1..4}` were removed by the helper.
