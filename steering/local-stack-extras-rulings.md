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

## 2026-11-29T23:26:31Z — SELECTION: `serve`'s env — fake Pusher, keep sign-in

Raised by `fixer-local-stack-extras` as owner-needing (its message 23:23Z), per item 1's env bound. Its reads:
`implementation/local-stack-extras-implementation.md` at `51ba542d`, § Diagnosis "Env of the served build". Prior rulings searched,
none found (fixer: `grep -i pusher` over the standing, effort and chain rulings files).

**Premises.** A `general-purpose-sonnet` refutation helper checked them at `website` `4dcbf7d`:
- The update branch of `shared.ts` 300-309 does a bare `await pusher.trigger` after the DB write; the create branch never reaches it.
  Read from code, not run.
- pusher 5.1.3 with cluster `dummy` resolves its host to `api-dummy.pusher.com`. Run with `config.getBaseURL()`; trigger was not
  called. The env schema has no Pusher host or disable key (read from code).
- Every save starts the preview upload to `CDN_ENDPOINT`. Its host in `.env.local` is `nyc3.digitaloceanspaces.com`, read by host only.
- Redis, `PREVIEW_IMAGE_URL`, `NEXTAUTH_URL` and `DATABASE_URL` are on loopback (hosts and ports only).
- Browser `pusher-js` connects on any message page load. Discord (`discord.com`) is reached on sign-in and sign-out.

Not read: whether the preview upload depends on the preview service answering.

**Put** 23:24:06Z; **answered** 23:26:31Z, by selection; the words are not his. Ledger:
`steering/selection-ledger/2026-11-29.md`, block "2026-11-29T23:26Z — steering-hooks-cleanup". Header "Serve env". The question
opened with: "The new `serve <sha>` command starts a local website build for walks. Which settings should that build run with?" It
went on to the two premises above.

Options, as put:
- **Fake Pusher, keep sign-in** (chosen). Recommended by the fixer. Pusher and image-bucket settings are fake. Discord sign-in settings
  and the bot token come from `.env.local` and are never printed. Nothing reaches Pusher or the bucket. Saves that update a message show
  an error, though the database write lands, so walks of update saves can't pass. Discord sign-in may work; that isn't checked. Never
  press Log out, as now.
- **Everything fake.** Every setting except the local database is fake, as the hand-made `serve.sh` does today. Nothing leaves this
  box. Discord sign-in can't complete, and update saves show an error.
- **Real .env.local.** The build runs like production except for the database. Update saves send a Pusher event to the production
  Pusher app, on channels for message ids above 900000000000001. Every save uploads its preview image to the production DigitalOcean
  bucket.
- **Don't build serve.** Items 2-5 land alone.

**Binding content.** This is the fixer's option A:
- dummy Pusher, CDN and preview-image keys;
- `NEXT_PUBLIC_DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL`, `DISCORD_BOT_TOKEN` and the loopback Redis
  are passed into the child from `.env.local`, never printed;
- `NEXTAUTH_URL` is set to the served URL;
- `DATABASE_URL` is the tool's own `up` container.

The update-save error after the DB write is an accepted, stated limit of `serve`. It is not a defect for this chain to fix.

Recipients: `fixer-local-stack-extras` (executing). The code reviewer and QA are not yet live; each brief cites this block.

## 2026-11-30T02:36:38Z — QA Phase 2 complete; a post-QA fixer round before devops; this thread's error in that brief

QA Phase 2 is QA Complete at `65a3a181` (`qa/local-stack-extras-qa.md`, record `9f88e3ff`, read this turn). QAF-1 (test-only) and
QAF-2 (record-only), both LOW, are routed to the fixer in that document. The fixer was cleared at 01:52Z, and its pane showed no message
from QA. So this thread briefed it, naming its Resumption State (`2c8229d3`): QAF-1, QAF-2, the two fired handoffs set Addressed, then
the devops spawn cue.

That brief said "Production code is not to change in this round". That was this thread's error: it barred the fixer's own post-PASS
marker step (`tools/uat-local-stack.sh` line 38, "Review state: pending review at 51ba542d"). It was withdrawn by message at once,
with the marker step restored as the fixer's per fixer.md.

