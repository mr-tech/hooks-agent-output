---
ID: n/a
Origin: fixes-2026-11-29-steering-hooks-cleanup-2
UUID: a06adb6f
Status: Active
Status-Detail: "Written; rests Active until pi processes it on the owner's word. A batch of one fixer chain of steering-hooks-cleanup: walk-harness-production-writes (two REJECTED code-review rounds)."
---

# Retrospective (fixer batch fixes-2026-11-29-steering-hooks-cleanup-2): walk-harness-production-writes

**Plan Reference**: none (a fixer chain). The chain's fixer document is
`implementation/closed/walk-harness-production-writes-implementation.md` (UUID 96dcadb9, `Released`, `Handoff-At: 90a8bb2e`).
**Date**: 2026-11-29
**Retrospective Facilitator**: retrospective (`retrospective-walk-harness-production-writes`, a subagent of `steering-hooks-cleanup`)

This batch holds one chain. It runs alone because the chain took two REJECTED code-review rounds (the closure block,
`steering/walk-harness-production-writes-rulings.md` 2026-11-29T16:13:40Z). The chain changed the walk harness released that morning
by `record-walk-harness`, the subject of this thread's previous batch
(`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-retrospective.md`, still `Active`, read for comparison only).

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T16:25 | `steering-hooks-cleanup` (subagent brief; closure block 16:13:40Z) | Retrospective of the batch of one, `walk-harness-production-writes` | Written. Value delivered YES. Seven recommendations, each naming the file it would change. One handoff created for the next walk-harness chain alone (Recommendation 7). Cost $75.16 for the chain's sessions, $0.26 per added production line. |

## Summary

**Corpus.**
- *Read first:* `roadmap/` holds only `.gitkeep`, so no epic is cited. `architecture/`: I did not read `system-architecture.md`. Every
  stage that cited it recorded that it names no walk tooling: the brief common, code review Round 2 (`git grep`, 0 files) and the QA
  record. The chain's own `architecture/closed/walk-harness-production-writes-architecture-findings.md` I read whole.
- *Read whole, by me, 16:15Z-16:23Z on 2026-11-29, at record `d1d928c5`:*
  - `steering/walk-harness-production-writes-rulings.md`, every block from 08:35:07Z to the 16:13:40Z closure;
  - `steering/hooks-cleanup-rulings.md`, blocks 08:18:23Z to 15:34:32Z;
  - the five briefs, `steering/walk-harness-production-writes-brief-{common,fixer,code-reviewer,qa,architect}.md`;
  - the five stage documents in `closed/`: implementation, code review, QA Phase 2, the release-tip QA record and the architecture
    findings;
  - the four handoffs the chain created, and the carrier `handoff/record-tool-builds-chosen-2026-11-28.md`.
- *Read in part:* the previous batch's retrospective (its Summary, Recommendations, Cost and Handoff); `~/.claude/agents/INBOX.md` lines
  265-295; `~/.claude/skills/checkpoint/SKILL.md` steps 1-6; `~/.claude/agents/steering.md` line 91 (Standing check); `node
  ~/.claude/tools/mutant-gen.js --help`.
- *Instruments* (raw output in `verification/fixes-2026-11-29-steering-hooks-cleanup-2/cost/`):
  - `cc-usage.py chain` for the chain and for the steering thread;
  - `git diff --numstat 1bfe8413 f4dbd512` over the shipped paths;
  - `git log -1` for each commit time I cite;
  - `find` over `verification/walk-harness-production-writes/` for the driver and probe file names;
  - `git ls-files | grep -c '\.pyc$'` (0).
- *Not read:* the evidence files under `verification/walk-harness-production-writes/`, apart from their file names. Every number from
  them is cited from the stage document that recorded it, not recomputed. I did not read code review Round 1's argument in `fd0c8a14`
  and `001981df`, only its disposition lines.
- *Cannot read:* SendMessage traffic between the sessions, the coordinator's messages, the steering docket (outside every repository),
  the selection ledger's prompt text as he saw it, and each stage's reasoning between commits. How long each cue waited before its
  stage started is unverifiable by construction. So is whatever the owner was told in conversation.

