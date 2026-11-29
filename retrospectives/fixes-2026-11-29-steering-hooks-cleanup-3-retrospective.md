---
ID: n/a
Origin: fixes-2026-11-29-steering-hooks-cleanup-3
UUID: 083ba5f9
Status: Active
---

# Retrospective: fixer batch fixes-2026-11-29-steering-hooks-cleanup-3 (pg-test-driver)

**Plan Reference**: none (fixer route). The batch's one chain: `implementation/closed/pg-test-driver-implementation.md`
(`Origin: fix-pg-test-driver`, UUID `748dc684`). Rulings: `steering/pg-test-driver-rulings.md`.
**Date**: 2026-11-29
**Retrospective Facilitator**: retrospective (`retrospective-pg-test-driver`)

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T22:58 | steering-hooks-cleanup | Fixer-batch retrospective for `pg-test-driver`, a batch of one (the chain took a REJECTED round) | Written. Value delivered YES. Eight recommendations for pi, one handoff created (`handoff/pg-test-driver-signal-and-route-attack-opt-in-case-2026-11-29.md`). Stage-session cost $26.52. |

## Summary

**Corpus**: the documents steering's brief names, read at their closed paths this run: `steering/pg-test-driver-rulings.md` (whole),
`steering/hooks-cleanup-rulings.md` blocks 16:50:20Z, 18:12:29Z and 22:02:48Z, the four chain briefs, the implementation, code review,
QA Phase 2 and QA Phase 3 documents, the closure-created handoff `handoff/pg-test-driver-first-use-assumptions-2026-11-29.md`, the
previous batch's Recommendations (`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-2-retrospective.md`, to avoid re-proposing),
the listing of `verification/pg-test-driver/code-review/`, and `cc-usage.py` readouts. **Not read**: the four scoping sweep files and
the carrier `handoff/record-tool-builds-chosen-2026-11-28.md` beyond what the rulings quote of them; the evidence captures beyond file
names; the code review's Round 1 argument at record `6963bedd` (its findings are read from the closed document's summary of them);
`architecture/system-architecture.md` beyond a keyword count (`grep -ci 'postgres\|test.database'`: 9 lines; the review records it names
no test-database tooling, not re-read here). Outside the corpus, so unverifiable-by-construction: the SendMessage traffic (the fixer's
`BLOCKED:` text, msg `c50ad92b`; steering's correction message on the route order; the parallelizer's advice beyond the fixer's "relayed,
not a ruling"), the selection prompts' rendering, and any reasoning not lodged. No live session was consulted.
**Value Statement** (the scope statement, `steering/pg-test-driver-rulings.md` block 18:12:29Z): one record tool stages a throwaway
`postgres:16` per run, loads the commit's schema, moves `"Messages_id_seq"`, runs the caller's tests from a `git archive` export with
the workspace's install, removes the container by id on every exit path, and refuses a non-loopback `DATABASE_URL`; so a stage writes
only its test file and oracle.
**Value Delivered**: YES. Released with the record's `master` at `e693b242` (rulings block 22:48:52Z). The demonstration ran at the
released tip: d597734 17/17, status list identical to the runner's record (`qa/closed/pg-test-driver-release-2026-11-29.md`, step 3),
and at b663b35 at Phase 2. Three first-use assumptions are carried by the closure's handoff.
**Implementation Duration**: 18:12:29Z (determination) to 22:47Z (QA Phase 3 Release Verified) — about 4 h 35 min; release push
22:48:52Z. The fixer stood Blocked on the offline store from its 18:33 row until the 19:51:13Z selection.
**Overall Assessment**: a well-gated chain. The code review caught two HIGH classes the fixer's red-green suite and 166-mutant sweep could
not see, and every later gate re-derived rather than adopted. The drag came from steering-side wording (an option text read as a
constraint, a route line read in the wrong order), a blocker the brief had named as unchecked and that one command at scoping would
have surfaced, and three hand-estimated changelog stamps.

## What Went Well and What Didn't (process focus: workflow, collaboration, quality gates)

### Went well

1. **The reviewer's adversarial probes found what mutation could not.** CR-1 (a signal during `docker run` leaves the container; 3 of
   13 real-daemon delays) and CR-2 (`--env DATABASE_URL=…` replaces the checked value after the loopback check) were found by
   `probe-real-signal.js` and `probe.js`. The review then re-attacked each from the fixed tree with a wider input set than the cases use
   (21 delays; four `--env` keys; seven destination forms). The code-reviewer brief carried the previous batches' sighting that record-tool
   chains missed findings only live probes found; that brief line is the previous batch's Recommendation 6 in action, sighted again.
