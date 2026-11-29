---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Status: Blocked
Status-Detail: "Blocked on scope item 3's demonstration: the offline install fails at every served runner's own commit on this box (@prisma/engines 5.3.1 missing from the pnpm store). BLOCKED sent to steering-hooks-cleanup, msg c50ad92b. Tool and suite built and committed at 1b57767d; the generated-mutant sweep waits on steering's fan-out reply (msg 23d4ad74)."
Handoff-At: 1b57767d7d1c82691a963233c08ee40905147689 — repos=agent-output; provisional, the handoff waits on the block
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
`tools/uatLocalStack.test.js` are not edited. The brief (`steering/pg-test-driver-brief-fixer.md`) negates the fix branch (this chain builds
on the record's `master` over its paths) and the red test for a defect (there is none: each behaviour lands seen to fail first).

## Entry Conditions

| # | Condition | Where |
|---|---|---|
| 1 | Scoping determination naming this agent | `steering/pg-test-driver-rulings.md`, block 2026-11-29T18:12:29Z, relayed by `steering/pg-test-driver-brief-fixer.md` and `-brief-common.md` |
| 2 | Bounded scope statement | Same block, "Bounded scope statement", "Exclusions", "The chain's paths" (quoted above) |
| 3 | Fix branch | Negated by the brief: record `master`, no branch created or switched. Base `caf0f501` (`verification/pg-test-driver/fixer/base-sha.txt`) |
| 4 | Record on the mechanism | `architecture/` names no test-database tooling (`verification/pg-test-driver/scoping/record-read.md` item 2, the brief's "Architecture citations: none"). Read at the file: `verification/fix-personal-message-access/pg/run-pg.sh` (the starting point), `verification/fix-get-one-absent-not-found/code-review/run-probe.sh`, the scoping's `site-sweep.md` §2b, `refutation.md`, `record-read.md`; Rec 7 of `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` line 182 via `record-read.md` §1 |

## Diagnosis

No defect: a new tool. What the tool's mechanism rests on, each read or run:

- **Schema the commit pins.** Website pins project-utils by commit in `package.json` (`github:hooks-gg/project-utils#<40 hex>`, e.g.
  `40ba5d3…` at website HEAD, read with `grep -n project-utils website/package.json`). project-utils' `prisma/schema.prisma` at that commit,
  through the export's own `prisma migrate diff --from-empty --to-schema-datamodel <file> --script`, gives byte-for-byte (trailing spaces
  aside) the `schema-749606d.sql` the fix-personal-message-access runners loaded: `diff` over both with trailing whitespace stripped,
  printed `SAME`. Probe run in a scratch export of website HEAD, offline install exit 0, diff exit 0. Prisma's schema engine came from this
  box's cache (`~/.cache/prisma`), since `--ignore-scripts` downloads nothing — a stated limit.
- **Port.** Publishing `-p 127.0.0.1::5432` lets the docker daemon pick a free loopback port; the tool reads it back with
  `docker port <id> 5432/tcp`. No free-port helper is used, so the EADDRINUSE race the rulings name as a hazard has no site here.
- **Removal by id.** `docker run --cidfile` writes the id when the container is created, before `docker run` returns, so the cleanup has an
  id even when a signal arrives between the two. Removal is `docker rm -fv <id>`, confirmed by a failing `docker inspect <id>`.
- **Signals.** Every child runs through async `spawn`, never `spawnSync`, so a SIGINT, SIGTERM or SIGHUP handler runs at once. vitest runs
  detached in its own process group, and the handler kills that group before removing the container.
- **psql reading empty on failure** (hazard from the rulings). The sequence read-back checks the exit code and then compares against the
  exact string `900000000000001|f`, so an empty read stops the run (case "runs no vitest when the message-id sequence does not read back").
- **`.env.local` and Pusher.** `git archive` carries tracked files only, so the shared tree's untracked `.env.local` never reaches the
  export. vitest's environment is built from a short allowlist, not inherited, so no Pusher key or other caller value reaches it except by
  an explicit `--env`. The tool never opens a file in the website tree. It reads the tree only through `git rev-parse` and `git archive`.
- **`getPostgres` cache** (hazard from the rulings). This is in the caller's test, not in the staging. The tool sets one `DATABASE_URL`.
  Whether a test also builds its own Pool is the test's choice, and the usage text says so.

Lifetimes this tool adds, with every exit between acquire and release:

| Acquired | Exit | Disposition | Case shown red with the release removed |
|---|---|---|---|
| container (id from `--cidfile`) | vitest passes / fails | `finish` → `rm -fv <id>` | `no-removal-on-success`; `remove-by-name` |
| container | a staging step fails (schema, sequence read, docker port) | `Stop` → `finish` | `error-path-skips-cleanup`, `schema-failure-ignored` |
| container | loopback refusal | `Stop(2)` → `finish` | `no-loopback-check`, `error-path-skips-cleanup` |
| container | SIGINT / SIGTERM / SIGHUP | handler → `finish` | `signal-skips-cleanup` |
| container | `--timeout` | group killed, `finish(124)` | `no-timeout` (probe) |
| container | SIGKILL to the tool | not caught: stays, labelled `hooks.pg-test-driver=1`; stated in the usage limits | none (cannot be caught) |
| vitest process group | signal | `killGroup(SIGKILL)` in `finish` | `signal-leaves-vitest` |
| work folder (export) | every `finish` | `fs.rmSync` | case "runs vitest in a git archive export …" asserts the export is gone after the run |

Before readiness there is one `await` between reading the container id and the removal it guards: the readiness loop. Removal reads
`state.containerId`, else the cidfile, so a signal during any `await` from `docker run` onward finds the id.

## Change

Files (record `master`):
- `tools/pg-test-driver.js` (new, 326 lines, `grep -c ''`): the tool. Its `USAGE` constant is the usage header (item 4). It is a string, since the
  comment gate admits no prose comment. It is printed by `--help` and on a usage error. Its first constant marks it
  `pending review at the Handoff-At of implementation/pg-test-driver-implementation.md`.
- `tools/pgTestDriver.test.js` (new): 13 standing cases over fake docker, pnpm, prisma and vitest executables, passed by the tool's own
  `--docker` and `--pnpm` flags and installed by the fake pnpm, as `tools/website-dependency-audit.js` takes `--pnpm`. One opt-in case runs
  under `PGTD_REAL_DOCKER=1` against the real daemon.
- `verification/pg-test-driver/fixer/`: red and green runs, controls, probe and demonstration attempts.

Behaviours, each with the case that pins it (all seen red, Test below):
- Exits with vitest's exit code. Exits 2 on usage or refusal, 3 on a staging failure, 124 on timeout, 128+n on signal n.
- Publishes `postgres:16` on `127.0.0.1::5432`, named `pgtd-<sha7>-<pid>`, labelled `hooks.pg-test-driver=1`.
- Removes the container by id on success, on failure, on refusal, on signal and on timeout.
- Loads the pinned project-utils schema, or `--schema-sql`, then runs `ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001`
  and checks the read-back.
- Exports by `git archive` and installs with `pnpm install --frozen-lockfile --offline --ignore-scripts` in the export.
- Copies each test into the export and refuses a destination the commit tracks or one outside the export.
- Runs `vitest run --project node --maxWorkers=<nproc−4, ≥1>` with `DATABASE_URL` at the staged database, under a built environment.
- Refuses a non-loopback `DATABASE_URL` host, `0.0.0.0` included.

Relied on, not changed: the workspace `CLAUDE.md` install form and sequence floor; `git archive` excluding untracked files.

A claim withdrawn in the round: a random suffix on the container name (commit `b006456a`) had no case that failed without it, since two
runs already differ by pid. It was removed at `1b57767d`, and the usage text was changed to match.

## Test

**Red, first.** `tools/pgTestDriver.test.js` was written before the tool, then run against a stub `tools/pg-test-driver.js` that printed
`stub` and exited 0: `node --test tools/pgTestDriver.test.js` → `ℹ tests 13 · pass 0 · fail 13`, exit 1
(`verification/pg-test-driver/fixer/red-stub.txt`).

**Green.** At the tool: `green-1.txt` had 12/13. The failing case was a test defect: the case called `realpathSync` on the export after
the tool had removed it, so it was changed to compare paths as strings and assert that the export is gone. `green-2.txt` 13/13, exit 0.
After the name change (`1b57767d`), `green-4.txt` 13/13, exit 0. The full suite with `PGTD_REAL_DOCKER=1` gave `green-3-with-real.txt`
14/14, exit 0, with 0 containers labelled `hooks.pg-test-driver=1` left (`docker ps -a --filter … -q | wc -l`) and 0 `/tmp/pgtd-*`
folders. The opt-in case's scratch folders had first leaked, because the cleanup hook sat inside the other describe block. The hook was
moved to file level and the run repeated.

**Negative controls**, each a hand-made mutant run by `mutation-run.py` in its own export of `1b57767d` (mutants files beside the tables
in `verification/pg-test-driver/fixer/`):
- `controls-suite.json`, 24 mutants → `controls/suite-table.json`: 24 of 24 KILLED, control passed. Each kill's failing titles are the
  case meant for that behaviour. The kills by mutant:
  - Exit code: `exit-code-not-vitests`.
  - Loopback publish: `publish-all-interfaces`.
  - Per-run name: `name-not-per-run`.
  - Removal by id: `remove-by-name`, `no-removal-on-success`, `error-path-skips-cleanup`, `signal-skips-cleanup`.
  - vitest group stopped on signal: `signal-leaves-vitest`.
  - Schema failure stops the run: `schema-failure-ignored`.
  - Pinned schema: `schema-from-head`.
  - Sequence moved and checked: `no-sequence-move`, `sequence-read-unchecked`.
  - Caller SQL: `caller-sql-ignored`.
  - Export of the commit: `export-from-head`, `export-is-working-tree`.
  - Install form: `install-online`, `install-runs-scripts`.
  - Worker cap and project: `no-worker-cap`, `all-projects`.
  - `DATABASE_URL` passed: `no-database-url`.
  - Tracked destination refused: `tracked-dest-replaced`.
  - Loopback refusal: `no-loopback-check`, `any-address-is-loopback`.
  - Environment built, not inherited: `env-inherited`.
- `controls-timeout.json` (`no-timeout`, vitest's `timeoutMs` dropped) against `timeout-probe.js` → `controls/timeout-table.json` KILLED.
  At the tool itself the probe passed: exit 124 after 2257 ms, vitest group gone, one `rm -fv <id>` (`timeout-probe-tool.json`). The
  timeout is time-based, so it is a recorded probe, kept out of the standing suite.
- `controls-real-docker.json` (`real-no-sequence-move`, `real-no-publish`) with `PGTD_REAL_DOCKER=1` → `controls/real-docker-table.json`:
  2 of 2 KILLED. The control ran the real case (`ℹ tests 1 · pass 1`, 2.7 s).

Disclosed in the round: mutants `signal-skips-cleanup` and `signal-leaves-vitest` left their hanging fake vitest alive outside the run's
process group (mutation-run's stated limit E-4): pids 4003808 and 4007318, read with `ps -eo pid,ppid,lstart,args`. Both were killed
with `kill -9`, and `ps -p` then listed neither.

**Generated-mutant sweep** (fixer definition, workflow step 7): `mutant-gen.js --range caf0f501..1b57767d` gives 166 mutants
(`mutants-gen-1b57767d.json`). Not yet run: its size and plan were sent to steering for the fan-out reply (msg 23d4ad74).

## Verification

- **Existing tests:** the record has no other suite over these paths. `git grep -l -e pg-test-driver -e pgTestDriver` at chain start found
  only steering's files, per the rulings. The tool's own suite is above.
- **Build:** none (plain Node, no build). `node --test` loading both files is the load check.
- **Lint and conventions:** `convention-check.js … --since=caf0f501` exit 0, but it SKIPs both files ("under a record repository — exempt
  from every check"), so its checks are **unchecked** here (`convention-check-1.txt`). In its place, `comment-gate.js --files … --tests
  --gate` was clean, exit 0 (`comment-gate-1.txt`). The record has no eslint config, so lint is **unchecked**.
- **Containers and processes this work started:** every fake-world and real-Docker run removed its container (count 0 after each). The
  two leaked fakes are disclosed above.

### The demonstration (scope item 3) — not run, blocked

The tool was run, unchanged, at two runners' own commits. Both stopped at the install step, exit 3, before any container started:
- `ownership.pg.test.ts` at d597734 (`demo-d597734/`).
- `getone.pg.test.ts` at b663b35 (`demo-b663b35/`).

Each gave `ERR_PNPM_NO_OFFLINE_TARBALL … @prisma/engines/-/engines-5.3.1.tgz`. That pin is in the lockfile at d597734, b663b35, 8f24e65
and 76da25c (`grep -c engines@5.3.1` gives 2 at each). At website HEAD it gives 0, so this box's store no longer holds it. The original
runners symlinked the live tree's `node_modules` and never installed. A `demo-787bec5` attempt hit the same failure. The brief lists this
as unchecked ("whether this box's pnpm store still holds every lockfile's packages offline"). `BLOCKED:` sent to steering with four options
(msg c50ad92b).

## Handoff

Not yet. Handoff SHA: pending the demonstration and the sweep. Reviewer: `code-reviewer-pg-test-driver`, spawned by steering on this
stage's cue. Then QA Phase 2 (well over 20 production lines). Merge: none, since the work is on the record's `master`. The push is
steering's and deploys nothing.

## Changelog

| Date | Who | What |
|---|---|---|
| 2026-11-29T18:33 | fixer-pg-test-driver | Created. Tool and suite at `1b57767d` (first commit `b006456a`); red 13/13 → green 13/13, 14/14 with real Docker; 27 negative controls killed; demonstration blocked on the offline store; generated-mutant sweep awaiting steering's fan-out reply. |
