---
ID: n/a
Origin: fixes-2026-11-29-steering-hooks-cleanup
UUID: 18af1da5
Status: Active
Status-Detail: "Written; rests Active until pi processes it on the owner's word. Two fixer chains of steering-hooks-cleanup: fix-record-tool-defects and record-walk-harness."
---

# Retrospective (fixer batch fixes-2026-11-29-steering-hooks-cleanup): fix-record-tool-defects, record-walk-harness

**Plan Reference**: none (fixer chains). The chains' fixer documents are `implementation/closed/fix-record-tool-defects-implementation.md`
(UUID 59a3b783, `Released`) and `implementation/closed/record-walk-harness-implementation.md` (UUID 58985337, `Released`).
**Date**: 2026-11-29
**Retrospective Facilitator**: retrospective (`retrospective-fixes-2026-11-29-steering-hooks-cleanup`, a subagent of `steering-hooks-cleanup`)

The batch holds the two fixer chains this thread has closed since it started at 2026-11-28T20:48Z. Both built on the shared record's
`master`, one after the other. The first ran clean in 35 minutes. The second took one REJECTED review round and three QA Failed verdicts
over 9h17m, and most of its rework traces to one property. Every earlier retrospective in this record is `Processed`
(`retrospectives/closed/`), so no recommendation of theirs is still open here. Where a recurring item is already lodged in an inbox, it is
named as a sighting and not proposed again.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T08:12 | steering-hooks-cleanup (spawn brief) | Fixer-batch retrospective over `fix-record-tool-defects` and `record-walk-harness` | Created. Chain 1: $7.40, 15 production lines, no rework. Chain 2: $59.93 for 762 production lines, against the $19 to $32 in the option he chose. 8 of its 12 findings, and 5 of its 6 fix rounds, sit on the production-write guard. Steering ruled on that guard's reach five times, and stated its bound at the third ruling. The record holds one scripted non-GET that reached production, and the mechanism says it probably reached it as two HTTP requests. Eight recommendations, four sightings, five items for steering and one for the owner. |

## Summary

**Corpus.**
- *Read first:* `roadmap/` holds only `.gitkeep`, so no epic is cited. `architecture/`: per both determinations and both reviews, no
  document there names either chain's tools or any walk tooling. I relied on the reviewers' `grep -rlE` (chain 1: 0 files) and `ls` (chain 2).
  I did not read `system-architecture.md` itself.
- *Read whole, by me, 08:0xZ-08:1xZ on 2026-11-29:*
  - chain 1: its implementation and code-review documents (`closed/`), its rulings file (blocks 21:35:27Z and 22:13:26Z), and its three
    briefs;
  - chain 2: its implementation, code-review and QA documents (`closed/`), its rulings file (every block, 22:39:56Z to the 08:03:57Z
    close-out, which was committed at `a15bff08` while I worked and was re-read at 08:1xZ), and its four briefs;
  - `steering/hooks-cleanup-rulings.md` (every block, 20:48:45Z to 03:44:21Z);
  - `handoff/record-tool-builds-chosen-2026-11-28.md` and `verification/record-walk-harness/README.md`.
- *Read in part:* `research/closed/hooks-walk-runner-2026-11-28.md` (§ Findings P-6 and C-1 to C-3, § Options, § Open Questions);
  `~/.claude/agents/INBOX.md` (lines 86-115 and 266-290); the record's `INBOX.md` (the 2026-11-29 `website-dependency-audit` entries,
  counted); `~/.claude/agents/steering.md` (lines 71-91, 178-186), `fixer.md` (lines 29-30, 50), `qa.md` (line 96); chain 2's probe
  `verification/record-walk-harness/code-review/attack-write-counter.js` and `attack-run-1.out`.
- *Instruments* (raw output in `verification/fixes-2026-11-29-steering-hooks-cleanup/cost/`):
  - `cc-usage.py chain` for each chain, for the steering thread and for the researcher;
  - `git diff --numstat` over each shipped range;
  - `git merge-base --is-ancestor 0c740df aa3e255e` and `17fe01ba 45cff593`, both exit 0;
  - `git log` of chain 2's paths for every commit time (65 commits, 22:40:38Z to 08:04:07Z);
  - `git ls-files -z` counted by python (2 tracked `.pyc`, both named below), with `git cat-file -e HEAD:<path>` exit 0 on the first;
  - `grep -c` for the inbox counts I cite.
- *Not read:* the evidence files under either chain's `verification/` folder, apart from the two probe files named above. Numbers from
  those files are cited from the stage document that recorded them. I did not recompute them.
- *Cannot read:* SendMessage traffic, the coordinator's messages, and what the owner was told in conversation. Steering's rulings say the
  production POST and the shell-write disclosure were "told to him in this thread's next message" (blocks 01:31:32Z, 02:40:07Z). Whether
  and how he was told is unverifiable by construction. So are the stages' reasoning between commits, and the contents of the docket
  `docket-hooks-cleanup.md`, which sits outside every repository.

