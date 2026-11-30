---
ID: n/a
Origin: fixes-2026-11-30-steering-hooks-cleanup
UUID: 732e435c
Status: Active
---

# Retrospective: fixer batch fixes-2026-11-30-steering-hooks-cleanup (local-stack-extras)

**Plan Reference**: none (fixer route). The batch has one chain: `implementation/closed/local-stack-extras-implementation.md`
(`Origin: fix-local-stack-extras`, UUID `092a4b8d`). Rulings: `steering/local-stack-extras-rulings.md`.
**Date**: 2026-11-30
**Retrospective Facilitator**: retrospective (`retrospective-local-stack-extras`, a subagent of `steering-hooks-cleanup`)

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-30T03:05 | steering-hooks-cleanup | Fixer-batch retrospective for `local-stack-extras`, a batch of one (Round 1 REJECTED at `afd2ce16`) | Written. Value delivered YES. Seven recommendations for pi. One handoff created (`handoff/uat-local-stack-probes-as-opt-in-cases-2026-11-30.md`). Stage-session cost $31.90. |

## Summary

**Corpus**: these were read at their closed paths in this run:
- `steering/local-stack-extras-rulings.md`, whole;
- `steering/hooks-cleanup-rulings.md`, from block 2026-11-29T23:12:56Z to its end;
- the five chain briefs;
- the implementation, code review, QA Phase 2, QA Phase 3 and deployment documents;
- the carrier `handoff/closed/record-tool-builds-chosen-2026-11-28.md`, the two handoffs it discharged and the two new carriers;
- the previous batch's Summary and Recommendations (`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-3-retrospective.md`), so
  nothing is proposed twice;
- a listing of `verification/local-stack-extras/`;
- the `cc-usage.py` readouts;
- for a recommendation, the definition text it would change: `fixer.md` lines 26-31, `steering.md` line 254, `qa.md` line 36,
  `code-reviewer.md` lines 211-212, `agent-browser.md` § "Browser already in use", and `~/.claude/agents/INBOX.md` (record-write-gate
  entries, lines 105-106 and 269-273).

**Not read**: `verification/local-stack-extras/scoping/sweep.md` beyond what the rulings quote. Evidence captures beyond their file names.
The code review's Round 1 argument at record `d538f98a`: its findings are read from the closed document. `architecture/system-architecture.md`:
the review records 0 hits for local-stack tooling, and this run did not re-read it. `roadmap/`: it holds `.gitkeep` alone (deployment
record, "Epic"), so no roadmap was cited.

**Unverifiable-by-construction** (outside the corpus):
- the SendMessage traffic: the fixer's owner-needing message (23:23Z), steering's erroneous brief text and its withdrawal message (02:36Z),
  and the cues;
- the selection prompt as rendered;
- why the fixer used a Python write. Its document records that it did, not why or in what shape;
- what held the kept Chrome profile beyond QA's `ps` ancestry read.

No live session was consulted. All four stage sessions are stopped.

**Value Statement** (the scope statement, `steering/local-stack-extras-rulings.md` block 2026-11-29T23:19:09Z, condensed):
`tools/uat-local-stack.sh` gains five things:
1. `serve <sha>`: a `next dev` of `website` from a `git archive` export with its own offline frozen install, bound to loopback, run under a
   memory cap, against the tool's own `up` database with its moved id range, stopped by `down` and reported by `status`, its env
   bounded by his selection;
2. a loopback fixture image server with good, 404 and per-path delayed paths, served `no-store`;
3. an opt-in real-Docker case for `up --seed` and a low-id reuse;
4. the free-port race handoff, discharged;
5. the down-by-name handoff, discharged.

**Value Delivered**: YES. All five items are released with the record's `master` at `69d015e8` (deployment record, read this run). QA
Phase 3 is Release Verified at that commit, with 144/144 and 145/145 passing, exit 0. Both fired handoffs are `Addressed`. Discord
sign-in on a served build is unread (B-1). His selection framed it as "may work; that isn't checked", so it is not part of the
statement's value. It is carried by `handoff/uat-local-stack-serve-unread-2026-11-30.md` (Owning-Stage qa, event-form trigger).

**Implementation Duration**: 3 h 36 min, from determination to release (2026-11-29T23:19:09Z to 2026-11-30T02:55:22Z). The last QA Phase 2
verdict came at 02:34Z.

**Overall Assessment**: the chain delivered its scope in one sitting. Each gate caught what the one before it missed:
- Code review rejected two MEDIUM guard defects. Its own probes reproduced both, and the fix landed 11 minutes after the rejection.
- QA found a time-based cell that two stages and a disabled mechanical check had all let through.
- QA read the owner's env selection at the mechanism (`/proc/<pid>/environ`) without printing a value.

