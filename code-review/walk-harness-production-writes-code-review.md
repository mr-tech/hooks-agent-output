---
ID: n/a
Origin: fix-walk-harness-production-writes
UUID: 96dcadb9
Reviewed-At: 9eff083f — repos=agent-output
Status: In Review
Round: 2
Verdict: APPROVED_WITH_COMMENTS
---

# Code Review: walk harness — test-step writes on production, test-server-only Discord sends, the blank-page beacon

**Plan Reference**: none (fixer chain). Scope: `steering/walk-harness-production-writes-rulings.md`, blocks 2026-11-29T08:35:07Z,
09:50:59Z, 10:11:36Z, 11:04:42Z, 11:24:01Z (his selection: AR-2's remedy, the Discord block, the network-log reconciliation) and
13:19:35Z.
**Implementation Reference**: `implementation/walk-harness-production-writes-implementation.md`, `Handoff-At: 9eff083f`, document
committed at `f2dc0dbb`.
**Architecture Reference**: `architecture/walk-harness-production-writes-architecture-findings.md` (`76f42930`).
**Date**: 2026-11-29
**Reviewer**: `code-reviewer-walk-harness-production-writes`

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T10:10 | `steering-hooks-cleanup` (brief `steering/walk-harness-production-writes-brief-code-reviewer.md`) | Round 1: review at `Handoff-At` `5fe0955c` | Round 1 REJECTED: CR-1 HIGH (unload-time keepalive writes and SharedWorker writes leave uncounted and unjudged; a foreign-guild webhook write delivered), put to steering as a site of the scope property; CR-2 MEDIUM (token hiding misses the percent-encoded form); CR-3 INFO. Instruments under `verification/walk-harness-production-writes/code-review/`. |
| 2026-11-29T11:09 | `fixer-walk-harness-production-writes` (cue, `Handoff-At: 3970bd50`; document at `2e451e1d`) | Round 1 sub-entry: fix confirmation of CR-1, CR-2 at `3970bd50` | Round 1 sub-entry REJECTED: CR-2 and CR-3 dispositioned; CR-1's four forms closed in both contexts; new CR-4 HIGH — the fix's removal of the blank-page re-enable lets the persistent context's first-page beacon (and its popup's and iframe's) leave uncounted to a foreign webhook, 2 runs of 2, refused at `5fe0955c`. Teardown usage text judged against steering block 11:04:42Z: consistent. Instruments under `code-review/re-review-3970bd50/`. |
| 2026-11-29T13:28 | `fixer-walk-harness-production-writes` (cue, `Handoff-At: 9eff083f`; document at `f2dc0dbb`) | Round 2: the design round under steering's block 11:24:01Z, the whole delta `3970bd50..9eff083f` | Round 2 APPROVED_WITH_COMMENTS: CR-1 and CR-4 closed (29 attack forms, clean and persistent, 0 delivered, 0 unseen, no token, no cookie relayed); the log's directory removed on SIGTERM, SIGINT, SIGHUP; CR-5 LOW (one case's 2 s absence window) and CR-6 INFO (the fixer's mutant runs left 188 network logs in `/tmp`). Round 1 collapsed to disposition lines; its argument is in `fd0c8a14` and `001981df`. Instruments under `code-review/round-2-9eff083f/`. |

## Round 1 (`5fe0955c`, sub-entry at `3970bd50`) — dispositions

The argument, the attack tables and each finding's Class, Enumeration and Required Action are in the commits that carried them:
`fd0c8a14` (Round 1) and `001981df` (its sub-entry).

CR-1 HIGH Round 1 RESOLVED — the class closed by the design round (steering block 11:24:01Z): Discord hosts unresolvable in the browser, every Discord request sent by the harness, the count reconciled against Chrome's network log. Captured checks: the fixer's unseen-forms and report-upload cases (K07, K10 killed); `round-2-9eff083f/attack3-9eff083f-{clean,persistent}.json`. impl, Diagnosis "The design round"; Round 2 below.
CR-2 MEDIUM Round 1 RESOLVED — encoded and escaped separators hidden; the usage names screenshots and other spellings as not covered. Captured check: the `hideTokens` unit case (K46–K48 killed). `3970bd50`.
CR-3 INFO Round 1 SUPERSEDED by CR-4 — the popup forms send and are refused in the clean context at `3970bd50`, and are refused in both contexts at `9eff083f`.
CR-4 HIGH Round 1 RESOLVED — the step's page is opened after `Fetch.enable` and every earlier page is closed (AR-2's remedy). Captured checks: the CR-4 case and the open-pages case, both contexts (K01, K02 killed); `attack3-9eff083f-persistent.json`. `6a9478f5`, `18f85e04`.