**Value Statement** (each chain's scope statement stands for it):
- *Chain 1* (rulings block 2026-11-28T21:35:27Z): (1) the dependency audit exports only those listed paths that exist at the ref, and a
  missing `package.json` or `pnpm-lock.yaml` is still an error; (2) `uat-local-stack.sh` removes its container with its anonymous volumes at
  `undo()` and `cmd_down`. Each lands red first.
- *Chain 2* (rulings block 2026-11-28T22:39:56Z): a walk harness in `tools/walk-harness/` that (1) runs one step file in one mode and writes
  one result file with a header; (2) pins its browser library and refuses a different version; (3) offers three launch modes with a
  sign-in pre-check; (4) stops on a challenge or an unexpected login page; (5) counts a run's writes and fails a production run at the
  first; (6) ships two first step files; (7) has a `node --test` file, a usage header and a README row. Item 5's reach was widened by
  ruling at 01:31:32Z and bounded at 02:51:24Z and 03:26:13Z.

**Value Delivered**: **YES** for both, at their scopes. The authorities are the closed stage documents and the rulings close-out blocks,
re-read at 08:1xZ.
- *Chain 1.* Both fixes are in the record's `master` (`aa3e255e`, pushed 22:10:50Z). The audit's next scheduled run, at 06:43Z on 11-29,
  did not fail. It appended 74 advisory entries to the record's `INBOX.md` (`grep -c '^## 2026-11-29 — website-dependency-audit'` = 74;
  `grep -c failed` over the file = 0). That closes the review's Assumption Not Checked as true. No document records that reading, and the
  74 entries are uncommitted and not yet dispositioned (Items for steering, 1).
- *Chain 2.* All seven items are met, with stated limits named in the usage header: the browser redirect hop, code outside the `ctx`
  objects, and deliberate circumvention. QA Complete is at `f591102`, and the record was pushed at `45cff593`. Named residue:
  - six step-file survivors, a stated limit of a live-oracle walk, lodged in `verification/record-walk-harness/README.md`;
  - the access walk was never run against a message account 2 owns, because making one is a production write (OQ-4, his, not yet put);
  - the research's hypothesis H-2 (that a pre-check and a script-written result file prevent the profile-state and transcription
    failures) is untested until the harness is used.

**Implementation Duration** (determination to release; no UAT in either stage set):
- Chain 1: 21:35:27Z to the push at 22:10:50Z, **35 minutes**. Its last gate verdict was the review sub-entry at 22:06Z.
- Chain 2: 22:39:56Z to the push of `45cff593` (committed 07:56:44Z), about **9h17m**. The last QA Phase 2 verdict (QA Complete) was at
  07:52:50Z.

| Chain 2 segment (commit times) | From | To | Elapsed |
|---|---|---|---|
| Build, controls, mutant-gen, survivor cases, live runs, hand-off at `3507a7c` | 22:40 | 01:22 | 2h42m |
| Review Round 1, **REJECTED** (CR-1 HIGH, CR-2, CR-3) | 01:23 | 01:30 | 7m |
| CR-2 ruled in, Round 1 fix (`eeff6cb`), review APPROVED_WITH_COMMENTS (CR-4) | 01:31 | 02:17 | 46m |
| CR-4 ruled in, fix (`1cc5148`), review APPROVED | 02:18 | 02:40 | 22m |
| QA Phase 2 at `1cc5148`, **QA Failed** (QAF-1 to QAF-3) | 02:41 | 02:50 | 9m |
| Bound stated, fix (`794f0c7`), review APPROVED_WITH_COMMENTS (CR-5) | 02:51 | 03:25 | 34m |
| CR-5 ruled a stated limit, header delta (`e8971d5`), review APPROVED | 03:26 | 03:31 | 5m |
| QA refresh 1, **QA Failed** (QAF-4, QAF-5) | 03:31 | 04:03 | 32m |
| Ruled in, fix (`436ca7c`), review APPROVED | 04:06 | 04:39 | 33m |
| QA refresh 2, **QA Failed** (QAF-6, QAF-7) | 04:39 | 05:13 | 34m |
| Fix (`7556117`, `450c3f5`, `f591102`), review APPROVED | 05:18 | 06:31 | 1h13m |
| QA refresh 3 (151 live walks), **QA Complete** | 06:31 | 07:52 | 1h21m |
| Marker commit, review sub-entry, push, closure | 07:54 | 08:04 | 10m |

**Overall Assessment**: chain 1 is what the fixer route is for. The causes were proven before the chain opened, both by run. The sweep
named each defect's property and region. The reviewer attacked the irreversible delete against real docker, with a control at base.
Chain 2 delivered a tool that works, and its gates found real defects every time. But a 686-line new tool went down a route sized for
small fixes, with its central guard's reach unstated. The guard's reach was settled one ruling at a time. Each gate's input class grew only
after the previous gate had found the gap. The chain cost $59.93 in its own sessions, against the $19 to $32 in the option he chose, and
$39.33 more in research before it opened.

## What Went Well and What Didn't (process focus: workflow, collaboration, quality gates)

### Batch-level reads first

1. **Work queued behind a prompt.** None queued behind the owner. Neither chain put a question to him. OQ-4 was routed to the carrier and
   never put, by design. The waits were steering's own holds, each short: the QA spawn was held at 02:18Z until the CR-4 delta was approved
   (02:40Z), and QA's refresh was held at 03:26Z until the CR-5 header delta was approved (03:31Z). The fixer's `BLOCKED:` at 02:50:54Z was
   answered by 02:51:47Z.