What cost the chain:
- a fixer exit enumeration that covered its own call but not another actor's;
- a steering brief that contradicted the QA hand-off it relayed;
- 41 minutes of a QA walk spent waiting on another thread's browser.

Three classes from the previous batch came back unchanged, because pi has not run on them. `fixer.md` is unmodified since
2026-11-26T01:55 (`ls --time-style`).

## What Went Well and What Didn't (process focus: workflow, collaboration, quality gates)

### Went well

1. **The owner-needing bound worked as designed.** The determination named the one choice that could change what a save reaches (the
   served build's env) and required it to come back before that path was coded. The fixer sent it at 23:23Z with its reads (§ Diagnosis,
   "Env of the served build"). Steering had a refutation helper check the premises and put the question at 23:24:06Z. His selection came
   at 23:26:31Z. The selection's binding content was then checked by every gate after it: the code review by read, QA at the running
   build, devops by an env-leak scan over the push's 468 blobs.
2. **The review found its findings by attack, not by reading.** CR-1 (a foreign listener taken as the unit's own) and CR-2 (a failed
   `serve` removing another call's export) were each reproduced by `probe-serve-images.sh` with a positive control. The fixer turned each
   probe into a spec-form case, seen red at `afd2ce16`. The reviewer re-ran its own probes and wrote a first-principles addendum (I1, I2,
   D1) before approving. The previous batch's lesson, that record-tool reviews missed what only live probes found (cited in the
   code-reviewer brief), held here.
3. **The fixer's mutation work was layered.** It recorded 25 hand controls, three generated-mutant rounds over `image-server.js` (38, 77,
   then 78 of 86 killed, each round closing its survivors), and 8 survivors dispositioned with no "equivalent" claim it could not drive.
4. **Corrections kept what they replaced.** Four dated reconcile notes (CR-1, CR-3, CR-4, QAF-2) each state the wrong sentence and the
   scope that produced it. QAF-2's note was re-derived by title membership over three tips' captures.
5. **A context-mark checkpoint resumed cleanly.** The fixer was checkpointed at 339,510 tokens (effort rulings, block 01:51:22Z) and
   cleared. A second session resumed from its Resumption State for the post-QA round, at $2.37.
6. **The box's other tenants were read and left alone.** The OOM count went from 3 to 11 across the window. Each new kill was attributed by
   cgroup to PI008's capped probes, and no session was stopped on a guess (blocks 00:21:44Z, 00:51:31Z, 01:51:22Z). The coordinator's
   account-2 hold was read against the chain and found to touch nothing.

### Didn't

1. **The REJECTED round: guard properties held for this call but not against another actor.** The fixer's document carries the lifetime
   exit table `fixer.md` requires (§ Test, "Lifetimes"). Every row is an exit of the calling process: a failure, a signal, the unit
   ending. Both MEDIUMs, and the INFO-1 residue, belong to a class the table has no row for, where another process acts between this
   call's check and its act:
   - CR-1: a listener binds after the port pre-check. The fixer's own reconcile: "I had reasoned only about a clash at the start's own
     bind".
   - CR-2: another call's export folder is present when the undo flag is set.
   - INFO-1: a second `serve` reads the same ended unit.

   The previous batch's REJECTED round (pg-test-driver CR-1 and CR-2) was the neighbouring class: routes and interrupts within one call.
   That makes two consecutive record-tool batches with a REJECTED round on a guard property the fixer's own enumeration did not cover.
