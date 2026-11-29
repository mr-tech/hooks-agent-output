# Rulings — fixer chain pg-test-driver (hooks record tool)

Steering: `steering-hooks-cleanup` (coordinator `steering-coordinator`). Carrier: `handoff/record-tool-builds-chosen-2026-11-28.md`
item 2. Effort-wide record: `steering/hooks-cleanup-rulings.md`.

## 2026-11-29T18:12:29Z — HIS SELECTION opening the chain, and the scoping determination

**His word.** His selection "Agent: the record (Recommended)" (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T18:12:29Z, which
records the option text whole), on his group-4 choice of a shared real-Postgres test driver (same file, block 2026-11-28T22:10:50Z).
The same prompt left the August backfill note open and ruled the `preview-image-generator` hook block correct.

**Shape.** Hygiene: a new record tool. No defect, no dated outside event. Specification settled by his placement answer and by Rec 7
of `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` (line 182): built from the existing runners, each stage keeping its
own oracle, only the staging shared. Blast radius: new files in the record's `tools/` and the chain's own documents; nothing deploys; no
product repository changes. Route: the fixer. A design question the scope below does not settle is the fixer's (a mechanism choice
inside the agreed scope); one that changes what is built is a `BLOCKED:` to this thread, re-scoped and put to him.