2. **Chains contending for one tree.** None. Both chains built on the record's `master` in sequence: chain 1 closed at 22:13Z, and chain 2
   opened at 22:39Z. Chain 1's review range carried one foreign commit (`393f6801`, the cleanup's `check-repo.js` settings), which the
   reviewer named and kept out of its verdict.
3. **Chains contending for one box.**
   - *Memory.* One out-of-memory kill at 07:02:02Z, inside a capped scope, which held. Which session started that scope is not
     established (rulings block 07:19:54Z). QA says none of its runs used it. QA's 200-run holder repetitions ran unscoped (06:34-06:41Z),
     and its live sweep ran under its own capped scope.
   - *Parallel shards.* The fixer ran its controls in three parallel shards. A holder case failed there once, unexplained, under H18. QAF-6
     later showed the cause was a fake holder that died at 3 ms, not load.
   - *The shared profiles.* QA's three second-account holder runs let the harness empty the caches of account 2's profile while QA's own
     holder Chrome held it (QA, refresh 1 process facts). That was QAF-4's effect, landing on the stage's own instrument.
4. **The same question reaching the owner more than once.** None. One question reached **steering** five times: the reach of scope
   item 5's guard (rulings blocks 01:31:32Z, 02:18:21Z, 02:51:24Z, 03:26:13Z, and 04:06:17Z for QAF-5). See What Didn't 1.
5. **The same finding in more than one chain.**
   - *`mutation-run.py` refused this record in both chains.* The message was "tree tracks bytecode:
     verification/019/analysis/instruments/research-lifted/tools/__pycache__/mods.cpython-310.pyc". Each fixer wrote its own fallback driver
     (chain 1 `controls.sh`, chain 2 `controls-driver.py`), and QA copied the second. Two `.pyc` files are tracked (the one above and
     `norm.cpython-310.pyc` beside it). Neither inbox mentions the refusal: `grep -c -E 'pycache|bytecode'` gives 0 over the record's
     `INBOX.md` and 0 over `~/.claude/agents/INBOX.md`. Recommendation 6.
   - *The record-write gate.* In chain 2 it missed five shell writes to record documents: the fixer's python heredoc (CR-4 round), three
     of steering's (block 02:40:07Z), and QA's python script that wrote the first version of its document (refresh 3). It also refused
     three commands that wrote no record document: the fixer's `grep`-then-`sed` (QAF round), and steering's two at 07:49Z. Steering
     lodged both shapes (`~/.claude/agents/INBOX.md`, entries 2026-11-29 lines 268-273 and 286-289). Two Statbot entries of 2026-11-26
     (lines 89-92 and 104-107) describe the same hook. Recommendation 8.
   - *The stamp gate.* It refused a typed changelog stamp from chain 1's fixer, chain 2's reviewer and chain 2's fixer (07:54Z). Each
     re-stamped from the clock and disclosed it. That is the gate working.
   - *`convention-check.js` skips record files.* Both chains report every changed file as SKIP "under a record repository", so test
     naming and fixed waits went **unchecked** by the tool. Both chains ran `comment-gate.js` directly instead. The owner chose "leave it to
     the checker fix" (hooks-cleanup block 22:10:50Z, question 3), and the tool half is at `~/.claude/agents/INBOX.md` line 60. A sighting.

### Went well

1. **Chain 1's determination was complete before any stage started.** Defect 1's cause was run by a refutation helper with its writes sent
   to scratch. Defect 2's was read from code and then measured by the fixer with real docker (`docker rm -f` keeps the volume, `-fv` removes
   it). The sweep stated P1 and P2 with their predicates, their regions and their blind spots. It also named the one handoff the edit fires
   (the free-port race) and ruled it excluded. No stage asked a scope question. The review re-ran the sweeps and named the same blind spots.
2. **Chain 1's review attacked the irreversible act it added.** It ran `down` against real docker over 4 container states × 3 mount kinds,
   with a control at base. The control showed the fix removes the anonymous volume and touches no named volume or bind mount. It also
   found CR-1, a target-binding gap whose consequence the fix makes irreversible, and routed it to a handoff with an event trigger.
3. **Chain 2's QA pass 1 found three guard escapes in 9 minutes.** QA built a 13-row bypass probe from the guard's ruled property (routes,
   second contexts, path spellings). It confirmed Discord's live path handling with read-only GETs (`discord-path-probe.out`). Then, in
   refresh 1, it ran an effort-final mutation sweep over the guard's lines (95 mutants), as qa.md line 96 asks.
4. **The stages measured causes instead of patching symptoms.** The fixer's QAF-4 fix rests on a `/proc` read of a Playwright-launched
   Chrome. Its QAF-6 fix came after its own first remedy made things worse (69 failing runs in 200 against 17 at base). A cmdline trace then
   showed the fake holder exiting 9 at 3 ms. QA reproduced that trace and found a second, smaller mechanism (1-3 empty reads in 2,000).
5. **Every Node-side request in every case went to loopback after 01:31Z.** The hazard was written into the chain at 01:31:32Z and
   carried into QA's brief. Each later stage repeated it and checked it (`grep -n` over the case bodies in each review sub-entry).