2. **A time-based cell went past two stages and a disabled check.** QAF-1 was `took >= 700` and `< 700` on wall-clock time in the
   images case. Both `fixer.md` (line 29, "A time-based test never enters the standing suite") and `code-reviewer.md` (lines 211-212)
   state the rule. `convention-check.js` has a wall-clock predicate (line 468). It reported every changed file as SKIP: the test JS was
   "under a record repository — exempt from every check" (implementation § Verification; code review, "The comment gate is unchecked
   over all three files"). QA's audit caught it. Whether the predicate would match this cell's form was not run here.
3. **Steering's brief contradicted the hand-off it relayed** (chain block 02:36:38Z, this thread's error, disclosed by it). The post-QA
   brief said "Production code is not to change in this round". Two documents already gave the fixer a production act in that round:
   QA's Hand-off, "the tool's `pending review at 51ba542d` markers are the fixer's to clear on this verdict", and `fixer.md` line 26. The
   brief was withdrawn by message at once, and the fixer recorded the marker change as a disclosure (§ QA Phase 2 response). The previous
   batch saw the same class (its Recommendation 4: the marker commit's place in the route, block 22:37:02Z and its correction). This is
   the second sighting, in consecutive batches.
4. **The fixer wrote its record document with a Python string replacement** (chain block 02:43:30Z; implementation § QA Phase 2 response,
   "Disclosure, record-write rule"). The rule was in the brief-common, and in the lifecycle `SKILL.md` ("never through a shell heredoc or
   an ad-hoc in-place script"). No control fired. The disclosure was made in the round and in the document, and every hunk is in that
   round's commit. The record-write gate's blind spots for Python writes are already lodged (`~/.claude/agents/INBOX.md` lines 105-106 and
   269-273), so this is a further sighting, not a new item. Which blind spot this write passed through is unverifiable here, because the
   document does not record the command's shape. Steering put the disclosure to him at 02:46Z and does not judge it. Neither does this
   document.
5. **B-1 was not done because another thread held the browser.** QA's sign-in walk spent 01:38Z to 02:13Z (35 min, the procedure's full
   wait) and then 02:28Z to 02:34Z. Both times the kept profile's `SingletonLock` belonged to `steering-home-new`'s playwright server
   (QA's `ps` ancestry read; pids 2796057 and 3860410). That server relaunched Chrome at 02:28:22Z, between QA's two tries. Nothing
   in `agent-browser.md` tells the waiting stage to tell anyone. The procedure is a blind 35-minute poll, and the holder's thread never
   learns that a walk is waiting on it. This is the batch's one contention across threads.
6. **Mutated tools left systemd user units behind for both stages.** The fixer had one (`serve-second-start`), and QA's sweep had three
   (mutants 6 and 9). Each was read by its `ExecStart` argv and stopped by hand. A unit started by `systemd-run --user` belongs to the
   user manager, not to the mutant's process group. So `mutation-run.py`'s process-group kill cannot reach it, and neither would the
   per-mutant scope the previous batch's Recommendation 6 proposes.
7. **The open-handoff sweep used two different predicates in one chain.** The record has no `tools/open-handoff-trigger-sweep.py`, so the
   scoping used a Python regex with 7 patterns and QA Phase 3 one with 8. Both happened to agree on the members that mattered. This is a
   sighting of the previous batch's Recommendation 8, and of the 2026-11-25 inbox entry (`INBOX.md`, steering-records-batch38, item 1).
8. **A count was published as a claim about names** (QAF-2: "the 111 are unchanged in name"; 109 were). It was caught by QA's title
   membership check and reconciled. This is one sighting, and `claims.md` already states the rule ("verify a claim in the form the claim
   is made"). No recommendation.

### Candidates steering put to this retrospective

- **Steering's brief error**: a finding (Didn't 3) and Recommendation 2.
- **The fixer's Python write**: a sighting of a lodged gap (Didn't 4). No new recommendation.
- **The code review re-run on the post-QA delta before devops**: worked as designed, not a defect.
  - `steering.md` line 254 says a moved tree re-runs the review. The delta `65a3a181..72c1ab55` moved two production files by one
    marker line each.
  - `qa.md` line 36 sends a test-only diff to "the code-reviewer's scoped check". QAF-1's 40/7 test hunk was one.
  - The review called it a scoped check, not a new round (sub-entry 2, about 3 min, 02:43Z to 02:44Z).
  - QA Phase 3 then audited the same test hunk with its own 4 mutants. That overlap is by definition: test adequacy is QA's alone
    (`qa.md` line 36).
  - Devops raised whether the marker lines expired Phase 2's verdict. Phase 3 needed no ruling on it, because its tree differed
    and it ran in full either way.

## Testing by Hand (QA, and UAT where the chain ran it: what ran by hand, its cost, how it could run unattended)

The stage set had no UAT. QA's own session was $8.34 over 111 requests. Its subagents were `browser-walker` ($0.63, 62 requests) and
`general-purpose` ($0.02, 20 requests). The record gives no per-activity split below that.

| Segment | Done by hand | Time and cost shown | Unattended form | Disposition |
|---|---|---|---|---|
| QA Phase 2 | The real `up` and `serve 4dcbf7d`, then `env-probe.py` reading `/proc/<pid>/environ` and `down`. The fixer ran its own `real-serve.sh` the same way at `9c7c22b0` and at `65a3a181` | Not split. Three runs by two stages | An opt-in case that serves website HEAD, probes the env and tears down | **Recommendation 7** (handoff created) |
| QA Phase 2 | `free-foreign.py`: the free-port handoff's falsity signature, in its strongest form | 39 s run | An opt-in case | **Recommendation 7** |
| QA Phase 2 | `info1/race-probe.sh`: two `serve` calls on one state folder, widened and natural | Not split | An opt-in case asserting the natural form; the widened form waits on a fix | **Recommendation 7** |
| QA Phase 2 | The Discord sign-in walk through `browser-walker`, plus NextAuth's half by `curl` | 01:38-02:13Z and 02:28-02:34Z; walker $0.63; not done | A step file in `tools/walk-harness/` once the harness is wired to `serve`, so a free profile is a single re-run | **Recommendation 6** |
| QA Phase 2 | The 22-mutant register sweep and the `unshare -rn` run | Scripted (`mutation-run.py`, `sweep/make-mutants.py`) | Already unattended | Named, not proposed |
| QA Phase 3 | Suites, 4 delay mutants, the handoff-trigger sweep | Scripted | Already unattended, except the trigger sweep's predicate, which is Recommendation 8 of the previous batch | Named, not proposed |

The suite already covers the review's three probes (P1, P2, P3). The fixer lifted them into spec cases (`owner-any-listener`,
`export-flag-before-mkdir`, `down-keeps-orphan-export`), seen red at `afd2ce16`. They are not proposed again.

