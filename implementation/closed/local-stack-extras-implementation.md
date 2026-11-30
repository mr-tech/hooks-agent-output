---
ID: n/a
Origin: fix-local-stack-extras
UUID: 092a4b8d
Status: Released
Status-Detail: "Released: record master pushed at 69d015e8 on 2026-11-30T02:55Z, source tip 72c1ab55 (deployment/closed/local-stack-extras-deployment.md). Carriers: handoff/uat-local-stack-serve-unread-2026-11-30.md, handoff/walk-harness-serve-wiring-2026-11-30.md."
Handoff-At: 72c1ab55 — repos=agent-output; QA Phase 2 verdict at 65a3a181, the QA response commits 7e750f09 and 72c1ab55 after it
Origin-Chain: none
---

# Implementation — local-stack extras (fixer chain `local-stack-extras`)

## Scope statement

The determination's five items, unwidened: `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, "Scope statement"
(1 `serve <sha>`; 2 fixture image server; 3 opt-in real-Docker case; 4 free-port race handoff; 5 down-by-id handoff), with its
Exclusions and Paths. Route: the owner chose the build (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:10:50Z) and said
"continue" (block 2026-11-29T23:12:56Z); steering scoped it as this fixer chain. Brief: `steering/local-stack-extras-brief-fixer.md`
and `steering/local-stack-extras-brief-common.md`.

`Origin-Chain: none`: this is a feature of a record tool, and no chain's change introduced a defect.

## Entry Conditions