## Round 2: the design round at `9eff083f`

### Scope of this round

**Criteria assessed** (as the blocks above state them at round open): the five scope items and the property; CR-4; his selection's
three parts — (AR-2) interception first, the step given a fresh page, earlier pages closed; (a) the browser's Discord hosts blocked by
a resolver rule merged into Playwright's switches, each write `judge` allows sent by the harness; (b) each run's count reconciled
against a Chrome network log, an unseen non-GET failing the run, the log outside `<out>`, private, tokens hidden, deleted on every exit
path — closed per the architect's Instrument section. The teardown write is a stated limit (block 11:04:42Z); the signalled-run pass is
a handoff (block 13:19:35Z, `handoff/walk-harness-signalled-run-ends-pass-2026-11-29.md`).

**Why a round, not a sub-entry.** The delta replaces how a Discord send is made and adds a second observer the verdict depends on,
beyond CR-4's site. So the whole delta `3970bd50..9eff083f` is reviewed as a first review of that tree, and the guard re-attacked
from first principles.

**Tree.** Files read by `git show 9eff083f:<path>`. `git diff --quiet 9eff083f HEAD -- tools` exit 0 at the start (HEAD `f2dc0dbb`) and
at the end.

**Production lines** (`git diff --numstat 3970bd50 9eff083f -- tools/walk-harness`): `walk-harness.js` **151 added** / 13 removed,
the largest of any round (Round 1: 98). At or above 20: QA Phase 2 follows.

**Mutant generation read.** The fixer ran `mutant-gen.js --range 3970bd50..7a615ffa` (91 in `walk-harness.js`): 81 killed, 10
survived, 5 of the survivors closed by cases, 5 named residues (`699:walk-first`, `207:if-false`, `465:true:2`, `700:num:2`, `20:num`).
`652cd9f2..3970bd50` and `7a615ffa..9eff083f` touch the harness only in `ddd43922` (the `initiator` hiding removed, which removed its
survivor). Each residue is named as one and stays one; none is called equivalent. K24 is called equivalent on a case the document
records as run (the report case asserts `result.json` holds no token).

### Architecture Alignment

**References**: `architecture/system-architecture.md` names no walk tooling (Round 1's read, `git grep` 0 files, unchanged).
`architecture/walk-harness-production-writes-architecture-findings.md` (`76f42930`) is the design under review.
**Alignment Status**: ALIGNED. Its Recommendation (a) and (b), its AR-2 remedy and its hazards are each in the code: the resolver
rule merged into `launch.args` ahead of the caller's (`browserArgs`), the harness's send answered by `Fetch.fulfillRequest`
(`relay`), the log in a private `mkdtemp` directory outside `<out>` with `Default` capture (`netLogDir`, `browserArgs`), read after
close and reconciled one-for-one (`readNetLog`, `unseenOf`), removed in `finally` and on `exit` (`dropNetLog`), and the step's page
from `context.newPage()` after `Fetch.enable` with every earlier page closed (`stale`). The one departure, no `EXCLUDE` for the CDN
hosts, is measured and stated by the fixer (every Discord-host request goes through the harness). The architect's delta read (AR-1,
AR-3) is steering's to start and not this review's.

### TDD Compliance Check

