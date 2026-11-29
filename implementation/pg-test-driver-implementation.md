---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Status: Active
Status-Detail: "Review marker set to reviewed at a84f062e (steering's corrected order: the marker before QA Phase 3). Code review Round 1 sub-entry 2 APPROVED_WITH_COMMENTS at a8cb884d (826d2a1d); QA Phase 2 at 6fa2451b (793b73c2). QA Phase 3 at the tip steering pushes is next; nothing owed by this stage. No merge: the record master; the push is steering's and deploys nothing."
Handoff-At: a8cb884d2a8f341cec17d5295f2c9fc4e35a8c51 — repos=agent-output; earlier 6fa2451b (Round 1 sub-entry APPROVED_WITH_COMMENTS), 645ad192 (Round 1 REJECTED), 45076813, 1b57767d
Origin-Chain: none
---

# Fixer — a shared real-Postgres test driver for the website, as a record tool

## Scope statement

The owner's selection "Agent: the record (Recommended)" (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T18:12:29Z), on his group-4
choice of a shared real-Postgres test driver (same file, block 2026-11-28T22:10:50Z). Route: fixer, under the scoping determination in
`steering/pg-test-driver-rulings.md`, block 2026-11-29T18:12:29Z. The bounded scope statement, quoted from that block:

> 1. One tool under `tools/` that, for a website commit and the caller's test file(s): stages a throwaway `postgres:16` on a loopback
>    port, uniquely named per run and removed by its container id on every exit path, signals included; loads the schema the website
>    commit pins (or a caller-supplied SQL file, as the existing runners do); moves `"Messages_id_seq"` past production's range; exports
>    the commit by `git archive` with the install the workspace `CLAUDE.md` names; runs the caller's files under vitest with
>    `DATABASE_URL` at that database and `--maxWorkers=$(( $(nproc) - 4 ))`; and exits with vitest's exit code.
> 2. It refuses a non-loopback `DATABASE_URL`, and never reads a value from `website/.env.local`.
> 3. Its `node:test` file, each behaviour of 1–2 seen to fail first (the workspace `CLAUDE.md` axiom A); a real-Docker case may be
>    opt-in. One existing runner's test re-run through the tool at its own commit, green, recorded in the fixer's document, as the
>    demonstration that the tool replaces that runner's staging.
> 4. A usage header stating the tool's limits.

Exclusions (same block): the ten runners are not edited; website and project-utils are not changed; `tools/uat-local-stack.sh` and
`tools/uatLocalStack.test.js` are not edited. The brief (`steering/pg-test-driver-brief-fixer.md`) sets aside two of the fixer
definition's duties. There is no fix branch: this chain builds on the record's `master`, over its own paths. There is no red test for a
defect, because there is no defect: each behaviour instead lands having been seen to fail first.

Later ruling: the owner's selection "Agent: fetch the missing ones (Recommended)" on this stage's `BLOCKED:`
(`steering/pg-test-driver-rulings.md`, block 2026-11-29T19:51:13Z, commit 644f5724). Carried out below under "The demonstration".

## Entry Conditions

| # | Condition | Where |
|---|---|---|
| 1 | Scoping determination naming this agent | `steering/pg-test-driver-rulings.md`, block 2026-11-29T18:12:29Z, relayed by `steering/pg-test-driver-brief-fixer.md` and `-brief-common.md` |
| 2 | Bounded scope statement | Same block, "Bounded scope statement", "Exclusions", "The chain's paths" (quoted above) |
| 3 | Fix branch | Set aside by the brief: the record's `master`; no branch created or switched. Base `caf0f501` (`verification/pg-test-driver/fixer/base-sha.txt`) |
| 4 | Record on the mechanism | `architecture/` names no test-database tooling (`verification/pg-test-driver/scoping/record-read.md` item 2; the brief: "Architecture citations: none"). Read at the file: `verification/fix-personal-message-access/pg/run-pg.sh` (the starting point), `verification/fix-get-one-absent-not-found/code-review/run-probe.sh`, and the scoping's `site-sweep.md` §2b, `refutation.md` and `record-read.md`; Rec 7 of `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` line 182, via `record-read.md` §1 |

## Diagnosis

There is no defect: this is a new tool. Below is each fact its mechanism rests on, with the read or run that established it.

- **The schema the commit pins comes from the lockfile.** The website's `package.json` pins project-utils by commit only from 3859c29
  onward. At the runners' commits it reads `github:hooks-gg/project-utils#master`. The commit's `pnpm-lock.yaml` always names the
  resolved commit (`resolution: {commit: <40 hex>, …}` under the `project-utils@` keys), and with `--frozen-lockfile` that is the commit
  the install actually installs. It resolves to `749606d` at d597734, 787bec5 and b663b35, and to `40ba5d3` at website HEAD (read with
  `git show <sha>:pnpm-lock.yaml | grep -A1 "^  project-utils@"`). My first form read `package.json` and stopped at `#master` (run
  recorded in the Test section). That first form was a mechanism choice inside scope item 1, now corrected.
