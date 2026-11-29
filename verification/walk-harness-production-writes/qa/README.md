# QA instruments — walk-harness-production-writes

Written by `qa-walk-harness-production-writes`, cited by `qa/walk-harness-production-writes-qa.md`. Every run here is
network-isolated (`unshare -rn`, loopback up, then every capability dropped by `setpriv`, so the namespace's root has no
permission override), with a private short `TMPDIR` under `/tmp` removed after the run, unless the row says otherwise. Exports are
`git archive <sha> tools` with the shared tree's `tools/walk-harness/node_modules` linked in, blob identity checked.

| Path | What it is |
|---|---|
| `run.py` | The suite driver: a copy of `kill-round/run.py` with the isolation and the private `TMPDIR`; output to files, process group killed at 600 s. |
| `suite/untimed-07781013-run-{1,2,3}.*`, `suite/timed-07781013.*` | The suite at `07781013` (`.exit`, and `.tmpdir-left`: what the run's `TMPDIR` held at the end). |
| `mutants/range-8545c8fc-07781013-all.json`, `gen.stdout` | `mutant-gen.js --repo . --range 8545c8fc..07781013` (1138 mutants; 143 in `tools/walk-harness/walk-harness.js`, the rest in other files the range touched, not production). |
| `mutants/walk-harness-143.json`, `shard-{1..4}.json` | The swept set (the 143) and its four shards (index mod 4). |
| `mutants-driver.py` | The sweep driver: a copy of `kill-round/mutant-gen/mutants-driver.py` with the isolation, per-run `TMPDIR`, blob before and after the patch, and count-checked outcomes (KILLED needs the control's test count). |
| `mutants/out-07781013/shard-N/table.json`, `*.stdout/.stderr`, `summary.json`, `mutants/summarise.py` | The kill tables (with the mutants file's and the driver's blob), each run's output, and the helper's summary. |
| `mutants/trial-1.json`, `mutants/trial-out/` | The driver's trial (control and one mutant) before the sweep. |
| `mr-suite.sh` | The suite command tried under `~/.claude/tools/mutation-run.py`: its control failed 71 of 111 (Chrome does not launch under the runner's per-run `TMPDIR`); that output was not kept. Not used for any score. |
| `refute-probe.js`, `refute-run.sh` | The architect's `architecture/attack3-probe.js` (`c982dfcd`) plus steering's refutation form `blank-keepalive-fetch` and a QA form `pagehide-site-beacon-at-teardown` (`QA_PROD=1` reads the loopback base as production). Its `serverWrites` column holds the fixture's fake loopback tokens. |
| `refute/{clean,persistent,seeded}-07781013.*` | 28 forms per context at `07781013`. |
| `refute/red-persistent-3970bd50.*` | The red control: the refutation's forms at `3970bd50`, persistent context. |
| `refute/teardown-site-{clean,persistent,seeded}-{1,2,3}.*` | The teardown write to a production-classed site host (AR-7). |
| `kept-profile-probe.js`, `kept-profile/*` | Walks on the REAL test-account profiles (`kept`, `second-account` via `QA_MODE`) against a loopback base: idle (isolated and networked), a positive control (a Network Error Logging report upload the interception never sees), and the held-profile pairs (`held-*`, `held-refuse-*`). The networked idle runs are the only runs here with the network up. |
| `handoff-trigger-sweep.py`, `phase3/handoff-sweep.*` | Phase 3 step 1b: open handoffs whose whole `Review-Trigger` matches the patterns given. |
| `phase3/*-90a8bb2e.*`, `phase3/qaf1-case-timed-*` | Phase 3 at `90a8bb2e`: the untimed and timed suite, and QAF-1's case under `WALK_HARNESS_TIMED=1`, unmutated and under `548:\|\|`. |
| `netlog-size-probe.js`, `netlog-size/*` | AR-7: the network log's size and `readNetLog`'s cost on 100- and 600-page loopback walks; `v8-string-limit.txt`, the Node string cap. |
