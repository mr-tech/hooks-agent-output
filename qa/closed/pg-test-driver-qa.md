---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Verified-At: 6fa2451b531bdd67e3d08af1c05092d0ed81d3fb — repos=agent-output; record HEAD a2461dac at the run, both tool files byte-identical to 6fa2451b (`git diff --quiet 6fa2451b a2461dac -- tools/pg-test-driver.js tools/pgTestDriver.test.js`, clean in the tree)
Status: Released
Status-Detail: "Chain released: record master pushed at e693b242. Phase 2 verdict at 6fa2451b was expired by the QAF-1/QAF-2 fix round and re-established by Phase 3 (qa/pg-test-driver-release-2026-11-29.md); the open assumption is carried by handoff/pg-test-driver-first-use-assumptions-2026-11-29.md."
Phase: 2
---

# QA Report: pg-test-driver

**Plan Reference**: none (fixer route). Scope: `steering/pg-test-driver-rulings.md`, block 2026-11-29T18:12:29Z (bounded scope
items 1–4), and blocks 19:51:13Z and 21:13:36Z. Brief: `steering/pg-test-driver-brief-qa.md` and `-brief-common.md`.
**Stage start**: `code-review/pg-test-driver-code-review.md`, `Reviewed-At` 6fa2451b, Round 1 sub-entry 1 APPROVED_WITH_COMMENTS.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T22:35 | steering-hooks-cleanup (brief `steering/pg-test-driver-brief-qa.md`, record `49f217df`) | Phase 2 at 6fa2451b | Phase 2 QA Complete. The suite passes 27/27 with the real-Docker case, exit 0, and leaves nothing behind. The demonstration stands at the tip: d597734, 17/17, status list byte-identical to the runner's record. The review's Round 1 assumption is closed at b663b35: 3/3, identical status list and identical outcome file. INFO-1 is answered: the readiness loop is killed twice, by the opt-in real case only, and the rest is residue. QAF-1 LOW (INFO-3, the Limits line omits the children a SIGKILL leaves running; shown by a run) and QAF-2 LOW (INFO-4) go to steering. |
| 2026-11-29T22:49 | steering-hooks-cleanup | Document closed | Status: Released. closed: chain released, record master e693b242 |

## Scope of this pass

This is a fixer chain, so there is no Phase 1, by the owner's selection of the fixer route (rulings block 18:12:29Z). There is no plan,
critic or UAT. Criteria assessed, listed before execution:
- **C1–C2:** scope items 1 and 2, as exercised by the tool's own suite.
- **C3:** scope item 3. The suite's red/green evidence, and the demonstration at the tip.
- **C4:** scope item 4, the usage header's Limits, which is where INFO-3 is judged.
- **R1:** the reviewer's INFO-1.
- **R2:** INFO-4.
- **R3, R4:** the review's two Assumption Not Checked lines.