- **The schema itself.** The pinned commit's `prisma/schema.prisma`, run through the export's own
  `prisma migrate diff --from-empty --to-schema-datamodel <file> --script`, gives the same SQL as the `schema-749606d.sql` the
  fix-personal-message-access runners loaded. Comparing the two with trailing whitespace stripped prints `SAME`, both in a probe at
  website HEAD and in the demonstration's own `schema.sql` at d597734 and 787bec5. Prisma's schema engine comes from this box's cache
  (`~/.cache/prisma`), because `--ignore-scripts` downloads nothing. This is a stated limit.
- **The port.** Publishing `-p 127.0.0.1::5432` lets the docker daemon pick a free loopback port, and `docker port <id> 5432/tcp` reads
  it back. The tool uses no free-port helper, so the EADDRINUSE race the rulings name as a hazard has nowhere to happen.
- **Removal by id.** `docker run --cidfile` writes the id when the container is created, before `docker run` returns. Cleanup therefore
  has an id even if `docker run`'s own output is unusable (case "stops with exit 3 when docker run prints no container id, and still
  removes the container by the id in its cidfile"). Removal is `docker rm -fv <id>`, and a failing `docker inspect <id>` confirms it.
  `run.json` records `{id, rmExit, gone}`, and a container still present is reported on stderr.
- **Signals.** Every child runs through async `spawn`, never `spawnSync`, so the SIGINT, SIGTERM and SIGHUP handlers run at once.
  vitest runs detached in its own process group, and the handler kills that group before removing the container.
- **Paths resolve against the caller.** Children such as prisma and vitest run with the export as their working directory. So `--out`,
  `--work` and a `--pnpm` path are resolved at parse time. My first form passed a relative `--out` through unchanged, and the real run
  failed with `No such file or directory` from prisma. A debug run in a scratch export (`DEBUG='prisma*'`) succeeded with absolute
  paths, which isolated the path as the cause.
- **A psql failure reads as empty** (a hazard the rulings name). The sequence read-back checks the exit code, then compares against the
  exact string `900000000000001|f`. An empty read stops the run.
- **`.env.local` and Pusher.** `git archive` carries tracked files only, so the shared tree's untracked `.env.local` never reaches the
  export. vitest's environment is built from a short allowlist, not inherited, so no Pusher key or other caller value reaches it except
  through an explicit `--env`. The tool opens no file in the website tree; it reads that tree only through `git rev-parse` and
  `git archive`.
- **The `getPostgres` cache** (a hazard the rulings name). This sits in the caller's test, not in the staging. The tool sets one
  `DATABASE_URL`; whether a test also builds its own Pool is the test's choice, and the usage text says so.

What the tool acquires, and how each acquisition is released on every exit:

| Acquired | Exit | Disposition | Shown red with the release removed |
|---|---|---|---|
| container (id from `--cidfile`) | vitest passes / fails | `finish` → `rm -fv <id>` | `no-removal-on-success`, `remove-by-name` |
| container | a staging step fails (schema, sequence read, docker port, bad run output) | `Stop` → `finish` | `error-path-skips-cleanup`, `schema-failure-ignored`; the cidfile case |
| container | loopback refusal | `Stop(2)` → `finish` | `no-loopback-check`, `error-path-skips-cleanup` |
| container | SIGINT / SIGTERM / SIGHUP | handler → `finish` | `signal-skips-cleanup` (the case drives all three signals) |
| container | `--timeout` | group killed, `finish(124)` | `no-timeout` (probe) |
| container | SIGKILL to the tool | not caught: the container stays, labelled `hooks.pg-test-driver=1`; stated in the usage limits | none (cannot be caught) |
| vitest process group | signal | `killGroup(SIGKILL)` in `finish` | `signal-leaves-vitest` |
| work folder (export) | every `finish` | `fs.rmSync` | the export case asserts the export is gone after the run |

Between reading the container id and the removal it guards, the only `await` is the readiness loop. Removal reads `state.containerId`,
or the cidfile when that is unset, so a signal at any `await` from `docker run` onward still finds the id.

## Change

Files, all on the record's `master`:
- `tools/pg-test-driver.js` (new, 328 lines, `grep -c ''`): the tool. Its `USAGE` constant is the usage header (item 4). It is a
  string, not a comment, because the comment gate admits no prose comment. It is printed by `--help` and on a usage error. The file's
  first constant marks it `pending review at the Handoff-At of implementation/pg-test-driver-implementation.md`.
- `tools/pgTestDriver.test.js` (new, 469 lines): 19 standing cases. They run against fake docker, pnpm, prisma and vitest executables.
  The tool's own `--docker` and `--pnpm` flags point it at the fakes (the same seam `tools/website-dependency-audit.js` has with
  `--pnpm`), and the fake pnpm installs the fake prisma and vitest. One further case is opt-in under `PGTD_REAL_DOCKER=1` and runs
  against the real daemon.
- `verification/pg-test-driver/fixer/`: the red and green runs, controls, probe, store fill and demonstration.

Behaviours, each pinned by a case that has been seen red (see the Test section):
- **Exit codes:** vitest's own on a completed run; 2 on a usage error or a refusal, with the usage text and no docker call; 3 on a
  staging failure; 124 on timeout; 128 + n on signal n.
- **The container:** `postgres:16`, published on `127.0.0.1::5432`, named `pgtd-<sha7>-<pid>`, labelled `hooks.pg-test-driver=1`. It
  is removed by id on success, failure, refusal, signal and timeout, and the removal is recorded in `run.json`.