**The property** (from the sweep, `verification/pg-test-driver/scoping/`): today 10 runner scripts under `verification/` each stage
their own `postgres:16` container to run website code (4 in `fix-personal-message-access`, 1 `fix-get-one-absent-not-found`, 1
`fix-recent-message-ids`, 4 in `017`; `site-sweep.md` §2b, `refutation.md` C2). The client is already mostly shared (7 of 10 test files
use project-utils' `getPostgres`); the staging is not. After this chain, one record tool does the staging and a stage writes only its
test file and oracle.

**Stage set:** `fixer-pg-test-driver` → `code-reviewer-pg-test-driver` → `qa-pg-test-driver` (QA Phase 2 at 20+ production lines, then
a QA verdict at the tip this thread pushes, Phase 3) → this thread's push of the record's `master`. No workflow directory
(`ls -d agent-output/.github`: no such file), so the push deploys nothing and needs no word from him (`~/.claude/CLAUDE.md`, Git). No
devops, plan, critic, Phase 1, UAT or security (no artifact root executes). Retrospective: this thread's next fixer batch.

**Bounded scope statement.** In the hooks record:
1. One tool under `tools/` that, for a website commit and the caller's test file(s): stages a throwaway `postgres:16` on a loopback
   port, uniquely named per run and removed by its container id on every exit path, signals included; loads the schema the website
   commit pins (or a caller-supplied SQL file, as the existing runners do); moves `"Messages_id_seq"` past production's range; exports
   the commit by `git archive` with the install the workspace `CLAUDE.md` names; runs the caller's files under vitest with
   `DATABASE_URL` at that database and `--maxWorkers=$(( $(nproc) - 4 ))`; and exits with vitest's exit code.
2. It refuses a non-loopback `DATABASE_URL`, and never reads a value from `website/.env.local`.
3. Its `node:test` file, each behaviour of 1–2 seen to fail first (the workspace `CLAUDE.md` axiom A); a real-Docker case may be
   opt-in. One existing runner's test re-run through the tool at its own commit, green, recorded in the fixer's document, as the
   demonstration that the tool replaces that runner's staging.
4. A usage header stating the tool's limits.

**Exclusions.** The ten existing runners and their directories (closed chains' evidence) are not edited or migrated. Website and
project-utils are not changed. `tools/uat-local-stack.sh` and `tools/uatLocalStack.test.js` are not edited: an edit fires
`handoff/uat-local-stack-test-free-port-race-2026-11-11.md` and `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`, so a need
to edit them is a `BLOCKED:` to this thread. `preview-image-generator` is out of the sweep (his ruling). The August backfill note stays
open (his ruling). The statbot workspace was not searched.

**The chain's paths** (record `master`, no branch): `tools/pg-test-driver/` or `tools/pg-test-driver.*` (the tool; its form is the
fixer's), `tools/pgTestDriver.test.js`, `implementation/pg-test-driver-implementation.md`, `code-review/pg-test-driver-code-review.md`,
`qa/pg-test-driver-qa.md`, and `verification/pg-test-driver/` save `scoping/`, which is this thread's. Standing tests naming the
paths or basenames: none (`git grep -l -e pg-test-driver -e pgTestDriver`, 18:12Z: only this thread's rulings and two scoping files).

**Hazards** (each a candidate to re-derive): a free-port helper that races ended a suite in a 300 s hang on `EADDRINUSE`
(`retrospectives/closed/fix-uat-local-stack-id-sequence-retrospective.md` line 71); removing a container by name can remove another
run's (`handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`); a failed `psql` count reads as empty (same retrospective, line
58); `getPostgres` caches its client on `globalThis` (project-utils `src/postgres.ts`), so a test that builds its own Pool and also
calls production code reaches two clients (`refutation.md` C4 caveat); website code loaded with real env can reach Pusher
(the workspace `CLAUDE.md`, "Local builds of `website`"); the kernel OOM count was 3 at 18:12Z (`grep -c 'invoked oom-killer'
/var/log/kern.log`), so every run is capped (lifecycle `SKILL.md`, Background work). Docker server 29.1.3 on this box.

## 2026-11-29T19:51:13Z — SELECTION on the fixer's BLOCKED: fetch the missing packages, then demonstrate offline

The fixer's `BLOCKED:` (its message, about 19:3xZ): scope item 3's demonstration cannot run, because
`pnpm install --frozen-lockfile --offline --ignore-scripts` fails at the runners' commits (`ERR_PNPM_NO_OFFLINE_TARBALL`, `@prisma/engines`
5.3.1); its evidence in `verification/pg-test-driver/fixer/`. Refutation (general-purpose-sonnet, executed in scratch exports, removed
after): NOT REFUTED — exit 1 at `d597734` and `b663b35` with that error, exit 0 at website HEAD `4dcbf7da`; store
`/home/dev/.local/share/pnpm/store/v10` has no `@prisma+engines@5.3.1` index entry; `engines@5.3.1` lockfile count 2, 2, 0; "resolved
1490, reused 1484" at `d597734`, so about 6 packages are absent (estimate, not enumerated). Precedent (history, not a ruling): online
`pnpm install --frozen-lockfile --ignore-scripts` in exports, `verification/fix-trpc-batch-limit/review/README.md` line 6,
`verification/018/code-review/m1-capped-message/README.md` line 9.
Put about 19:4xZ, answered 19:51Z; ledger `steering/selection-ledger/2026-11-29.md`, block "2026-11-29T19:51Z — steering-hooks-cleanup".
Words his: none beyond the label; option texts this thread's. Options: "Agent: fetch the missing ones (Recommended)" (one normal online
install in a throwaway copy of the old version, downloading the few missing packages from the public npm registry into this box's
shared package cache, no install scripts; then the check re-run offline through the tool unchanged) / "Agent: check on today's website"
(proves less) / "Agent: borrow website's install" (changes what is built; a re-scope first) / "Agent: skip the check" (recorded as not
run). **Chosen: fetch the missing ones.** Replaces: `ERR_PNPM_NO_OFFLINE_TARBALL`, `d597734`, `b663b35`, the pnpm store path.

## 2026-11-29T21:13:36Z — this thread's reading of its own option text "through the tool unchanged" (code review INFO-2)

`code-reviewer-pg-test-driver` (Round 1, `code-review/pg-test-driver-code-review.md`, record `6963bedd`, INFO-2) found the store fill
matching the 19:51:13Z option text, save "through the tool unchanged": the tool changed after it (`eeb4037f`, the lockfile-resolved
project-utils pin; `45076813`, relative `--out`/`--work`/`--pnpm`), both judged by the reviewer inside scope item 1 and touching no
install line. The phrase is this thread's composition, not his words (the block above: "Words his: none beyond the label"). What it
meant, set against the option beside it ("borrow website's install", which changes what is built): the demonstration is not obtained
by altering the tool to get round the missing packages. Neither change does that, so the binding content he chose — fetch the missing
packages online, no install scripts, then demonstrate offline — is met, and nothing goes back to him. Fix rounds that follow change the
tool again; the demonstration's standing at the tip is QA's to read.