**Value Statement** (the scope statement, rulings block 2026-11-29T08:35:07Z): in `tools/walk-harness/`, (1) a test step's write to
production hooks.gg, browser-side or Node-side, is counted and listed with its host, and the run goes on; (2) on any run, a Discord
write leaves only as a webhook execute, edit or delete whose webhook a read before the write places in the test server's guild, and
every other Discord write is refused and fails the run; (3) every write a run makes is counted, the `about:blank` beacon included; (4)
the usage, the step comment and the README row state the new rule; (5) the production-abort cases are changed to the new property,
each seen red first. His selection at 11:24:01Z widened it to closing the class: the browser cannot resolve Discord, the harness sends
each allowed Discord write itself, and every run reconciles its count against Chrome's network log.

**Value Delivered**: YES. All five items and the widened scope shipped at `f4dbd512`. QA Phase 3 gave Release Verified at `028b7892`
(source `90a8bb2e`). On loopback, in clean, fresh persistent and seeded persistent contexts, 0 of 28 forms delivered a foreign
webhook write (QA record, "Refutation probes"). One thing is not shown: the harness's relay has not been run against real Discord. The
determination left a live write walk "Not covered", and `handoff/walk-harness-first-live-write-walk-relay-2026-11-29.md` carries the
check.

**Implementation Duration**: 7h34m, from the determination (08:35:07Z) to the push (16:09Z). The last QA Phase 2 verdict was
committed at 15:50:36Z (`698e01f6`).