- **The schema:** the project-utils commit the lockfile resolves (exactly one, otherwise exit 3), or the `--schema-sql` file. Then
  `ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001`, with the read-back checked.
- **The export:** made with `git archive`, then `pnpm install --frozen-lockfile --offline --ignore-scripts` inside it. Each test file
  is copied in. A destination the commit already tracks, or one outside the export, is refused, as is a test file that does not exist
  and a commit that does not exist.
- **The vitest run:** `vitest run --project node --maxWorkers=<nproc−4, at least 1>`, with `DATABASE_URL` pointing at the staged
  database, under a built environment rather than an inherited one.
- **The loopback rule:** a `DATABASE_URL` host that is not loopback, `0.0.0.0` included, is refused.
- **Relative paths:** `--out`, `--work` and a `--pnpm` path resolve against the caller's directory.

Relied on, not changed: the workspace `CLAUDE.md` install form and sequence floor, and `git archive` excluding untracked files.

Claims withdrawn during the run:
- A random suffix on the container name (`b006456a`) had no case that failed without it, because two runs already differ by pid. It
  was removed in `1b57767d`, together with its usage text.
- Resolving a relative `--docker` path had no case, and is not needed, because docker never runs with the export as its working
  directory. It was reverted before `45076813`.

## Test

**Red first.** I wrote `tools/pgTestDriver.test.js` before the tool and ran it against a stub `tools/pg-test-driver.js` that printed
`stub` and exited 0. `node --test tools/pgTestDriver.test.js` gave `ℹ tests 13 · pass 0 · fail 13`, exit 1 (`red-stub.txt`). Cases
added later were each seen red when they were added:
- **Lockfile pin:** after the fake website's `package.json` was changed to carry `#master`, 11 of 13 failed against `1b57767d`
  (`red-lockfile-pin.txt`).
- **Relative `--out`:** failed against `eeb4037f` with the same prisma error as the real run (`red-relative-out.txt`).
- **Relative `--work` / `--pnpm`:** failed against the tool before the fix (`red-relative-work.txt`).
- **Cases added after a sweep:** these were shown red by the mutants they were written to kill, as listed below.

**Green.** Every capture is in `verification/pg-test-driver/fixer/`:
- `green-1.txt`: 12 of 13. The one failure was a test defect: the case called `realpathSync` on the export after the tool had removed
  it. It now compares paths as strings and asserts the export is gone.
- `green-2.txt` and `green-4.txt`: 13 of 13.
- `green-5-lockfile-pin.txt`: 14 of 14.
- `green-6-relative-out.txt`, `green-7-relative-paths.txt`, `green-8.txt`: 15 of 15.
- `green-9-closing.txt`, `green-10.txt`: 18 of 18.
- `green-11.txt`: 19 of 19 at `645ad192`.
- `green-12-with-real.txt` (with `PGTD_REAL_DOCKER=1`): 20 of 20, exit 0, at `645ad192`. Afterwards, no container labelled
  `hooks.pg-test-driver=1` remained (`docker ps -a --filter … -q | wc -l` gave 0), and no `/tmp/pgtd-*` folder remained. In an earlier
  real-Docker run the scratch folders of the opt-in case had leaked, because the cleanup hook sat inside the other `describe` block. The
  hook now sits at file level.

**Hand negative controls.** Each control is a hand-made mutant run by `mutation-run.py` in its own export:
- **At `1b57767d`** (`controls-suite.json` → `controls/suite-table.json`): 24 of 24 KILLED. Each kill came from the case written for
  that behaviour; the titles are in the table.
- **At `545d98d3` and `645ad192`** (`controls-suite-45076813.json`, the 24 plus 6 → `controls/suite-table-545d98d3.json`,
  `controls/suite-table-645ad192.json`): 29 of 30 KILLED at each. The six added at `45076813` are `lock-accepts-two-commits`,
  `lock-accepts-none`, `pin-from-package-json`, `out-not-resolved`, `work-not-resolved` and `pnpm-not-resolved`.
  - `lock-accepts-none` SURVIVED. Under it, a lockfile with no project-utils commit gives `undefined`, and the run then stops at
    `git show undefined:prisma/schema.prisma` with the same exit 3, before prisma and before vitest. The case "stops before the schema
    when the lockfile resolves project-utils to no commit or to two" drives exactly that input, at both SHAs, and its outcome does not
    move. Disposition: **equivalent** at the tool's boundary, on that run.
- **Timeout** (`controls-timeout.json`, `no-timeout` against `timeout-probe.js` → `controls/timeout-table.json`): KILLED. At the tool
  itself the probe gave exit 124 after 2257 ms, the vitest group gone, and one `rm -fv <id>` (`timeout-probe-tool.json`). The timeout
  is time-based, so it stays a recorded probe and never enters the standing suite.
- **Real Docker** (`controls-real-docker.json`: `real-no-sequence-move`, `real-no-publish`, with `PGTD_REAL_DOCKER=1` →
  `controls/real-docker-table.json`): 2 of 2 KILLED. The control ran the real case (`ℹ tests 1 · pass 1`, 2.7 s).