6. **Disclosure was in the round, including against steering itself.** Steering disclosed its own three shell writes beside the fixer's
   one (block 02:40:07Z). It corrected its own R-2 premise count, 17 to 14, from the mechanism (hooks-cleanup block 22:46:58Z), and said
   the helper report the 17 came from is not on file. QA corrected its own QAF-5 head count, 13 to 14, with a reconcile note.
7. **The reviewer wrote its own miss down for this retrospective** ("Missed by this review", after QA's pass 1). It then changed its
   method: the next re-attack took its input class from the ruled bound and blocked 9 of 9 forms. That is the source of Recommendation 2.

### Didn't

1. **The guard's reach was ruled five times, one gate finding at a time.** By the documents' own dispositions, 8 of the chain's 12
   findings are sites of scope item 5's guard: CR-1, CR-2, CR-4, QAF-1, QAF-2, QAF-3, CR-5, and QAF-5 (14 untested branches on the guard's
   lines). The other four are CR-3 (a header timeout), QAF-4 and QAF-6 (the holder), and QAF-7 (the editor walk). Five of the six fix
   rounds after the first hand-off touched the guard. Only the QAF-6/7 round did not.
   - *Where it started.* The determination's item 5 carried the parenthesis "(any non-GET to the site's API)". Steering later called that
     its own narrowing, "not a bound the property carries" (01:31:32Z). The fixer built to that letter, as CR-2's Issue says, so the
     first build guarded the base origin alone.
   - *How it moved.* CR-2 was ruled in at 01:31Z and CR-4 at 02:18Z. The bound was stated at 02:51Z: the browser, the objects `ctx` hands a
     step, and whatever those lead to, with code outside them a stated limit. It was refined at 03:26Z to exclude deliberate
     circumvention. Each ruling took about a minute (commit times). The cost was in the rounds the rulings opened, each 22 to 46 minutes.
   - *What changed once the bound was stated.* After 02:51Z, no further escape inside the ordinary use of `ctx` was found. The reviewer's
     bound-derived re-attack blocked 9 of 9 forms. CR-5 was deliberate circumvention, which the refinement then placed outside the bound.
     QA's refresh found no further path "within the bound", only untested branches (QAF-5).
   - *Why the definition did not ask for it.* steering.md (line 181) asks a scope statement to name the property and the region swept
     "for a defect or a change to existing behaviour". A new tool is neither, so the determination needed no property bound and ran no sweep.
   - *Counterfactual, a hypothesis.* With the 02:51Z and 03:26Z bound written into the determination, CR-2, CR-4, QAF-1 to QAF-3 and CR-5
     would each have been decided by the stages against a stated bound, without a ruling. The fixer's first build would have been visibly
     short of the bound. CR-1 (a host-normalisation defect inside even the narrow reading) and QAF-3 (path encodings, which
     `adversarial-execution.md` step 2 already names) would probably still have been found by a gate. Recommendation 1.