The `unshare -rn` run's 9 failures were an instrument limit (QA § Test Execution Results). A unit started by the user manager runs in the
host's network namespace, so a loopback-only namespace cannot see its listener. This is a lesson for any isolated run of a tool that
starts systemd user units, not a gap in the suite.

## Lessons Learned

1. An exit enumeration written from the caller's point of view lists the caller's failures. A tool that shares a box (a port, a folder,
   a state file) also needs the gaps where another process acts between this call's check and its act. Two review rounds in a row found
   what the fixer's own enumeration had no row for.
2. A rule stated in three definitions, with a mechanical check that is turned off for the file, is enforced by whichever gate happens to
   read for it. Here that was QA.
3. A brief that bounds a stage's round restates the stage's obligations. When the bound is written without reading the hand-off it
   relays, it contradicts that hand-off. The withdrawal was fast, but it cost a disclosure in the fixer's record.
4. Contention across threads for one browser profile is invisible to the thread that holds it. A blind poll spends the waiting stage's
   wall time and tells no one.
5. Cleanup by process group does not reach work handed to a service manager. A unit outlives its mutant unless the runner lists units.

## Recommendations (each naming the file it would change)

These are for pi, on the owner's scheduling, except Recommendation 7, which is a handoff created in this run. Each was sighted in
`local-stack-extras` (a batch of one). Where the previous batch also sighted it, that is said.

1. **`~/.claude/agents/fixer.md`**, "A lifetime needs an exit enumeration". Add a second part to the table. For each check-then-act gap
   on a resource another process can touch (a port, a folder, a state file, a container name), name the foreign act that could land in
   the gap and its disposition. Drive each once before the hand-back, with a foreign actor bound in the gap, the way the review's probes
   did. Sighted: CR-1, CR-2 and INFO-1 here. This extends the previous batch's Recommendation 1 (routes and interrupts within one call)
   to actors outside the call, and the two belong in the same edit.