**Generated-mutant sweep** (fixer definition, workflow step 7). Steering released it after consulting `parallelizer`, which advised 6
local round-robin shards (relayed, not a ruling). I used that form: one systemd scope (RuntimeMaxSec 2700, MemoryMax 6G, TasksMax 1000)
and 6 `mutation-run.py` processes, each with its own `--work` and `--out`. I checked that each shard's control passed before merging by
mutant id.
1. **At `45076813`** (`mutants-gen-45076813.json`, range `caf0f501..45076813`): 196 mutants. 166 were in the tool and 30 in
   `verification/pg-test-driver/fixer/timeout-probe.js`, which the range picked up from `0901df79`. 91 KILLED. All 30 probe mutants
   SURVIVED, because the standing suite never runs that instrument: they are out of the sweep's object, and the second sweep generated
   over the tool alone. Of the tool's 75 survivors, the claimed-but-unasserted ones were closed by new cases at `545d98d3`: usage refusals
   (exit 2, usage text, no docker call), the not-a-commit, missing-test and outside-export refusals, the staging stops asserted as exit 3,
   the docker run whose output is not an id (which also exercises the cidfile fallback), `run.json`'s removal record and empty stderr,
   the name `pgtd-<sha7>-<pid>`, and SIGINT and SIGHUP beside SIGTERM.
2. **At `545d98d3`** (`mutants-gen-545d98d3.json`, `--files tools/pg-test-driver.js`): 166 mutants, 129 KILLED
   (`sweep-545d98d3-merged.json`); every shard's control passed with `tests_run` 18. Three survivors were defects in my own cases, fixed
   at `645ad192`:
   - Line 95: the usage case appended `--docker` after each argument list, so a bare trailing `--test` took it as its value.
   - Line 107: no case passed a valid `--timeout`.
   - Line 197: no case had a container survive `rm`.
3. **At `645ad192`**, the 37 survivors re-run (`survivors-545d98d3.json` → `controls/survivors-table-645ad192.json`, control
   `tests_run` 19): 4 KILLED (lines 95 ×2, 107, 197). The tool is unchanged since `45076813` (`git diff --quiet 45076813 HEAD --
   tools/pg-test-driver.js`), and the suite only gained assertions, so the 129 earlier kills stand. **Final: 133 of 166 KILLED by the
   standing suite; 33 survive.** The 9 timeout-path mutants were also run against the probe at `545d98d3`
   (`controls-timeout-path-545d98d3.json` → `controls/timeout-path-table-545d98d3.json`), which killed 3 of the 33 (lines 166, 168
   and 309).

How each of the 33 survivors is dispositioned (line: what the mutant changes). This decides nothing that QA's sweep decides:
- **Time-based, covered by the probe outside the suite:** 166 (no timer), 168 (`timedOut` false), 309 (124 → 125). The probe killed
  all three.
- **Time-based residue, not asserted anywhere:**
  - 75: the default timeout, 240 → 241.
  - 170: the SIGKILL escalation 10 s after SIGTERM.
  - 306: `timeout * 1000` → `1001`.
  - 275–280 (11 mutants): the readiness loop, its 1 s wait and the not-ready stop with exit 3.

  A case for any of these needs real waits, which a standing case may not have. The readiness loop's correctness rests on the
  real-Docker case, which succeeds only after `pg_isready` passes.
- **Residue that can't occur on this box:** 136, the worker-cap floor `max(1, …)` → `max(2, …)`. It matters only at 5 or fewer cores;
  this box has 18.
- **Equivalent at the boundary, on runs that drive the input:**
  - 192 (`&&` → `||`): with the id already set, the fallback rereads the cidfile and gets the same id. The removal cases drive the
    id-set path and the cidfile case drives the unset path, and none moves.
  - 176 (timer not cleared) and 177 (`state.child` not cleared): after vitest exits, a stale timer or child can only signal an exited
    group before `process.exit`. Every non-timeout case drives that path, and none moves.
  - 205 (`force: false` on removing the work folder): the folder always exists at that point. Every case drives it, and none moves.
- **Residue, message and value only:**
  - 163: the child's stderr no longer collected, so the tail is missing from failure messages.
  - 179 (three mutants): the exit code reported for a child killed by a signal. The tool's own exit on signal comes from the handler,
    which is asserted.
  - 267: the password's byte length.
  - 313: the exit code for a non-`Stop` error. **Corrected in Round 1:** "no reachable path raises one in the fake world" was false. The
    reviewer's probes reached it with an absent `--schema-sql` and with `--sha feat/slash` (CR-3). It was an argument without a run.
    Those inputs are now refused or resolved before staging, and a case reaches line 313 (see "Code review Round 1").
- **Residue, an input that does not occur:**
  - 238 and 239 (four mutants): a `--test` spec beginning with `:`.
  - 116: `--timeout` exactly 1 counted as refused (`<= 0` → `<= 1`).

Disclosed during the run: the signal-path mutants left their hanging fake vitest alive outside the run's process group (mutation-run's
stated limit E-4). Each was read with `ps -eo pid,ppid,lstart,args` and killed with `kill -9`, after which `ps -p` listed none.
- Hand controls at `1b57767d`: pids 4003808 and 4007318.
- First sweep: pids 852501, 860238, 924334, 954570 and 1004122.
- Second sweep: pids 1392443, 1399741, 1493909, 1519602 and 1604750.
- Re-run at `645ad192`: none.

