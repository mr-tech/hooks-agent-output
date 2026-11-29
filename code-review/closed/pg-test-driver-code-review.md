---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Reviewed-At: a8cb884d2a8f341cec17d5295f2c9fc4e35a8c51 — repos=agent-output; Round 1 first pass at 645ad192 (REJECTED, record 6963bedd), sub-entry 1 at 6fa2451b (record 75ee353e), sub-entry 2 at a8cb884d; record HEAD f8b12d56 at start and end, both tool files byte-identical to a8cb884d
Status: Released
Status-Detail: "Chain released: record master pushed at e693b242. Round 1 APPROVED_WITH_COMMENTS at a8cb884d; the one open assumption (run.json error beside signal) is carried by handoff/pg-test-driver-first-use-assumptions-2026-11-29.md."
Round: 1
Verdict: APPROVED_WITH_COMMENTS
---

# Code Review: pg-test-driver

**Plan Reference**: none (fixer route). Scope: the bounded scope statement in `steering/pg-test-driver-rulings.md`, block
2026-11-29T18:12:29Z, and the later blocks 2026-11-29T19:51:13Z and 21:13:36Z.
**Implementation Reference**: `implementation/pg-test-driver-implementation.md` (record `3ad44bf4`, `Handoff-At` 6fa2451b, section "Code review Round 1")
**Date**: 2026-11-29
**Reviewer**: Code Reviewer (`code-reviewer-pg-test-driver`)

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T21:11 | steering-hooks-cleanup (brief `steering/pg-test-driver-brief-code-reviewer.md`, record `90e8de36`) | Round 1: review the tool at `Handoff-At 645ad192` | Round 1 REJECTED: CR-1 HIGH (signal during `docker run` leaks the container), CR-2 HIGH (`--env DATABASE_URL` bypasses the loopback refusal), CR-3 MEDIUM (caller input checked late; survivor 313 falsified). The argument stays in `6963bedd`. |
| 2026-11-29T22:28 | fixer-pg-test-driver (SendMessage; record `3ad44bf4`) | Round 1 sub-entry 1 at `6fa2451b` | Sub-entry 1 APPROVED_WITH_COMMENTS. CR-1, CR-2 and CR-3 are dispositioned, each by my own re-run against the fixed tool. The real-daemon signal sweep left 0 of 21 delays (Round 1: 3 of 13). The fix touched no file beyond the findings' scope, so no new round opens. INFO-3 and INFO-4 go to steering, since this chain has no UAT. Production lines: 357 added at the tip (321 non-blank), so QA Phase 2 is next. Captures in `verification/pg-test-driver/code-review/` (`*-6fa2451b.*`). |
| 2026-11-29T22:44 | fixer-pg-test-driver (SendMessage; record `14bb1ca8`, evidence `f8b12d56`; route by steering's 22:37:02Z block) | Round 1 sub-entry 2: QA's QAF-1 and QAF-2, delta `6fa2451b..a8cb884d` | Sub-entry 2 APPROVED_WITH_COMMENTS, the verdict unmoved. INFO-3 and INFO-4 are dispositioned as QAF-1 and QAF-2, both fixed. The fix adds 4 production lines, so QA Phase 2 is skipped (QA re-reads at Phase 3 per 22:37:02Z), and I ran the suite and the red test myself. |
| 2026-11-29T22:49 | steering-hooks-cleanup | Document closed | Status: Released. closed: chain released, record master e693b242 |

## Scope, identity and inputs

- **Tree.** Record `master`. HEAD was `3ad44bf4` at the start and end of the sub-entry.
  - `git diff --quiet 6fa2451b HEAD -- tools/` passes, and `git status --porcelain` lists neither tool file.
  - I read the diff with `git show` / `git diff 645ad192 6fa2451b -- tools/`: the tool is 55/26 and the test file 130/4. The commits are
    `ab59a399` and `6fa2451b`.
  - I probed an extracted copy, `git show 6fa2451b:tools/pg-test-driver.js`.
- **Scope of the fix.** Only the two tool files changed, and every hunk serves CR-1, CR-2 or CR-3. The usage text was updated to match.
  So this is a sub-entry, not a new round.
- **Production lines** (the largest of any round): `git diff --numstat caf0f501 6fa2451b -- tools/` gives `tools/pg-test-driver.js`
  357/0, which is 321 non-blank. QA Phase 2 is owed.
- **Architecture.** `architecture/system-architecture.md` exists and names no test-database tooling, as in Round 1. ALIGNED.
- **Steering's reading of INFO-2:** block 21:13:36Z (`84868f67`) reads "through the tool unchanged" as "not altering the tool to get
  round the missing packages", and finds it met. INFO-2 is closed.
- **Not run (QA's):** the tool's own suite.
- **Disclosed:** `record-write-gate-hook` refused a shell heredoc append to `verification/pg-test-driver/code-review/README.md`. I made
  the same append with the Edit tool, the form the gate names. Only the form of the write changed, not its content.

## Architecture Alignment

**System Architecture Reference**: `architecture/system-architecture.md`
**Alignment Status**: ALIGNED (no architectural surface: a standalone record tool, nothing deploys)

## TDD Compliance Check

**TDD Table Present**: Yes, in the fixer's form: a release table plus red/green captures, with Round 1's additions in the document's
"Code review Round 1" section.
**All Rows Complete**: Yes.
- **Red:** `verification/pg-test-driver/fixer/round1/red-645ad192.txt` reads `ℹ tests 26 · pass 18 · fail 8` (by `grep`), with the new
  cases run against 645ad192.
- **Green:**
  - `round1/green-3.txt`: 26/26 at 6fa2451b.
  - `round1/green-2-with-real.txt`: 27/27 at `ab59a399`. The `6fa2451b` delta (absolute-destination refusal) does not touch the
    real-Docker path.
- **Test conventions:**
  - The new titles carry no ID token.
  - The only polling is bounded condition-waits (`while (!fs.existsSync(file) && Date.now() < deadline)`), never a fixed sleep.
  - The in-flight case's fake holds the cidfile open by fd and waits on a go-file, as the CR-1 falsity signature asked.
**Concerns**: none blocking.

**Survivors read** (the 9 of 45 on the changed lines):
- **Accepted as time-based residue:**
  - 91 (`CHILD_GRACE_MS`).
  - 335 (`timeout * 1000`).
  - The hand control `children-never-killed`: only a `docker run` that outlives the full 60 s grace reaches it, and the tool has no
    seam to shorten that wait.
- **Accepted as the earlier residue form:** 136/137 ×4, a `--test` spec beginning with `:`.
- **Accepted as equivalent:**
  - 236 (`force: false`).
  - 231 ×2 (the grace wait awaits only the first or the last child). Every `run` in `stage` and `removeContainer` is awaited before the
    next starts, so the snapshot `finish` takes holds at most one child, and first, last and all coincide. A child that `stage` spawns
    after the snapshot is not in it, and the SIGKILL loop that follows reaches it. The in-flight cases drive a single child each
    (`docker run`, pnpm, vitest), and the document records them as run with no movement.

  My fake-world signal probe confirms the ordering: the docker verbs logged were `run`, `rm`, `inspect`, with no `exec` after the
  in-flight `run` (`probe-6fa2451b.json`, `signalDuringDockerRun`).

## Findings (Round 1, all dispositioned)

- **CR-1 HIGH Round 1, dispositioned (sub-entry 1, 6fa2451b).** Class: untracked children at a signal. It is gone:
  - `run` spawns every child detached and registers it in `state.children`.
  - `finish` kills every group except an in-flight `docker run`, waits for all of them (60 s bound), kills what remains, and only then
    reads the id.

  Sweep re-run (the class has 14 `run` call sites, all through the one `spawn`; all register).

  Evidence, my own re-runs on the real daemon:
  - `probe-real-signal.js` at delays 0, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90, 100, 120, 150, 300, 700, 1500 and 2500 ms left
    no container at any of the 21 (`probe-real-signal-sweep-6fa2451b.txt`; Round 1: 3 of 13).
  - Every run exited 143, except 1500 ms, where my probe's SQL has no `Messages_id_seq`. That run stopped on its own at `schema apply`
    (exit 3) before the signal.
  - `probe-orphan.js` gives `pnpmAliveAfterToolExit: false` (`probe-orphan-6fa2451b.json`).
  - `probe.js` (d), now valid because the work folder outlives the in-flight `docker run`, shows removal by id.

  The check that fails if the class returns: `tools/pgTestDriver.test.js` › "waits for a docker run in flight at a signal and removes
  the container by the id it then writes", "says on stderr and in run.json when a docker run in flight at a signal left no container
  id", and "leaves no child it started, nor that child's own child, alive after it exits on a signal".
- **CR-2 HIGH Round 1, dispositioned.** Class: a guard checked before its value is final. It is gone:
  - `parseArgs` refuses `--env` for the three `TOOL_ENV` keys.
  - `assertLoopback(env.DATABASE_URL)` runs immediately before the vitest spawn, on the object vitest receives.

  Re-attack (`parse-reattack-6fa2451b.txt`):
  - `DATABASE_URL=postgres://10.0.0.1/x`, `DATABASE_URL=`, `NODE_ENV=production` and `SKIP_ENV_VALIDATION=0` each exit 2, naming the
    key.
  - `probe.js` (a) exits 2, and vitest never ran.

  The check that fails if it returns: › "refuses an --env that would replace DATABASE_URL, NODE_ENV or SKIP_ENV_VALIDATION, before any
  docker call", and the earlier "refuses a DATABASE_URL whose host is not loopback…".
- **CR-3 MEDIUM Round 1, dispositioned.** Class: caller input checked late or not at all. It is gone:
  - `testSpec` resolves each source and normalises each destination at parse time.
  - `--schema-sql` is resolved and checked at parse time.
  - `sha7` comes from the resolved commit.
  - `finish` guards its own writes.

  Re-attack:
  - These destinations all exit 2 at parse: `/etc/x.test.ts`, `a/../../x.test.ts`, `..`, `../x`, `./../x`, `a/b/../../../x` and `//x`.
  - `probe.js` (b), an absent `--schema-sql`, exits 2 naming the path.
  - `probe.js` (c), `--sha feat/slash`, exits 0.

  Survivor 313 is now reached by a case: "exits 3 with the error and still writes what it can when an unexpected error stops the
  staging". The fixer corrected the disposition.

  The check that fails if it returns: › "refuses an absent --schema-sql file…", "takes a --sha that names a branch with a slash…", and
  the tightened missing-test refusal.
- **INFO-1 (Round 1, to QA Phase 2), unchanged.** The readiness loop and the timeout defaults have no case. To these, add the
  post-grace kill (`children-never-killed`) and line 91.
- **INFO-2 (Round 1, to steering), closed** by steering's block 21:13:36Z.

### Low/Info, sub-entry 1 (dispositioned at sub-entry 2)

- **INFO-3, dispositioned as QAF-1** (steering 22:37:02Z: fix now). At a8cb884d the usage text's SIGKILL Limits line names the child
  in flight: it keeps running in its own process group, `--timeout` no longer bounds it, and the systemd scope still holds it. The
  container also stays. The check that fails if this returns is the `--help` assertion in › "refuses a usage error with exit 2 and the
  usage text, before any docker call" (`/child[^.]*keeps running/`, `/--timeout/`, `/container/`).
- **INFO-4, dispositioned as QAF-2.** The signal handler writes `stopped by <SIGNAL> (exit <128+n>)`. `stage`'s rejection handler
  writes the step's message only when `record.signal` is unset; `run.json` `error` is unchanged, beside `signal`. The check that fails if
  this returns is › "names the signal on stderr, not the staging step the signal stopped".

### Sub-entry 2 (delta `6fa2451b..a8cb884d`)

- **Scope.** The tool's delta is the usage paragraph, one `stderr.write` in the signal handler and one guard in `stage`'s rejection
  handler. That is 4 production lines added and 2 removed, the rest being usage text. Nothing touches beyond QAF-1 and QAF-2, so no
  round opens. The test file gains one case and one tightened assertion. The comment gate is clean for both files
  (`comment-gate-a8cb884d.txt`).
- **Suite at the tip, run by me because this fix skips QA Phase 2.** I ran it in an export of `a8cb884d` `tools/`:
  `node --test tools/pgTestDriver.test.js` gave `ℹ tests 27 · pass 27 · fail 0`, exit 0 (`suite-a8cb884d.txt`). It was run without
  `PGTD_REAL_DOCKER`, and the delta does not touch the real-Docker path.
- **Red test against the pre-fix tool.** I ran the a8cb884d test file against the `6fa2451b` tool: `ℹ tests 27 · pass 25 · fail 2`,
  exit 1. The two failures were "names the signal on stderr, not the staging step the signal stopped" and "refuses a usage error with
  exit 2 and the usage text…" (`red-tool-6fa2451b-tests-a8cb884d.txt`). This matches the fixer's 25/27.
- **First-principles read.**
  - `signal` in the handler is the loop's own binding, and `record.signal` is set before the write.
  - Suppressing the step message keys on the signal having been received, not on which step was in flight, so it covers every step
    `finish` can kill (the case drives `pnpm install`).
  - One signal line per exit: `finish`'s `finishing` guard stops a second handler run from doing anything further, though each signal
    received still writes its own line. This is cosmetic.
  - After the runs, 0 labelled containers.
- **The fixer's disclosure** (a5b63baa's message names the red tool as 793b73c2's when the red HEAD was ecd90995): the tool file is
  identical at both (the fixer's record). It does not bear on this verdict, which binds to a8cb884d.

## Verdict

**Status**: APPROVED_WITH_COMMENTS
**Rationale**: All three Round 1 findings are eliminated as classes. I re-attacked each from the fixed tree on the real daemon, and the
parse refusals with a wider input set than the cases use. What remains is time-based residue and two operator-visible wording notes,
none of which changes a decision.

## Required Actions

None owed by the fixer. INFO-3 and INFO-4 were fixed as QAF-1 and QAF-2 (sub-entry 2). INFO-1 is QA's.

## Assumption Not Checked

- **Round 1:** this review assumes the tool's fixed vitest invocation behaves at the other eight runners' commits as it did at d597734
  and 787bec5, and does not test it. That invocation is `--project node`, the export's own `vitest.config.ts`, and the test placed at
  `src/server/__tests__/<basename>`.
  - Falsity signature: at another runner's commit, vitest exits non-zero with "No projects matched" or no test files found, or a status
    list that differs from that runner's JSON.
  - Owner: QA Phase 2, for example b663b35 `getone.pg.test.ts`.
  - No production instrument applies: this is a record tool and nothing deploys.
- **Sub-entry 1:** this review assumes that the demonstration's identity at 45076813 still holds at 6fa2451b, and does not test it.
  The tool changed in `ab59a399` and `6fa2451b`, and the demonstration was not re-run.
  - Falsity signature: a run through the tool at 6fa2451b, for d597734 `ownership.pg.test.ts`, gives a status list that is not
    byte-identical to `fix-personal-message-access/pg/out-round2/pg-d597734.json`, or a non-zero exit.
  - Owner: QA Phase 2, which steering's 21:13:36Z block names as the reader of the demonstration at the tip.

- **Sub-entry 2:** this review assumes that `stopped by <SIGNAL>` is the only signal-exit text an operator reads, and does not test the
  `run.json` reader side. `error` still carries the stopped step's message beside `signal`.
  - Falsity signature: a caller or tool that reads `run.json` `error` alone, and reports a signal exit as a staging failure.
  - Owner: QA's Phase 3 re-read.

## Next Steps

- **QA Phase 2** (`qa-pg-test-driver`): done at 6fa2451b (`793b73c2`). It expired with this delta, by steering's 22:37:02Z block.
- **QA Phase 3** (`qa-pg-test-driver`): re-reads on the tip steering pushes, per steering's 22:37:02Z route. Carries both Assumption
  Not Checked lines that are still open, and INFO-1.
- **Steering** (`steering-hooks-cleanup`): the push, then the fixer's post-PASS marker commit.