**Overall Assessment**: The chain began as a rule change with one known coverage gap. It became a redesign of the guard after two
rejections on one class. The scoping read only the new rule for design risk, not the guard it extended, although the premises
already held one unseen write (What Didn't 1). Once steering's standing check sent the class to the architect, the design closed it.
No HIGH or MEDIUM finding survived to QA, which found three LOWs, the reverse of the previous chain. The waste sat in the
instruments. Eight hand-written drivers, three void runs from runs sharing `/tmp`, the same Chrome launch failure in three stages,
and probe files lost to a `/clear` cost time that a better runner and checkpoint would have saved.

## What Went Well and What Didn't (process focus: workflow, collaboration, quality gates)

### Batch-level reads first

A batch of one has no cross-chain contention. These reads cover the chain against the thread's window and the box.

1. **Work queued behind a prompt.** None. Both selections were answered within a minute of being put: 08:24Z (put and answered
   08:24Z) and 11:23Z to 11:24Z. During the 11:11Z to 11:24Z hold the fixer held its round, as the rulings record ("fixer holding
   (pane idle 11:21Z)").
2. **Contention for one tree.** The chain built on the shared record's `master`, so other sessions' commits fell inside its ranges.
   Every `mutant-gen.js --range` run swept files that were not the chain's: 343 of 379 mutants (fixer, `8545c8fc..5d247eda`, another
   session's security-audit scripts), 295 of 386 (design round), 995 of 1138 (QA, including `tools/website-audit-dispositions.json`).
   Each stage removed them by hand (Recommendation 5).
3. **Contention for one box.** The chain's instruments broke one another through the shared `/tmp` three times. Each was a void run,
   discarded and disclosed (implementation, Process facts). Its mutant runs left 192 network-log directories in `/tmp`. The architect
   found them, not the fixer (AR-5), and they held only the fixture's token. Two OOM kills at 15:44Z were another session's capped
   vitest scope, not this chain's (rulings block 15:52:38Z).
4. **The same question reaching the owner more than once.** No repeat. Three questions went to him on one tool's write rule, each a
   different question: the standing rule (08:18Z, typed), build or not (08:24Z) and re-scope or widen (11:24Z). The third came from a
   bound his second answer had set ("If telling those webhooks apart needs design work, it comes back to you as a plan first").
5. **The same finding across chains.** The guard's coverage was closed one member at a time in both chains that built it. In
   `record-walk-harness` it took five rulings (previous retrospective, What Didn't 1). Here it took two REJECTED rounds and three
   moves of the interception point before the architect's read (What Didn't 1, 2).

### Went well

1. **The standing check fired as written, and the architect's read ended the member chase.** steering.md line 91 sends a second
   consecutive REJECTED on one class to the architect. Steering read CR-1 and CR-4 as one class (block 11:11:18Z) and started the
   read. It was committed 8 minutes later (`76f42930`, 11:19:48Z): "the guard fails open on coverage", with a remedy and an instrument.
   No HIGH finding was raised after it. Rounds 2 and 3 were APPROVED_WITH_COMMENTS, and QA found only LOWs.
2. **Code review attacked from an enumerated input class.** Its attack grew from 20 forms to 25, then 29, run in a clean and a
   persistent context (`code-review/…/attack.js`, `attack2.js`, `attack3.js`). It found both HIGHs before QA started. In
   `record-walk-harness`, QA's probes found the escapes the reviews missed. The previous retrospective's Recommendation 2 is not yet
   processed by pi. The code-reviewer brief carried that lesson ("The released chain's reviews missed two findings that only QA's live
   probes found"), and the review acted on it. A lesson carried in a brief worked before any definition changed.
3. **The premises were refuted by running them.** Before the 11:24Z question, a `general-purpose-sonnet` helper briefed with the
   conclusion alone ran the architect's claim through the real `runWalk` on an export of `3970bd50`. It saw 1 POST delivered to a
   foreign-guild stand-in per form with 0 writes counted (block 11:23:14Z). The option the owner chose rested on a measurement.
4. **Steering kept the cap and its own rulings in view.** Every ruling block carries a cap-watch line (REJECTED count, QA Failed
   count), which applies the previous retrospective's Recommendation 5 ahead of pi. Steering also ruled AR-5 in scope on its own
   hazard (block 13:31:03Z: "not his words, so the ruling is this thread's"). It narrowed its own earlier sentence explicitly
   (block 11:04:42Z) instead of leaving two readings to stand.
5. **Disclosure was made in the round.** The fixer recorded its unguarded `rm` expansion, its Python write to a record document, and
   one probe GET to the real `cdn.discordapp.com`, with Chrome's NEL report to Cloudflare. Steering recorded two record-write-gate
   refusals. The reviewer recorded a stamp-gate refusal. Each was written into the stage's own document as it happened.
6. **QA's LOW findings were closed before the push.** QA routed QAF-1 to QAF-3 to the fixer's post-PASS marker commit. Steering ruled
   QAF-2 and QAF-3 in as usage text (block 15:51:16Z), and Phase 3 read the 9/7-line marker delta whole. Nothing waited for a later
   chain.
7. **Real profiles were checked by script.** Code review's Round 2 assumption was that Chrome's own traffic on a real test-account
   profile would not count as unseen. QA ran it on both real profiles with a positive control (`verification/walk-harness-production-writes/qa/kept-profile-probe.js`: 0 unseen;
   the NEL control fired), and recorded the control's write to each profile.

### Didn't

1. **The scoping ruled out design work on the rule, not on the guard it extended.** The determination says "So no design is open,
   and the route is the fixer" (block 08:35:07Z). That rests on the webhook check having a precedent (`resend.py`). But the premises
   block 08:23:25Z had already run the guard and found a browser write it did not see, the `about:blank` beacon. The property the
   chain had to hold was "every write a run makes is counted", and that depends on where the guard intercepts, not on the webhook
   rule. The architect later showed that interception point fails open: "Chrome's internal wiring decides which requests that point
   sees, and the harness can neither read nor assert it" (findings, "The question"). It took two rejections (10:11Z, 11:10Z) before
   the class reached the architect. The question that would have caught it at 08:35Z: does the guard fail open when its observer
   misses a request? A refutation finding one unseen member is evidence that it does (Recommendation 1).
2. **Each remedy moved the interception point and opened a new member, and the fixer re-attacked in one context mode.** The
   architect's table lists three mechanisms in two rounds, and none left the unseen set empty. CR-4 was created by CR-1's remedy:
   removing the blank-page re-enable reopened the persistent context's first page. The fixer re-ran the review's attack "Clean context
   only, as the probe is built" (implementation, "The review's attack, re-run"). It relied on its unseen-forms cases for the persistent
   context. Those cases did not drive the blank first page there, so the regression reached the reviewer (Recommendation 2).
3. **The instruments interfered with one another through `/tmp`, and one Chrome failure was paid three times.**
   - *Three void runs.* The first log cases listed and deleted every `walk-harness-netlog-*` directory, so they deleted the other
     shards' logs. The first exit probes counted the shards' directories. Kill-round control C1 swept the suite's live log.
   - *Residue.* The mutant runs left 192 log directories. The fixer's account: mutants that disable deletion are "a likely source, …
     an argument, not a measurement".
   - *One failure, three stages.* With `TMPDIR` set to a long path, Chrome does not start. The fixer's kill round hit it (control
     71 of 111 failing). So did the reviewer's signal probes. QA's trial of `mutation-run.py` hit it too (71 of 111). Each stage
     names a socket-path limit as the likely cause, inferred, not measured. The lifecycle already states the 108-byte bound for a
     daemon's socket directory. `mutation-run.py` cannot host this suite, for two reasons: Chrome does not start inside its bwrap
     sandbox (fixer), and its per-run `TMPDIR` sits inside the export (QA).
   - *Eight drivers.* The chain wrote eight hand drivers (`controls-driver.py`, `netlog-round/controls/{driver,mutants-driver}.py`,
     `kill-round/run.py`, `kill-round/mutant-gen/mutants-driver.py`, `marker-commit/run.py`, `qa/{mutants-driver,run}.py`). QA alone
     started with a private short `TMPDIR` per shard. The fixer reached that form only in its kill round (Recommendation 4).
4. **Probe files were lost at a `/clear`, and a handoff cites output only as quoted.** The fixer's Resumption State listed its
   scratchpad probes as kept. After the `/clear` its scratchpad was empty: "the probe files the Diagnosis names (`beacon.js` …
   `rel.js`) no longer exist" (implementation, Process facts). `handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md`
   rests on `order.js`, "whose output stands only as quoted". The fixer ran as four sessions, each with its own id in the readout. This
   session's scratchpad path carries its session's id, so a successor reads a different folder. That is inferred from the path form,
   not measured. The lifecycle already says a run's cited output is written under `verification/<chain>/` as it is produced. The
   checkpoint skill's "each scratchpad entry to keep" invites keeping it in the scratchpad instead (Recommendation 3).
5. **The fixer ran past its clear threshold before it cleared.** The rulings record its prefix at 345K at 09:50Z, against the 325K in
   steering.md line 79. It then checkpointed on steering's word. The previous batch recorded the same pattern (its What Didn't 7). A
   sighting, not re-proposed.
