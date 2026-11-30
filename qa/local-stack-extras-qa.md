---
ID: n/a
Origin: fix-local-stack-extras
UUID: 092a4b8d
Verified-At: "65a3a181 — repos=agent-output; the tree under test (tools/ and CLAUDE.md byte-identical at record HEAD fa1c7194)"
Status: Testing In Progress
Phase: 2
---

# QA Report: local-stack-extras (fixer chain)

**Plan Reference**: none (fixer route). Scope: `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z (five items,
exclusions, paths), and the selection block 2026-11-29T23:26:31Z ("Fake Pusher, keep sign-in").
**Implementation Reference**: `implementation/local-stack-extras-implementation.md`, `Handoff-At 65a3a181`.
**Stage start**: `code-review/local-stack-extras-code-review.md`, Round 1 sub-entry 1, `Verdict: APPROVED_WITH_COMMENTS`,
`Reviewed-At 65a3a181`, committed at `372f921f`; re-derived: `git diff --quiet 65a3a181 HEAD -- tools CLAUDE.md` passes at HEAD
`fa1c7194`.
**Brief**: `steering/local-stack-extras-brief-qa.md` and `steering/local-stack-extras-brief-common.md`.

This is a fixer chain: there is no Phase 1, by the owner's selection of the fixer route, and so no named mutants and no Phase 1
strategy. On a `fix-` chain the TDD evidence is the fixer document's § Test (red and green runs); no compliance table is owed.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-30T01:26 | steering-hooks-cleanup (brief `steering/local-stack-extras-brief-qa.md`) | Phase 2 at `65a3a181` | Phase 2 opened. Status Testing In Progress. Criteria recorded below before any run. |

## Criteria assessed (recorded before execution)

1. Determination item 1, `serve <sha>`: export with its own offline frozen install, never the website tree; loopback alone; refuses
   unless the tool's `up` container is up with `"Messages_id_seq"` past 900000000000001; memory cap; `down` stops it and removes
   its export; `status` reports it.
2. The selection's binding content, read at the mechanism (the env the running build actually holds), nothing printed from
   `.env.local`: dummy Pusher, CDN and preview keys; the five passed keys and loopback redis from `.env.local`; `NEXTAUTH_URL` the
   served URL; `DATABASE_URL` the tool's own container.
3. Item 2, the image server: loopback; good, 404 and per-path delayed paths; `Cache-Control: no-store`; `down` stops it.
4. Item 3, the opt-in real-Docker case: fresh `up --seed` gives next id 900000000000002; a reuse holding an id-1 row exits 1; own
   name, port and env file; never touches `hooks-postgres-local`; removes what it started, also when killed.
5. Item 4, the free-port race handoff: adequacy of "held from pick" and "every listen rejects on error" (CR-4, the four
   child-bound ports), against the handoff's falsity signature.
6. Item 5, the down-by-id handoff: `cmd_down` and `undo()` act on the id the check read.
7. The review's Assumption Not Checked: Discord sign-in completes against a `serve`d build.
8. INFO-1: two simultaneous `serve` calls on one state folder.
9. Test audit: the suite against the record's test practice and the testing-patterns Iron Laws and time-based-test rule.

## Test Strategy (Pre-Implementation)

None: a fixer chain has no Phase 1. This is a post-implementation pass. Had a Phase 1 run, the register below would have been handed
to the fixer, and the timing cell (QAF-1) would have been named before it was written.

### Named mutants

None (no Phase 1).

### Irreversible Side-Effect Register

Enumerated by effect over `git diff 51ba542d..65a3a181 -- tools/uat-local-stack.sh tools/uat-local-stack/image-server.js`, each
read at `65a3a181` by symbol. Each guard is swept below (§ Mutation sweep).

| # | Effect | Performed by | Must hold before it fires | Enforced on every route? |
|---|---|---|---|---|
| R1 | Remove the database container with its volumes | `cmd_down`: `"$DOCKER" rm -fv "$CID"` | `inspect` found it, `LABELLED=1`; acts on the id that read returned | Yes. `cmd_down` is the one route. |
| R2 | Remove a container a failed `up` created | `undo`, `RUN_BEGUN` branch: `rm -fv "$id"` over `ps -aq --filter label=$CALL_KEY=$CALL_VAL` | the call's own label value | Yes (exit trap → `finish` → `undo`). |
| R3 | Stop a container a failed `up` started | `undo`, `STARTED` branch: `stop "$CID"` | `inspect` and `LABELLED=1` | Yes. |
| R4 | Delete serve's export, `serve.env` and state files | `clear_serve_state` (from `undo` when `EXPORT_BEGUN=1`, from `leftover` when the recorded unit is not active, and from `down_unit`) | `undo`: the exclusive `mkdir` of the export succeeded in this call; `leftover`: `unit_active` is false; paths guarded `${STATE_DIR:?}` | Yes, with the residue INFO-1 (below): `leftover`'s check-then-remove is not atomic against a second simultaneous call. |
| R5 | Stop a systemd user unit | `unit_stop` (from `undo` and `down_unit`) | the name matches `uls-serve-*` or `uls-images-*`; the name is the one the state folder records | Yes. The name guard is a survivor (below). |
| R6 | Publish to Pusher or upload to the CDN or preview service from the served build | the website build, by its env | the env file carries dummies for those keys (`write_serve_env`, `DUMMY`, `PASSED`, the `loopback(REDISHOST)` branch) | Yes: the unit reads only `EnvironmentFile=` plus the user manager's environment, which carries no app key (fixer's read). Read at the mechanism on the running build (§ Binding content). |
| R7 | Database writes in production's message-id range, or to a non-loopback database | the served build | `cmd_serve` refusals: label and running, `publishes`, `pg_ready`, low-id count 0, next id ≥ 900000000000001; `DB_LOCAL` at the top | Yes, all before any act (exit 2). |
| R8 | Expose the build beyond loopback, or exhaust the box | `start_unit` and `cmd_serve` | `-H 127.0.0.1`, `MemoryMax`, `TasksMax`, `RuntimeMaxSec`, the offline install | Yes. |

What this changed: nothing in the code. The register only frames the sweep.

## Implementation Review (Post-Implementation)

### Code Changes Summary

`git diff --numstat 51ba542d 65a3a181`: `tools/uat-local-stack.sh` 301/20; `tools/uat-local-stack/image-server.js` 101/0 (new);
`tools/uatLocalStack.test.js` 652/30; `CLAUDE.md` 4/2. New verbs: `serve <sha>` (`cmd_serve`, `write_serve_env`, `start_unit`,
`port_owner`, `leftover`) and `images` (`cmd_images`, `image-server.js`). `status` grows to seven lines (`unit_line`). `down`
stops both units and removes by id (`down_unit`, `cmd_down`). The `CLAUDE.md` hunk (lines 249-253) is only the paragraph naming the
verbs, and it matches the code.

### TDD evidence (fixer chain)

The fixer document's § Test and § Code review Round 1 response hold the red runs (`red-base-51ba542d.txt`, `review-r1/red-afd2ce16.txt`)
and the green runs. On a `fix-` chain these are the evidence, and no compliance table is owed. Read: present and complete for every
new behaviour, each with a named control.

## Test Coverage Analysis

| Criterion | Instrument | Result |
|---|---|---|
| 1 serve | serve cases in `describe('serve')`; the real serve below | COVERED. Swept: R4, R7 and R8 mutants all killed. |
| 2 binding content | case "the served build reads the tool's database …"; `real-serve/env-probe-4dcbf7d.txt` on the running build | COVERED at both the stub and the mechanism. |
| 3 images | `describe('images')`, `describe('image server')` | COVERED. The delay wiring's only end-to-end cell is time-based (QAF-1). |
| 4 real Docker | `describe('… against real docker')` | COVERED, run opted in: 144/144. |
| 5 item 4 | `listen helpers` case; the falsity-signature run | ADEQUATE (§ Item 4). |
| 6 item 5 | the R1, R2 and R3 mutants | COVERED: all five killed. |
| 7 sign-in | browser walk on the real serve | § Sign-in. |
| 8 INFO-1 | `info1/race-probe.sh` | Residue, measured (§ INFO-1). |

### Coverage Gaps

- R5's unit-name guard has no case that fails without it (survivor, below).
- The standing suite has no instrument for the image server's delay wiring that does not wait on the wall clock (QAF-1).

## Test Execution Results

All runs were in a `git archive` export of `65a3a181` (`tools/`), at a scratch path. The blobs were checked against the commit:
`uat-local-stack.sh` 6cc5a1c4, `uatLocalStack.test.js` 94be31fe, `image-server.js` 6eedd392.

| Run | Command | Result | Capture |
|---|---|---|---|
| Default | `node --test tools/uatLocalStack.test.js` | tests 143, pass 143, fail 0, skipped 0, **exit 0** | `verification/local-stack-extras/qa/suite-65a3a181-default.txt` |
| Opted in | `ULS_REAL_DOCKER=1 node --test …` | tests 144, pass 144, fail 0, **exit 0**; `docker ps -a` empty before and after | `suite-65a3a181-real-docker.txt`, `docker-before-real.txt`, `docker-after-real.txt` |
| Network-isolated | `unshare -rn` (lo up), same command | tests 143, pass 134, fail 9, exit 1 | `suite-65a3a181-isolated.txt` |

The isolated run is an instrument limit, not a defect. The 9 failures are exactly the cases whose server runs as a systemd user
unit (serve ×6, images ×3). The user manager starts the unit in the host's network namespace, and the test probes it from the
isolated one, so it never sees the listener ("did not listen … after 30 tries"). The tool's undo stopped every unit, and none was left.
The default run is therefore the verdict's run. Its outbound paths are stubs (docker, pnpm, next), and the opted-in case uses the
local `postgres:16` image (`docker image ls`), so nothing is pulled.

Pre-existing cases: 2 of the base run's passing titles are absent at the tip. These are the two `status` cases renamed from "five
lines" to "seven lines", because the output grew. Every other base title passes at the tip (python name-membership over
`fixer/base-51ba542d-default.txt` and `qa/suite-65a3a181-default.txt`). See QAF-2.

### Mutation sweep

- Scope: the register guards, R1 to R8, in `tools/uat-local-stack.sh` (the effort's production diff `51ba542d..65a3a181`).
- Set: 22 mutants matching "a branch condition or decision constant of a register guard", in
  `verification/local-stack-extras/qa/sweep/mutants-65a3a181.json`, made by `sweep/make-mutants.py`, each an exact-once replacement
  at `65a3a181`.
- Not in scope: `image-server.js`, which has no irreversible effect. It is unchanged since the fixer's generated-mutant round at
  `afd2ce16`, where 78 of 86 were killed and the survivors dispositioned.
- Run: `mutation-run.py --sha 65a3a181 … -- node --test tools/uatLocalStack.test.js`, the whole suite per mutant, by a helper.
  Kill table: `sweep/run-65a3a181/`. Instruments: runner blob b26916e7, mutants blob 35b9a13f. Control passed, 143 tests.
- **Score: 20 of 22 mutants matching that predicate were killed, every KILLED row count-checked (143 = 143). Excludes
  `image-server.js` and every non-register line.**
- Which cases reddened, per mutant, is in the table's `failing_titles` (read by me from the table: 1 to 18 titles per KILLED row).
  One kill is weaker than it reads. `R7-serve-floor-minus-one` (`floor=900000000000000`) was killed only by the low-id refusal case's
  message regex, `/below 900000000000001/`, because the message interpolates `$floor`. No case drives a next id of exactly
  900000000000000, so the floor's last unit is not discriminated by behaviour. Residue, named: that unit is not a safety boundary.
  Production's ids are far below it, `up` sets the next id to 900000000000001, and `CLAUDE.md`'s form is `RESTART WITH
  900000000000001`.

Survivors, dispositioned:
- **R5-unit-stop-name-guard-off** (`unit_stop`'s `case "$u" in uls-serve-*|uls-images-*`): survivor, named as residue. The only
  input that exercises it is a `serve.unit` or `images.unit` file naming a unit the tool did not make, in the tool's own state folder.
  Only the tool writes those files. By the disposition order this is a contract-barred input, and no other session can supply it.
  The change makes no claim about it, so the severity floor does not apply. No case was written.
- **R6-newline-guard-off** (`write_serve_env`'s `"\n"`/`"\r"` exit): equivalent, by a run that drives the input. The driver
  (`sweep/newline-equivalence/driver.py`, output `run-65a3a181.txt`) feeds values that carry `\r`, `\v`, `\f`, `\x1c`, `\x85`
  and U+2028 through the original and the mutant writer. Both exit 0 and write identical files. Python's line iteration ends a
  value at `\r` or `\n`, so the guarded condition is unreachable. The other separators stay inside one quoted value, and no key is
  injected (greps recorded beside the output).

Clean-up: mutants 6 (`R4-leftover-clears-active`) and 9 (`R4-undo-clears-export-always`) left three units, because their mutated tools
lose track of what they start. Each unit's `ExecStart` argv was read under this sweep's work folder
(`…/sweep-work/20261130T013719Z-p2890558/mutant-6|mutant-9/`) before it was stopped by name. Afterwards
`systemctl --user list-units 'uls-*' --all` lists only this pass's real serve unit.

## Item 4 — adequacy (CR-4)

The handoff (`handoff/uat-local-stack-test-free-port-race-2026-11-11.md`) names its falsity signature: "with a foreign listener
deliberately bound to the port `free` returned … the file must still end before the cap". I ran it in its strongest form.
`qa/free-foreign.py` rewrites `free`, once, in an export of the test, so that every port it returns is held by a foreign listener
from the moment it is picked. That covers the four child-bound ports CR-4 names, and also every `DATABASE_URL` port. Result
(`qa/free-foreign-65a3a181.txt`): the file ended in 39 s, with tests 143, pass 70, fail 73, cancelled 0, and no unit left. A clash
fails the cases that meet it and never hangs the file.

**Judgement: adequate.** The first limb, "held from pick", is met for every listen the suite makes itself. The four child-bound
ports cannot be handed over held without passing an fd. Against those four the limb's purpose, "a clash fails one case instead of
hanging the file", holds, as the run shows. The second limb, "every listen rejects on error", holds: `listenOn`, and the
`listen-no-reject` control the fixer killed. The handoff can be set `Addressed` by its discharging stage (Owning-Stage: the fixer)
on this record.

## Item 5

Re-derived at `65a3a181`: `grep -cE '"\$DOCKER" (rm|stop|kill)'` gives 3. These are `undo`'s `rm -fv "$id"` and `stop "$CID"`,
and `cmd_down`'s `rm -fv "$CID"`, each by id. `serve`'s own stop is `unit_stop` by the call-unique unit name and does not copy the
by-name form. The file removals are 5 `rm -` sites, each through `${STATE_DIR:?}`. Mutants R1-down-rm-by-name,
R2-undo-rm-filter-by-name and R3-undo-stop-by-name were each killed. Discharged. The handoff can be set `Addressed` by its
discharging stage.

## INFO-1 — two `serve` calls on one state folder

Probe: `verification/local-stack-extras/qa/info1/race-probe.sh`. It uses stub docker, pnpm, systemctl, systemd-run and ss, with no
unit, container or network act, and runs under `unshare -rn`. `serve.unit` names an ended unit at the start of each pair.
- **Widened** (`widened-65a3a181.txt`): call B's `is-active` is held 1.5 s after it has read `serve.unit`, and A starts 0.3 s after B.
  The mechanism is confirmed. B's `clear_serve_state` removed A's export during A's install. A's `undo` then removed the export B
  had re-made, and B's install saw its folder gone. Both exited 1 and no export was left.
- **Natural** (`natural-65a3a181.txt`): 30 pairs started together. In 30 of 30 the exclusive `mkdir` refused one call (exit 2), and
  0 of 30 lost an export. The other call's exit 1 comes from the probe's failing `systemd-run` stub.
- Read from the code, not run: a worse branch. If B's stall between reading `serve.unit` and removing it outlasts A's whole install
  and unit start, B removes A's export and `serve.unit` while A's unit runs. That unit is then orphaned: `status` reads "not
  running" and `down` does not stop it. It stays bounded by `RuntimeMaxSec` (4 h) and `MemoryMax` (3G), holds the port, and later
  serves refuse while it does. It needs a stall of seconds inside one call.

**Disposition: residue, LOW, not blocking.** It needs two `serve` calls on one `ULS_NAME` within the other call's check time, plus
an ended unit's leftover file. The consequence seen is that both calls fail loudly (exit 1). The orphan branch needs a
multi-second stall. The fixer's trade-off stands, since `down` never waits behind an install. Named for the reader of `serve`'s
usage. No production data is reachable on any branch.
