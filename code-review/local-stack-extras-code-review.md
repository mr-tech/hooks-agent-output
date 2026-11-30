---
ID: n/a
Origin: fix-local-stack-extras
UUID: 092a4b8d
Reviewed-At: afd2ce16af68eb9dfdfe7ee2709fac03cdae1132 — repos=agent-output; record HEAD 5cf35307 at start and end, tools/ and CLAUDE.md byte-identical to afd2ce16 (git diff --quiet afd2ce16 HEAD -- tools/ CLAUDE.md)
Status: In Review
Round: 1
Verdict: REJECTED
---

# Code Review: local-stack-extras

**Plan Reference**: none (fixer route). Scope: `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z (five items,
exclusions, paths), and the selection block 2026-11-29T23:26:31Z ("Fake Pusher, keep sign-in").
**Implementation Reference**: `implementation/local-stack-extras-implementation.md` at record `443a1fc5`, `Handoff-At afd2ce16`
(base `51ba542d`)
**Date**: 2026-11-30
**Reviewer**: Code Reviewer (`code-reviewer-local-stack-extras`)

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-30T01:09 | steering-hooks-cleanup (brief `steering/local-stack-extras-brief-code-reviewer.md`, record `5cf35307`) | Round 1: review the tool at `Handoff-At afd2ce16` | Round 1 REJECTED. CR-1 MEDIUM (floor): `serve` and `images` report success when a foreign listener answers the port. CR-2 MEDIUM (floor): a failed `serve` removes an export folder another call made. CR-3 LOW: the usage header misstates which env keys are passed. CR-4 LOW: the record's `free` claim is inaccurate (QA's adequacy call). Both MEDIUMs reproduced by the probe `verification/local-stack-extras/code-review/probe-serve-images.sh`. Production lines: 370 added, so QA Phase 2 is owed. |

## Scope, identity and inputs

- **Tree.** Record `master`. HEAD was `5cf35307` at the start and end. `git diff --quiet afd2ce16 HEAD -- tools/ CLAUDE.md` passes,
  and `git status --porcelain -- tools/ CLAUDE.md` is empty. I read the files with `git show afd2ce16:<path>`.
- **Criteria assessed** (recorded at round open): the determination's items 1 to 5 and their properties, the selection's binding
  content, both fired handoffs' acceptance, and the brief's safety properties.
- **Paths.** `git diff --numstat 51ba542d afd2ce16` shows changes to `tools/uat-local-stack.sh`, `tools/uat-local-stack/image-server.js`,
  `tools/uatLocalStack.test.js` and `CLAUDE.md`. The rest are steering's own files. All four are in the determination's paths.
- **`CLAUDE.md`.** The hunk changes only the § "Local builds" paragraph naming the stack's verbs (old line 249, now 249-253). It
  removes "(`down` removes it)" and adds the `serve`/`images`/`status`/`down` sentence. It is inside the allowed line, and its
  statement of what is faked is accurate against the code (Pusher, CDN, preview; the update-save limit).
- **Production lines** (the largest of any round): `git diff --numstat 51ba542d afd2ce16 -- tools/uat-local-stack.sh
  tools/uat-local-stack/image-server.js` gives 269 + 101 = 370 added. That is 20 or more, so QA Phase 2 is owed.
- **Architecture.** `architecture/system-architecture.md` exists (`ls -d` succeeds; `git ls-tree -r --name-only afd2ce16 --
  architecture/` lists it). It names no local-stack tooling: `git grep -c -i -e uat-local-stack -e local-stack afd2ce16 --
  architecture/` gives 0 hits (rc 1). **Alignment: ALIGNED** (no applicable entries).
- **Process whose output is the evidence.** For CR-1 and CR-2 it is the tool at `afd2ce16`, run from a `git archive` export with a stub
  docker and pnpm and a real systemd user unit. I wrote the stubs. The tool's own control flow produced the verdicts, and the control
  case (C) shows the same harness yields exit 0 and the served fake when nothing interferes.

## Reads against the brief

| Item | Read | Result |
|---|---|---|
| 1 `serve` export and install | `cmd_serve`: `git archive "$full" \| tar -x` into `$STATE_DIR/serve-export` (pipefail set), then `pnpm install --frozen-lockfile --offline --ignore-scripts` in it, under `timeout $INSTALL_MAX_SEC` | Meets it. Never the website tree. |
| 1 loopback alone | `next … dev -H 127.0.0.1 -p`; fixer's `ss -ltn` on the real run | Meets it. |
| 1 refuses without the tool's `up` container and moved ids | `cmd_serve`: `inspect` labelled and running, `publishes`, `pg_ready`, a low-id count of 0, next id ≥ 900000000000001 (`case when is_called …`) | Meets it. The checks run before any act. |
| 1 memory cap | `start_unit`: `MemoryMax=$SERVE_MEM` (3G), `TasksMax`, `RuntimeMaxSec` | Meets it for the served build. The `pnpm install` runs in the caller, uncapped except by time. Not a finding: the property names the build. |
| 1 `down`/`status` | `down_unit serve`, `unit_line serve` | Meets it. CR-2 has the export-removal edge. |
| Selection: faked keys | `write_serve_env` `DUMMY`: Pusher (4), CDN (5 with `NEXT_PUBLIC_CDN_HOST`), preview (2) | Meets it. |
| Selection: five passed keys | `PASSED` = `NEXT_PUBLIC_DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL`, `DISCORD_BOT_TOKEN`; the four `REDIS*` only when `REDISHOST` is loopback | Meets it. The values go to a mode-600 file read by `EnvironmentFile=`, never to argv or stdout. |
| Selection: `NEXTAUTH_URL`, DB | `env["NEXTAUTH_URL"] = served`, `env["DATABASE_URL"] = db_url` (the loopback-checked URL the container publishes) | Meets it. |
| Env schema coverage | `git show 4dcbf7d:src/env.mjs` names 26 keys; each is in `DUMMY` or set explicitly. `ENCRYPTION_*` has no caller in `src` (`git grep "encrypt(\|decrypt("` 0 hits outside the module). `git log --all -- '.env*'` in website is empty | Meets it at `4dcbf7d`. |
| Create saves under dummies | `shared.ts` 298: `waitUntil(runPreviewContinuation(…))`; `requestPreview` catches every fetch error | A create save does not wait on the dummy preview or CDN. This closes the determination's unread premise by reading the code, without a run. |
| Item 2 image server | `image-server.js`: `HOST = '127.0.0.1'`, `no-store` on every response, `/good`, `/slow/<ms>` (≤ 60000), 404 otherwise | Meets it. CR-1 applies to its start. |
| Item 3 real-Docker case | `describe('… against real docker')`: own `ULS_NAME`, port, env file and state; `watched()` of `hooks-postgres-local` before and after; removal by id on exit and on signals; stale removal by dead pid | Meets it. The SIGKILL path is argued, not run (fixer's residue). `pg-test-driver.js` read and not reused, with the reason recorded. |
| Item 4 | `listenOn` rejects on `error`; `holdPort` and the redis stub listen on 0 | The suite's own listens meet it. CR-4 covers the children's ports. |
| Item 5 | Enumeration below: 3 `rm`/`stop` sites, each by id | Meets it. |
| Nothing prints an `.env.local` value | Every `die`/`fail` message prints paths, hosts and ports only. `redis_line` prints host:port. The env file is written by python to a file only | Meets it, by read. The test plants every key's value and greps the output. |

**Item 5 sweep.** `grep -nE '"\$DOCKER" (rm|stop|kill)'` over `git show afd2ce16:tools/uat-local-stack.sh` gives 3 hits, and each is
addressed by id: `undo` `rm -fv "$id"` (from the call-label `ps`), `undo` `stop "$CID"`, and `cmd_down` `rm -fv "$CID"`. A
second predicate, `grep -nE '"\$DOCKER" [a-z]+ .*"\$NAME"'`, lists the by-name calls, 6 hits: `port`, two `exec`s and the seed `exec`
(the fixer's named residue), `start` and `run --name`. None of them removes or stops a container. Blind spot: a docker call built
through a variable verb would pass both predicates. None exists (the tool calls `"$DOCKER" <literal verb>` throughout).

**Generated-mutant survivors** (8 at `afd2ce16`, implementation § Test). These dispositions are accepted:
- Hash constants: no property is owed for the exact colours.
- `59:num`: shown equivalent by the recorded run of POST, PUT and DELETE.
- `70:*`: a timing difference under 1 ms.

None of them bears on CR-1 or CR-2. No control in the fixer's 25 covers a listener that arrives after the pre-check, or an export that
predates the call.

## TDD Compliance Check

**TDD Table Present**: Yes, the control table in § Test, with the red-at-base run.
**All Rows Complete**: Yes for the rows given.
**Concerns**: the brief negates "a red test for the defect", since this is a feature. CR-1 and CR-2 are behaviours the change relies on
with no assertion that fails when they are lost (the severity floor). `tdd-check.py` is for Python sources and does not apply. The
convention check, `node ~/.claude/tools/convention-check.js /usr/local/bin/hooks/agent-output --since=51ba542d`, exits 0 with 0 FAIL
and 0 CANDIDATE. Every changed file is a SKIP: the `.sh` is outside the examined set, and both JS files are "under a record repository
— exempt". **The comment gate is therefore unchecked over all three files.**

## Findings

### Critical
None.

### High
None.

### Medium

**CR-1 MEDIUM Round 1 Correctness**: `serve` and `images` report success when a foreign listener answers the port
- **Location**: `tools/uat-local-stack.sh`, `start_unit`, its `until port_open 127.0.0.1 "$port"` loop and the `unit_active` check
  after it, at `afd2ce16`. Callers: `cmd_serve` and `cmd_images`.
- **Class**: A readiness check that accepts any answer on the port as the unit's own, so a listener that binds after the pre-check is
  reported as the served build or the image server.
- **Enumeration**: `grep -c port_open` over the tool gives 5 hits:
  - the definition;
  - `listening` (the DB port; `docker run -p` fails loudly on a clash, so not a member);
  - the two pre-checks in `cmd_images` and `cmd_serve` (they refuse early, so not members);
  - the readiness loop in `start_unit`, the one member, shared by both verbs.

  Blind spot: the predicate finds only `port_open`. A readiness check written another way, such as `curl` or `ss`, would not be
  matched. There is none in the tool.
- **Issue**: the probe `verification/local-stack-extras/code-review/probe-serve-images.sh`, output `probe-afd2ce16.txt`:
  - **P1.** A listener binds the served port during the install, and next is still compiling. `serve` exits 0 and prints
    `serve: 3cacfd638ad7 at http://127.0.0.1:43443/ …`, and the URL answers `FOREIGN`.
  - **P2.** A listener binds inside `systemd-run`. `images` exits 0 on 5 of 5 runs, and every answer is `FOREIGN`.
  - **Control C.** With no interference, the same harness gives exit 0 and the answer `fake next`.

  The window for `serve` is the install plus the first compile: 7 s and 8 s on the fixer's real run, and up to 900 s for the install
  cap. Port 3000 is every hand-rolled `next dev` on this box (determination hazard "foreign listeners on the port"). A walk then
  drives a foreign build. That build may read the real `.env.local`, with the production Pusher app and a database other than the
  tool's, which defeats item 1's "against the tool's own `up` database alone". The likelihood is an unmeasured hypothesis; the
  mechanism is measured. The usage claim "A held port is refused" and the record's "a clash fails the start, which the undo covers"
  (§ Test, "No `await` …") are each false for a clash after the pre-check.