The devops brief is written (`steering/local-stack-extras-brief-devops.md`), to be sent on the fixer's cue. QA's B-1, the sign-in walk,
is post-deploy-observable and non-gating. It was not done because another session (`steering-home-new`'s playwright server) held the
kept Chrome profile. Devops's Stage 1 carrier holds it.

## 2026-11-30T02:43:30Z — the fixer's post-QA round; code review re-runs on the moved tree before devops

The fixer's spawn cue (02:4xZ) gives a tip of `72c1ab55`. The implementation document's `Handoff-At` names it, read this turn. Read
with `git diff --stat 65a3a181 72c1ab55 -- tools/ CLAUDE.md`:
- `tools/uatLocalStack.test.js`: 42 insertions and 9 deletions in all, QAF-1 at `7e750f09`;
- `tools/uat-local-stack.sh` and `tools/uat-local-stack/image-server.js`: one line each, the review markers.

The code-review verdict at `65a3a181` applies to that tree alone (steering.md, Code-reviewer). So `code-reviewer-local-stack-extras`
is briefed to review the delta at the new SHA. Then devops is spawned, and QA Phase 3 gives its verdict on the tip devops assembles.
Whether QA Phase 2's verdict stands past the marker lines is QA's own call at Phase 3, not this thread's.

The two fired handoffs are Addressed and in `handoff/closed/` (the fixer's report). `INDEX.md` is rebuilt by this thread at the chain's
close.

**The fixer's disclosure.** It wrote part of its implementation document with a Python string replacement. The brief-common rule says
Edit or Write only, and no control blocked the write. It is disclosed in its document. The record-write gate does not see a Python
write; that gap is the kind the agents-domain inbox entries of 2026-11-29 lodge (record-write-gate gaps). This thread puts the
disclosure to him in its report. It does not judge the write.

## 2026-11-30T02:59:29Z — released; the chain's close-out

Devops's close cue (02:5xZ) says the chain is released. `deployment/closed/local-stack-extras-deployment.md` is `Released` (`68b2c9c5`),
and record `master` was pushed `7b7f233a..69d015e8`. `origin/master` reads `69d015e8` (`git rev-parse`, this turn). QA Phase 3 is Release
Verified at `69d015e8` (`6935114c`). The implementation, code review and both QA records are `Released` in `closed/`, read this turn.
The disclosure owed to him in a report (block 02:43:30Z) was put to him at 02:46Z.

Close-out acts:
- `fixer-`, `code-reviewer-`, `qa-` and `devops-local-stack-extras` were stopped with `tmux-agent stop`.
- Carrier item 3 was recorded done, and `handoff/closed/record-tool-builds-chosen-2026-11-28.md` is now `Addressed` (`5591576c`). The two
  handoffs that fired are already `Addressed` in `handoff/closed/`. The two new carriers stay Open:
  `handoff/uat-local-stack-serve-unread-2026-11-30.md` (QA) and `handoff/walk-harness-serve-wiring-2026-11-30.md` (steering).
- `INDEX.md` was rebuilt. Its diff held only this chain's rows and this thread's, and it was committed. `check-repo.js` exited 0 with no
  new failures.
- There is no architecture findings document for the chain. `OWNER-QUEUE.md` stays empty. Devops's Phase 2D ran the forward-item sweep.
- The fixer-batch retrospective is a batch of one. It runs because Review Round 1 was REJECTED, and it was spawned as a subagent. The
  fixer batch gets no deweeder pass.
- Box: the chain left no Docker container or volume, and nothing in `/var/tmp`. The three images are older than the chain and were left. Of
  the helper's session-directory candidates, two carry the live name `steering-coordinator` in their transcript and stay. Three were
  removed by literal path. The sizes, the `ls -d` checks and the prune figure are in this commit's message. The helper's non-session
  directories (`lc/`, `ref1/`, `refute-081-handler/`, `s/`) fall outside the closure rule's scope and were left.