2. **Each gate re-derived the one before.** QA re-derived the red counts by `grep -c`, re-ran the demonstration at the tip instead of
   accepting the fixer's run at `45076813`, and closed the review's Round 1 assumption by running b663b35. The reviewer re-ran its own
   probes and the red test on the sub-entry 2 delta because that delta skipped QA Phase 2.
3. **A wrong disposition was corrected in the open.** The fixer's survivor-313 argument ("no reachable path raises one") was false; the
   implementation document records it as "an argument without a run" and a case now reaches the line.
4. **The parallelizer consult worked as designed.** The fixer sent the sweep's size, steering consulted `parallelizer`, the fixer used
   its 6 round-robin shards in one capped scope and checked each shard's control before merging by mutant id. Round 1's smaller sweep
   ran as one process with no fan-out message owed. How long the fixer waited for the reply is not lodged.
5. **Blocks and gates were disclosed in the round**: the `removal-check-gate-hook` re-issues (fixer, QA), the `record-write-gate-hook`
   refusal of a heredoc (reviewer), QA's stray file in a closed chain's folder removed by literal path, and the fixer's wrong red SHA in
   `a5b63baa`'s message, left unamended.
6. **Closure carried every open assumption** into one handoff with an event-form trigger, so nothing was held open for a later read.

### Didn't

1. **A blocker the brief had listed as unchecked stopped the fixer for about 80 minutes.** The common brief's "Not checked by this
   brief" names "whether this box's pnpm store still holds every lockfile's packages offline". Scope item 3 rested on it. One offline
   install at d597734 in a scratch export at scoping time would have shown `ERR_PNPM_NO_OFFLINE_TARBALL`, and the store-fill choice could
   have joined the 16:52Z placement prompt. Instead the fixer hit it after building the tool, sent `BLOCKED:` about 19:3xZ, steering ran a
   refutation, and the owner answered at 19:51Z.
2. **Option text composed by steering became a constraint the reviewer had to test.** The recommended option's "then the check re-run
   offline through the tool unchanged" described an expected sequence, not a bound. Two in-scope tool fixes followed (`eeb4037f`,
   `45076813`), and the reviewer raised INFO-2; steering spent a ruling block (21:13:36Z) reading its own words. What the option meant to
   bind ("not obtained by altering the tool to get round the missing packages") was sayable in the option.
3. **A route line ending "the fixer's post-PASS marker commit after" was read in the wrong order.** Block 22:37:02Z wrote the route as
   a list with a trailing "after"; the fixer read marker-after-QA, and the code review's Next Steps carry the same reading ("The push, then
   the fixer's post-PASS marker commit"). Steering corrected it about 22:5xZ in the same round to both sessions, as an arrow chain naming
   each act and actor; the cost was one superseded fixer row. The QA brief had the order right, so the ruling and the brief disagreed.
4. **Two HIGH classes passed a 13/13 red-green suite and a 133-of-166 mutant kill rate.** Both lived in code that did not exist: no
   case drove a signal while `docker run` was in flight, and no case set `DATABASE_URL` through `--env`. A mutant of a line the tool
   lacks cannot be generated, so the sweep's score said nothing about routes the property has but the code never guards. The scope item
   named both properties ("removed by its container id on every exit path, signals included"; "refuses a non-loopback `DATABASE_URL`"),
   so the routes were enumerable from the scope before review.
5. **Three changelog stamps were estimated, not read.** The fixer's rows read 22:44, 22:50 and 22:55 against commits at 22:43:18Z,
   22:45:20Z and 22:45:52Z; the author corrected them with reconcile notes at closure (`ce30225b`). Two were ahead of the clock when
   written. `~/.claude/tools/stamp-gate-hook.js` refuses a row whose stamp is later than the clock's minute; why it did not stop these two
   is not in the record (whether the hook saw those writes is unverifiable-by-construction).
6. **Signal-path mutants leaked their fake vitest outside the run's group**, twelve pids across the hand controls and two sweeps, each
   found with `ps` and killed by hand (`mutation-run.py` stated limit E-4). The fix to the tool's own process groups ended it for
   Round 1, but the runner still cannot contain a mutant whose child leaves the group.
7. **QA Phase 2's verdict expired on a 4-line fix it had itself raised.** The reviewer flagged INFO-3 and INFO-4 to steering at 22:28;
   steering routed them into QA's brief to judge; QA judged them LOW gaps at 22:35; steering ruled fix-now at 22:37:02Z, which expired the
   Phase 2 verdict. The fix-now ruling was right on its merits (a usage header that understates what a SIGKILL leaves running fails scope
   item 4). Ruling on INFO-3 at 22:28, when its gap against item 4 was already readable, would have let Phase 2 verify the fixed text.