- **Required Action**: eliminate the class. Readiness means the listener is the unit's own.
  - **Preferred (structural)**: in `start_unit`, count the port as ready only when the listening socket belongs to a process in the
    unit's cgroup. For example, take the pid from `ss -ltnpH "sport = :$port"`, then require that `/proc/<pid>/cgroup` names the
    unit's `ControlGroup` (`systemctl --user show -p ControlGroup "$u"`). Where another process holds the port, fail (exit 1) naming
    another listener, and let `undo` stop the unit and remove the export. Both callers then refuse a foreign answer, which is the
    intended change for each, and no caller outside the class changes.
  - **Minimum**: the same ownership check at the one site. Re-wording the message without the check is not acceptable.
  - **Test** (spec-form; it obeys expectations independence): bind a foreign listener after the pre-check, from the pnpm stub for
    `serve` and from a `ULS_SYSTEMD_RUN` wrapper for `images`, as the probe does. The call must exit 1 naming another listener, and
    leave no unit and (for `serve`) no export. At `afd2ce16` that assertion fails on the exit code (0). Its outcome is an assertion
    failure, never a runner timeout, because `ULS_SERVE_TRIES` bounds the loop.

**CR-2 MEDIUM Round 1 Correctness**: a failed `serve` removes an export folder another call made
- **Location**: `tools/uat-local-stack.sh`, `cmd_serve`: `EXPORT_BEGUN=1` is set before `mkdir "$SERVE_EXPORT"`. `undo` then runs
  `clear_serve_state`, which `rm -rf`s `serve-export` and removes `serve.unit`, `serve.url`, `serve.sha` and `serve.env`.