6. **A record-write control was seen not to fire.** In the kill round, "one Python `str.replace` wrote this document through the shell
   … The next shell write, a `sed -i` … was refused by `record-write-gate-hook`" (implementation, Process facts). The command's text
   is not quoted, so which miss shape it was is unverifiable here. It is a sighting under the open `~/.claude/agents/INBOX.md` entry at
   line 269 and the previous batch's Recommendation 8, not a new proposal.
7. **One gap stays open past release.** The fixture's Discord preflight answer is invented, and named as such with its falsity
   signature. The relay has met only a loopback stand-in. Both are carried: by
   `handoff/walk-harness-first-live-write-walk-relay-2026-11-29.md`, and by the determination's exclusion of the first live write walk.

## Testing by Hand (QA, and UAT where the chain ran it: what ran by hand, its cost, how it could run unattended)

The chain ran no UAT, by route. No QA, review or architect segment drove a browser by hand or used `browser-walker`, rebuilt an
environment, or put a check to the owner. Every walk was a script. The cost of manual work is the repetition: the same probe was
copied and re-derived stage by stage, and each stage built its own runner. The record gives no per-run token figure. Each row's cost
sits in its session's total (Cost).

| Segment | What ran, and how | Record of time or cost | How it could run unattended |
|---|---|---|---|
| Steering refutations (08:23Z, 11:22Z) | Helper-written probes: the first in a scratchpad, not kept; the second copied to `steering/refute-3970bd50/probe.js` | under steering's $22.25 | The opt-in attack case below |
| Code review Rounds 1-2, architect, QA Phase 2 | The guard attack, copied forward four times: `attack.js` (20 forms), `attack2.js` (25), `attack3.js` (29), the architect's `attack3-probe.js` (27), QA's `refute-probe.js` (28, adding steering's form verbatim). Each run in 2-3 contexts | in each session's total; QA Phase 2 took 89 minutes (14:21Z spawn to 15:50Z commit) | **One opt-in case** in `tools/walkHarness.test.js` (or a `tools/walk-harness/` script) running the 28 forms in the three contexts against a loopback stand-in, with the red row at a reverted fix as its control. The next guard change then runs it as a command. Recommendation 7, a handoff |
| Mutation sweeps and controls (fixer every round, QA) | Eight hand drivers, because `mutation-run.py` cannot host a Chrome suite | in each session's total; three void runs | `mutation-run.py` with a short private `TMPDIR` under `/tmp`, and dependencies bound outside bwrap (Recommendation 4) |
| QA, the real-profile idle check | `verification/walk-harness-production-writes/qa/kept-profile-probe.js`, scripted, 47-122 s per profile, with a NEL positive control | in QA's $10.05 | Already a script. Worth keeping as a pre-walk check of a profile mode, but no repeat is on record yet, so not proposed |
| QA, the network-log size probe | `verification/walk-harness-production-writes/qa/netlog-size-probe.js`, scripted | in QA's $10.05 | Done once, and its bound is now stated in the usage. Not proposed |
| Exit and signal probes (fixer, reviewer) | `verification/walk-harness-production-writes/netlog-round/probes/exitprobe.py`, `verification/walk-harness-production-writes/code-review/round-2-9eff083f/sig.js` | in each session's total | Owed as a suite case by `handoff/walk-harness-signalled-run-ends-pass-2026-11-29.md` ("a case or probe must show a SIGTERM and a SIGHUP mid-step each ending `stopped`"). Named, not re-proposed |
| The first live write walk | Not run by any stage | none | `handoff/walk-harness-first-live-write-walk-relay-2026-11-29.md`. Named, not re-proposed |

The standing suite already covers the guard's forms one case each (111 cases at the tip, 4 time-based). What it does not have is the
whole attack matrix in one command. That matrix is what code review and QA each rebuilt.

## Lessons Learned

1. **A guard whose observer is also its gate fails open on whatever the observer misses.** One unseen request found by a refutation
   is evidence about the design, not a member to patch. Ask whether the guard fails closed before a fixer round is spent on the first
   member.
2. **A remedy that moves an interception point is a new guard.** Re-attack it in every mode the tool has, not only in the mode the
   finding was in.
3. **A lesson in a brief reaches the next stage the same day. One in a definition waits for pi.** The code-reviewer brief carried
   the previous chain's miss, and the review did not repeat it. Where a retrospective's recommendation applies to the next chain's
   stage, steering can carry it in a brief while the definition change waits (Recommendation 6).
4. **Instruments share the box with the code they test.** A mutant of cleanup code leaves residue by design. A sweep of a shared
   temp root deletes other runs' state. Parallel shards need private roots from the first run, short enough for the sockets
   Chrome opens.
5. **A file kept across a `/clear` belongs in the record, not the scratchpad.** The successor session reads a new folder.

## Recommendations (each naming the file it would change)

For pi, on the owner's scheduling, except Recommendation 7, which is a handoff created in this run.

1. **`~/.claude/agents/steering.md`** (Scoping determination) **and
   `~/.claude/agent-skills/stage-procedures/steering-scoping.md`.** A property of the form "every X is counted or refused" may rest on
   an observer that sees only what it intercepts. When the premises' refutation has already found an X the observer missed, the
   determination does not find "no design is open" on the new rule's precedent alone. It asks whether the guard fails closed when the
   observer misses a request. If the determination cannot answer that from a read, it starts the architect's symptomatic read before
   the fixer, not after two rejections. Sighted in `walk-harness-production-writes`: block 08:35:07Z against the premises block
   08:23:25Z; two REJECTED rounds; the architect's "fails open" eight minutes after its start. Distinct from the previous batch's
   Recommendation 1, which bounds the property's channels: this one asks how the guard fails.
2. **`~/.claude/agents/fixer.md`** ("Instruments and the shared tree"; the hand-back checks). A fix that moves where a guard
   intercepts re-runs the review's attack in every mode the tool offers (here clean, kept and second-account) before it hands off, and
   records each mode's result. Sighted: CR-4 created by CR-1's remedy; the fixer's re-run "Clean context only, as the probe is built".
3. **`~/.claude/skills/checkpoint/SKILL.md`** (steps 2 and 4). An entry the Resumption State keeps that a stage document or a later
   handoff cites is copied under `verification/<chain>/` before the clear and listed there by that path. The successor session's
   scratchpad is a different folder. Sighted: the fixer's `beacon.js` … `rel.js` and `order.js`, lost at the 11:25Z clear, now quoted
   only; one handoff rests on that quotation.
4. **`~/.claude/tools/mutation-run.py`.** Make it host a suite that launches Chrome. Give each run's private `TMPDIR` a short path
   under `/tmp`, since Chrome's sockets live there. Offer a way to bind `node_modules` without the bwrap sandbox in which Chrome does
   not start. Test both with a Chrome-launching control. The previous batch's Recommendation 6 (tracked `.pyc` files) is now moot:
   `git ls-files | grep -c '\.pyc$'` reads 0. The refusal now has these two causes instead. Sighted in this chain: eight hand
   drivers; the same 71-of-111 control failure for the fixer and for QA; the reviewer's void signal probes. Related:
   `~/.claude/agents/INBOX.md` line 287 (`TMPDIR` inside the export, a statbot sighting).
5. **`~/.claude/tools/mutant-gen.js`** (`--range`). Accept a pathspec that limits `--range` to the named paths, still mutating only
   added lines. On a chain that builds on a shared `master`, the range carries other sessions' commits. Sighted at every run of the
   chain: 343 of 379, 295 of 386 and 995 of 1138 mutants were not this chain's, each removed by hand. `--files` takes every candidate
   in a file, not only added lines, so it is no substitute.
6. **`~/.claude/agents/steering.md`** (Briefs). A brief for a chain whose stage set repeats a stage named in an unprocessed
   retrospective's recommendation carries that recommendation's text as a line, citing it, until pi lands or declines it. This is
   what the code-reviewer brief did here, and that review raised both HIGHs before QA started. It stays a brief line and is not a
   gate, since the owner has not ruled on the recommendation.
7. **A handoff for the next walk-harness chain alone:**
   `handoff/walk-harness-guard-attack-opt-in-case-2026-11-29.md` (Owning-Stage planner; Review-Trigger "when tools/walk-harness/walk-harness.js's
   browser guard (`decide`, `browserArgs`, `relay`, `readNetLog`, `unseenOf`) is next edited, or when a hooks steering thread next
   scopes record-tool work in tools/walk-harness/, whichever comes first"). Lift the 28-form attack (`verification/walk-harness-production-writes/qa/refute-probe.js`, the fourth
   copy) into one opt-in command with its red control (Testing by Hand).

**Sightings of lodged items, not re-proposed:**
- `record-write-gate-hook.js` letting a Python write through: `~/.claude/agents/INBOX.md` line 269; previous batch Recommendation 8
  (What Didn't 6).
- The stamp gate refusing typed stamps: the fixer once, the reviewer once. Working as designed.
- Sessions running past their clear threshold: previous batch What Didn't 7 (What Didn't 5).
- `convention-check.js` skipping record files: `~/.claude/agents/INBOX.md` line 60. Every round of this chain recorded the SKIP.

## Cost

Readouts taken at 16:2xZ, raw output in `verification/fixes-2026-11-29-steering-hooks-cleanup-2/cost/`:
- `chain.txt`: `python3 ~/.claude/tools/cc-usage.py chain walk-harness-production-writes --since 2026-11-29T08:35:07Z --until 2026-11-29T16:09:00Z`;
- `steering.txt`: `… chain hooks-cleanup --since 2026-11-29T08:35:07Z --until 2026-11-29T16:14:00Z` (the brief's window end);
- `numstat.txt`: `git diff --numstat 1bfe8413 f4dbd512 -- tools/walk-harness tools/walkHarness.test.js README.md`.

| Session | Requests | $ | Subagents under it |
|---|---|---|---|
| `fixer-…` `[2c35d394]` (to the 09:51Z clear) | 148 | 12.91 | none |
| `fixer-…` `[7d208ac1]` (to the 11:25Z clear) | 154 | 11.00 | none |
| `fixer-…` `[2abacc38]` (design round, to the 13:22Z clear) | 171 | 14.84 | none |
| `fixer-…` `[4d8684ef]` (kill round, marker commit) | 117 | 6.59 | none |
| `code-reviewer-…` `[574b6e34]` (Rounds 1-3) | 144 | 11.85 | none |
| `code-reviewer-…` `[6b018126]` | 0 | 0.00 | none |
| `architect-…` | 111 | 7.92 | none |
| `qa-…` (Phase 2 and Phase 3) | 143 | 10.07 | general-purpose 17 req, $0.02 |
| **Chain** | **988** | **75.16** | |

- *Session set and recoverability.* The readout resolved 8 of 8 from the registry cache, with their live entries gone. None is
  unrecoverable. `[6b018126]` has 0 requests in the window. Its cached `seen` is 14:22:54Z, after Round 3 was committed. No document
  names a second reviewer session, so what it was is unverifiable here. I have mapped the fixer generations to clears by their
  `seen` stamps and the implementation's changelog rows. No session sits outside the `*<chain>` and `*<chain>-<n>` forms.
- *Steering, in the window 08:35Z to 16:14Z* ($22.25, 360 requests; `steering.txt`): `[23db0254]` to the 09:14Z clear, $6.54
  (general-purpose-sonnet $0.18 under it); `[c0c84064]` to the 13:26Z clear, $7.14 (general-purpose-sonnet $0.28, the refutation
  helpers among them); `[cc842889]` after it, $8.57. Two rows read $0.00: `[5ee9630c]` (seen 2026-11-28, an earlier generation) and
  `[b509b0aa]`. The readout says 4 of 5 resolved from the cache. The window also carries work outside the chain: the 74 inbox
  entries and the M-001 question (08:35Z to 08:55Z), and his 11:19Z vitest ruling. No share for the chain can be separated from the
  readout. This retrospective runs as a subagent filed under `[cc842889]`, and its usage falls after the window.
- *$ per added production line* (`numstat.txt`; production paths only; the test file's 747 added lines and the README's 1 excluded):
  `walk-harness.js` 282 and `steps/access-two-account.js` 2, **284 lines**.
  - Chain: $75.16 / 284 = **$0.26 per line**.
  - With the whole steering window: $97.41 / 284 = **$0.34 per line**, an upper bound.
  - Against the previous batch's `record-walk-harness`, $0.079 per line: this chain changed an existing guard, so it added fewer lines
    and more of its spend was rework. The design round alone cost $14.84 for 151 added lines (Round 2's count).

## Handoff

- **Architect:** nothing owed. The chain's findings document is `Resolved` and says no master-record change is owed. Its pattern, a
  gate that fails closed for an irreversible act with an observer audited from below, is "recorded here and not as an ADR". Whether
  that pattern earns an ADR is the architect's call on its next pass.
- **Created this run:** `handoff/walk-harness-guard-attack-opt-in-case-2026-11-29.md` (Recommendation 7). Its trigger names no open
  chain, so no delivery is owed.
- **For steering-hooks-cleanup:** nothing owner-needing. The carrier's items 2 and 3 are next by its trigger, as the closure block
  records.
- **Process facts of this run:** I wrote this document and the handoff with the Write tool alone. The cost readouts and the numstat
  were written to `verification/fixes-2026-11-29-steering-hooks-cleanup-2/cost/` by shell redirection of command output, the
  previous batch's form. The steering readout ran past the 120 s foreground limit and finished in the background. I copied its output
  file after it reported exit 0.
- **Roadmap:** nothing cited and none owed.
- **pi:** this document rests at `Active` until pi processes it on the owner's word.