Architecture: `architecture/` names no test-database tooling (common brief; the review's ALIGNED). This pass did not re-read it.

## Implementation Review (Post-Implementation)

### Code Changes Summary

- `tools/pg-test-driver.js`: new, 357 lines at 6fa2451b. `git diff --numstat caf0f501 6fa2451b`, from the review, not re-derived.
- `tools/pgTestDriver.test.js`: new.

Nothing else is in the tool's diff.

### TDD compliance (fixer chain: the fixer document's red and green runs)

- **Red:** `verification/pg-test-driver/fixer/round1/red-645ad192.txt` reads `tests 26`, `pass 18`, `fail 8`, re-derived by
  `grep -cE` (3 of 3 lines).
- **Green:** re-run by this pass (below).
- **Conventions audit of the test file:**
  - The ID-token class over `it(`/`test(`/`describe(` titles and comment lines matches 0.
  - Fixed sleeps (`setTimeout(r, NNN)`, `sleep N`) match 0.

## Test Execution Results

All runs were capped under `systemd-run --user --scope`. Captures are in `verification/pg-test-driver/qa/`.

### Unit and integration: the tool's suite

```
PGTD_REAL_DOCKER=1 node --test tools/pgTestDriver.test.js
```

- **Result:** 27 tests, 27 pass, 0 fail, 0 skipped, exit 0 (`suite-6fa2451b-with-real.{txt,exit}`).
- **Afterwards:** 0 containers labelled `hooks.pg-test-driver=1`, and 0 `/tmp/pgtd-*`.

### C3: the demonstration at the tip (R4)

Both runs were offline, through the tool at 6fa2451b, with the derived schema and no `--schema-sql`.

| Commit | Test | Through the tool | The runner's record | Comparison |
|---|---|---|---|---|
| d597734 | `fix-personal-message-access/pg/ownership.pg.test.ts` | exit 0; 17/17/0 | `out-round2/pg-d597734.json`: 17/17/0 | sorted `status fullName` lists: `cmp` identical |
| b663b35 | `fix-get-one-absent-not-found/code-review/getone.pg.test.ts`, `--env PROBE_OUT=…` | exit 0; 3/3/0 | `verification/fix-get-one-absent-not-found/code-review/out/vitest-b663b35.json`: 3 passed; `vitest exit 0` | status lists identical; `getone-b663b35.json` `cmp` identical to the runner's |

- **Offline install:** it succeeds at both commits. The store fill under the 19:51:13Z selection holds, so the demonstration stands at
  the tip. Neither the store nor the tool was changed for it.
- **R3 (the review's Round 1 assumption):** closed for b663b35. The invocation `--project node` at `src/server/__tests__/<basename>`
  gives the runner's status list. The other runners' commits were not run (Assumption Not Checked, below).
- **A first b663b35 run was my error, kept as a control** (`demo-b663b35-no-probe-out*`). It omitted the `PROBE_OUT` that the runner's
  `run-probe.sh` passes, and it exited 1 (`TypeError … path … Received undefined`).
  - It shows that the tool withholds the caller's environment, as its step 6 states.
  - The re-run passed `PROBE_OUT` through `--env`.

### R1: INFO-1, the readiness loop and the timeout defaults

I ran two readiness mutants through the whole suite with the real case, in `git archive` exports of 6fa2451b. Base blob
`de4d9466…`, verified in the export. The driver is `readiness-mutants.sh`, and each mutant has its own `mutant-M{1,2}.{diff,txt,exit}`.

| Mutant | Change | Result | Reddened |
|---|---|---|---|
| M1 | `stage`'s readiness probe replaced by `ready = true` | killed, 26/27 | only the real-daemon case "stages a reachable postgres:16 with the sequence moved…" (`schema apply failed (exit 2)`) |
| M2 | loop bound `i < 60` → `i < 1` | killed, 26/27 | only the same case (`postgres did not become ready in 60 s`) |

- **The readiness loop is covered, but by the opt-in case alone.** The default offline suite (`PGTD_REAL_DOCKER` unset) does not see
  either mutant. A caller who changes the tool and runs the suite without `PGTD_REAL_DOCKER=1` would not see a broken readiness wait.
  This is a stated limit, not a finding: scope item 3 admits the real case as opt-in.
- **Residue, accepted** (each reachable only by a wall-clock wait the tool has no seam to shorten):
  - the 60-attempt exhaustion stop (`postgres did not become ready in 60 s`, beyond M2);
  - the default `timeout: 240`, a decision constant;
  - `CHILD_GRACE_MS`;
  - the post-grace kill (`children-never-killed`).

  These are not discriminated by any case here, so none is claimed as covered.

### Irreversible Side-Effect Register (fixer chain: produced because the tool deletes)

| Effect | Site (read) | Precondition | Enforced on every route? |
|---|---|---|---|
| `docker rm -fv <id>` | `removeContainer` in `tools/pg-test-driver.js` | `id` is this run's own: `state.containerId` from its `docker run -d` stdout, else its own `--cidfile`. With neither, nothing is removed by name, and stderr and `run.json` say so. | Yes. `finish` is the one caller, on every exit path. Signal cases and the review's 21-delay real sweep (`code-review/probe-real-signal-sweep-6fa2451b.txt`) show removal by id. |
| `fs.rmSync(state.work, {recursive})` | `finish` | `state.work` is set only from `fs.mkdtempSync(path.join(opts.work, 'pgtd-<sha7>-'))` in `stage`, a folder this run created | Yes by construction (read). Not mutated by this pass: UNVERIFIED by mutation. |
| `fs.rmSync(tarball)` | `stage` | `tarball` is `path.join(state.work, 'export.tar')` | Same as above. |

## Findings

QAF-1 LOW Phase 2
- **What it is.** Scope item 4 asks for a usage header stating the tool's limits. The Limits line "A SIGKILL to this process cannot be
  caught: the container then stays" names only the container. Since `ab59a399` every child runs in its own process group. A SIGKILL to
  the tool leaves the child in flight running, which may be vitest, `pnpm install`, prisma or `docker run`.
  - A vitest left this way is no longer bounded by `--timeout`, which the tool enforced.
  - The Limits line's own `systemd-run --scope` recommendation reaches it.
- **Shown by a run** (`sigkill-probe.txt`). At d597734, a SIGKILL to the tool's own pid during vitest left vitest alive 2 s later (pid
  3262038, its own pgid) and 1 labelled container.
  - Both were cleaned up afterwards, the container by its id.
  - A first attempt was invalid, because `pgrep -f` matched the `systemd-run` wrapper. It is kept as `sigkill-probe-invalid-1*`, and
    that run was stopped by SIGTERM with nothing left.
- **Property wanted:** the Limits line names every resource a SIGKILL to the tool leaves behind, the running children as well as the
  container.
- **Severity:** LOW. It is a gap in the item-4 text, and the code's behaviour is right. It is not verdict-blocking.
- **Owner:** steering, to rule on a usage-text change now (fixer) or a handoff. The change would expire this verdict at the tip, and
  Phase 3 would re-read it.

QAF-2 LOW Phase 2
- **What it is.** INFO-4: does the message mislead the operator? Partly.
  - On a signal exit, `run.json` carries `signal` (set in the signal handler) and the exit is 128 + n, as the usage states.
  - But stderr carries only the stopped step's failure, for example `schema apply failed (exit 137)` beside exit 143, from the review's
    2500 ms probe.
  - An operator reading stderr alone is pointed at the schema.
- **Taken from the review's capture, not re-run.** It is consistent with the source: the handler sets `record.signal` and calls
  `finish`, which writes nothing naming the signal to stderr.
- **Property wanted:** on a signal exit, stderr names the signal received, and does not present the stopped step as the cause.
- **Severity:** LOW. It is not verdict-blocking.
- **Owner:** steering, with QAF-1.

No finding is at MEDIUM or above. The demonstration, the loopback refusal and removal by id each have an assertion that fails when lost:
the suite cases the review names, and M1/M2 above for readiness.

## Verdict

**QA Complete** at 6fa2451b, for scope items 1–4, with QAF-1 and QAF-2 LOW open to steering. This verdict covers only the tool files at
6fa2451b. Any change to them, including a fix for QAF-1 or QAF-2, expires it. The Phase 3 read at the tip steering pushes re-establishes
it.

*Reconcile 2026-11-29T22:37:* steering has ruled QAF-1 and QAF-2 fixed in the chain (`steering/pg-test-driver-rulings.md`, block
2026-11-29T22:37:02Z, `ecd90995`). This verdict expires with that change to the tool. The re-read is the Phase 3 verdict, on the tip
steering pushes after the fixer's marker commit.

Blocking-condition register: none minted. This chain has no UAT and no operator-observed validation line, and nothing deploys.

## Disclosures

- **`removal-check-gate-hook`.** It refused my first demonstration command, whose `rm -rf "$PWD/$Q/demo-${s:?}"` named a target
  through an unguarded `$PWD/$Q`. The target folders did not exist, so I re-issued the command without the `rm`. Only the removal was
  dropped; nothing else in the command changed.
- **A stray file in a closed chain's folder.** My comparison wrote `pg-d597734.json.status.txt` into
  `verification/fix-personal-message-access/pg/out-round2/`, a closed chain's evidence, which this chain must not edit. I removed it by
  its literal path immediately. Afterwards `git status --porcelain` over that folder and `fix-get-one-absent-not-found/` listed
  nothing.

## Assumption Not Checked

This pass assumes the tool's offline install and vitest invocation serve the runners' other commits as they serve d597734 and b663b35
(and 787bec5, from the fixer's run), and does not test them. The untested commits are 12bcd75 and 2e50cd9, the `fix-recent-message-ids`
commit and the four `017` runners' commits.
- **Falsity signature:** at one of them, the tool exits 3 at `pnpm install` with `ERR_PNPM_NO_OFFLINE_TARBALL`, or vitest reports no
  test files or a status list different from that runner's record.
- **Owner:** the first stage that runs the tool at a new commit. Its Limits line already states the store dependence.
- **Production instrument:** none applies (a record tool; nothing deploys).
- **Routed to:** steering, in the handoff message.