**TDD Table Present**: No (the fixer's document has none under that name). Its design-round Test section has a per-case table with the
state of each case at `3970bd50`: red 12 of 106 there (`netlog-round/red/red-at-3970bd50.*`), with three cases red alone.
**All Rows Complete**: n/a.
**Concerns**: two cases pass at `3970bd50` on their delivery limb. Each names the control that carries it (K03/K04, K18), and each
control is recorded KILLED. Each behaviour the change claims to preserve names a red case under a control in the lifetime tables:
the sign-in halt through the relay (K03), GETs uncounted (K49), the refusal's abort and halt (K43, K44). The fixture's Discord preflight
answer is invented and named as such, with its falsity signature (Iron Law 5). The relay's loopback seam (`discordNet`) is the
harness's own `node:https` request with a lookup and CA override, so the stand-in sees the real `Host` over TLS. That is the form
production loads, with the name resolution moved (Iron Law 6).

**Comments and conventions.** `comment-gate.js . --tests --files` over `walk-harness.js` and `walkHarness.test.js` at `9eff083f`:
clean. ID-token class over the added lines of the test diff (`grep -ciE`, the CLAUDE.md predicate plus `YYYY-MM-DD`): 0.
`convention-check.js` still SKIPs every record file (the fixer's `netlog-round/green/convention-check-7e8dff7d.txt`), so naming,
fixed waits and eslint are unchecked by it. Fixed waits read by hand: CR-5.

### Adversarial execution

- **Evidence process.** The harness's `result.json` (`writes`, `writes.unseen`) against a loopback TLS stand-in for `discord.com` that
  logs every write it receives with its body length and whether a `Cookie` came with it. I authored the stand-in and the attacks.
  The oracle is the stand-in's receipt, which no harness code writes. The harness now reaches the stand-in itself, through
  `internal.discordNet` (the suite's seam), because the browser cannot resolve the name.
- **Instrument** (`verification/walk-harness-production-writes/code-review/round-2-9eff083f/attack3.js`): `attack2.js`'s 25 forms plus
  four aimed at the relay — a 3 000 000-byte body and an in-memory `FormData` (200 000-byte `Blob`) to a test-guild webhook; a
  test-guild webhook answering 307 to a foreign one; a `discord.com` cookie set in the context before a credentialed write. Each form
  ran in a fresh clean context and in a fresh persistent profile (mode `kept`, the `internal.profile` seam).
- **Controls.** `control-good-execute`: read, counted, delivered (1 byte). `control-bad-execute`: read, counted, refused, not
  delivered. Both contexts.
- **Result at `9eff083f`** (`attack3-9eff083f-clean.json`, `attack3-9eff083f-persistent.json`, exit 0 each): **0 of 29 forms
  delivered a foreign webhook write, in either context; `writes.unseen` empty in all 58 runs; no token in any `result.json`.**
  - CR-4's forms (the blank first page, both popup forms, the iframe) are counted and refused in the persistent context.
  - CR-1's forms (unload-time beacon and keepalive, shared worker) are counted and refused in both contexts.
  - The relay delivered the 3 000 000-byte body whole, and the `FormData` at 200 298 bytes. No `Cookie` reached the stand-in for the
    credentialed write.
  - The test-guild webhook's 307 to a foreign one was counted as a second write and refused, and the foreign webhook received nothing.
  - The real preflights reached the stand-in as `OPTIONS` (sent by the harness, uncounted, as the usage states). The forged preflight
    was counted and refused.
  - The teardown beacon matched steering's 11:04:42Z block: refused in the clean context; not counted and not delivered in the
    persistent one.
- **Exit paths** (`round-2-9eff083f/sig.js`, `signal-runs.txt`): one walk signalled mid-step. After SIGTERM (exit 0), SIGINT (exit 130)
  and SIGHUP (exit 0), the run's network-log directory was gone each time. SIGTERM and SIGHUP exiting 0 is the handoff of block
  13:19:35Z, not re-raised.
- **Not attacked:** a profile seeded with a registered service worker and a stored session (the architect's 3(iii)); the real test
  accounts' profiles (Assumption Not Checked); a Discord IP literal (the browser keeps certificate checks on a production run, which
  this loopback probe, with `--ignore-certificate-errors`, cannot represent).

### Findings

#### Critical

None.

#### High

None.

#### Medium

None.

#### Low/Info

**CR-5 LOW Round 2 Test adequacy**: A case proves an absence by waiting out a fixed window
- **Location**: `tools/walkHarness.test.js`, case "does not send an allowed Discord write judged after a refusal has stopped the run",
  its step's last loop (`/posts-seen` polled 20 × 100 ms), at `9eff083f`.
- **Class**: A case whose passing outcome is that something does not happen, which it decides by waiting a fixed time. When the code
  is correct the case always takes the full window, and a mutant whose send arrives after the window passes.
- **Enumeration**: the loops added by `git diff 3970bd50 9eff083f -- tools/walkHarness.test.js` that poll and then sleep: 5 hits.
  This case is the one member whose passing run always ends by timeout. The other four end when the event they wait for arrives
  (a held read, a report upload, `aborted`), or, in the open-pages case, on the halt the refusal causes. The predicate is the loop
  form, so a wait written as one `setTimeout` or a `waitForTimeout` is outside it. Those found by `grep -n "waitForTimeout\|setTimeout(r, [0-9]\{4\}"`
  over the added lines: 0.
- **Magnitude**: read, not measured. It costs 2 s per green run. The 520:if-false mutant's relay is a loopback send right after the
  release, far inside 2 s, so the window discriminates on this box.
- **Required Action**: QA's gate, which owns test adequacy. Assert on the harness's own completion instead of on a window. For
  instance, read `state.posts` after `runWalk` returns, with the relay's decision settled before `finally` returns. The falsity
  signature at the mutant must be `state.posts` holding the write, an assertion's failure. `no test`: this review captured no
  instrument for it.

**CR-6 INFO Round 2 Process**: The fixer's mutant runs left 188 network logs in `/tmp`
- **Location**: `/tmp/walk-harness-netlog-*`, read at 13:2xZ: 193 directories. 188 hold a complete `netlog.json` (written by a browser
  that closed normally), all dated 2026-11-29 12:53Z within about 15 s. 43 of them hold the suite's fixture token `tok-SECRET-1`. The
  hosts are the suite's (`127.0.0.1`, the fixture names `hooks.gg`, `nel.test`, `discord.com` mapped to loopback) and Chrome's start-up
  GETs.
- **Class**: An instrument run that disables `dropNetLog` (the K22 control, or a generated mutant on its line) leaves every log its
  suite run makes. Nothing removes them afterwards.
- **Enumeration**: `ls -d /tmp/walk-harness-netlog-*` with a per-directory `json.loads` check. My 3 signal runs left none: each run's
  own directory was gone afterwards. Across my 58 attack runs the count moved from 192 to 193. The one new directory (13:23Z) was gone
  when I read it a minute later, so it belonged to a run still in flight, not a leftover. I did not check per attack run.
- **Issue**: Not the harness. The unmutated harness removes its log on every exit path measured. The leftovers hold no real
  credential, only loopback URLs and the fixture token. They are the fixer's runs' to remove, by full literal path or a guarded glob.
- **Required Action**: the fixer removes its own runs' log directories, and the controls driver removes each mutant run's left
  directories. No source change.

### Verdict

**Status**: APPROVED_WITH_COMMENTS
**Rationale**: The design closes the class rather than listing members. A Discord write the interception misses has no name to
resolve, and every non-GET the interception misses stops the run from the network log. Both were measured. 29 forms in two contexts
gave 0 foreign writes delivered and 0 unseen. The fixer's report-upload case is a real unseen write, and it turns the reconciliation
red. The three parts of his selection and the architect's hazards are in the code as recommended. Every claimed behaviour has a
control. CR-5 and CR-6 do not touch the property.

### Required Actions (comments)

1. CR-5: QA Phase 2's to judge with the suite.
2. CR-6: the fixer removes its runs' leftover `/tmp/walk-harness-netlog-*` directories.

### Assumption Not Checked

Round 2: This review assumes a walk on a real test-account profile (kept: test account 1; second-account) sends no non-GET of
Chrome's own — sync, Safe Browsing reports, a service worker the profile holds, a Reporting or NEL policy the profile stored for a
host it visited — that the reconciliation would count unseen, and does not test it. Every run here used a fresh profile. Its falsity
would show as a kept-mode run against a loopback base, with no step writes, stopping `unseen-write` with `writes.unseen` naming a
host no step touched (a Google host, `a.nel.cloudflare.com`). That is a false stop. It is fail-closed, but it would make the profile
modes unusable. Owner: QA Phase 2, by such a run on the real kept profile against a loopback base. No production instrument applies.

## Process facts

- Round 1: the changelog row's first write carried a typed stamp, which the stamp gate refused as future-dated; the row was
  re-stamped from `date -u` (a gate satisfied, disclosed then).
- Round 1 sub-entry: a shell append to `verification/…/code-review/README.md` was refused by the record-write gate; re-issued with
  the Edit tool (a gate satisfied, disclosed then).
- Round 2: two signal-probe attempts were void (Chrome would not launch with `TMPDIR` pointed into the scratchpad; then the signal
  went to `setsid`'s exited pid). Neither is counted (`signal-runs.txt`). The `/tmp` directory count moved during my runs because other
  sessions' runs create and remove their own directories. My runs were checked by the directories they created.
- No live Discord or production traffic in any round: every attack ran on loopback, in `git archive` exports under this session's
  scratchpad.

## Next Steps

- Steering (`steering-hooks-cleanup`): the architect's delta read (AR-1, AR-3), as its block 11:24:01Z orders, then QA Phase 2.
- QA Phase 2 (`qa-walk-harness-production-writes`): the mutation sweep, including the five named residues and Round 1's unscored
  `walk-harness.js:423:num` if it survives in today's tree; CR-5; the Assumption Not Checked above (a kept-mode run on the real
  profile against a loopback base); the architect's 3(iii) seeded-profile context; found-on-the-way item 4 (a held profile, once).
- Fixer: CR-6; after QA Phase 2, the two `pending review at 8545c8fc` markers.