2. **Code review's approvals missed QAF-4 and QAF-5 for different reasons, and neither was a reading lapse.**
   - *QAF-4 was deferred, by name, to the wrong instance.* The reviewer's Round 1 Assumption Not Checked states exactly the premise QAF-4
     falsified: that the holder carries `--user-data-dir=<P>` as one argv entry. Its owner was QA. QA pass 1 closed it against the one holder
     on the box, the MCP server's Chrome, which does carry 40 NUL-separated entries, and it held. The holder the harness itself creates, a
     Playwright `launchPersistentContext` Chrome, presents one joined string. Nobody tested that form until QA's refresh 1, though it is
     the form a second concurrent harness run would present. The reviewer later settled the question with a 1.7 KB probe that launches
     that holder (`holder-probe.js`, at `436ca7c`). The same probe was available in Round 1. The predicate was copied from
     `agent-browser.md` § "Browser already in use", which has the same gap (QA's `~/.claude/agents/INBOX.md` entry, lines 275-279).
   - *The suite could not have caught it either.* Every holder case used a fake node process that, by QAF-6's trace, was dead about 3 ms
     after spawn. So the holder cases, their negative limbs included, passed only when the `/proc` read landed inside those milliseconds. That
     includes control C26 at the first hand-off, which was KILLED by a hang. The double was never shown to present the property
     `profileHolder` reads, either in the argv shape or by being alive at the read. Recommendation 4.
   - *QAF-5 was a definition step not taken, and the review did not check for it.* fixer.md line 50 asks for a `mutant-gen.js` run over any
     diff adding 20 or more production lines, before the hand-off. Round 1 added 79 production lines to the guard and ran 17 hand controls,
     with no mutant-gen run (implementation, Round 1). The CR-4 and QAF-4/5 deltas were under 20 lines, so none was owed there. The QAF-1..3
     delta (27 lines) got one, which produced 2 mutants on the harness. In chain 2 the reviewer read the fixer's control tables against
     their mutant files but did not check this obligation. QA's sweep (65 mutant-gen mutants plus 30 hand coupling mutants) left 16
     survivors, 14 of them owed cases. By their names, 6 of the 14 are mutant-gen shapes (`359:*`, `408:*`) and 8 are QA's hand coupling
     mutants (`H*`). Read from the case descriptions in the implementation document, 13 of them sit in code that Round 1 or CR-4 added, and
     H18 sits in the QAF-1..3 lockdown. Recommendation 3.
3. **Scripted requests to production: one non-GET is on record, and the mechanism says it probably reached production twice.**
   - *The one write.* Code review's first probe run sent `POST http://hooks.gg/api/thing` with body `{}` from Node-side
     `context.request`, which does not use Chrome's resolver map. The reviewer disclosed it in the round (code review, "Process fact"), and
     steering recorded it at 01:31:32Z. `attack-run-1.out` row 4 shows `observed: 404` and nothing received at the fixture. Rows 1-3 of the
     same run are browser-side, and their fixture logs show the requests landing locally.
   - *Probably two requests at production's edge.* The reviewer's own curl reads show `http://hooks.gg/` answering `308` to
     `https://hooks.gg/`. A Node-side write followed redirects at `3507a7c`, which is exactly what CR-4 later fixed. The probe observed 404,
     not 308. So the POST was most likely answered 308 at `http://` and re-sent as a POST to `https://hooks.gg/api/thing`, which answered
     404. That is inferred from the mechanism. Nobody measured it, and no document says it.
   - *Scripted reads of production, all disclosed.* The reviewer's three curl header reads (about 01:28Z). The fixer's live harness runs
     on the first build (before `a605147` and at `0d82a87`), then at `3ffd7bb`, `1cc5148`, `794f0c7` and in the QAF-6/7 round, signed out
     or as the test accounts. QA's 5 live runs in refresh 2 and its
     151 live walks in refresh 3 (06:50-07:49Z). QA's read-only GETs of `discord.com` path spellings. From `3ffd7bb` on, every harness
     header reads `writes {"count":0,"requests":[]}` over every origin. The runs made before Round 1 counted only base-origin writes, so
     their `writes 0` showed less than it said. The fixer corrected that line in place, and the step files contain no write call (reviewer:
     `grep -c "request\."` = 0 each).
   - *Was it the only one?* In the record, yes: no stage lodged another non-GET to production. Any request a stage made and did not lodge
     is unverifiable by construction from here.
   - *Writes and reads.* OQ-4 asks about scripted writes. The 151 live walks were reads, and no rule I read bounds how many reads a stage
     may send to production. They show how far a live oracle was used in place of a fixture (Testing by Hand).
4. **The round cap was measured once, and as written it could not fire on this chain's rework.** steering.md line 91 caps a milestone on
   review and QA time passing implementation time, or on a third code-review rejection. Steering measured it at 04:06:17Z: about 259
   minutes of implementation against about 60 of review and QA, with one REJECTED. After the third QA Failed (05:13Z), no measurement is
   recorded. The 07:19:54Z block states only the count. The rework came through QA Failed verdicts, and the reviewer approved every
   delta as a sub-entry of Round 1. So the document's `Round` field reads 1 across nine verdicts, and the rejection limb stayed at one.
   Recommendation 5.
5. **The option's cost premise was a fix-shaped figure for a build.** The option he chose said "similar record tools have cost about $19 to
   $32 to build here". The research's C-3 cites three record-tool fixer chains for that range. The chain cost $59.93 in its own sessions
   for 762 production lines. Chain 1, a typical record-tool fix, added 15. The research's Options table also listed a planned chain, $216.25
   for 122 lines, which the option text left out. The research named its refutation set as R-1 to R-3, P-4 and C-1, and steering's helper
   refuted those. C-3 was not in the set (hooks-cleanup block 22:39:23Z). The choice may not have changed: Option 4 was about $1,485. But
   the number he saw was low by a factor of about 2 to 3. Recommendation 7.
6. **Two carriers sit where a sweep will not find them.**
   - QA lodged the six step-file survivors in `verification/record-walk-harness/README.md`, with an owner and an event trigger. The
     open-handoff sweep that scoping runs reads `Review-Trigger` fields under `handoff/`, so the next chain touching the step file will not
     see it. claims.md's rule converts an item whose trigger falls after closure into a handoff record.
   - QA routed its deploy-window assumption to "devops's to establish" in a chain with no devops stage. Steering answered it itself with
     `vercel ls` (close-out block). An earlier batch saw the same shape: an item routed to a stage the chain lacks
     (`fixes-2026-11-23-steering-hooks-fixer-3`, What Didn't 4).
7. **Sessions ran well past their clear thresholds before a clear.** At 22:45Z steering was cleared at the coordinator's request with a
   505K prefix, against the 225K at which the coordinator clears it. The fixer was 378K against its 325K when asked at 02:18Z (rulings).
   Both clears happened, at seams. The cost shows in steering's first generation, $17.72 of its $29.74 in the window. No recommendation:
   the standing check did its job for the fixer, and the coordinator's for steering.

## Testing by Hand (QA, and UAT where the chain ran it: what ran by hand, its cost, how it could run unattended)

Neither stage set has UAT. Chain 1 has no QA, and its reviewer ran the suites (Cost has the per-session figures). Chain 2's QA ran in
two sessions, $11.38 and $4.39, with general-purpose helpers at $0.03 and $0.00 under them.

| Segment | Done by hand | Cost on record | How it could run unattended |
|---|---|---|---|
| Chain 1 review, real-docker `down` attack and real-ref export probe | Scripted, chain-local (`review/probe-down-real-docker.sh`, `probe-export-real-ref.sh`) | in the reviewer's $3.14 | The opt-in real-Docker case in `uatLocalStack.test.js` is carrier item 3 (`handoff/record-tool-builds-chosen-2026-11-28.md`). Named, not re-proposed |
| Chain 2 QA, kept-profile holder with the stage browser open (pass 1, refresh 1, 2 and 3) | Each time: the MCP stage browser opened on `about:blank` by tool call, the lock and `/proc` read, the harness run in kept mode, then the browser closed and the caches emptied | in QA's $ | The suite now holds both argv shapes: the fixed fake holder (NUL-separated) and a real Playwright holder (joined). The MCP launcher's exact form (40 entries, parent `playwright-mcp`) is the one shape still read only by hand. An opt-in case that launches Chrome through that launcher on a temporary profile would close it, if the form matters past this box. Not proposed as a recommendation: the two shapes the predicate reads are cased |
| Chain 2 QA, second-account holder runs (refresh 1, 2) | A hand script (`holder-second-account.js`, extended once by a shell heredoc) held account 2's real profile | in QA's $ | Superseded by the suite's Playwright-holder case on a temporary profile. A real test profile should not be held by a probe at all: refresh 1's runs emptied its caches |
| Chain 2 QA, live step-file sweep (refresh 3) | Scripted (`live-sweep-driver.py`): 37 mutants × 4 instruments, 151 live walks against production `hooks.gg`, 81 minutes of the pass. A first attempt stopped on a relative `--out` path | in QA's $ | Already unattended, but its oracle is production. An offline fixture of the avatar dialog under the harness's own suite would remove the production load and split the coupled states that left 6 survivors. QA names this in the README entry. Items for steering, 3 |
| Chain 2 fixer, live production runs per round | Scripted by the harness itself, from the CLI | in the fixer's $ | Already the harness. Each round's re-run proves the changed path breaks no walk. This is the tool used on itself |
| Chain 2, holder repetitions ×200 under load | Scripted (`qaf67/holder-repeat.py`), run by the fixer and re-used by QA by path and blob | in the fixer's and QA's $ | Already unattended |
| Chain 2, mutation sweeps and controls (every round) | Each needed a hand driver, because `mutation-run.py` refused the tree | in each session's $ | `mutation-run.py` once the two tracked `.pyc` files leave the index (Recommendation 6) |
| Chain 2 review, curl header reads of production; QA, Discord path GETs | By hand, one-off | negligible | The harness header already records the served URL and status. The Discord reads were a one-off premise check |

## Lessons Learned

1. **A guard's reach is part of the scope, and a new build has no defect to sweep for it.** A scope item that guards an irreversible effect
   has a property (no write reaches production) and a bound (the channels the guard must cover, and what lies outside as a stated limit).
   Steering wrote the bound at its third ruling, and the gates closed the class after that. The determination's narrowing parenthesis
   stood in for it until then.
2. **A gate's input class comes from the property and the surface handed to the guarded code, not from the fix's cases.** The reviewer's
   re-attacks at `eeff6cb` and `1cc5148` tried what the fixes addressed and passed. QA's first probe asked what a step could do with `ctx`,
   and found three escapes in 9 minutes. The reviewer reached the same method itself and wrote it down.
3. **A double of an external process is evidence only once it has been shown to present what the code reads.** The fake holder never
   matched the argv shape of the most likely real holder, and it was dead before most reads. A control that "killed" the refusal (C26)
   could not show this. The website's Test Conventions carry the same rule for DOM globals and transport libraries, but no rule covers record
   tools.
4. **A definition step skipped under a gate that does not check for it is found two gates later.** fixer.md's mutant-gen obligation for 20
   or more lines was not run on Round 1's 79 lines. The review did not ask for it. QA's sweep found the gap as 14 owed cases one round later.
5. **An instrument defect worked around twice and lodged nowhere stays.** Two fixers and one QA session built fallback drivers for the
   same `mutation-run.py` refusal. No inbox entry names it.

## Recommendations (each naming the file it would change)

For pi, on the owner's scheduling.

1. **`~/.claude/agents/steering.md`** (Scoping determination, line 181) **and `~/.claude/agent-skills/stage-procedures/steering-scoping.md`.**
   Extend the property-and-region rule to a new build whose scope item guards an irreversible effect, such as a production write, a send
   or a deletion. The determination states the guard's property and its bound: the channels the guard must cover, and what lies outside it
   as a stated limit for the tool's own usage text. A narrowing parenthesis is not a bound. The fixer, code-review and QA briefs then name
   that bound as the input class for the guard's attack. Sighted in `record-walk-harness`: five rulings on one property (01:31:32Z,
   02:18:21Z, 02:51:24Z, 03:26:13Z, 04:06:17Z), and 8 of 12 findings.
2. **`~/.claude/agents/code-reviewer.md`** (adversarial execution on a guard). Take the attack's input class from the guard's ruled property
   and from every object the guarded code is handed, enumerated member by member (here `context`, `page`, their routing and CDP methods,
   `browser()`, the request contexts). Do not take it from the fix's own cases. This is the reviewer's own method note ("Missed by this
   review"). Sighted in `record-walk-harness`: the re-attacks at `eeff6cb` and `1cc5148` passed, and QA's ctx-derived probe failed the
   same tree on three escapes.
3. **`~/.claude/agents/code-reviewer.md`** (TDD Compliance Check for a fixer route). For a fixer delta of 20 or more production lines,
   the review confirms that fixer.md line 50's `mutant-gen.js` run exists at that delta's SHA and that its survivors are dispositioned. A
   missing run is a finding. Sighted in `record-walk-harness`: Round 1's 79 lines had hand controls only, and QA's sweep found 14 owed cases
   on the guard's lines (QAF-5).
4. **`~/.claude/agents/fixer.md`** (Test doubles; "Instruments and the shared tree", line 30). A double that stands in for an external
   process or program the code inspects is shown, once per shape the code reads, against the real one, and is shown alive at the moment
   of the read. Sighted in `record-walk-harness`: the fake holder died at 3 ms in every round (QAF-6), and the Playwright holder's joined
   argv went untested until QA's refresh 1 (QAF-4). The record's `CLAUDE.md` Test Conventions cover the website only, so the rule belongs
   in the fixer's definition, where record tools are built.
5. **`~/.claude/agents/steering.md`** (Standing check, the cap, line 91). Count QA Failed verdicts beside code-review rejections, and
   re-measure the cap at each failing verdict of either gate, recording the measurement. A reviewer that approves every fix delta as a
   sub-entry keeps `Round` at 1, so the rejection limb cannot fire. Sighted in `record-walk-harness`: one measurement (04:06:17Z) against
   one REJECTED and three QA Failed verdicts.
6. **The record's index and `~/.claude/tools/mutation-run.py`.** Untrack
   `verification/019/analysis/instruments/research-lifted/tools/__pycache__/mods.cpython-310.pyc` and `norm.cpython-310.pyc`, using
   `~/.claude/CLAUDE.md`'s untrack-and-keep form. That is a record-owner act. Then the record's `.gitignore` gains `__pycache__/`. Or, if
   pi prefers, `mutation-run.py`'s bytecode check names the remedy in its refusal. Sighted in both chains: three fallback drivers.
   Neither inbox carries it (Items for steering, 2).
7. **Lifecycle `references/escalation.md`** (the refutation of an option's premises). A cost figure an option quotes is among the
   premises the refutation helper tries, and it is scaled to the build's shape (production lines, new tool or fix) by the comparables it
   cites. Sighted: hooks-cleanup block 22:39:23Z, "$19 to $32", against $59.93 and 762 production lines.
8. **`~/.claude/tools/record-write-gate-hook.js`**. Fold the four inbox entries on this hook into one change with a shape table under test:
   - misses: a relative path after a `cd` in the same command; a separator inside a python heredoc body; a path held in a variable;
   - false refusals: a record path that is only a `grep` argument; a `NAME=value` assignment; heredoc body text.

   Sighted in `record-walk-harness`: five unrefused writes and three false refusals (Batch-level 5). The entries are at
   `~/.claude/agents/INBOX.md` lines 89-92, 104-107, 268-273 and 286-289.

**Sightings of lodged items, not re-proposed:**
- `agent-browser.md` § "Browser already in use", whose holder predicate misses a Playwright-launched Chrome: QA's
  `~/.claude/agents/INBOX.md` entry, lines 275-279 (What Didn't 2).
- `convention-check.js` skipping record files: `~/.claude/agents/INBOX.md` line 60, and his ruling to leave it to the checker fix
  (Batch-level 5).
- The stamp gate, refusing typed stamps: working as designed, in three sessions.
- The opt-in real-Docker stack case: carrier item 3 (Testing by Hand).

No handoff is created. No recommendation serves the effort's next chain alone. Items 2 and 3 of the carrier are scoped by steering, and
every recommendation above serves every chain equally.

## Cost

Readouts were taken at 08:0xZ-08:1xZ, with raw output in `verification/fixes-2026-11-29-steering-hooks-cleanup/cost/`. Every command
exited 0:
- `chain1.txt`: `python3 ~/.claude/tools/cc-usage.py chain fix-record-tool-defects --since 2026-11-28T21:35 --until 2026-11-28T22:11`;
- `chain2.txt`: `… chain record-walk-harness --since 2026-11-28T22:39 --until 2026-11-29T08:00`;
- `steering.txt`: `… chain steering-hooks-cleanup --since 2026-11-28T21:35 --until 2026-11-29T08:00`;
- `research.txt`: `… chain hooks-walk-runner --since 2026-11-28T22:15 --until 2026-11-28T22:42` (pre-chain work).

| Chain | Session | Requests | $ | Subagents under it |
|---|---|---|---|---|
| 1 | `fixer-fix-record-tool-defects` | 74 | 4.26 | none |
| 1 | `code-reviewer-fix-record-tool-defects` | 53 | 3.14 | none |
| 1 | **Chain 1** | 127 | **7.40** | |
| 2 | `fixer-record-walk-harness` `[8b0c56d3]` (to the 02:19Z checkpoint) | 217 | 17.83 | none |
| 2 | `fixer-record-walk-harness` `[5daa76bc]` (to the 06:49Z checkpoint) | 213 | 14.70 | none |
| 2 | `fixer-record-walk-harness` `[4d071b74]` (marker commit, README fix) | 26 | 1.02 | none |
| 2 | `code-reviewer-record-walk-harness` | 148 | 10.60 | none |
| 2 | `qa-record-walk-harness` `[3aa9f562]` | 166 | 11.38 | general-purpose 0.03 |
| 2 | `qa-record-walk-harness` `[11a5f1dd]` | 85 | 4.39 | general-purpose 0.00 |
| 2 | **Chain 2** | 855 | **59.93** | |
| pre-chain | `researcher-hooks-walk-runner` | 304 | 39.33 | general-purpose-sonnet 7.39 |

- *Session sets and recoverability.* Chain 1's two sessions and chain 2's six resolved from the registry cache, with their live entries
  gone. None is unrecoverable, and none sits outside the `*<chain>` and `*<chain>-<n>` forms. The researcher's name is outside chain 2's
  forms and is reported separately, as the work the chain was scoped from.
- *Steering, in the window 21:35Z to 08:00Z* ($29.74): `[b509b0aa]` to the 22:45Z clear, $17.72, with general-purpose-sonnet $0.65 under it
  (the refutation helpers); `[5ee9630c]` to the 03:44Z clear, $7.07; `[23db0254]` after it, $4.95. The readout says 2 of 3 resolved from
  the cache. The third, `[23db0254]`, is the live session that spawned this retrospective, and my own usage falls after the window. The
  window also carries the cleanup's own work: the four groups of the sixteen proposals (21:39Z to 22:10Z), the research scoping (22:15Z
  to 22:39Z) and the cleanup's closures. No chain's share is separable from the readout.
- *$ per added production line* (`numstat-chain1.txt`, `numstat-chain2.txt`; production paths only; tests, manifest, lockfile and README
  excluded):

  | Chain | Range | File | Added |
  |---|---|---|---|
  | 1 | `1cd8274e..0c740df` | `tools/website-dependency-audit.js` | 7 |
  | 1 | | `tools/uat-local-stack.sh` | 8 |
  | 1 | | **Total** | **15** |
  | 2 | `cca9ef4b..17fe01ba` | `tools/walk-harness/walk-harness.js` | 544 |
  | 2 | | `tools/walk-harness/steps/editor-signed-out.js` | 142 |
  | 2 | | `tools/walk-harness/steps/access-two-account.js` | 76 |
  | 2 | | **Total** | **762** |

  - Chain 1: **$0.49 per line**. The fixer and the reviewer counted 16 at `b77bea8`. The marker commit `0c740df` rewrote one of the audit's
    added lines, so the shipped range nets 15.
  - Chain 2: **$0.079 per line**. The test file added 1,126 lines.
  - Upper bound with the whole steering window and the research: ($7.40 + $59.93 + $29.74 + $39.33) / 777 = **$0.18 per line**.
  - Chain 2's per-line cost is low because the line count is high. The rework shows in time instead: 6h33m from the first hand-off to QA
    Complete, against 2h42m to build.

## Handoff

- **Architect:** nothing owed. `architecture/` names no walk tooling and neither of chain 1's tools. If the harness becomes the standard
  walk instrument, whether it earns an architecture line is the architect's call on its next pass.
- **Items for steering-hooks-cleanup:**
  1. The audit's first good run since chain 1 (06:43Z) appended 74 advisory entries to the record's `INBOX.md`. They are uncommitted, and
     each asks for a reachability judgement and a disposition. Chain 1's Assumption Not Checked is closed true by them, and no document
     says so yet.
  2. The two tracked `.pyc` files (Recommendation 6). Untracking them is the record owner's act. No inbox entry names the refusal, and I
     write only under `retrospectives/`.
  3. The six step-file survivors live in `verification/record-walk-harness/README.md`, which the open-handoff sweep does not read (What
     Didn't 6). Whether to carry them as a handoff (`Owning-Stage` QA or fixer, `Review-Trigger` "when
     tools/walk-harness/steps/editor-signed-out.js or the website's avatar address dialog is next changed") is yours.
  4. The carrier `handoff/record-tool-builds-chosen-2026-11-28.md` has fired on chain 2's close ("the close of each build's chain starts
     the next"). Items 2 and 3 are next, and item 3's `serve <sha>` would replace much of the hand setup the research counted (71 rows).
  5. What Didn't 3: the record states the production POST as one request. The mechanism says it was probably two at production's edge (a
     308 at `http://`, then a POST answered 404 at `https://`). If he was told "one request", this may be worth one line to him.
- **For the owner** (through steering): OQ-4 is his and has not been put. May a harness step file save, delete or send on production
  hooks.gg as a test account on a standing basis, or only on his word per chain? Until he answers, the harness fails any production run
  at its first write. The two-account access walk can then run only against a message account 2 already owns, and none is known.
- **Process facts of this run:** I wrote this document with the Write tool alone. A foreground `sleep 60`, which I issued while waiting
  on my own background readout, was refused by the harness's sleep check, which names Monitor or a background run as the form. I did not
  re-issue it, and read the output once the background run reported its exit.
- **Roadmap:** nothing cited and none owed.
- **pi:** this document rests at `Active` until pi processes it on the owner's word.