## Verification

- **Existing tests:** the record has no other suite over these paths. At chain start, `git grep -l -e pg-test-driver -e pgTestDriver`
  found only steering's files (per the rulings). The tool's own suite is covered in the Test section.
- **Build:** none; this is plain Node. `node --test` loading both files serves as the load check.
- **Lint and conventions:**
  - `convention-check.js … --since=caf0f501` exited 0, but it SKIPs both files ("under a record repository — exempt from every
    check"), so its checks are **unchecked** here (`convention-check-1.txt`).
  - In its place, `comment-gate.js --files … --tests --gate` was clean, exit 0, at each commit (`comment-gate-1.txt` through
    `comment-gate-4.txt`).
  - The record has no eslint config, so lint is **unchecked**.
- **Containers and processes this work started:** every fake-world and real-Docker run removed its container; the count was 0 after
  each. The leaked fakes are disclosed above. Every export was removed by its literal path.
- **A stop and a re-issue, disclosed:** Claude Code's destructive-command check (answered by `removal-check-gate-hook`) refused a
  demonstration command whose `rm -rf` target was written `"$PWD/$D/demo-${s:?}"`. I sent it again with the two `demo-*` folders
  named by their full literal paths, the form the hook's message names. It is a form gate; the removal and its targets did not change.

### The demonstration (scope item 3)

**First attempts, blocked.** At `1b57767d` the tool stopped at the install, exit 3, at d597734 (`ownership.pg.test.ts`), at b663b35
(`getone.pg.test.ts`) and at 787bec5, each with `ERR_PNPM_NO_OFFLINE_TARBALL … @prisma/engines/-/engines-5.3.1.tgz`. I sent
`BLOCKED:` (msg c50ad92b), and the owner ruled at 19:51Z.

**Store fill, under that ruling.** I ran one `pnpm install --frozen-lockfile --ignore-scripts`, online, in a throwaway `git archive`
export of d597734, under a capped scope. It exited 0 with `resolved 1490, reused 1484, downloaded 4`. The website tree was untouched
(`git -C website diff --quiet`), and the export was then removed (`store-fill/online-install-d597734.{log,exit}`). The other 2 of the 6
unreused packages were not downloaded tarballs; the log does not say what they were.

**Two tool defects surfaced and fixed** (see the Diagnosis):
- The `#master` pin in `package.json`: fixed in `eeb4037f`.
- A relative `--out` in prisma's working directory: fixed in `45076813`.

**Result**, offline, through the tool at `45076813`, which is unchanged since (`demo-d597734/`, `demo-787bec5/`):

| Commit | Through the tool | The runner's own record (`fix-personal-message-access/pg/out-round2/`) |
|---|---|---|
| d597734 | exit 0; 17 tests, 17 passed, 0 failed | exit 0; 17, 17, 0 |
| 787bec5 | exit 1; 17 tests, 7 passed, 10 failed | exit 1; 17, 7, 10 |

At both commits, each case's full name and status are byte-identical to the runner's JSON: `cmp` over the sorted
`status fullName` lists gave 17 lines identical. The loaded `schema.sql` equals `schema-749606d.sql`, and `run.json` shows
`projectUtils 749606d…` and `removed {gone: true}`. Afterwards there were 0 containers and 0 `/tmp/pgtd-*` folders. The tool therefore
replaces that runner's staging: the export, the schema, the sequence, the container and its removal.

## Code review Round 1

`code-review/pg-test-driver-code-review.md`, Round 1, REJECTED at `645ad192` (record `6963bedd`). All three findings are accepted:
each was shown by a run, and I re-read the source and confirmed it.

**CR-1, a signal during `docker run` leaks the container; untracked children outlive the tool.** Fixed in `ab59a399`:
- `run` spawns every child detached, in its own process group, and registers it in `state.children` with a `closed` promise.
- `finish` first SIGKILLs every registered group except one tagged `docker run`. It then waits up to 60 s (`CHILD_GRACE_MS`) for every
  child to close, SIGKILLs whatever is left, and only then reads the id.
- A `docker run` in flight therefore finishes writing its cidfile before the cidfile is read.
- A `docker run` that was started but left no id is reported on stderr (with the label and name to search by) and in `run.json`
  (`removed: {id: null, dockerRunStarted: true}`). The container is not removed blind by name.

Updates to the release table in the Diagnosis:
- Every child is now a tracked acquisition, released by its group kill in `finish`. Shown red with the release removed by
  `signal-leaves-vitest` (re-targeted), `no-wait-for-children`, `docker-run-killed-at-signal` and `docker-run-untagged`.
- The post-grace kill (`children-never-killed`) survives. Only a `docker run` still running after the full 60 s reaches it, so a case
  would need a 60 s wait: **time-based residue**, like the readiness loop.

**CR-2, `--env DATABASE_URL=…` defeats the loopback refusal.** Fixed in `ab59a399`:
- `parseArgs` refuses, with exit 2 and the usage text, any `--env` named `DATABASE_URL`, `NODE_ENV` or `SKIP_ENV_VALIDATION`
  (`TOOL_ENV`).
- `assertLoopback` now runs on `env.DATABASE_URL` after the environment is built and immediately before vitest is spawned.
- The usage text names the refused keys.

**CR-3, caller input checked late or not at all.** Fixed in `ab59a399`, extended in `6fa2451b`:
- `--schema-sql` and each `--test` source are resolved and checked for existence at parse time.
- A destination that is absolute or leaves the export is refused at parse time. The absolute form was added in `6fa2451b`, after
  survivors 138 ×2 showed no case drove it.
- `sha7` is taken from the resolved commit, so `--sha feat/slash` runs and names the container `pgtd-<hex7>-<pid>`.
- A tracked destination can only be checked once the export exists, and is still refused then.
- `finish` guards its own writes, so an unexpected error exits 3 with its message instead of crashing on the `run.json` write.

**Red first.** These changes were made to `tools/pgTestDriver.test.js` before the tool changed:
- Seven new cases.
- The missing-test refusal tightened to assert no pnpm call.

Against the tool at `645ad192`, `ℹ tests 26 · pass 18 · fail 8`, exit 1 (`verification/pg-test-driver/fixer/round1/red-645ad192.txt`). The
eight failing cases:
- **In-flight `docker run`:** waits and removes the container by the id it then writes. It failed with `actual []`, zero `rm` calls,
  as the review's falsity signature predicts. The fake holds the cidfile open by fd and waits on a go-file; there is no fixed wait.
- **In-flight `docker run` that left no id:** reported on stderr and in `run.json`.
- **No child left alive after a signal:** extended in `6fa2451b` to the child's own child, after survivor 178 (`detached: false`).
- **`--env` naming one of the tool's three keys:** refused.
- **Absent `--schema-sql`:** refused with no pnpm call.
- **`--sha` naming a branch with a slash:** runs, and the container is named from the resolved commit.
- **Unexpected error:** a prisma that makes `--out` read-only exits 3, with `EACCES` on stderr. This reaches line 313.
- **Missing `--test` file:** refused with no pnpm call.

**Green.**
- `round1/green-1.txt`: 26/26 at `ab59a399`.
- `round1/green-2-with-real.txt`: 27/27 with `PGTD_REAL_DOCKER=1`.
- `round1/green-3.txt`: 26/26 at `6fa2451b`.
- After every run, 0 containers labelled `hooks.pg-test-driver=1` and no `/tmp/pgtd-*` folder remained.

**The reviewer's probes, re-run against the fixed tool** (`verification/pg-test-driver/code-review/*.js`, unedited; outputs in
`round1/`):