- **Class**: An undo flag set before the act that acquires the resource, so the undo releases a resource the call never acquired.
- **Enumeration**: `grep -nE '(EXPORT_BEGUN|UNIT_BEGUN|RUN_BEGUN|STARTED)=1|UNIT_BEGUN=\$'` gives 4 hits:
  - `EXPORT_BEGUN=1` before `mkdir`, a member;
  - `UNIT_BEGUN=$u` before `systemd-run`, not a member: the name is unique to the call, so no other owner exists;
  - `RUN_BEGUN=1` before `docker run`, not a member: undo removes by the call label;
  - `STARTED=1` before `docker start`, not a member: it is reset on failure and undo re-checks the label.

  Blind spot: an acquire that is a plain write with no flag, such as `serve.sha` written before the archive, is not matched. It is
  removed by the same `clear_serve_state`, so it is covered by this remedy.
- **Issue**: probe P3. An export folder with a marker file and no `serve.unit` exists when `serve` starts, as during another call's
  install on the same state folder, or after a SIGKILL. `serve` exits 1 with `cannot make the export folder`, then prints
  `removed the export this call made`, and the marker is gone. For a concurrent call that call's export and `serve.env` are
  deleted under its install. This is item 5's property (act only on what the check or this call holds) on the export. `down` also does
  not clear an export that has no `serve.unit` (`down_unit` returns at the empty unit read), so the orphan case has no clean path
  except this accidental removal.