## Testing by Hand (QA, and UAT where the chain ran it: what ran by hand, its cost, how it could run unattended)

No UAT. Per-segment time and tokens are not lodged in the stage documents; the stage sessions' totals are under Cost.

| Segment | Run by hand | How it could run unattended |
|---|---|---|
| Code review Round 1 and sub-entry 1 | `probe-real-signal.js` delay sweep on the real daemon (13, then 21 delays); `probe.js` (a)–(d); `probe-orphan.js`; the parse re-attack set | An opt-in case under `PGTD_REAL_DOCKER=1` running the delay sweep and asserting 0 containers; the re-attack set as default-suite cases (no daemon needed). Handoff created (Recommendation 7). |
| Fixer, QA Phase 2, QA Phase 3 | The demonstration: an offline run at d597734 (and b663b35 at Phase 2), then a sorted `status fullName` `cmp` against the runner's JSON — three times | An opt-in case that runs the tool at d597734 and compares to `fix-personal-message-access/pg/out-round2/pg-d597734.json`. Same handoff. |
| QA Phase 2 | `readiness-mutants.sh`, two hand mutants of the readiness loop, killed only by the opt-in real case | Already covered by the opt-in real case; named, not re-proposed. QA's note stands: the default suite does not see a broken readiness wait. |
| QA Phase 2 and 3 | `sigkill-probe.txt`, `sigterm-probe.txt` on the real daemon | The SIGTERM probe's property is now the standing case "names the signal on stderr…"; the SIGKILL leftover is a stated limit, not an assertion. Named, not re-proposed. |
| QA Phase 3 | `handoff-trigger-sweep.js`, written because the record has no `tools/open-handoff-trigger-sweep.py` | Recommendation 8. |

## Lessons Learned

1. A mutation score bounds the assertions on code that exists. A guard property ("on every exit path", "refuses any X") is only as
   complete as the routes the code handles; the routes come from the property, and someone has to enumerate them.
2. Text steering composes for the owner's options becomes binding text to every later gate. An option states its bound, not the
   expected sequence around it.
3. A precondition a brief lists under "Not checked" is a scoping item when one command checks it and the scope rests on it.
4. A route written as a list with a trailing "after" has two readings; an arrow chain of acts, each with its actor, has one.
5. An INFO item that is a gap against a scope item is ruled when it is raised, before the next gate's verdict, or that verdict expires.

## Recommendations (each naming the file it would change)

For pi, on the owner's scheduling, except Recommendation 7, a handoff created in this run. Each sighted in `pg-test-driver` alone
(a batch of one).

1. **`~/.claude/agents/fixer.md`** (workflow, before the hand-back). For each guard or cleanup property the scope statement names
   ("on every exit path, signals included", "refuses a non-loopback X"), list every route that sets the guarded value (each flag, each
   environment source) and every point an interrupt can land (each child spawn), and drive each once before handing off, recording the
   list. A generated-mutant sweep does not discharge this, since it cannot mutate a route the code lacks. Sighted: CR-1 and CR-2 against
   13/13 red-green and 133 of 166 killed. Distinct from the previous batch's Recommendation 2 (re-run the review's attack after a fix):
   this is before the first review.
2. **`~/.claude/agent-skills/stage-procedures/steering-scoping.md`** (and `~/.claude/agents/steering.md`, Briefs). A precondition the
   brief would list under "Not checked" that a scope item rests on, and that one command can check (here an offline install at the
   demonstration commit in a scratch export), is checked at scoping; a red result joins the owner's prompt. Sighted: the store blocker,
   about 18:33Z to 19:51:13Z.
3. **`~/.claude/agents/steering.md`** (Selection prompts, option text). An option's text states the bound the choice sets, not the
   sequence expected around it; words like "unchanged" or "only" appear only where they bind. Sighted: "through the tool unchanged",
   INFO-2, block 21:13:36Z.
4. **`~/.claude/agents/steering.md`** (Routing). A route in a ruling block is written as an arrow chain of acts, each naming its actor
   and its SHA where known (`review approval → fixer's marker commit → QA Phase 3 at the marker tip → steering's push`), and agrees with
   the briefs already sent. Sighted: block 22:37:02Z and its correction; the code review's Next Steps.