| # | Condition | Read |
|---|---|---|
| 1 | Scoping determination | `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, read whole. No later block. |
| 2 | Bounded scope statement | Same block. Five items, exclusions and paths. The sweep is `verification/local-stack-extras/scoping/sweep.md`. Both fired handoffs (items 4 and 5) are in scope. |
| 3 | Fix branch | Negated by the brief: the work is on the record's `master`, over the determination's paths. No branch is created or switched. |
| 4 | Record on the mechanism | `architecture/`: 0 entries (sweep §5). `research/closed/hooks-walk-runner-2026-11-28.md` P-3 (94 of 182 walks need a local build). Nearest existing form: `verification/fix-desktop-draft-as-typed/qa/serve.sh` (read, never edited). |

## Diagnosis

There is no defect. The brief negates "a red test for the defect". Each behaviour lands with a test seen red first.

Item 5's shape, read from the code at `e90c1988`: `tools/uat-local-stack.sh` `cmd_down` calls `inspect` by name, then
`"$DOCKER" rm -fv "$NAME"` by name. `undo()`'s `STARTED=1` branch calls `docker stop "$NAME"` by name.

Item 4's shape, read from the code at `e90c1988`: in `tools/uatLocalStack.test.js`, `free` (line 130) closes its server before the port
is used. `hold` (line 210) and three inline `server.listen(port, …)` blocks (lines 504, 528 and 783) have no `error` handler.

### Env of the served build — read for the owner-needing question

Instrument: reads of code and of `website/.env.local` key names, hosts and ports only (no value printed). Website at `4dcbf7d`.

- `src/env.mjs` validates 26 keys unless `SKIP_ENV_VALIDATION` is set.
- `src/server/api/utils/shared.ts` lines 300-309: a save that updates an existing message constructs `new Pusher({appId, key, secret,
  cluster})` from env and `await`s `pusher.trigger(...)` on `message-update-<id>`. This happens after the database write, and nothing
  catches the error. A save that creates a message does not publish.
- `pusher@5.1.3` `lib/pusher_config.js` line 9: the host is `"api-" + cluster + ".pusher.com"`. A dummy cluster resolves nowhere, so
  the trigger rejects and the update save returns an error after its database write. This is read from code, not run.
- `src/server/api/utils/previewBucket.ts` and `previewImage.ts`: preview images are written through S3 to `CDN_ENDPOINT`/`CDN_BUCKET`.
  The `.env.local` `CDN_ENDPOINT` host is `nyc3.digitaloceanspaces.com`, which is not loopback.
- The `.env.local` `PREVIEW_IMAGE_URL` host is `127.0.0.1:3002`, and its `REDISHOST` is `127.0.0.1:6379`. Its `DATABASE_URL` host is
  `127.0.0.1:5432`, and its `NEXTAUTH_URL` host is `127.0.0.1:3000`.
- `src/server/auth.ts` reads `DISCORD_URL` (host `discord.com`) for sign-in. `src/utils/discord.ts` builds the bot API from
  `DISCORD_BOT_TOKEN`, used by `routers/message.ts` line 115 for a GET of a channel message. Other call sites were not traced.

Rulings searched for a prior answer: `grep -n -i pusher` over `steering/hooks-cleanup-standing.md`, `steering/hooks-cleanup-rulings.md`
and `steering/local-stack-extras-rulings.md`. None rules on a served build's env.

### Env ruling

Steering relayed his selection "Fake Pusher, keep sign-in" (option A): `steering/local-stack-extras-rulings.md`, block
2026-11-29T23:26:31Z, commit `f90846d0`. The binding content is coded as stated:
- Pusher, CDN and preview-image keys are dummies.
- These five keys are passed from `.env.local` into the child, never printed: `NEXT_PUBLIC_DISCORD_CLIENT_ID`,
  `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL` and `DISCORD_BOT_TOKEN`. The four `REDIS*` keys are passed only when
  `REDISHOST` is loopback, and otherwise get dummies.
- `NEXTAUTH_URL` is the served URL.
- `DATABASE_URL` is the tool's own database URL, which serve checks the tool's container publishes.

The accepted limit is recorded in the usage header and in CLAUDE.md: an update save errors after its write.

> Reconcile 2026-11-30T01:20 (CR-3): at `afd2ce16` this sentence said the usage header carried the limit. It did not, and the header also said "a dummy value for every other key", though the five sign-in keys and loopback redis are passed. That was written from the CLAUDE.md line, which was right, and not checked against the header. From `65a3a181` the header names the passed keys and the update-save error.

## Change

Files (record `master`, commits `9c7c22b0`, `5dae5ff7` and `afd2ce16` over base `51ba542d`; source tip `afd2ce16`):
- `tools/uat-local-stack.sh` — new verbs `serve <sha>` and `images`, two more `status` lines, and `down` extended. Removal and stop
  are now by the id `inspect` read. The `ULS_NAME` and `ULS_STATE` overrides are new, along with the tool-path and port overrides.
  The review marker is set to `pending review at 51ba542d`.
- `tools/uat-local-stack/image-server.js` — new: the fixture image server. Node, with no dependency.
- `tools/uatLocalStack.test.js` — the stub reports a container id and the next message id. Ports are held from pick, and every
  `listen` rejects on `error`. There are new `listen helpers`, `serve` and `images` cases, and the opt-in real-Docker `describe`.
- `CLAUDE.md` § "Local builds of `website`" — only the paragraph naming the stack's verbs (line 249 at `01406df6`, now lines
  249-253).

Choices left to the fixer (determination, "Pipeline"), with reasons:

| Choice | Made | Reason |
|---|---|---|
| Serve port | 3000 (`ULS_SERVE_PORT`) | `.env.local`'s `NEXTAUTH_URL` is `127.0.0.1:3000`, the origin the Discord app already knows, and the fixer-3 walks used 3000. A held port is refused, and from `65a3a181` so is one taken after that check (CR-1). |
| Image server: verb, port, URL | own verb `images`, port 8765 (`ULS_IMAGES_PORT`) | It needs no database and no build, so it is not tied to `up` or `serve`. 8765 is the port of the three hand-built servers (sweep §1(b)). |
| How a walk learns a URL | the verb's last stdout line (`serve: <sha12> at <url> …`, `images: <url> …`), and the same in `status` lines 6-7 | One parseable line, and `status` reproduces it later without state knowledge. |
| `status` lines | `serve: not running` / `serve: <sha12> at <url> (unit <u>)` / `serve: unit <u> has ended; down clears what it left`; `images:` likewise | Seven lines in fixed order. The five existing lines are unchanged. |
| Opt-in switch | `ULS_REAL_DOCKER=1`, and `docker info` must exit 0 | The tool's override prefix. Without both, the `describe` is skipped. |
| Lifecycle | a transient systemd user unit per call, `uls-serve-<pid>-<time>-<rand>` / `uls-images-…`, with `--collect`, `MemoryMax` (3G serve, 256M images), `TasksMax` and `RuntimeMaxSec` 4 h; stdout and stderr appended to `<state>/<verb>.log` | `systemctl stop` ends the whole cgroup (every `next dev` worker). The unit name is unique to the call, as the per-call container label is, so stopping it never acts on a name another session holds (item 5's class). The caps meet "under a memory cap" and the lifecycle cap rule. |
| Env file | `<state>/serve.env`, mode 600, read by the unit's `EnvironmentFile=`, removed by `down` | Values never enter an argv (`ps`, `systemctl show`). The user manager's environment carries no app key (`systemctl --user show-environment`, key names read), and website tracks no `.env*` file (`git ls-files`), so the build sees only this file's keys and the manager's. |
| State and export | `~/.cache/uat-local-stack/<name>/` (`ULS_STATE`); export at `serve-export/` | It is outside every repository and off tmpfs. One serve per container name. |
| `next dev` form | `node <export>/node_modules/next/dist/bin/next dev -H 127.0.0.1 -p <port>` (`ULS_NEXT` for the test), default bundler | This is website's own `start` script, `next dev`. The export has its own install, so research row 106's symlinked-`node_modules` Turbopack panic does not apply. Whether it holds is shown by the real run below. |
| Refusals | a sha that is not a commit; a unit already active; a container that is not the tool's running, publishing and ready one; any id below the floor; next id below 900000000000001 (`case when is_called …` on the sequence); a held served port | These are the determination's item 1 properties, checked before any act (exit 2). |

Behaviours preserved or relied on, each with the test that fails without it:
- Every existing `up`/`status`/`down` guard. The 111 existing cases all still pass.
- `down`'s refusal of an unlabelled same-named container.
- The credential non-printing of every verb. It is extended to `serve`'s planted keys.
- `pg-test-driver.js` was read first and is not reused. It stages a website vitest run and exports nothing, so it does not fit a test
  of this shell tool. Its by-id removal and stale-container pattern are mirrored in the real-Docker case.

`~/.claude/agent-skills/stage-procedures/agent-browser.md:13` names only `up`, and `serve` does not falsify it, so nothing goes to
steering for an inbox entry.

Observed, not absorbed: `publishes`, `pg_ready`, `psql_value` and the seed still address the container by name. These are execs and
reads, not the removals and stops item 5's handoff names. Recorded here as a residue for the reviewer.

## Test

The brief negates "a red test for the defect" because there is no defect. Each behaviour is a spec-form case seen red, by one of two
instruments, both run on committed SHAs:

- **Red at base.** The new test file at `9c7c22b0`, run against the base tool `51ba542d`, in a `git archive` export:
  `verification/local-stack-extras/fixer/red-base-51ba542d.txt`. 135 tests, 59 fail, exit 1. Every new `serve`, `images` and
  seven-line `status` case fails, and so do the id-argv cases of `down` and `undo`. Some existing cases fail as well, because the base
  tool misparses the stub's id-first inspect line. The per-behaviour controls below are therefore the evidence of discrimination, and
  this run shows only that the behaviours are absent at base.
- **Negative controls** (one hand change each, through `mutation-run.py` on `9c7c22b0`, each run in its own export):
  - Stub suite: `mutants-stub.json`, results in `mutation-stub/`. 23 of 23 killed, and all 17 controls `fail 0`.
  - Real Docker (`--env ULS_REAL_DOCKER=1`): `mutants-real.json`, results in `mutation-real/`. 2 of 2 killed. The control ran the
    case unskipped (`pass 1`, `skipped 0`).

| Control | Behaviour removed | Case that went red |
|---|---|---|
| down-by-name | `down` removes by the id `inspect` read (item 5) | stops and removes the tool's container … |
| undo-stop-by-name | `undo` stops by that id (item 5) | a container the call started is stopped again when the push fails |
| serve-binds-all | `-H 127.0.0.1` | serves the commit from an export … |
| serve-install-online | `--offline` in the install | same |
| serve-no-memory-cap | `MemoryMax` on the unit | same |
| serve-no-running-check | refusal unless the tool's container runs | refuses …: no container of the tool's / the tool's container stopped |
| serve-no-low-id-check | refusal on a stored id below the floor | refuses …: a stored message id below the floor |
| serve-no-next-id-check | refusal on a next id below 900000000000001 | refuses …: a next message id inside production's range |
| serve-no-port-check | refusal on a held served port | refuses … a served port another listener holds … |
| serve-undo-keeps-export | the undo's export removal | a failed install leaves no export …; a SIG* during the install … |
| serve-down-skipped | `down` stopping serve | status names the served commit …, and down stops the unit … |
| serve-second-start | refusal of a second serve | refuses a second serve while one runs … |
| serve-leftover-kept | clearing an ended unit's leftovers | a unit that ended on its own is reported as ended … |
| env-file-mode | mode 600 on the env file | the served build reads … |
| env-real-values | dummies for every non-passed key | same |
| env-pusher-passed | Pusher kept off the passed list (the ruling) | same |
| env-redis-any-host | redis passed only when `REDISHOST` is loopback | a REDISHOST that is not loopback is not passed … |
| images-no-port-check | refusal on a held images port | refuses with exit 2 a port another listener holds, and a second start … |
| images-down-skipped | `down` stopping images | status names it, and down stops it and frees the port |
| images-cacheable | `Cache-Control: no-store` | serves good, missing and delayed paths … |
| images-no-delay | the per-path delay | same |
| images-404-as-200 | 404 for every other path | same |
| listen-no-reject | `listenOn` rejecting on `error` (item 4) | a listen on a port another listener holds rejects …. Killed at the runner's 120 s timeout: without the rejection the file hangs, which is the handoff's own falsity signature. |
| up-no-low-id-check (real) | `up`'s refusal of a reused database holding a low id | the real-Docker case (reuse exited 0, expected 1) |
| up-floor-moved (real) | `up`'s sequence floor | the real-Docker case (`next 900000000000005`, expected `…002`) |

Seen red at the base run only (no separate control): the `status` line count and order. Without the two new lines, the
seven-line assertions fail at base.

**Generated mutants.** The diff adds more than 20 production JS lines (`image-server.js`). `node ~/.claude/tools/mutant-gen.js --range
51ba542d..9c7c22b0` wrote 86 mutants, all in `image-server.js`, to `mutants-gen.json`. Each round was run through `mutation-run.py`
against the image cases:

| SHA | Killed | Results | What changed before the next round |
|---|---|---|---|
| `9c7c22b0` | 38 of 86 | `mutation-gen-9c7c22b0/` | Survivors in the PNG encoding (chunk lengths, CRCs, IHDR fields, row layout), the route edges, HEAD and non-GET methods, and the command line. Closed by five cases in `describe('image server')`: the PNG decodes, the route table, HEAD and methods, signals and loopback, the command line. Commit `5dae5ff7`. |
| `5dae5ff7` | 77 of 86 | `mutation-gen-5dae5ff7/` | `85:>`, port 65535 refused. Closed by a 65535 case. Commit `afd2ce16`. |
| `afd2ce16` | 78 of 86 | `mutation-gen-afd2ce16/` | Final. |

The 8 survivors at `afd2ce16`, dispositioned:
- `31:num`, `32:num:2`, `32:num:3`, `33:num`, `33:num:2`: the colour hash's constants and shifts. The usage promises only a
  colour that "follows <name>". The decode case drives `a`, `b` and `longer-name.1`, and the GET case asserts that `a` and `b`
  differ, which holds under each mutant. Residue: no property is owed for the exact colours. These are not called equivalent.
- `59:num` (`{ status: 405 }` for a non-GET method): equivalent. The handler writes 404 for every route whose status is not 200
  (lines 60-61). The HEAD-and-methods case drove POST, PUT and DELETE under the mutant, and they answered 404.
- `70:if-false` and `70:num`: a delay-0 route goes through `setTimeout(send, 0)` instead of being sent at once, and under `num` a
  1 ms route is sent at once. Driven by `/good/*` and `/slow/0/*` in the GET and route cases. Residue: a timing difference of under
  1 ms that no walk observes. Not called equivalent.

**Green.** At the source tip `afd2ce16`, in a `git archive` export:
- `green-afd2ce16-default.txt`: 140/140, exit 0. The real-Docker `describe` is skipped and is not counted.
- `green-afd2ce16-real-docker.txt` (`ULS_REAL_DOCKER=1`): 141/141, exit 0.

The same runs at `9c7c22b0`, before the image-server cases, gave 135/135 and 136/136 (`green-9c7c22b0-*.txt`).
- `real-docker-working-tree.txt`: the opt-in case alone, pass, run before the commit.

**Item 3 properties.**
- Own name, port and env file: `ULS_NAME=uls-realtest-<pid>-<rand>`, a picked port, and an env file in its own temp folder.
- `hooks-postgres-local` untouched: the case asserts its inspect line (or `absent`) is identical before and after.
- Removal also when killed: SIGTERM, SIGINT and SIGHUP handlers and an `exit` handler remove the container by id, then re-raise the
  signal. A SIGKILL cannot be caught. That residue is covered at the next run's start: a container named `uls-realtest-<pid>-…`
  whose pid is dead is removed by id. This kill path is argued from code and was not run.
- The port pick is a pick-and-release. A clash there makes the tool refuse (exit 2) or `docker run` fail (exit 1), and cannot hang
  the file, because the suite never listens on that port.

**Item 4.** Every port the suite listens on is held from pick: `holdPort` listens on 0 and re-points the env file to that port, and
the redis stub listens on 0 and reports its port. Every `listen` goes through `listenOn`, which rejects on `error`. `free` remains for
ports the suite itself does not listen on, and it too rejects on `error`. Four of its ports are bound later by a child of the suite:
`ready`'s `servePort`, taken by the fake next inside the serve unit, and `imagesPort` in three `images` cases, taken by the image
server's unit. A child cannot be handed a held port without passing it an fd. A clash on one of those four fails that one case (the
unit ends, or the readiness check reports another listener) and cannot hang the file. The handoff's first limb, "held from pick", is
not met for these four, and adequacy is QA's (CR-4, routed to QA with the four sites). Residue, named: the falsity-signature run with
a foreign listener on a `free` port was not run separately.

> Reconcile 2026-11-30T01:20 (CR-4): at `afd2ce16` this paragraph said `free` serves "only ports the suite never listens on". That
> held for the suite's own `listen` calls, which was the scope I checked, and missed the four ports that fixture children bind.

**Lifetimes.** Two things with a lifetime are added: the serve unit and its export, and the images unit.

| Exit between acquire and release | Disposition | Case shown red with the release removed |
|---|---|---|
| serve: `fail` after the export folder is made (archive, env file or install fails) | `undo` removes the export (`EXPORT_BEGUN`) | a failed install … (serve-undo-keeps-export) |
| serve: SIGTERM, SIGINT or SIGHUP during the install | trap → `finish` → `undo` removes the export | a SIG* during the install … (serve-undo-keeps-export) |
| serve: the unit ends before it listens | `undo` stops the unit (`UNIT_BEGUN`, already gone) and removes the export | a server that ends before it listens … |
| serve: success | the unit and export stay until `down`, which stops by the unit name unique to the call and removes the export | status names the served commit …, and down stops … (serve-down-skipped) |
| serve: the unit ends on its own (`RuntimeMaxSec`, crash) | status says ended. The next `serve`, or `down`, clears the export | a unit that ended on its own … (serve-leftover-kept) |
| images: success | stays until `down` | status names it, and down stops it … (images-down-skipped) |
| images: `fail` while waiting to listen | `undo` stops the unit and clears its state | not given its own control. It shares the `UNIT_BEGUN` path with serve. |
| serve or images: another listener takes the port after the pre-check (from `65a3a181`) | readiness fails naming it. `undo` stops the unit, and for serve removes the export. The foreign listener is left as found. | a listener that takes the served port after the check … / … while the unit starts … (owner-any-listener) |
| serve: the export folder already exists with no unit (another call's install, or a killed call) (from `65a3a181`) | refused (exit 2) before the flag is set, so nothing is removed. `down` removes it deliberately. | an export folder no unit owns … (export-flag-before-mkdir, down-keeps-orphan-export) |

No `await` sits between a read and a guarded write. In the shell, the check-then-act gaps are the ones item 5 names (bounded by id)
and the port checks. From `65a3a181` a clash fails the start, which the undo covers: readiness counts a listener only when the
socket's cgroup, read by `ss -ltneH`, is the unit's own (CR-1).

> Reconcile 2026-11-30T01:20 (CR-1): at `afd2ce16` "a clash fails the start" was false for a listener that binds after the
> pre-check. The readiness loop accepted any answer on the port, as the reviewer's probe P1/P2 showed. I had reasoned only about a
> clash at the start's own bind.

**Declined work.** `serve` and `images` refuse (exit 2) and queue nothing. The walk re-runs after `down` or `up`, as the message says.

## Verification

- **Existing tests.** The base suite by the same command, `node --test tools/uatLocalStack.test.js` in an export of `51ba542d`
  (`base-51ba542d-default.txt`): 111/111, exit 0. At `afd2ce16`: 140/140, exit 0, of which the 111 are unchanged in name and pass. There are 29 new cases (141 with the opt-in).
  - *Reconciled 2026-11-30T02:41 (QAF-2).* "The 111 are unchanged in name" was wrong. 109 are unchanged in name and pass. The other
    2 were renamed for the seven-line `status`: "no container: five lines, …" and "a running, ready container … all five lines read
    ready, …". They pass under their seven-line titles. The sentence counted cases where it claimed names. I re-derived it by
    title membership of `base-51ba542d-default.txt` against each tip's green capture (`afd2ce16`, `65a3a181`, `72c1ab55`). Every
    tip lacks exactly those two base titles. The Change section's "the 111 existing cases all still pass" holds only with those two
    under their new names.
  The other record suites (`recordEntrypoints`, `pgTestDriver`, `walkHarness`, `websiteDependencyAudit`) do not import or spawn the
  changed files (sweep §3, executable callers).
- **Build.** No build: the record has no package and no build step. Syntax: `bash -n tools/uat-local-stack.sh`, `node --check` on
  both JS files, all ok.
- **Lint.** The record has no eslint config and no lint script (`ls -d eslint.config.* .eslintrc* package.json` finds none), and no
  `shellcheck` is installed. Unchecked.
- **Convention check.** `node ~/.claude/tools/convention-check.js /usr/local/bin/hooks/agent-output --since=51ba542d`: 0 FAIL,
  0 CANDIDATE. Every changed file is SKIP, so nothing is checked: the JS files are "under a record repository — exempt from every
  check", and the `.sh` is outside the examined set. The new test titles carry no ID token by a read of them.
- **Real `serve` of website** (`real-serve.sh 9c7c22b0 4dcbf7d …`, output in `real-serve-9c7c22b0/`). It uses its own container
  name and ports, an env file with only `DATABASE_URL` and a non-answering redis, and the other keys dummy. It settles three of the
  determination's "Not checked" items for `4dcbf7d`:
  - the offline frozen install succeeds from this box's store (`serve` took 7 s in all);
  - `next dev` (Turbopack) listens on `127.0.0.1:<port>` alone (`ss -ltn`);
  - the first page answered 200 in 8.0 s, at `MemoryCurrent` 1.21 GB under the 3 GB cap.

  `images` served good (200, image/png), missing (404) and `/slow/1500/` (200 after 1.50 s). `down` left no unit, listener,
  container or export. The captures carry no planted password (`grep -c` 0 in each). Discord sign-in and the seed's content remain
  unchecked.
- **Background runs this session.** All were removed by the runs that started them. `systemctl --user list-units 'uls-*'` and
  `docker ps -a` are empty after each run. One exception: the `serve-second-start` mutant left a unit, because its mutated tool
  overwrote the first unit's record. I stopped it by its name, after reading its command line under my mutation work folder. It
  cannot occur with the unmutated tool, which refuses the second serve.

## Code review Round 1 response

Review: `code-review/local-stack-extras-code-review.md`, Round 1 REJECTED at `afd2ce16` (record `d538f98a`). Fixed at `65a3a181`.

- **CR-1, fixed structurally.** `start_unit` counts the port as ready only when every listening socket on it carries the unit's
  `ControlGroup` (or a child cgroup) in `ss -ltneH`'s `cgroup:` field. Any other listener fails the call (exit 1, "another listener
  holds 127.0.0.1:<port>, not the <verb> unit"), and `undo` stops the unit and removes serve's export.
  - First form tried, not shipped: matching the `ss -p` pid's `/proc/<pid>/cgroup`. In the full suite it reported the unit's own
    listener as foreign, because `ss -p` lists a socket bound after its `/proc` scan with no pid. The socket's own cgroup field has
    no such race. Traced by a throwaway debug edit of the working-tree tool, restored before commit (`git diff` clean, except the fix).
  - Tests: from the pnpm stub for serve, and from a `ULS_SYSTEMD_RUN` wrapper for images.
  - The real serve of `4dcbf7d` at `65a3a181` (`review-r1/real-serve-65a3a181/`) still starts: `next dev`'s listener is in the unit,
    and the first page answered 200.
- **CR-2, fixed (the minimum plus the refusal).**
  - The exclusive `mkdir` is the acquire. `EXPORT_BEGUN=1` and `serve.sha` follow it, and a failed `mkdir` refuses (exit 2) naming
    the folder.
  - `down` removes an export, or `serve.env`, that no unit owns.
  - `leftover` does not: it runs at every `serve`'s start, and removing a unit-less export there would delete a concurrent call's
    export during its install, which is the very removal CR-2 forbids.
  - No `flock`: `down` would block behind a 900 s install.
- **CR-3, fixed.** The usage header names the five passed keys, loopback redis, mode 600, no printing, and the update-save error.
  The record's sentence is reconciled above.
- **CR-4.** The record's sentence is reconciled above. Adequacy is QA's.

Evidence (`verification/local-stack-extras/fixer/review-r1/`):
- **Red at `afd2ce16`:** `red-afd2ce16.txt`, the three new cases against the reviewed tool in an export. All three fail. The two
  foreign-listener cases fail on exit code 0, the reviewer's falsity signature, and the orphan-export case fails on exit 1 where 2
  is expected.
- **Controls on `65a3a181`:** `mutants.json` and `mutation/`. `owner-any-listener`, `export-flag-before-mkdir` and
  `down-keeps-orphan-export`: 3 of 3 killed.
- **Green at `65a3a181`:** `green-65a3a181-default.txt` 143/143, and `green-65a3a181-real-docker.txt` 144/144, exit 0 both.
- **Generated mutants:** not re-run. `image-server.js` is unchanged since `afd2ce16`, and the shell is outside `mutant-gen.js`.
- **Clean-up disclosure:** after the red run I ran `pkill -f "c.end\('FOREIGN'\)"`, a pattern matching only this suite's foreign-
  listener stub. `pgrep` with the same pattern then counted 0.

**Re-verify.** Round 1 sub-entry 1 is APPROVED_WITH_COMMENTS at `65a3a181` (record `372f921f`). The two INFOs, dispositioned:
- **INFO-1, the race on clearing an ended unit's leftovers.** It needs two `serve` calls on one `ULS_NAME` at once. The reviewer
  routed it to QA Phase 2 as a residue to probe or name. It is not changed here. The trade-off stands: no `flock`, so `down` never
  waits behind an install.
- **INFO-2, the discarded `mkdir` stderr.** Left as is, the fixer's choice. Any failure of the export `mkdir` refuses before
  anything is removed, so only the message's wording is imprecise (a permission error reads "already exists with no unit"). Changing
  it would move the approved SHA for wording alone.

## QA Phase 2 response

QA Phase 2 is QA Complete at `65a3a181` (`qa/local-stack-extras-qa.md`, record `9f88e3ff`). It routes two LOW findings here. Steering
set this round's bound: no production change except my own review-marker step.

- **QAF-1, fixed (test-only), at `7e750f09`.** The images case kept its end-to-end path through the unit: `/slow/1/a.png` answers
  200 with no-store and the good body. Its two wall-clock cells are removed: `took >= 700` on `/slow/700/` and `< 700` on
  `/slow/0/`. The delay property moves to a new in-process case, "a slow path answers when its delay has passed on the clock and not
  a millisecond before, and a good or zero-delay path answers at once". That case uses `serve()` and `png()` exported by
  `image-server.js` and `node:test` mock timers on `setTimeout`. On `/slow/700/` the server's response is unended at 0 and at 699
  ticks and ended at 700, and the body is `png('a')`. `/slow/0/` and `/good/` are ended at the request event with no tick. No cell
  waits on the clock, so nothing goes behind an opt-in.
  - Controls (`verification/local-stack-extras/fixer/qa-r1/mutants.json` and `mutation/`, through `mutation-run.py` on `72c1ab55`,
    count checked, 1 case run against a control of 1): `delay-ignored` (the delay replaced by 0), `delay-one-late` (`r.delay + 1`)
    and `zero-delay-through-timer` (the zero-delay shortcut removed). 3 of 3 killed, each failing on the new case alone.
  - There is no red run of the base: the production behaviour is correct, so the controls are this case's red (axiom A).
- **QAF-2, reconciled.** See the dated note under § Verification.
- **Review markers, at `72c1ab55`.** `# Review state: pending review at 51ba542d` in `tools/uat-local-stack.sh` and `REVIEW` in
  `tools/uat-local-stack/image-server.js` now read `reviewed`, the record's form (as in `pg-test-driver.js` at `a84f062e`). Only the
  marker text changed. QA's verdict expires "on any change to" those two files. This change is one QA's Hand-off assigns to me, but
  it is a change to those files, so I disclose it here. The usage still prints `Review state: `, which the `--help` case asserts.
- **Handoffs of items 4 and 5: `Addressed`**, as their discharging stage, per QA's § Item 4 and § Item 5. Both moved to
  `handoff/closed/`: `uat-local-stack-test-free-port-race-2026-11-11.md` and `uat-local-stack-down-removes-by-name-2026-11-28.md`.
  `check-repo.js` exits 0 afterwards. `INDEX.md` is stale for these two moves, and its rebuild is steering's.
- **Green at `72c1ab55`** (an export): `qa-r1/green-72c1ab55-default.txt` 144/144, exit 0, and `qa-r1/green-72c1ab55-real-docker.txt`
  (`ULS_REAL_DOCKER=1`) 145/145, exit 0. Each is one more than at `65a3a181`, the new case. Afterwards no `uls-*` unit and no labelled
  container remained.
  - Disclosure: my first default run went through `setsid`, which forked and returned 0 at once. I did not use that exit code. I
    waited for the run and then re-ran both modes without `setsid`, and the counts above come from those runs.
- **Convention check** (`--since=65a3a181`): 0 FAIL, 0 CANDIDATE. The JS is record-exempt and the `.sh` is SKIP, so both are
  unchecked.
- **Disclosure, record-write rule.** The brief says record documents are written with Edit or Write only. I made this round's header,
  Handoff, Resumption State and changelog edits to this document with a Python string replacement instead. No control saw or blocked
  it. The text is what an Edit would have written, and every hunk is in this round's commit diff. Every other record write this
  round, including this line, used Edit.
- **Not reviewed:** neither commit has had a code review or a QA read. QA said QAF-1's change "is audited when it lands". I sent that
  and the marker disclosure to steering with the devops cue.

## User-visible flows

None. This is a record tool for agents' walks: no product surface changes, and no `website` file is touched.

## Handoff

- **SHA:** `65a3a181` (record `master`; source tip; Round 1 was reviewed at `afd2ce16`). The record documents and captures follow it in the record commit that carries
  this section.
- **Reviews:** `code-reviewer-local-stack-extras`, at `afd2ce16`, then `qa-local-stack-extras` (QA Phase 2: the diff adds more than
  20 production lines, 269 lines added to the `.sh` and 101 in `image-server.js`, by `git diff --numstat 51ba542d afd2ce16`; these counts include comment and blank lines). Each is a session steering starts. Steering is sent
  the spawn cue, since no reviewer is live (brief).
- **Merges:** none to make. The work is already on the record's `master`. The push is devops's at release, and it deploys nothing,
  because the record has no workflows (determination). No owner release approval is taken.
- **Review markers:** these were `pending review at 51ba542d` until QA Phase 2's verdict. They are `reviewed` at `72c1ab55`
  (§ QA Phase 2 response).
- **Handoffs of items 4 and 5:** `Addressed` after QA Phase 2, and moved to `handoff/closed/` (§ QA Phase 2 response).
- **After QA:** the tip is `72c1ab55`. The next stage is devops for the record's `master`. Steering was sent its spawn cue.

## Resumption State

Closed at Stage 1: nothing to resume.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T23:22 | fixer-local-stack-extras | Created. Entry conditions recorded. Env reads recorded, and the served build's env choice sent to steering-hooks-cleanup as owner-needing. |
| 2026-11-30T01:03 | fixer-local-stack-extras | Built after his selection (rulings 2026-11-29T23:26:31Z): source at `9c7c22b0`, `5dae5ff7` and `afd2ce16`. Red at base, 25 negative controls and three generated-mutant rounds recorded; real serve and real-Docker runs recorded; handed to code review at `afd2ce16`. Status Active. |
| 2026-11-30T01:20 | fixer-local-stack-extras | Round 1 response: CR-1 to CR-3 fixed at `65a3a181`, CR-4 corrected; three record sentences reconciled; red at `afd2ce16`, controls 3 of 3, green 143/144 recorded. Handoff-At moved to `65a3a181`. |
| 2026-11-30T01:24 | fixer-local-stack-extras | Code review APPROVED_WITH_COMMENTS at `65a3a181` recorded; INFO-1 left to QA, INFO-2 left as is with its reason. |
| 2026-11-30T01:51 | fixer-local-stack-extras | Resumption State written for a checkpoint. |
| 2026-11-30T02:41 | fixer-local-stack-extras | QA Phase 2 response. QAF-1 is fixed test-only at `7e750f09` (3 of 3 controls killed; green 144/144 and 145/145, exit 0). QAF-2 is reconciled in place. The review markers are `reviewed` at `72c1ab55`, and the item 4 and 5 handoffs are `Addressed`. Handoff-At moved to `72c1ab55`, and the Resumption State is spent. |
| 2026-11-30T02:47 | devops-local-stack-extras | Document closed. Status: Committed (Stage 1). What the body leaves unread is carried: Discord sign-in, and `serve` beyond website `4dcbf7d`, by `handoff/uat-local-stack-serve-unread-2026-11-30.md`; the harness wiring the determination deferred by `handoff/walk-harness-serve-wiring-2026-11-30.md`. The seed content, unread at scoping, is exercised by the real-Docker case (`up --seed` gives next `900000000000002`). |
| 2026-11-30T02:56 | devops-local-stack-extras | Released: record `master` pushed `7b7f233a..69d015e8` at 02:55:22Z, read back by `ls-remote`. Status: Released. |