- **Required Action**: eliminate the class.
  - **Preferred (structural)**: make the exclusive `mkdir` the acquire. Set `EXPORT_BEGUN=1` only after it succeeds, and write
    `serve.sha` after it.
    - On `mkdir` failure, refuse (exit 2) and name the folder: another serve is starting, or one was killed, and `down` clears it.
    - Make `down` (and `leftover`) remove `serve-export` and `serve.env` when no unit is recorded, so the orphan has a deliberate path.
    - A whole-verb `flock` on `$STATE_DIR/lock` is the stronger form, and the fixer's choice. If chosen, it must not block `down`
      behind a 900 s install without saying so.
  - **Minimum**: the flag after `mkdir`, plus `down` clearing a unit-less export. The flag move alone leaves an orphan that blocks
    every later `serve`.
  - **Test**: with an export holding a marker and no `serve.unit`, `serve` exits non-zero and the marker survives, and a following
    `down` removes it. At `afd2ce16` the marker is removed by `serve`, so the assertion fails on the marker's absence.

### Low/Info

**CR-3 LOW Round 1 Documentation**: the usage header misstates which env keys the served build receives
- **Location**: `tools/uat-local-stack.sh`, the usage header's `serve <sha>` entry ("a dummy value for every other key website's env
  schema names").
- **Class**: Interface prose that misstates which `.env.local` values leave the box through the served build.
- **Enumeration**: the statements of the env set are the usage header, `CLAUDE.md` § "Local builds" (accurate), and implementation
  § "Env ruling" (accurate). That is 1 inaccurate of 3. The record also says "the accepted limit is recorded in the usage header's
  consequence", but the header carries no update-save limit (`grep -c -i "update" ` over the header block gives 0). Cannot enumerate
  mechanically beyond these: prose statements have no shared token.
