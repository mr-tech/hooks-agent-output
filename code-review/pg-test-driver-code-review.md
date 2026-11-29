---
ID: n/a
Origin: fix-pg-test-driver
UUID: 748dc684
Reviewed-At: 645ad192c2c99bcda917243d016f67ba61200f61 — repos=agent-output; record HEAD 90e8de36 at start and end, both tool files byte-identical to 645ad192 (git diff --quiet 645ad192 HEAD)
Status: In Review
Round: 1
Verdict: REJECTED
---

# Code Review: pg-test-driver

**Plan Reference**: none (fixer route). Scope: the bounded scope statement in `steering/pg-test-driver-rulings.md`, block
2026-11-29T18:12:29Z, and the later block 2026-11-29T19:51:13Z.
**Implementation Reference**: `implementation/pg-test-driver-implementation.md` (record `c3eb4a81`, `Handoff-At` 645ad192)
**Date**: 2026-11-29
**Reviewer**: Code Reviewer (`code-reviewer-pg-test-driver`)

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T21:11 | steering-hooks-cleanup (brief `steering/pg-test-driver-brief-code-reviewer.md`, record `90e8de36`) | Round 1: review the tool at `Handoff-At 645ad192` | Round 1 REJECTED. Two HIGH findings. CR-1: a signal to the tool during `docker run` leaves the container behind, shown on the real daemon in 3 of 13 delays. The exit is 143 with empty stderr. CR-2: the loopback refusal is bypassed by `--env DATABASE_URL=…`. One MEDIUM, CR-3: caller input is checked late or not at all, and this falsifies the disposition of survivor 313. Demonstration reproduced. Store fill read against the 19:51Z option text. Production lines: 328 added (293 non-blank), so QA Phase 2 is owed. Captures in `verification/pg-test-driver/code-review/`. |

## Scope, identity and inputs

- **Tree.** Record `master`. HEAD was `90e8de36` at the start and end of the round; `git diff --quiet 645ad192 HEAD -- tools/pg-test-driver.js
  tools/pgTestDriver.test.js` passes and `git status --porcelain` lists neither file. Both files were read with `git show 645ad192:…`.
  Probes ran against an extracted copy (`git show 645ad192:tools/pg-test-driver.js`). The shared tree was not touched.
- **Criteria assessed** (as stated at round open): scope items 1–4 of the 18:12:29Z block, its exclusions and hazards, and the
  19:51:13Z selection. No criterion grew during the round.
- **Production lines:** `git diff --numstat caf0f501 645ad192 -- tools/` → `tools/pg-test-driver.js` 328/0. That is 293 non-blank lines
  (`grep -c -v '^\s*$'`), and the test file is 469/0. QA Phase 2 is owed.
- **Architecture.** `architecture/system-architecture.md` exists (`ls -d` and `git ls-files`, resolved against
  `/usr/local/bin/hooks/agent-output`). Per the brief and `verification/pg-test-driver/scoping/record-read.md` item 2, it names no
  test-database tooling.
- **Evidence process.** The tool's own exit codes, stderr, `run.json` and the docker daemon's container list are the process under
  review's output. My probes drive the tool; they do not model it. CR-1's evidence is the real daemon's container list. The fake-docker
  form of that probe (`probe.js` (d)) is withdrawn as wrong-shaped, as explained in `verification/pg-test-driver/code-review/README.md`.