| Probe | At `645ad192` | At `ab59a399` | Output |
|---|---|---|---|
| `probe-real-signal.js`, real daemon, delays 0–150 ms | container left at 3 of 13 delays | left at 0 of 13; every exit 143 | `real-signal-sweep.txt`, `real-signal-<ms>.json` |
| `probe-orphan.js` | pnpm alive after the tool exited | `pnpmAliveAfterToolExit: false` | `orphan.json` |
| `probe.js` (a) `--env DATABASE_URL=…` | exit 0 | exit 2, vitest never ran | `probe.json` |
| `probe.js` (b) absent `--schema-sql` | exit 3 | exit 2, naming the path | `probe.json` |

**Controls.**
- **Hand controls at `ab59a399`** (`round1/controls-ab59a399.json`, 41: the earlier 30 with `signal-leaves-vitest` and
  `no-loopback-check` re-targeted at their moved lines, plus 11 new ones): 39 of 41 KILLED, the control running 26 tests
  (`round1/controls-table-ab59a399.json`).
  - `lock-accepts-none` survives as before: equivalent, on the run recorded earlier.
  - `children-never-killed` survives: time-based residue, above.
- **Generated mutants on the changed lines** (`mutant-gen.js --range 645ad192..ab59a399`, filtered to `tools/pg-test-driver.js`, which
  drops the reviewer's three probe scripts the range picked up): 45. At `ab59a399`, 33 KILLED (`round1/generated-table-ab59a399.json`).
  The 12 survivors were re-run at `6fa2451b` (`round1/survivors-table-6fa2451b.json`): 138 ×2 and 178 KILLED. **Final: 36 of 45
  KILLED.**

| Line | Mutant | Disposition |
|---|---|---|
| 91 | `CHILD_GRACE_MS` 60000 → 60001 | Time-based residue |
| 136, 137 (×4) | `at < 0` → `<= 0` / `< 1` in `testSpec` | Residue: a `--test` spec beginning with `:`; the same forms as the earlier 238/239 |
| 231 (×2) | the grace wait awaits only the first or last child | Equivalent: `stage` awaits every `run` before starting the next, so at most one child is in flight when `finish` runs. The in-flight cases drive a single child each (`docker run`, pnpm, vitest), and none moves. |
| 236 | `rmSync` `force: false` | Equivalent, as before: the folder always exists at that point |
| 335 | `timeout * 1000` → `1001` | Time-based residue, as before (306) |

- **Sweep form:** each run was one sequential `mutation-run.py` process in a capped scope (RuntimeMaxSec 3500 / 900, MemoryMax 4G,
  TasksMax 1000). No split, so no fan-out message was owed.
- **Leftover processes:** none from any Round 1 run. The signal mutants no longer leak, because every child is now in a group the tool
  kills. Checked with `ps -eo pid,ppid,lstart,args` after each run.

**Comment gate:** clean for both files at `ab59a399` and `6fa2451b` (`round1/comment-gate.txt`).

## QA Phase 2 findings — QAF-1 and QAF-2

QA Phase 2 found both LOW at `6fa2451b` (`qa/pg-test-driver-qa.md`, record `793b73c2`). Steering ruled both fixed in the chain
(`steering/pg-test-driver-rulings.md`, block 2026-11-29T22:37:02Z, `ecd90995`). Evidence is under `verification/pg-test-driver/fixer/round2/`.

**Diagnosis** (instrument: a read of the code path at `6fa2451b`, then the red run below):
- **QAF-1:** the usage's Limits bullet for SIGKILL named only the container. Since `ab59a399` each child runs in its own process group
  (`detached` spawn). So a SIGKILL to the tool leaves the child in flight running, unbounded by `--timeout`. QA showed this by a run
  (`verification/pg-test-driver/qa/sigkill-probe.txt` in QA's record). The code is unchanged; only the text was wrong.
- **QAF-2:** the signal handler sets `record.signal` and calls `finish`, which writes nothing to stderr. `finish` kills the in-flight
  child, so that child's `step` rejects with `Stop(3, '<step> failed (exit 137)')`. The `stage()` rejection handler then writes that
  message to stderr. The red run shows stderr `pnpm install failed (exit 137)\n` beside exit 143.

**Change** (4 production lines added, 2 removed):
- `tools/pg-test-driver.js`:
  - The SIGKILL bullet now names the child in flight (vitest, pnpm install, prisma or docker run), its own process group, that
    `--timeout` no longer bounds it, that it stays in a systemd-run scope, and the container as before. Both are the caller's to clear.
  - The signal handler writes `stopped by <SIGNAL> (exit <128+n>)` to stderr.
  - The `stage()` rejection handler writes its message to stderr only when no signal has been received.
- **Preserved:** `record.error` still carries the stopped step's message in `run.json`, beside `record.signal`. This is the data, not
  the operator's message, and QAF-2's property is about stderr. The exit code and every removal path are unchanged. A failure with no
  signal still writes its message: the case "removes the container by its id when the schema fails to apply" still asserts
  `/schema apply failed/`.
- **Not changed:** a signal that arrives during a `finish` already under way still sets `record.signal` and now also writes the line.
  The exit code stays the one `finish` was given, as before.
- `tools/pgTestDriver.test.js`:
  - A new case: "names the signal on stderr, not the staging step the signal stopped". It sends SIGTERM during a hanging pnpm install
    and asserts exit 143, `/SIGTERM/` and no `/pnpm install failed/`.
  - The usage case now splits out the SIGKILL bullet of `--help` and asserts `/child[^.]*keeps running/`, `/--timeout/` and
    `/container/`.

**Test:**
- **Red, before the change:** HEAD `ecd90995` (`red-head.txt`, tool as at `6fa2451b`), `node --test tools/pgTestDriver.test.js`: 25/27,
  exit 1 (`red-1.txt`). Both new assertions failed: `/SIGTERM/` and `/child/`.
- **Red of the final test file:** the file at `a8cb884d` against `6fa2451b`'s tool, in an export: 25/27, exit 1, the same two cases
  (`red-2-tool-6fa2451b.txt`).
- **Green:** 27/27, exit 0, at `a5b63baa` (`green-1.txt`) and `a8cb884d` (`green-3.txt`). With `PGTD_REAL_DOCKER=1` at `a5b63baa`'s
  tree: 28/28, exit 0, with 0 containers labelled `hooks.pg-test-driver=1` afterwards (`green-2-with-real.txt`).
- **Negative controls:** each removes one added behaviour, in a `git archive` export, under `timeout --kill-after=10 300`. None was
  killed by the timeout.

  | Control | Removes | At `a5b63baa` | At `a8cb884d` |
  |---|---|---|---|
  | C1 | the `stopped by` stderr line | red (new case) | red |
  | C2 | the `!record.signal` guard | red (new case) | red |
  | C3 | the clause saying the child keeps running | **survived** | red (usage case) |
  | C4 | `--timeout` from the bullet | red (usage case) | red |
  | C5 | the container sentence | red (usage case) | red |

  C3 survived at `a5b63baa` because `/child/` still matched "the child's process group to kill". `a8cb884d` tightened the assertion to
  `/child[^.]*keeps running/`, and C3 is then red. The output files are `controls/` and `controls-a8cb884d/`, each with a JSON summary.
- **Generated mutants:** not owed, because the fix adds fewer than 20 production lines.

**Verification:** the comment gate (`comment-gate.js <root> --files <f> --tests --gate`) is clean for both files, exit 0
(`comment-gate.txt`). `convention-check.js --since=6fa2451b` exits 0 with no FAIL or CANDIDATE lines. It SKIPs both tool files as under a
record repository, so they are unchecked by that tool (`convention-check.txt`). No package-manager operation ran.

**Disclosure:** `a5b63baa`'s message says "Red 25/27 against 793b73c2's tool". The red HEAD was in fact `ecd90995`, whose tool is
`6fa2451b`'s (`red-head.txt`). The tool file is identical across all three, but the SHA in the message is wrong. It was not amended,
since history is not rewritten here.

## Handoff

- **Handoff SHA:** `a8cb884d` (tool last changed in `a5b63baa`, the test file in `a8cb884d`). At `a8cb884d` the tool is 361 lines and
  the test file 612 (`grep -c ''`). Earlier handoffs: `6fa2451b` (Round 1 sub-entry, APPROVED_WITH_COMMENTS) and `645ad192`.
- **Reviewer:** `code-reviewer-pg-test-driver`, live, which reviews the delta `6fa2451b..a8cb884d`. It is handed this by SendMessage.
- **After review:** QA's re-read is its Phase 3 at the tip steering pushes (ruling 2026-11-29T22:37:02Z). No fresh Phase 2 is owed for
  this delta, which adds 4 production lines.
- **Merge:** none, since the work is on the record's `master`. The push is steering's and deploys nothing.
- **Review marker:** the tool keeps its `pending review` marker. The post-PASS marker commit stays owed after QA's re-read (the brief).

## Resumption State

Written 2026-11-29T22:44Z at the handoff seam of the QAF-1/QAF-2 round. The document is committed and current.

- **Done:** QAF-1 and QAF-2 fixed at `a8cb884d` (tool `a5b63baa`). Handed to `code-reviewer-pg-test-driver` on the delta.
- **Review:** Round 1 sub-entry 2 APPROVED_WITH_COMMENTS at `a8cb884d` (record `826d2a1d`); nothing owed to the reviewer.
- **Marker:** set to `reviewed` at `a84f062e` (suite 27/27, comment gate clean: `round2/green-4-marker.txt` and `round2/comment-gate-marker.txt`). Steering's corrected order puts it before QA Phase 3, which must be at the exact tip steering pushes.
- **Next, owed by this stage:** nothing. A QA Phase 3 finding would reopen this stage.
- **Branch and HEAD:** the record's `master`.
- **Uncommitted or mutated:** none of this stage's paths. Every control ran in an export.
- **Wakes:** the cache-warm wake is armed (one-shot, re-armed on each fire).

## Changelog

| Date | Who | What |
|---|---|---|
| 2026-11-29T18:33 | fixer-pg-test-driver | Created. Tool and suite at `1b57767d` (first commit `b006456a`): red 13/13, then green 13/13, then 14/14 with real Docker; 27 negative controls killed. Demonstration blocked on the offline store; generated-mutant sweep awaiting steering's fan-out reply. |
| 2026-11-29T21:01 | fixer-pg-test-driver | Store filled under his 19:51Z selection. The lockfile pin (`eeb4037f`) and relative paths (`45076813`) fixed, each seen red first. Demonstration green and identical to the runner's record at d597734 and 787bec5. Two sharded generated sweeps and a survivor re-run: 133 of 166 killed; the 33 survivors dispositioned. Cases closing survivors added at `545d98d3` and `645ad192`. Handed off at `645ad192`; Status Blocked → Active. |
| 2026-11-29T22:22 | fixer-pg-test-driver | Code review Round 1 REJECTED at `645ad192`. CR-1, CR-2 and CR-3 fixed in `ab59a399` and `6fa2451b`: 8 cases red against `645ad192`, then 26/26 and 27/27 with real Docker; the reviewer's real-daemon probe leaves 0 of 13; hand controls 39/41; changed-line mutants 36/45, the survivors dispositioned. Survivor 313's earlier disposition corrected. Handed back at `6fa2451b`. |
| 2026-11-29T22:30 | fixer-pg-test-driver | Code review Round 1 sub-entry 1 APPROVED_WITH_COMMENTS at `6fa2451b` (record `75ee353e`); the 231 ×2 equivalence accepted; INFO-3 and INFO-4 routed by the reviewer to steering; nothing owed here. QA Phase 2 next. |
| 2026-11-29T22:44 | fixer-pg-test-driver | QA Phase 2 QAF-1 and QAF-2 (LOW, `793b73c2`) fixed under steering's 22:37:02Z ruling. Commits: `a5b63baa` (usage text and signal message), `a8cb884d` (assertion tightened). Red 25/27, then green 27/27, and 28/28 with real Docker. Negative controls 5/5 killed at `a8cb884d`; C3 survived at `a5b63baa` and was closed. Handed to code review at `a8cb884d`. |
| 2026-11-29T22:50 | fixer-pg-test-driver | Code review Round 1 sub-entry 2 APPROVED_WITH_COMMENTS at `a8cb884d` (record `826d2a1d`). The reviewer's run: 27/27, and 25/27 against `6fa2451b`'s tool. Nothing owed to the reviewer. Next: steering's push, QA's Phase 3 re-read, then the marker commit. |
| 2026-11-29T22:55 | fixer-pg-test-driver | Post-review marker commit `a84f062e` (`const REVIEW = 'reviewed';`), made before QA Phase 3 on steering's corrected order (message of 22:5xZ, correcting the 22:37:02Z route's wording). Suite 27/27, comment gate clean. Phase 3 start sent to `qa-pg-test-driver` at `a84f062e`. |