- **Issue**: a reader of the header concludes that the Discord client secret, the bot token and `NEXTAUTH_SECRET` are dummies. Under
  the selection they are real and reach `discord.com` on sign-in.
- **Required Action**: state the passed set in the header, meaning the five keys and loopback redis with values never printed, and
  state the accepted update-save error. Then correct the record's sentence.

**CR-4 LOW Round 1 Record accuracy**: `free` ports are listened on by the suite's own fixtures
- **Location**: `tools/uatLocalStack.test.js`, `servePort = await free()` in `ready`, and `imagesPort = await free()` in three
  `images` cases. Implementation § Test, "Item 4": "`free` remains only for ports the suite never listens on".
- **Class**: A picked-and-released port that a child of the suite later binds.
- **Enumeration**: `grep -c 'await free()'` gives 8 hits:
  - 4 are bound later by a child: `ready`'s `servePort`, and `imagesPort` in 3 cases;
  - 1 is never bound (the refused second serve);
  - 2 are DB ports written into env files (`fresh`, `freshAt`);
  - 1 is the real-Docker port (`docker run -p`, which fails loudly).

  `fakeNext`'s `.listen(…)` has no `error` handler. Blind spot: a port picked by another helper name is not matched. None exists:
  `grep -c '\.listen('` gives 3, all accounted for.
- **Issue**: a clash crashes the fixture child, so the unit ends and the call exits 1, or the foreign answer fails the fetch assertion
  (see CR-1). One case fails and the file does not hang, so the handoff's falsity signature holds. The record's sentence is still
  false, and the handoff's first limb, "held from pick", is not met for these 4 ports. A child cannot be handed a held port without
  fd passing.
- **Required Action**: correct the record's sentence. QA judges item 4's adequacy against the handoff (determination). This is routed
  to QA with these 4 sites named.

## Verdict

**Status**: REJECTED
**Rationale**: CR-1 and CR-2 each meet the severity floor. Each is a behaviour the change relies on, with no assertion that fails when
it is lost:
- CR-1 is the usage's "A held port is refused" and the record's "a clash fails the start". It breaks item 1's own-database property
  in the way it fails.
- CR-2 is "undo removes the export this call made".

Both were reproduced at `afd2ce16`. Each blocks hand-off to QA. Everything else in the brief's list is met: the scope and paths, the
selection's binding content, items 3 and 5, the loopback binds and the non-printing.

## Required Actions

1. CR-1: readiness counts only the unit's own listener, with the spec-form test above.
2. CR-2: the export flag after the exclusive `mkdir`, and `down` clearing a unit-less export, with the test above.
3. CR-3: the header states the passed keys and the update-save limit, and the record is corrected.
4. CR-4: the record's `free` sentence is corrected (QA judges adequacy).

## Assumption Not Checked

Round 1: this review assumes Discord sign-in completes against `http://127.0.0.1:3000` with the five passed keys, and does not test
it.
- **Falsity signature**: the OAuth redirect fails with `redirect_uri` mismatch, or NextAuth errors on callback, on the first walk's
  sign-in.
- **Owner**: QA Phase 2, `qa-local-stack-extras`, by one sign-in on a `serve`d build. Log out is never pressed. Or it is recorded as
  unobservable at release in QA's handoff.
- **No production instrument is known.**

## Next Steps

- Handoff to the fixer `fixer-local-stack-extras` for CR-1 to CR-4. The re-verification is a sub-entry of Round 1: I re-run the probe
  and both sweeps against the fixed SHA, and re-attack CR-1 from first principles.
- After approval, QA Phase 2 (`qa-local-stack-extras`): 370 production lines. It owns the Assumption Not Checked above and CR-4's
  adequacy call.
- Not a finding, for the owner's interface view: `serve` can be stopped only by `down`, which also removes the database. A walk
  comparing base and tip therefore loses its database between SHAs. That is the fixer's interface choice within scope.
