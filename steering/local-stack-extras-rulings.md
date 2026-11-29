# Rulings — fixer chain local-stack-extras

Steering: `steering-hooks-cleanup` (coordinator `steering-coordinator`). Effort-wide file: `steering/hooks-cleanup-rulings.md`; rulings
in force: `steering/hooks-cleanup-standing.md`. Carrier: `handoff/record-tool-builds-chosen-2026-11-28.md`, item 3.

## 2026-11-29T23:19:09Z — SCOPING DETERMINATION: item 3, the local-stack extras, as one fixer chain

**His words.** He chose the build (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:10:50Z; option text "each you pick becomes
its own small fixer chain later, one at a time"), and said *"continue"* (same file, block 2026-11-29T23:12:56Z). The carrier leaves the
fixer-or-plan question to this scoping ("a build with a specification to settle goes to a plan, put to him as a re-scope").

**Shape.** A feature of a record tool, with no defect and no dated outside event. Cause: not applicable. Blast radius: the record's
`tools/uat-local-stack.sh` and its test. Its executable callers are the test and two review scripts under
`verification/fix-record-tool-defects/review/` (`sweep.md` §3). No product repository calls it (0 hits in `website`, `project-utils`
and `preview-image-generator`). End step: the record's `master`. It has no workflows: `git ls-tree -r --name-only origin/master` gives
0 `.github/` paths and `ls -d .github/workflows` fails, both read 23:17Z, so the push deploys nothing and needs no word from him.

**Property** (from the carrier's item 3 and its sources): the record's local-stack tool stands up the database alone. A walk that needs
a served `website` build at a chosen commit, or loopback fixture images, sets them up by hand: 94 of 182 tallied walks need a local
build and 71 of those state hand setup (carrier, "Order against item 3"). The tool's `up` guarantees are also unproven against real
Docker (`tools/uatLocalStack.test.js` stubs docker through `ULS_DOCKER`).

**Sweep.** Done by a helper, with each instrument, region and count in `verification/local-stack-extras/scoping/sweep.md`:
- the identifiers swept across the four repositories and `~/.claude`;
- hand-rolled equivalents under `verification/`: 24 files run `next dev` or `next start`, 47 use `git archive`, 1 does both
  (`verification/fix-desktop-draft-as-typed/qa/serve.sh`), and 44 run an http server;
- the record's mechanism entries (0 in `architecture/`).

The open-handoff sweep was the fallback, because the record has no `tools/open-handoff-trigger-sweep.py` (`ls -d` fails). A python regex
over the `Review-Trigger` line of all 46 `Status: Open` handoffs, with 7 patterns, gave 7 matches. Two fire: the free-port race and
down-by-name handoffs (items 4 and 5). The other five are walk-harness handoffs triggered by `tools/walk-harness/` edits, which this
work does not make.

A refutation helper, given only the conclusion "parts (a) and (b) have unsettled specification; (c) is settled", read the sources. Its
corrections are taken below:
- Part (b) is settled on paths, lifecycle and walks.
- Part (c) carries a safety point: collision with a live stack's fixed container name and port.
- The tool has never owned a process lifecycle.

**Pipeline: the fixer route.** The specification still open is interface choice: the port, the verb that starts the image server, how
a walk learns a URL, `status` lines, the opt-in switch name, and the path scheme beyond the source's example. A builder chooses these and
records them. Each safety point is stated below as a property the fix holds. The one choice that could change what a save reaches is
which env the served build reads. It is bounded in item 1 and comes back as an owner-needing item if the bound cannot be met. The route
therefore stays the fixer route his option text named, and no re-scope is put to him.

**Stage set:**
1. fixer `fixer-local-stack-extras`;
2. code reviewer `code-reviewer-local-stack-extras`;
3. QA Phase 2 `qa-local-stack-extras` (owed at 20 or more production lines; the scope is above that);
4. then devops for the record's `master`, with QA Phase 3 on the tip it assembles. The push deploys nothing and needs no word from him.

No plan, critic, Phase 1 or UAT. Security is not run: the tool runs as the user, and no root executes what it ships.

**Scope statement** (bounded; it is not widened by a stage):
1. **`serve <sha>`.** It starts `next dev` of `website` at `<sha>` from a `git archive` export with its own install
   (`pnpm install --frozen-lockfile --offline --ignore-scripts`). It never runs in the shared `website` tree: `next dev` there
   regenerates `.next/dev/types` and breaks the typecheck gate (`implementation/closed/015-bug-evaluation-fixes-m0-implementation.md`, per
   `sweep.md` §6). It also holds these properties:
   - It binds loopback alone.
   - It runs against the tool's own `up` database alone, and refuses unless that container is up with `"Messages_id_seq"` past
     900000000000001.
   - It runs under a memory cap.
   - `down` stops it and removes its export, and `status` reports it.

   **Env, bounded.** The fixer establishes and records which env the build reads, under three rules:
   - it never reaches a non-loopback database;
   - `.env.local` is read by key name only, never for a value, in the agent's own output (workspace `CLAUDE.md`, "Local builds");
   - where the choice decides whether a save can publish to the Pusher app `CLAUDE.md` treats as production's, beyond what the moved
     id range already guards, the fixer sends it to steering as owner-needing before it codes that path.
2. **Fixture image server.** It runs on loopback with good, 404 and delayed paths, the delay set per path (the source's example is
   `/slow/1500/a.png`), and serves with `Cache-Control: no-store`. `down` stops it with the stack. Source:
   `retrospectives/closed/fixes-2026-11-23-steering-hooks-fixer-3-retrospective.md` lines 216 and 261-264. The verb that starts it, its
   port and how a walk learns its URL are the fixer's, recorded in the usage header and the fixer's document.
3. **Opt-in real-Docker case** in `tools/uatLocalStack.test.js`. Source:
   `retrospectives/closed/fix-uat-local-stack-id-sequence-retrospective.md` lines 78 and 103. It covers:
   - a fresh `up --seed`, after which the next id is 900000000000002;
   - a reuse holding an id-1 row, which exits 1.

   It is skipped unless opted in and docker is present. It holds three properties:
   - It uses its own container name, port and env file.
   - It never touches `hooks-postgres-local`, or a stack another session is walking on.
   - It removes what it started, also when killed.

   The record's `tools/pg-test-driver.js` is read first, and reused where it fits (CLAUDE.md, "Before adding a test").
4. **Fired: `handoff/uat-local-stack-test-free-port-race-2026-11-11.md`, in scope.** The test's ports are held from pick to use, and
   every `listen` rejects on `error`, per that handoff's acceptance (QA judges adequacy). The new case does not reuse the racy helper.
5. **Fired: `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`, in scope.** `cmd_down` and the `undo()` stop act on the
   container id the check read, not the name. `serve`'s own stop does not copy the by-name form.

**Exclusions** (named):
- The five walk-harness handoffs, which `tools/walk-harness/` edits fire.
- Wiring the harness to `serve` (the carrier's order note), which waits for the next `tools/walk-harness/` scoping.
- The Save-flow runner, not built by his selection.
- Converting the hand-rolled scripts under `verification/`, which are read and never edited.
- `~/.claude/agent-skills/stage-procedures/agent-browser.md:13` and `~/.claude/agents/TODO.md`, the agents domain. If `serve` changes
  what they say, the fixer tells steering, and steering lodges an inbox entry.

**Paths** (the record's `master`, no branch):
- `tools/uat-local-stack.sh`;
- `tools/uatLocalStack.test.js`;
- new files under `tools/uat-local-stack/` alone;
- `CLAUDE.md`, § "Local builds of `website`", only the line naming the stack's verbs (line 249 at `01406df6`);
- `implementation/local-stack-extras-implementation.md` <!-- check-repo:ignore: named before it is written -->;
- `verification/local-stack-extras/**`;
- the two handoffs of items 4 and 5 (Status, Status-Detail and changelog only).

Standing tests naming the paths come from `git grep -l -e uat-local-stack -e uatLocalStack origin/master -- tools/`. It gave
`tools/uat-local-stack.sh` and `tools/uatLocalStack.test.js`, both in the paths. `tools/recordEntrypoints.test.js` covers only
`check-repo.js` and `build-index.js` (its `TOOLS` constant, line 12).

**Checked at scoping** (retro rec 2):
- `docker info` exits 0.
- `postgres:16` is present (`docker image ls`).
- No container is running (`docker ps` prints nothing).
- `master..origin/master` is 0. `origin/master..master` is 4, all this thread's commits.
- `tools/` is clean (`git status --short -- tools/` is empty, per the helper).
- OOM count 3.

**Not checked:**
- that this box's pnpm store holds every package of `website`'s lockfile at an arbitrary `<sha>`, offline;
- whether `next dev` of `website` fits a memory cap that leaves headroom on this box;
- whether Discord sign-in completes against a loopback-served build;
- the seed file's content.

**Hazards** for the fixer, the reviewer and QA, each a candidate to re-derive:
- the Pusher app treated as production's;
- the moved id range;
- never press Log out on a local build;
- `next dev` in a shared tree;
- the OOM count (3);
- the fixed container name `hooks-postgres-local`;
- foreign listeners on the port.