## 2026-11-29T22:37:02Z — this thread's disposition of QAF-1 and QAF-2: fixed in the chain

QA Phase 2: QA Complete at `6fa2451b` (`qa/pg-test-driver-qa.md`, record `793b73c2`), with two LOW findings it put to this thread as
"fix now or a handoff". QAF-1 (code review INFO-3): the usage header's Limits line names only the container as what a SIGKILL leaves,
while a run showed vitest alive in its own group after one, no longer bounded by `--timeout`. QAF-2 (INFO-4): on a signal exit, stderr
names the stopped step's failure, not the signal (`run.json` carries `signal`). Ruled, as this thread's routing within the agreed scope
(no owner question: no scope change): **fixed now.** QAF-1 is a gap against scope item 4 ("a usage header stating the tool's limits"),
and a handoff would ship a header that understates what a kill leaves running. QAF-2 is the same round's one-line operator message.
Route: `fixer-pg-test-driver` (from its Resumption State, `a2461dac`) → `code-reviewer-pg-test-driver` on the delta → QA's re-read at
Phase 3 on the tip this thread pushes, the fixer's post-PASS marker commit after. QA's verdict at `6fa2451b` expires with the change.
Weekly usage 97% live at 22:37Z: at 98% the chain stops at its next seam.
Correction (this thread's error, about 22:5xZ): "the fixer's post-PASS marker commit after" read as marker-after-QA, and the fixer took it
so. The order is review approval (`826d2a1d`, at `a8cb884d`) → the fixer's marker commit → QA Phase 3 at that marker tip → this thread's
push. Told to the fixer and to QA in the same round.

## 2026-11-29T22:48:52Z — RELEASED: the record's `master` pushed at `e693b242`

QA Phase 3: Release Verified at the marker tip `a84f062e` (`qa/pg-test-driver-release-2026-11-29.md`, commit `e693b242`; read this turn:
`Status: Release Verified`, `Verified-At: a84f062e…`). Both tool files identical between `a84f062e` and HEAD (`git diff --quiet`). No
workflow directory (`ls -d .github`: no such file, read immediately before the push), so the push deploys nothing and needed no word
from him. `git push origin master`: `f0807db1..e693b242`; after `git fetch`, `HEAD` = `@{u}` = `e693b242`. Next: the chain's closure,
then the fixer-batch retrospective (the chain took a REJECTED round), then item 3's scoping.

## 2026-11-29T22:52:29Z — CLOSURE

Stage documents closed Released into `closed/` (closure helper): implementation `8c8ca67a`, code review `a2af6e54`, QA Phase 2
`85aedeb2`, QA Phase 3 `80259f75`; link fix `9f819f4e`; the fixer's three changelog stamps corrected by its author (`ce30225b`).
Carrier `handoff/record-tool-builds-chosen-2026-11-28.md` item 2 marked done (`f46f47c6`), stays Open for item 3. Fired handoff
`handoff/backfill-valid-guard-has-no-db-backed-instrument-2026-08-26.md` dispositioned by a changelog row (`734093ba`), Open by his
selection. Created: `handoff/pg-test-driver-first-use-assumptions-2026-11-29.md` (`d48191a7`), carrying QA's two Assumptions Not Checked
and the review's `run.json` `error` note. No architecture findings (no architect stage). `node tools/check-repo.js`: PASS, no new
failures (256 baselined). INDEX rebuilt (`--tracked`), its diff read: this chain's paths only. Box: 0 containers named `pgtd*`, no
`/tmp/pgtd-*`. Sessions stopped: code reviewer, QA, fixer. Standing check deleted. OWNER-QUEUE: no section of this thread. Next: the
fixer-batch retrospective over this chain alone (the earlier batch, `fixes-2026-11-29-steering-hooks-cleanup-2`, covered
`walk-harness-production-writes`).
