---
ID: n/a
Origin: fix-local-stack-extras
UUID: 092a4b8d
Reviewed-At: 72c1ab55d0bdf768780afeb5ba731051058303b8 — repos=agent-output; Round 1 first pass at afd2ce16 (REJECTED, record d538f98a), sub-entry 1 at 65a3a181 (record 372f921f), sub-entry 2 at 72c1ab55; record HEAD 3f4fe9f3 at sub-entry 2 start and end, tools/ and CLAUDE.md byte-identical to 72c1ab55
Status: Released
Status-Detail: "APPROVED_WITH_COMMENTS at 72c1ab55. Released: record master pushed at 69d015e8 on 2026-11-30T02:55Z. Carriers: handoff/uat-local-stack-serve-unread-2026-11-30.md."
Round: 1
Verdict: APPROVED_WITH_COMMENTS
---

# Code Review: local-stack-extras

**Plan Reference**: none (fixer route). Scope: `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z (five items,
exclusions, paths), and the selection block 2026-11-29T23:26:31Z ("Fake Pusher, keep sign-in").
**Implementation Reference**: `implementation/local-stack-extras-implementation.md`. The first pass read record `443a1fc5`,
`Handoff-At afd2ce16` (base `51ba542d`). Sub-entry 1 read record `ea3e2101`, § "Code review Round 1 response", source `65a3a181`.
**Date**: 2026-11-30
**Reviewer**: Code Reviewer (`code-reviewer-local-stack-extras`)

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-30T01:09 | steering-hooks-cleanup (brief `steering/local-stack-extras-brief-code-reviewer.md`, record `5cf35307`) | Round 1: review the tool at `Handoff-At afd2ce16` | Round 1 REJECTED. CR-1 MEDIUM (floor): `serve` and `images` report success when a foreign listener answers the port. CR-2 MEDIUM (floor): a failed `serve` removes an export folder another call made. CR-3 LOW: the usage header misstates which env keys are passed. CR-4 LOW: the record's `free` claim is inaccurate (QA's adequacy call). Both MEDIUMs reproduced by the probe `verification/local-stack-extras/code-review/probe-serve-images.sh`. Production lines: 370 added, so QA Phase 2 is owed. The argument stays in `d538f98a`. |
| 2026-11-30T01:23 | fixer-local-stack-extras (SendMessage; record `ea3e2101`) | Round 1 sub-entry 1 at `65a3a181` | Sub-entry 1 APPROVED_WITH_COMMENTS. CR-1 to CR-4 are dispositioned, each by my own re-run against the fixed tool: probe P1, P2 and P3, plus the addendum I1, I2 and D1. The fix touched only the findings' scope (`tools/uat-local-stack.sh` 42/10, test 69/0), so no new round opens. Production lines: 402 added at the tip, so QA Phase 2 is next. |
| 2026-11-30T02:44 | steering-hooks-cleanup (SendMessage; fixer record `986e8a8e`, § QA Phase 2 response) | Review the post-QA delta `65a3a181..72c1ab55` | Sub-entry 2 APPROVED_WITH_COMMENTS, the verdict unmoved. The delta is QAF-1's test-only rework and the two review-marker lines, so it is a scoped check, not a new round (see § Sub-entry 2). Production lines stay at 402 (the largest of any round). Next is QA Phase 3 on devops's tip. |
| 2026-11-30T02:47 | devops-local-stack-extras | Document closed | Status: Committed (Stage 1). The Assumption Not Checked (sign-in), and the Next Steps note that `down` removes the database with `serve`, are carried by `handoff/uat-local-stack-serve-unread-2026-11-30.md`. INFO-1 was probed by QA Phase 2 and is a named residue; INFO-2 stays as the fixer left it. |
| 2026-11-30T02:56 | devops-local-stack-extras | Released | Status: Released. Record `master` pushed at `69d015e8`, 02:55:22Z. |

## Scope, identity and inputs

- **Tree.** Record `master`.
  - First pass: HEAD `5cf35307` at the start and end, with `tools/` and `CLAUDE.md` identical to `afd2ce16`.
  - Sub-entry 1: HEAD `ea3e2101` at the start and end. `git diff --quiet 65a3a181 HEAD -- tools CLAUDE.md` passes.
  - Files were read with `git show <sha>:<path>`.
- **Criteria assessed** (recorded at round open): the determination's items 1 to 5 and their properties, the selection's binding
  content, both fired handoffs' acceptance, and the brief's safety properties.
- **Paths.** The tool changes are in `tools/uat-local-stack.sh`, `tools/uat-local-stack/image-server.js`,
  `tools/uatLocalStack.test.js` and `CLAUDE.md`. All four are in the determination's paths. The fix diff `afd2ce16..65a3a181` touches
  only the `.sh` (42/10) and the test (69/0).
- **`CLAUDE.md`.** The hunk changes only the § "Local builds" paragraph naming the stack's verbs (old line 249, now 249-253). It is
  inside the allowed line, and its statement of what is faked is accurate against the code (Pusher, CDN, preview; the update-save
  limit).
- **Production lines** (the largest of any round): `git diff --numstat 51ba542d 65a3a181 -- tools/uat-local-stack.sh
  tools/uat-local-stack/image-server.js` gives 301 + 101 = 402 added. At `afd2ce16` it was 370. QA Phase 2 is owed.
- **Architecture.** `architecture/system-architecture.md` exists (`ls -d` succeeds; `git ls-tree -r --name-only afd2ce16 --
  architecture/` lists it). It names no local-stack tooling: `git grep -c -i -e uat-local-stack -e local-stack afd2ce16 --
  architecture/` gives 0 hits (rc 1). **Alignment: ALIGNED** (no applicable entries).
- **Process whose output is the evidence.** For CR-1 and CR-2 it is the tool itself, run from a `git archive` export with a stub docker
  and pnpm and real systemd user units. I wrote the stubs. The tool's control flow produced the verdicts. Control C, and I1 for
  `images`, show that the same harness gives exit 0 and the unit's own answer when nothing interferes.

## Reads against the brief

| Item | Read | Result |
|---|---|---|
| 1 `serve` export and install | `cmd_serve`: `git archive "$full" \| tar -x` into `$STATE_DIR/serve-export` (pipefail set), then `pnpm install --frozen-lockfile --offline --ignore-scripts` in it, under `timeout $INSTALL_MAX_SEC` | Meets it. Never the website tree. |
| 1 loopback alone | `next … dev -H 127.0.0.1 -p`; fixer's `ss -ltn` on the real runs at `9c7c22b0` and `65a3a181` | Meets it. |
| 1 refuses without the tool's `up` container and moved ids | `cmd_serve`: `inspect` labelled and running, `publishes`, `pg_ready`, a low-id count of 0, next id ≥ 900000000000001 (`case when is_called …`) | Meets it. The checks run before any act. |
| 1 memory cap | `start_unit`: `MemoryMax=$SERVE_MEM` (3G), `TasksMax`, `RuntimeMaxSec` | Meets it for the served build. The `pnpm install` runs in the caller, uncapped except by time. Not a finding: the property names the build. |
| 1 `down`/`status` | `down_unit serve`, `unit_line serve` | Meets it at `65a3a181`, including a unit-less export (CR-2). |
| Selection: faked keys | `write_serve_env` `DUMMY`: Pusher (4), CDN (5 with `NEXT_PUBLIC_CDN_HOST`), preview (2) | Meets it. |
| Selection: five passed keys | `PASSED` = `NEXT_PUBLIC_DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL`, `DISCORD_BOT_TOKEN`; the four `REDIS*` only when `REDISHOST` is loopback | Meets it. The values go to a mode-600 file read by `EnvironmentFile=`, never to argv or stdout. |
| Selection: `NEXTAUTH_URL`, DB | `env["NEXTAUTH_URL"] = served`, `env["DATABASE_URL"] = db_url` (the loopback-checked URL the container publishes) | Meets it. |
| Env schema coverage | `git show 4dcbf7d:src/env.mjs` names 26 keys; each is in `DUMMY` or set explicitly. `ENCRYPTION_*` has no caller in `src` (`git grep "encrypt(\|decrypt("` 0 hits outside the module). `git log --all -- '.env*'` in website is empty | Meets it at `4dcbf7d`. |
| Create saves under dummies | `shared.ts` 298: `waitUntil(runPreviewContinuation(…))`; `requestPreview` catches every fetch error | A create save does not wait on the dummy preview or CDN. This closes the determination's unread premise by reading the code, without a run. |
| Item 2 image server | `image-server.js`: `HOST = '127.0.0.1'`, `no-store` on every response, `/good`, `/slow/<ms>` (≤ 60000), 404 otherwise | Meets it. |
| Item 3 real-Docker case | `describe('… against real docker')`: own `ULS_NAME`, port, env file and state; `watched()` of `hooks-postgres-local` before and after; removal by id on exit and on signals; stale removal by dead pid | Meets it. The SIGKILL path is argued, not run (fixer's residue). `pg-test-driver.js` read and not reused, with the reason recorded. |
| Item 4 | `listenOn` rejects on `error`; `holdPort` and the redis stub listen on 0 | The suite's own listens meet it. CR-4 names the children's 4 ports, for QA. |
| Item 5 | Enumeration below: 3 `rm`/`stop` sites, each by id | Meets it. |
| Nothing prints an `.env.local` value | Every `die`/`fail` message prints paths, hosts and ports only. `redis_line` prints host:port. The env file is written by python to a file only | Meets it, by read. The test plants every key's value and greps the output. |

**Item 5 sweep.** `grep -nE '"\$DOCKER" (rm|stop|kill)'` over the tool gives 3 hits at both `afd2ce16` and `65a3a181`, and each is
addressed by id: `undo` `rm -fv "$id"` (from the call-label `ps`), `undo` `stop "$CID"`, and `cmd_down` `rm -fv "$CID"`. A second
predicate, `grep -nE '"\$DOCKER" [a-z]+ .*"\$NAME"'`, lists the by-name calls, 6 hits: `port`, two `exec`s and the seed `exec` (the
fixer's named residue), `start` and `run --name`. None of them removes or stops a container. Blind spot: a docker call built through
a variable verb would pass both predicates. None exists.

**Generated-mutant survivors** (8 at `afd2ce16`, all in `image-server.js`, which the fix does not touch). These dispositions are
accepted:
- Hash constants: no property is owed for the exact colours.
- `59:num`: shown equivalent by the recorded run of POST, PUT and DELETE.
- `70:*`: a timing difference under 1 ms.

## TDD Compliance Check

**TDD Table Present**: Yes. It is the control table in § Test with the red-at-base run, plus the Round 1 response's red and controls.
**All Rows Complete**: Yes.
**Concerns**:
- The three new cases fail at `afd2ce16`: `review-r1/red-afd2ce16.txt` shows tests 3, pass 0, fail 3.
- Each new case's control is killed (3 of 3 in `review-r1/mutation/`).
- Green at `65a3a181`: 143/143, and 144/144 with `ULS_REAL_DOCKER=1`.
- Each new case carries a positive control (the foreign pid file). It fails on an assertion, never a timeout.
- `tdd-check.py` does not apply (no Python).
- The convention check exits 0 with 0 FAIL and 0 CANDIDATE. Every changed file is a SKIP (`.sh` outside the set; the JS files exempt
  in a record repository). **The comment gate is unchecked over all three files.**

## Findings (Round 1, all dispositioned at sub-entry 1, `65a3a181`)

- **CR-1 MEDIUM Round 1** (a readiness check accepts any listener as the unit's own): **fixed, class gone.**
  - **The fix:** `start_unit` counts the port as ready only when every `ss -ltneH "sport = :$port"` socket's `cgroup:` is the unit's
    `ControlGroup` or a child of it. It fails closed on an `ss` error, an empty ControlGroup, or a missing cgroup field.
  - **Re-attack.** I re-ran the original probe; output `verification/local-stack-extras/code-review/probe-65a3a181.txt`:
    - **P1 (`serve`):** a foreign listener bound during the install gives exit 1, and the export is removed by this call.
    - **P2 (`images`):** exit 1 on 5 of 5 runs.
    - **Control C:** exit 0, with the answer from the fake next.
  - **New cases, first principles** (`probe-r1-addendum.sh`, output `probe-r1-addendum-65a3a181.txt`):
    - **I1:** `images` with no interference exits 0 and serves `image/png`, so the real image server's own socket is read as
      `mine`.
    - **I2:** a foreign listener on `0.0.0.0:<port>` gives exit 1, `another listener holds 127.0.0.1:<port>, not the images unit`.
  - **Match pattern:** `"$cg"/*` needs a slash, so a sibling unit whose name extends this one's cannot match.
  - **Not exercised:** IPv6 is disabled on this box (a `::` listen gives `EAFNOSUPPORT`), so a `[::]` listener was not run. The
    sport filter matches every address family.
  - **Falsity check:** the two new spec-form cases; `owner-any-listener` killed.
- **CR-2 MEDIUM Round 1** (the undo flag was set before the acquire): **fixed, class gone.**
  - **The fix:** the exclusive `mkdir` is the acquire. `EXPORT_BEGUN` and `serve.sha` follow it, and a failed `mkdir` refuses with
    exit 2.
  - **P3:** exit 2, and the marker survives.
  - **D1:** `down` removes an export and `serve.env` that no unit owns (`down: removed a serve export that no unit owned`). D1's exit
    1 comes from my stub docker's `rm`, which exits 64, not from the tool.
  - **Re-run sweep:** the 4 flag sets are unchanged in kind, and `EXPORT_BEGUN=1` now follows `mkdir`.
  - **Falsity check:** the case "an export folder no unit owns …"; `export-flag-before-mkdir` and `down-keeps-orphan-export` killed.
- **CR-3 LOW Round 1** (the header misstated the env set): **fixed.** The header names the five keys, loopback redis, mode 600, values
  never printed, and the update-save error. The record is reconciled. `no test` (prose).
- **CR-4 LOW Round 1** (the record said `free` ports are never listened on): **record and handoff Status-Detail corrected**, naming the
  4 child-bound ports. Adequacy is QA's. `no test`.

### Comments (INFO, not blocking)

- **INFO-1.** `leftover serve` still clears an ended unit's export without a lock. Two `serve` calls on one state folder can both read
  the same ended `serve.unit`. The later one's `clear_serve_state` can then remove the earlier one's freshly made export. The window
  runs from the second call's read of `serve.unit` to the first call's removal of it. That is an unmeasured hypothesis, in the
  microseconds, and it needs two simultaneous `serve` calls on one `ULS_NAME`. The fixer declined a whole-verb `flock` so that `down`
  never waits behind an install, which is a stated trade-off. Routed to QA Phase 2 as a residue to probe or name.
- **INFO-2.** `mkdir` stderr is discarded, and any failure is reported as "already exists with no unit" (a permission error, for
  instance). Nothing is removed either way, so the message is only imprecise. Fixer's choice.

## Sub-entry 2 — post-QA delta `65a3a181..72c1ab55`

- **Delta.** `git diff --numstat 65a3a181 72c1ab55 -- tools CLAUDE.md`:
  - `uat-local-stack.sh` 1/1, the comment `# Review state: reviewed`;
  - `image-server.js` 1/1, `const REVIEW = 'reviewed'`;
  - `uatLocalStack.test.js` 40/7.

  `CLAUDE.md` is unchanged. HEAD `3f4fe9f3` is byte-identical over `tools` and `CLAUDE.md`.
- **Why this is not a new round.** The production hunks are text only:
  - In the `.sh`, the changed line is a comment.
  - In the JS, `REVIEW` has one use, the `USAGE` template string (`grep -n REVIEW` gives 2 hits, the definition and `${REVIEW}`).
    It changes the `--help` text alone, and the `--help` case asserts only `/Review state: /`.

  No decision reads either line, so no differential is owed. The test hunk answers QA's QAF-1, a finding of this chain's gate, and
  is reviewed here beside the image server it covers.
- **QAF-1 test.**
  - **Old checks.** The end-to-end images case drops its two wall-clock cells. It keeps `/slow/1/a.png`: 200, no-store, and the good
    body.
  - **New case.** "a slow path answers when its delay has passed …":
    - It mocks `setTimeout` with `t.mock.timers`, drives `serve(0)` in-process, and reads `res.writableEnded` from the server's own
      `request` event. The tool's handler is registered first by `createServer`, so the zero-delay `end` has already run when the
      test's listener reads it.
    - **Falsity:** the three controls in `verification/local-stack-extras/fixer/qa-r1/mutation/`, through `mutation-run.py` on
      `72c1ab55`, are `delay-ignored`, `delay-one-late` and `zero-delay-through-timer`. All three are KILLED with exit 1 in under
      0.3 s and `timedOut: false`. The control ran 1 test and passed. So each failure is an assertion, never a timeout.
    - **Time-based rule:** no cell waits on the clock. The 1 ms real wait on `/slow/1/` is the only one left.
  - **Expectation independence.** `png('a')` and `png('b')` are production calls. This case's property is the delay and the routed
    name, not the encoding. The encoding is checked independently by the decode case (chunk CRCs, IHDR literals, inflated rows). So
    the expectation is not the formula under test.
- **Green**, by the fixer's runs: `qa-r1/green-72c1ab55-default.txt` 144/144 and `-real-docker.txt` 145/145, exit 0 both.
- **Disclosures read.** The fixer's `setsid` exit code was not used. Python string replacements were used for its own record
  document, in place of Edit. That is a record-write-rule matter for steering, not a code finding.
- **Findings.** None new. CR-1 to CR-4, INFO-1 and INFO-2 are as dispositioned; the delta does not touch their code.

## Verdict

**Status**: APPROVED_WITH_COMMENTS (unchanged at sub-entry 2, `72c1ab55`)
**Rationale**: both severity-floor findings are fixed structurally. Each was re-attacked by my own probes, with a control, at
`65a3a181`. Each is now guarded by a spec-form case seen red at `afd2ce16`. CR-3 and CR-4 are corrected. Every other property in the
brief's list was met at the first pass and is untouched by the fix diff.

## Assumption Not Checked

Round 1: this review assumes Discord sign-in completes against `http://127.0.0.1:3000` with the five passed keys, and does not test
it.
- **Falsity signature**: the OAuth redirect fails with `redirect_uri` mismatch, or NextAuth errors on callback, on the first walk's
  sign-in.
- **Owner**: QA Phase 2, `qa-local-stack-extras`, by one sign-in on a `serve`d build. Log out is never pressed. Or it is recorded as
  unobservable at release in QA's handoff.
- **No production instrument is known.**

## Next Steps

- **After sub-entry 2:** QA Phase 3 on the tip devops assembles. The cue goes to `steering-hooks-cleanup`.
- **QA Phase 2** (`qa-local-stack-extras`, completed at `65a3a181`, record `9f88e3ff`): 402 production lines. It owned:
  - the Assumption Not Checked above;
  - CR-4's adequacy call on item 4;
  - INFO-1.
- **Not a finding**, for the owner's interface view: `serve` can be stopped only by `down`, which also removes the database. A walk
  comparing base and tip therefore loses its database between SHAs.