2. **`~/.claude/agents/steering.md`**, Briefs. A brief that bounds a stage's round ("no production change", "test-only") first lists the
   acts that the consuming document's Hand-off and the stage's definition assign to that stage in the round. Each is stated as inside
   the bound or as an exception. Sighted: block 02:36:38Z, where the marker step of QA's Hand-off and `fixer.md` line 26 was barred.
   This is the second sighting of the marker step being lost in a route (the previous batch's Recommendation 4), and both belong in the
   same edit.
3. **`~/.claude/tools/convention-check.js`** (and its test). Run the wall-clock predicate (line 468) over a record repository's
   `tools/*.test.js`, the record's only standing suite, instead of exempting the file from every check. The other checks may stay
   exempt. Sighted: QAF-1, with the SKIP recorded at both of the fixer's runs and at the review. The previous batch recorded the same
   SKIP.
4. **`~/.claude/tools/mutation-run.py`** (limit E-4). Before and after each mutant, list the user's systemd units
   (`systemctl --user list-units --all`). Stop any new unit whose `ExecStart` lies under that mutant's work folder, and report it on the
   mutant's row. Sighted: one unit left by the fixer and three by QA, each stopped by hand. This extends the previous batch's
   Recommendation 6, whose per-mutant scope cannot hold a unit the user manager owns.
5. **`~/.claude/agent-skills/stage-procedures/agent-browser.md`**, "Browser already in use". When the holder read prints `holder`, also
   read the holder's session from its ancestry (as QA did here) and send one message to the waiting stage's steering thread, naming the
   holding session. Then wait. A steering thread that receives it asks the holding session's thread to release the profile at its next
   seam. Run the holder read before spawning a `browser-walker`, not only after a refused start. Sighted: QA's 41 minutes, with
   `steering-home-new` holding the profile.
6. **`handoff/walk-harness-serve-wiring-2026-11-30.md`** (steering's, at its next read; a line this run may not write). When the harness
   is wired to `serve`, its first step file is B-1's sign-in (`/api/auth/signin` to consent to `/api/auth/session`, never Log out).
   B-1 then runs unattended whenever the profile is free, instead of waiting on a stage's walk. Sighted: B-1 not done twice.
7. **A handoff for the next chain on this tool alone:** `handoff/uat-local-stack-probes-as-opt-in-cases-2026-11-30.md` (Owning-Stage
   planner; Review-Trigger "when tools/uat-local-stack.sh or tools/uatLocalStack.test.js is next edited, or when a hooks steering thread
   next scopes record-tool work on tools/uat-local-stack.sh, whichever comes first"). It lifts the real serve with its env probe,
   `free-foreign.py` and the INFO-1 race probe into opt-in cases, each with a red control.

**Sightings of lodged items, not proposed again:**
- Gaps in the record-write gate for Python writes: `~/.claude/agents/INBOX.md` lines 105-106 and 269-273 (Didn't 4).
- No open-handoff-trigger sweep tool in this record: the previous batch's Recommendation 8, and `INBOX.md` 2026-11-25 item 1. Sighted twice
  here, with two predicates (Didn't 7).
- The previous batch's Recommendation 2 (check at scoping a "Not checked" precondition that one command settles). Sighted mildly: the
  scoping left the offline pnpm install unchecked. The fixer's real serve settled it at `4dcbf7d` in 7 s, and nothing was blocked.

## Cost

`python3 ~/.claude/tools/cc-usage.py chain local-stack-extras --since 2026-11-29T23:19:09Z --until 2026-11-30T02:55:22Z`, run 03:0xZ:

| Session | Requests | $ |
|---|---|---|
| `fixer-local-stack-extras` [2024b588] | 164 | 13.30 |
| `fixer-local-stack-extras` [ed53e6b5] | 51 | 2.37 |
| `code-reviewer-local-stack-extras` | 71 | 5.21 |
| `qa-local-stack-extras` (own 111, $8.34; `browser-walker` 62, $0.63; `general-purpose` 20, $0.02) | 193 | 8.99 |
| `devops-local-stack-extras` | 41 | 2.04 |
| **Stage sessions total** | 520 | **31.90** |

- **Session set.** Five rows, each resolved from the registry cache (the live entries are gone, because the sessions were stopped at
  closure). No session was unrecoverable. The fixer ran as two sessions, `seen` 23:20:35Z and 01:52:24Z: the checkpoint and clear of
  block 01:51:22Z. Subagent usage appears only under QA's row, as split above.
- **Steering.** `cc-usage.py chain steering-hooks-cleanup` over the same window has two non-zero rows: [478432dc] 119 requests, $6.84
  (including `general-purpose-sonnet` 4 requests, $0.10, the refutation helpers), and [75f806dc] 11 requests, $0.68 (the session after the
  02:44Z checkpoint). That totals $7.52. Seven earlier same-named rows show $0.00 in the window. The steering row also carries
  effort-wide work that is not this chain's: the standing OOM checks, the vitest worker-cap ruling (block 23:42:22Z), the account-2 hold
  and its end, the selection-ledger commit, and the checkpoint. These are not separable.
- **Outside the name family:** `steering-coordinator`, which relayed his "continue" and the holds. It was not read.
- **Production lines.** `git diff --numstat 51ba542d 69d015e8 -- tools/` gives `tools/uat-local-stack.sh` 300 added and
  `tools/uat-local-stack/image-server.js` 101 added, so 401 production lines. The test file (685) and `CLAUDE.md` (4) are not counted.
  That is **$0.080 per added production line** for the stage sessions alone, and $0.098 with steering's rows.

## Handoff

- Created: `handoff/uat-local-stack-probes-as-opt-in-cases-2026-11-30.md` (Recommendation 7).
- No architecture pattern to document. The tool is a standalone record tool with no architectural surface (review: ALIGNED, 0
  `architecture/` hits), so there is no hand-off to the architect.
- Recommendations 1-5 are definition and tool changes. Pi runs only on the owner's word. Recommendation 6 is for steering, at its
  next read of the wiring handoff. The roadmap follows once this document is closed.