- **Not run (QA's):** the tool's own `node --test` suite.

## Architecture Alignment

**System Architecture Reference**: `architecture/system-architecture.md`
**Alignment Status**: ALIGNED (no architectural surface: a standalone record tool, nothing deploys)

The tool follows Rec 7 (`retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` line 182): only the staging is shared, and each
caller keeps its test file and oracle. Its `--docker`/`--pnpm` seam extends the `--pnpm` seam in `tools/website-dependency-audit.js`, as
the fixer's document claims. The hazards the rulings name are handled:
- No free-port helper: the daemon picks the port via `-p 127.0.0.1::5432`.
- Removal is by id, never by name.
- The psql read-back is checked exactly.
- The environment is built rather than inherited.

## TDD Compliance Check

**TDD Table Present**: the fixer's form: a release table ("Shown red with the release removed") plus per-behaviour red captures.
**All Rows Complete**: Yes, for what it lists, with these checks:
- The first red, `red-stub.txt`, shows 13/13 failing against the stub.
- The hand controls show 24/24 and 29/30 killed. `lock-accepts-none` was dispositioned as equivalent on a run that drives the input. I
  accept it: the case "stops before the schema when the lockfile resolves project-utils to no commit or to two" asserts exit 3 with no
  prisma and no vitest. Under the mutant, `git show undefined:…` stops the run at the same point.

**Concerns:**
- Neither the signal row nor the loopback row of the release table covers the input that defeats it (CR-1, CR-2).
- The disposition of survivor 313 is falsified by a run (CR-3).

**Survivors read** (the brief): I re-read each of the 33 against the source at 645ad192.
- **Accepted:**
  - 192: with the id set, the cidfile holds the same id.
  - 205: the folder exists at that point.
  - 176/177.
  - 136: the worker floor matters only at 5 or fewer cores.
  - 116.
  - 238/239.
  - The message-only residue: 163, 179, 267.
  - The time-based lines 166, 168, 309: the probe killed them.
- **Not accepted:** 313 (CR-3).
- **Routed to QA, INFO-1:** 75, 170, 306 and the readiness block 275–280.

## Findings

### Critical

None.

### High

**CR-1 HIGH Round 1 Resource release**: A signal during `docker run` leaves the container behind, silently

- **Location**: `tools/pg-test-driver.js` at 645ad192: `main` → `finish`, `removeContainer` and `run`; the `docker run` call in `stage`.
- **Class**: When the signal handler runs, any child of the tool still in flight is neither stopped nor awaited. Only the vitest group is
  tracked (`state.child`, set only when `group: true`). Such a child outlives the tool. Where the child is `docker run`, it creates the
  container after `removeContainer` has looked for an id and found none.
- **Enumeration**: `grep -n "run(" tools/pg-test-driver.js` at 645ad192 finds 14 call sites; `grep -c "spawn("` finds 1, inside `run`.
  - 1 (vitest) is group-tracked.
  - 2 (`docker rm`, `docker inspect`) run inside `finish`.
  - The other 11 are untracked: `git rev-parse`, `git archive`, `tar`, `pnpm install`, `git show`, `prisma migrate diff`, `docker run`,
    `pg_isready`, `psql` apply, `psql` read and `docker port`.
  - Of those 11, `docker run` is the one that acquires the resource. `pnpm install` is the longest-lived.
  - Blind spot: the predicate sees only children started through `run`. A child started another way would be missed; there is none
    today (one `spawn(`).
- **Issue**: Scope item 1 requires removal by id "on every exit path, signals included". The usage text promises the same, and its
  Limits name SIGKILL as the only escape.

  Measured on this box's real daemon (Docker 29.1.3, `postgres:16` already local), with `probe-real-signal.js`. The tool was sent
  SIGTERM some milliseconds after its `docker run` child appeared:
  - At 10, 20 and 30 ms, a container labelled `hooks.pg-test-driver=1` with the run's exact name remained after the tool had exited.
    The probe removed each by id.
  - At 0, 40, 50, 60, 70, 80, 90, 100, 120 and 150 ms, none remained.
  - Each of the 13 runs exited 143 with empty stderr, and `run.json` had no `removed` entry. Nothing tells the caller.

  The window is roughly 10–30 ms here: the docker CLI has created its cidfile (empty), and the daemon has not yet answered the create.
  `removeContainer` reads `''` and returns. At 0 ms the CLI fails because the work folder holding the cidfile is gone. At 40 ms or more,
  the id is in the cidfile and removal works.

  Under an image pull the window would be wider. That is an unmeasured hypothesis.

  The same class, measured with `probe-orphan.js`: a fake `pnpm install` was still alive after the tool exited 143, so a real install
  keeps writing into a work folder the tool has just removed. Whoever stops the tool, whether a capped scope or a caller's `kill`, hits
  this.
- **Required Action**: eliminate the class, untracked children at a signal.
  - **Preferred (structural)**: `run` registers every child it spawns (its own process group, in a set on `state`). `finish` stops every
    registered group. For an in-flight `docker run`, `finish` waits for that child to exit before it reads the cidfile. The cidfile is
    then either complete, or the CLI exited before the daemon created anything.

    The cost to the 11 callers: they no longer share the tool's process group, so a terminal Ctrl-C reaches them only through the
    handler, not directly. The handler then owns stopping them, which it should.

    Any fallback that resolves the container another way (by label and the exact pid-bearing name) is to be reported on stderr and in
    `run.json`, not removed blind. Removing by name is the hazard `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` records.
  - **Minimum**: in `finish`, when a `docker run` is in flight, await it (bounded) and re-read the cidfile before deciding there is no
    container. When no container was found but a `docker run` had started, say so on stderr and in `run.json`.
  - **Falsity signature for the case:**
    - The fake `docker run` creates the cidfile empty and holds it open by fd, as the real CLI does. It writes a marker, then blocks
      until a go-file appears, then writes the id through the open fd and exits.
    - The test sends the signal after the marker and writes the go-file afterwards. No fixed wait is needed.
    - The test asserts exit 128+n and exactly one `rm -fv <id>`.
    - At 645ad192 the assertion fails with zero `rm` calls. It does not fail by timeout.
  - A second case asserts that no child started by the tool is alive after its exit (the pnpm form).

**CR-2 HIGH Round 1 Guard bypass**: `--env DATABASE_URL=…` defeats the loopback refusal

- **Location**: `tools/pg-test-driver.js` at 645ad192, in `stage`: `assertLoopback(databaseUrl)`, then the `for (const e of opts.env)`
  loop that writes `env[name]`.
- **Class**: The loopback guard is checked against a value that the caller's `--env` can still replace afterwards. The enforcement site
  is not the value vitest receives.
- **Enumeration**: three tool-built keys can be overridden by `--env`: `Object.assign(env, { NODE_ENV, SKIP_ENV_VALIDATION, DATABASE_URL })`.
  There is one `assertLoopback` call site, and it runs before the override.

  The database variables the code under test reads: `git -C website grep -nE "process\.env\.[A-Z_]*(DATABASE|POSTGRES|PG|DB)" HEAD`
  gives `src/env.mjs` `DATABASE_URL`, plus doc-comment examples in `src/kysely-adapter/index.ts` and a script. In project-utils, the
  same grep gives `src/env.js` `DATABASE_URL`, and `prisma/schema.prisma` has `env("DATABASE_URL")`. So `DATABASE_URL` is the only
  member that reaches a database.

  Blind spot: libpq-style `PG*` variables, which node-postgres reads only for fields a URL omits. The built URL always sets the host, so
  they cannot redirect it.
- **Issue**: Scope item 2: "It refuses a non-loopback `DATABASE_URL`." `probe.js` (a) passed
  `--env DATABASE_URL=postgresql://u:p@10.1.2.3:5432/prod`. The tool exited 0, and the fake vitest received exactly that URL. A caller
  who carries a real connection string through `--env` runs its test files against that database.

  The suite's case "refuses a DATABASE_URL whose host is not loopback…" varies only the `docker port` line, so it cannot see this input.
  This is a check protected by a weaker instrument than the check itself.

  Magnitude: 1 of 1 attempts bypassed.
- **Required Action**: eliminate the class, a guard checked before its value is final.
  - **Preferred (structural)**: `parseArgs` refuses, with exit 2 and the usage text, any `--env` whose name is a tool-built key
    (`DATABASE_URL`, `NODE_ENV`, `SKIP_ENV_VALIDATION`). Separately, `assertLoopback` runs on `env.DATABASE_URL` immediately before the
    vitest spawn, so the guard reads the value vitest receives.
  - **Minimum**: refuse `--env DATABASE_URL=…`.
  - **Case**:
    - Input: `--env DATABASE_URL=postgresql://u:p@10.1.2.3:5432/x`.
    - Assert exit 2, no vitest invocation, and no docker call (if refused at parse) or one `rm -fv <id>` (if refused after staging).
    - At 645ad192 it fails on the exit assertion: 0, not 2.
    - The usage text says which `--env` names are refused.

### Medium

**CR-3 MEDIUM Round 1 Input validation**: Caller input is checked late or not at all. Survivor 313's "unreachable" disposition is
falsified.

- **Location**: `tools/pg-test-driver.js` at 645ad192:
  - `parseArgs`.
  - `stage`: `sha7 = opts.sha.slice(0, 7)`, before the `git rev-parse` resolution, and its use in `mkdtempSync` and the container name.
  - `fs.readFileSync(opts.schemaSql)`.
  - The `--test` source check, after the install.
  - The catch in `main`: `e instanceof Stop ? e.code : 3`.
- **Class**: A caller input that can be checked before any staging is either checked only after the export and install, or not checked
  at all. In the second case it falls to the generic catch: exit 3 with a bare `ENOENT`, where a refusal (exit 2) is due.
- **Enumeration**: every `opts.*` caller-supplied field used in `stage` (`grep -n "opts\.\(sha\|schemaSql\|tests\|projectUtils\|website\)"`):
  - `--schema-sql` absent: exit 3, `ENOENT … open`, after `git archive` and `pnpm install` (`probe.js` (b)).
  - `--sha feat/slash`, a valid branch: exit 3, `ENOENT … mkdtemp '…/pgtd-feat/sl-XXXXXX'`, because `sha7` is taken from the raw input
    (`probe.js` (c)). The same `sha7` names the container, where `/` is not a valid character.
  - `--test` source absent: exit 2 as claimed, but only after the export and install.
  - `--project-utils` not a repository: exit 3 as "project-utils schema failed". This is a staging stop, and acceptable.

  Blind spot: a caller path the tool reads only through a child (`--website`, `--pnpm`) fails inside that child. This predicate does
  not separate those failures by cause.
- **Issue**: The fixer dispositions survivor 313 as "no reachable path raises one in the fake world". Probes (b) and (c) reach it in the
  fake world with ordinary input. An argument without a run dismisses nothing, and an unreachable failure is never a reason. The
  survivor is therefore unasserted residue on a reachable path.

  It also misclassifies a caller error as a staging failure. The usage says exit 2 is "a usage error or a refusal", and 3 is "when a
  staging step fails (the step is named on stderr and in run.json)". A bare `ENOENT` names no step.
- **Required Action**:
  - **Preferred (structural)**: validate every caller-supplied path and ref before the export:
    - Resolve `--sha` first and derive `sha7` from the resolved hex.
    - Check that `--schema-sql` and each `--test` source exist when the arguments are parsed.
    - Make every remaining failure in `stage` a named `Stop` step.
    - Line 313 then needs either a case that reaches it or no fallback at all.
  - **Minimum**: these two inputs should exit 2 and name the input on stderr, with no `pnpm` call:
    - `--schema-sql <absent>`.
    - A `--sha` naming a ref that contains `/` (accepted and run, exit 0, or refused with exit 2, as the fixer chooses).

    At 645ad192 both exit 3. Re-disposition survivor 313 against those runs.

### Low/Info

- **INFO-1 (routed to QA Phase 2)**: No case asserts the readiness loop (275–280) or the timeout defaults (75, 170, 306). If the
  not-ready stop is lost, the run proceeds to `schema apply` against a server that is not up, which also stops with exit 3. The
  consequence is a wrong step name, not a wrong run. QA's sweep owns these survivors.
- **INFO-2 (to steering: the 19:51:13Z option text)**: I read the store fill against "one normal online install in a throwaway copy of
  the old version, downloading the few missing packages from the public npm registry into this box's shared package cache, no install
  scripts; then the check re-run offline through the tool unchanged".
  - **Matches:**
    - One `pnpm install --frozen-lockfile --ignore-scripts`, in a `git archive` export of d597734, which was removed afterwards. The
      log reads `downloaded 4` (`grep -c` 1) and the exit was 0.
    - The registry was `https://registry.npmjs.org/` (`pnpm config get registry`; d597734 tracks no `.npmrc`).
    - The demonstration ran offline: the install line carries `--offline`, and `git diff 1b57767d 45076813 -- tools/pg-test-driver.js`
      changes no line containing `install` or `offline`.
  - **"Unchanged":** the tool changed twice between the ruling and the demonstration, in `eeb4037f` (schema from the lockfile's
    resolved commit) and `45076813` (relative paths). My judgment is that both are inside scope item 1. With `--frozen-lockfile`, the
    lockfile's resolved commit is "the schema the website commit pins". Resolving the caller's paths is mechanism inside "exports the
    commit … runs the caller's files".

    Neither change touches the install, which is what "unchanged" guards against, so no online fallback entered the tool. Read
    literally, "through the tool unchanged" is not met. The option text is steering's, so whether that matters is steering's to read.
- **Demonstration, reproduced.** I compared the sorted `status fullName` lists of `fixer/demo-<sha>/vitest.json` with
  `fix-personal-message-access/pg/out-round2/pg-<sha>.json`:
  - d597734: 17 and 17, IDENTICAL, 17 passed.
  - 787bec5: 17 and 17, IDENTICAL, 7 passed.

  In `run.json`, `removed.gone` is true at both, and `schema.projectUtils` is `749606d…`.
- **Conventions.** `convention-check.js … --since=caf0f501` SKIPs both files ("under a record repository — exempt from every check"),
  so its checks are **unchecked**. `comment-gate.js --files <abs> --tests --gate` was clean for both files, run one file per call
  because the gate roots at the first file's directory (`comment-gate.txt`). The record has no eslint config, so lint is unchecked.
- **Review marker.** `REVIEW` and the "Review state:" line in `USAGE` are the fixer definition's required `pending review` marker
  (`~/.claude/agents/fixer.md` line 26). That makes them a convention, not a comment addressed to the review. The marker names the
  `Handoff-At` indirectly, not as `<sha>`, because the file cannot carry its own SHA. I accept that.

## Verdict

**Status**: REJECTED
**Rationale**: Two scope-item properties fail under input the tool accepts, each shown by a run.
- CR-1: removal on every signal path, 3 of 13 real-daemon delays leaked.
- CR-2: the loopback refusal, 1 of 1 bypassed.

CR-3 falsifies a survivor disposition that the hand-off relied on. The rest is careful: the hazard handling, the release table, the
demonstration's identity and the store fill.

## Required Actions

1. CR-1: track and stop every child at a signal, and await an in-flight `docker run` before reading the cidfile. Add a red-first case
   for each, with the falsity signatures above.
2. CR-2: refuse `--env` for tool-built keys, and check loopback on the final environment. Add a red-first case.
3. CR-3: validate caller paths and refs before the export, and derive `sha7` from the resolved SHA. Re-disposition survivor 313 against
   a run.
4. Re-run the fixer's hand controls and the survivors of the changed lines, and record them in the fixer's document.

## Assumption Not Checked

- Round 1: This review assumes that the tool's fixed vitest invocation behaves at the other eight runners' commits as it did at d597734
  and 787bec5, and does not test it. That invocation is `--project node`, the export's own `vitest.config.ts`, and the runner's test
  placed at `src/server/__tests__/<basename>`.
  - Falsity signature: at another runner's commit, vitest exits non-zero with "No projects matched" or no test files found, or a status
    list that differs from that runner's own JSON.
  - Owner: QA Phase 2, which can drive one further runner's commit, e.g. b663b35 `getone.pg.test.ts` (attempted only blocked, before the
    store fill).
  - No production instrument applies: this is a record tool and nothing deploys.

## Next Steps

- **Fixer** (`fixer-pg-test-driver`): CR-1, CR-2 and CR-3, then hand back for a Round 1 sub-entry at the fixed SHA.
- **Steering** (`steering-hooks-cleanup`): INFO-2, the option text's "unchanged".
- **QA Phase 2** (`qa-pg-test-driver`), after approval: INFO-1 and the Assumption Not Checked. It is owed, at 328 production lines.
