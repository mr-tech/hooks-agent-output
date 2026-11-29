---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Verified-At: a84f062ec686ea7bbb8a1839ffd56d74d221adac — repos=agent-output; record HEAD b7431390 at the run (a document-only commit after the tip), tool files byte-identical to a84f062e; runs from a `git archive` export of a84f062e, blobs verified
Status: Released
Status-Detail: "Chain released: record master pushed at e693b242 (Release Verified at a84f062e). The open assumption (store packages survive until next use) is carried by handoff/pg-test-driver-first-use-assumptions-2026-11-29.md."
Phase: 3
---

# QA Release-Tip Verification: pg-test-driver, record `master` at a84f062e

**Release identifier**: steering's push of the record's `master` at `a84f062e`, which deploys nothing (rulings block 18:12:29Z).
Bundled: the one fixer chain `fix-pg-test-driver`.
**Requested by**: `fixer-pg-test-driver` on steering's route (`steering/pg-test-driver-rulings.md`, 22:37:02Z block and its correction
`383440e6`: the marker precedes this verdict).
**Plan-level record**: `qa/pg-test-driver-qa.md` (Phase 2 at 6fa2451b, expired by the QAF round). It is not amended here.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T22:47 | fixer-pg-test-driver (SendMessage), on steering's route | Phase 3 at the marker tip a84f062e | Phase 3 Release Verified. The handoff sweep fires 0 (control: 4). Suite 28/28 with real Docker, exit 0. Demonstration d597734 17/17, identical to the runner's record. QAF-1 and QAF-2 are closed, each shown on the real daemon. The fix round's red counts are re-derived. The review's sub-entry 2 assumption is dispositioned: no reader of `run.json` `error` exists at the tip. |
| 2026-11-29T22:49 | steering-hooks-cleanup | Document closed | Status: Released. closed: chain released, record master e693b242 |

## Steps

Captures are in `verification/pg-test-driver/qa/phase3/`.

**1b. Open handoffs.**
- **Instrument:** the record has no `tools/open-handoff-trigger-sweep.py`, so I wrote `handoff-trigger-sweep.js`. It parses each
  `handoff/*.md` front matter, folds continuation lines into the whole `Review-Trigger` value, and keeps `Status: Open`.
- **This verdict and the push:** 44 handoff files, 44 open. A pattern naming this verdict or a record push
  (`pg-test-driver|pgTestDriver|QA Phase 3|release-tip|agent-output…push|push…record|record…master`) matches **0**
  (`handoff-sweep.txt`). A positive control pattern, `uat-local-stack|next chain touching`, matches 4.
- **Tool-scoped triggers:** a widened pattern (`tools/|record tool|postgres|test.database|runner`) matches 7, all edit-triggered on
  `tools/uat-local-stack.sh`, `tools/uatLocalStack.test.js`, `tools/walk-harness/` or `tools/walkHarness.test.js`. None of those files
  changed in `caf0f501..a84f062e`, whose only `tools/` files are `tools/pg-test-driver.js` and `tools/pgTestDriver.test.js`
  (`handoff-trigger-files.txt`). None fires.

**2. Suite at the tip.** I ran `PGTD_REAL_DOCKER=1 node --test tools/pgTestDriver.test.js` in an export of a84f062e. The blobs are
`2ce85700…` (tool) and `0dccf72a…` (test), equal to the tip's (`export-blobs.txt`).
- **Result:** 28 tests, 28 pass, 0 fail, 0 skipped, exit 0 (`suite-a84f062e-with-real.{txt,exit}`).
- **Time-based set:** none is gated for this tool.

**3. Combination.** One chain is bundled, so there is no cross-plan interaction. The demonstration re-runs scope item 3 at the tip:
- d597734 `ownership.pg.test.ts`, offline through the exported tip tool: exit 0, 17/17.
- The sorted `status fullName` list is identical to `fix-personal-message-access/pg/out-round2/pg-d597734.json` (17 lines;
  `demo-d597734-compare.txt`).
- b663b35 was not re-run. The delta (usage text, the signal-handler `stderr.write`, the `stage` rejection guard, the `REVIEW` marker)
  touches no path that run exercises, which is the install, schema, vitest and exit code. This is a reading, recorded as one.

**QAF-1 and QAF-2, the closing check.**
- **QAF-1:** `--help` at the tip (`usage-a84f062e.txt`) names the child in flight (vitest, pnpm install, prisma or docker run). It says
  the child keeps running in its own group, is no longer bounded by `--timeout`, and is held by the systemd scope, and it still names
  the container. The behaviour is the one Phase 2's `sigkill-probe.txt` showed, and the delta does not change it. **Closed.**
- **QAF-2:** on the real daemon, SIGTERM to the tool's own pid while its `pnpm install` child ran (`sigterm-probe.txt`):
  - exit 143;
  - stderr exactly `stopped by SIGTERM (exit 143)`, with no step line;
  - `run.json` `signal: "SIGTERM"`;
  - the child gone, 0 containers, the work folder emptied.

  **Closed** against its stated property, stderr.
- **TDD evidence for the round, re-derived:**
  - `round2/red-2-tool-6fa2451b.txt` 27/25/2;
  - `round2/green-4-marker.txt` 27/27/0;
  - each of `round2/controls-a8cb884d/C1…C5` carries failures (4 `✖`/`not ok` lines each, by `grep -c`).

**The review's sub-entry 2 assumption** (`run.json` `error` still carries the stopped step's message beside `signal`):
- **Not falsified at the tip.** The SIGTERM probe shows `error: "pnpm install failed (exit 137)"` beside `signal: "SIGTERM"`, as
  stated.
- **No reader of `error` exists.** `git grep -l -e pg-test-driver -e pgTestDriver a84f062e`, outside the chain's own documents,
  `verification/pg-test-driver/` and `steering/`, finds only `tools/pgTestDriver.test.js` (`run-json-readers.txt`). So no caller reads
  `error` alone today.
- **A stated limit, transferred:** a future caller that reads `run.json` reads `signal` first. The owner is the first stage that
  consumes a run.json. It is not a finding: QAF-2's property was stated over stderr, and no criterion covers run.json's `error` on a
  signal.

**Carried items.**
- **INFO-1:** as Phase 2 left it. The readiness loop is killed by the opt-in real case (M1, M2); the remaining time-based residue is
  accepted. The delta does not touch it.
- **Phase 2's Assumption Not Checked** (the runners' other commits): still open, same owner.

## Verdict

**Release Verified** at `a84f062e` for the record `master` push. No finding is open. This verdict covers that tree only.

## Assumption Not Checked

This pass assumes the pnpm store keeps the packages the store fill added under the 19:51:13Z selection until the tool is next used, and
does not test that. The tool's offline install reads the store as it stands, and the store is shared box state that a `pnpm store
prune` would empty of them.
- **Falsity signature:** `ERR_PNPM_NO_OFFLINE_TARBALL` at d597734 or b663b35 in a later run.
- **Owner:** the first stage that runs the tool after this push. The Limits line already names the store dependence.
- **Production instrument:** none (nothing deploys).
- **Routed to:** steering, in the handoff message.