5. **`~/.claude/tools/stamp-gate-hook.js`** (and `stamp-gate-hook.test.js`). Find why two future-dated rows (22:50 written about
   22:45:20Z; 22:55 written about 22:45:52Z) were committed, add a case from those rows' exact form, and fix the gap. Sighted:
   `implementation/closed/pg-test-driver-implementation.md`, the reconcile notes of `ce30225b`. Distinct from the previous batch's
   "stamp gate refusing typed stamps: working as designed": here it did not refuse.
6. **`~/.claude/tools/mutation-run.py`** (limit E-4). Run each mutant in its own transient scope (`systemd-run --user --scope`) and stop
   the scope after the mutant, so a descendant that leaves the process group is still killed and counted; report any that outlived its
   mutant. Sighted: twelve fake-vitest pids killed by hand across the hand controls and both sweeps.
7. **A handoff for the next pg-test-driver chain alone:** `handoff/pg-test-driver-signal-and-route-attack-opt-in-case-2026-11-29.md`
   (Owning-Stage planner; Review-Trigger "when tools/pg-test-driver.js's signal handling (`finish`, `run`, the signal handler) or its
   argument parsing (`parseArgs`, `testSpec`, `assertLoopback`) is next edited, or when a hooks steering thread next scopes record-tool
   work in tools/pg-test-driver, whichever comes first"). Lift the review's delay sweep, its parse re-attack and the demonstration
   comparison into opt-in or default cases, each with a red control.
8. **The record's `tools/`** (an `open-handoff-trigger-sweep` record tool, through a fixer chain on the owner's selection). QA Phase 3
   step 1b found no such tool and wrote `handoff-trigger-sweep.js` into its evidence folder (front matter parsed, continuation lines
   folded, a positive control). The scoping's own handoff sweep was a separate script (`scoping/open-handoff-sweep.md`, "python"). One
   tested tool both read would give the two sweeps one predicate.

Also for steering.md, not numbered as it rests on one sighting: an INFO item a reviewer routes to steering that reads as a gap against a
scope item is ruled when raised, before the next gate's verdict (What Didn't 7).

**Sightings of lodged items, not re-proposed:**
- `convention-check.js` skipping record files: `~/.claude/agents/INBOX.md` line 60 (previous batch). Both fixer rounds recorded the SKIP.
- `mutant-gen.js --range` picking up other paths: previous batch Recommendation 5. Sighted twice here (30 probe mutants from
  `timeout-probe.js`; the reviewer's three probe scripts in Round 1's range), each filtered by hand.
- A code-reviewer brief carrying an unprocessed recommendation's text: previous batch Recommendation 6, sighted working.

## Cost

`python3 ~/.claude/tools/cc-usage.py chain pg-test-driver --since 2026-11-29T18:12:29Z --until 2026-11-29T22:48:52Z`, run 22:5xZ:

| Session | Requests | $ |
|---|---|---|
| `fixer-pg-test-driver` [16c1bdbf] | 208 | 16.40 |
| `fixer-pg-test-driver` [2d5243fd] | 48 | 2.18 |
| `code-reviewer-pg-test-driver` | 59 | 4.76 |
| `qa-pg-test-driver` | 62 | 3.18 |
| **Total** | 377 | **26.52** |

- Session set: four rows, all resolved from the registry cache (live entries gone, sessions stopped at closure). The fixer ran as two
  sessions (`seen` 18:13:31Z and 22:31:36Z); the record does not say what ended the first. No session was unrecoverable. No subagent
  rows were split under any parent, so any subagent use sits inside these rows.
- Outside the chain's name family: `parallelizer`, $2.50 (21 requests) in the window, but its `seen` (15:33:43Z) predates the chain and it
  serves other work, so the share for this consult is not separable. `steering-hooks-cleanup`: the readout over the window was taken
  but its rows were cut by this run's own `sed` range and the re-run was not made; the steering row is **not taken** here. It would also
  carry the thread's other work in the window (the earlier batch's closure and retrospective).
- Production lines: `git diff --numstat caf0f501 a84f062e -- tools/` gives `tools/pg-test-driver.js` 361 added, 0 removed (the test file,
  612, is not production). **$0.073 per added production line** over the stage sessions alone.

## Handoff

- Created: `handoff/pg-test-driver-signal-and-route-attack-opt-in-case-2026-11-29.md` (Recommendation 7).
- No architecture pattern to document: the tool is a standalone record tool with no architectural surface (review: ALIGNED), so no
  architect hand-off.
- Next: pi, on the owner's word, for Recommendations 1–6 and 8; then the roadmap once this document is closed.
