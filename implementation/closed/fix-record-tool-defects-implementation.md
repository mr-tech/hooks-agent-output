---
ID: n/a
Origin: fix-record-tool-defects
UUID: 59a3b783
Status: Released
Status-Detail: "Released 2026-11-28: fix b77bea8 and review markers 0c740df on the record's master, pushed by steering-hooks-cleanup (origin master aa3e255e, git ls-remote the same, 22:10:50Z; the record has no workflows, so nothing deploys). Code review Round 1 APPROVED_WITH_COMMENTS carried to 0c740df. The tools run in place from the record tree. Nothing is owed by this document."
Handoff-At: b77bea8 — repos=agent-output
Origin-Chain: "fix-website-dependency-audit PI006 — the audit's every-path export is 9fc299c5 (fix-website-dependency-audit), live as a defect since website 4897f1c removed pnpm-workspace.yaml and patches/; the container's rm -f is c45c69b1 (PI006 M9), its lines last touched at 65ea6191 and e4279f3a (PI006)"
---

# Fix — record tool defects (website dependency audit export; UAT stack volumes)

## Scope statement

The owner's selection "Agent: fix both now (Recommended)" (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T21:32:06Z), routed by
`steering-hooks-cleanup`'s scoping determination (`steering/fix-record-tool-defects-rulings.md`, block 2026-11-28T21:35:27Z):

1. `tools/website-dependency-audit.js` exports only those of its listed paths that exist at the ref, so a path absent at the ref is not an
   error; a required path (`package.json`, `pnpm-lock.yaml`) absent stays one. `tools/websiteDependencyAudit.test.js` gains a red-first
   case for a ref without `pnpm-workspace.yaml` and `patches/`.
2. `tools/uat-local-stack.sh` removes its container with its anonymous volumes at both sites (`undo()`, `cmd_down`); its test's stub
   expectations follow, red first.

Exclusions as the block states them (dispositions file; the free-port race handoff; closed chains' `verification/` scripts; a real audit
run; `rm -fv` outside `tools/`). Not widened.

## Entry Conditions

| # | Condition | Read |
|---|---|---|
| 1 | Scoping determination | `steering/fix-record-tool-defects-rulings.md` block 2026-11-28T21:35:27Z, read whole; relayed by `steering/fix-record-tool-defects-brief-fixer.md` and `-brief-common.md` |
| 2 | Bounded scope statement | The block's "Bounded scope statement", "The chain's paths", "Exclusions" (above). Properties P1, P2 and the sweep's region: the block's "Properties and the sweep"; open handoffs fired: the carrier `handoff/record-tools-defects-carried-from-the-inbox-2026-11-28.md` (in scope) and `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` (excluded by the block) |
| 3 | Fix branch | **Negated by the brief** (`-brief-fixer.md` line 3): this chain builds on the shared record repository's `master` over the block's paths. No branch created or switched. Base at session start: `1cd8274e` |
| 4 | Record on the mechanism | None: the block's sweep read `architecture/` and `research/` (open and closed) and names neither tool; `brief-common` "Architecture citations: none apply" |

## Diagnosis

**Defect 1 — the audit fails its whole run on an absent optional path.**
- Cause: `exportLockfile` passed the fixed list `EXPORTED = [package.json, pnpm-lock.yaml, pnpm-workspace.yaml, patches]` to `git archive`,
  which exits 128 on any pathspec the ref lacks. Website `4897f1c` ("simple-markdown leaves the product, with its rules, its patch …")
  deleted `pnpm-workspace.yaml` and `patches/`, so every run since fails before `pnpm audit`.
- Instruments: (a) the real ref, `verification/fix-record-tool-defects/diagnosis-website-ref.txt`: at website `origin/master` =
  `4dcbf7da`, `git cat-file -e` reads `package.json`, `pnpm-lock.yaml` present and `pnpm-workspace.yaml`, `patches` absent; the tool's
  `git archive` call exits 128, `fatal: pathspec 'pnpm-workspace.yaml' did not match any files`; second instrument for the absence:
  `git log -1 --diff-filter=D -- patches pnpm-workspace.yaml` names `4897f1c`, and `git ls-tree --name-only origin/master --
  pnpm-workspace.yaml patches` prints nothing. (b) The red run below reproduces the same message through the tool's entry point.
  (c) `~/.local/state/website-dependency-audit/cron.log`, last three lines: the same error at 2026-11-26, -27, -28 06:43Z
  (`diagnosis-residue.txt`).
- Resolved value and its consumers: the export's path set is consumed by `git archive` (the tar's members), by `tar -x` into the scratch
  directory, and by `pnpm audit --prod --json` run there. No guard compares the raw list; `EXPORTED` had no other reader
  (`grep -n EXPORTED` at base: lines 42 and 64 only, the sweep's hits).
- Residue in production: the state file carries `failing: "2026-11-26T06:43"`, `reported` 0 keys, `stale` 0 keys (read by `node -e`,
  `diagnosis-residue.txt`); the inbox's failure entry was processed by the project cleanup (`grep -c 'website-dependency-audit (crontab'
  INBOX.md` = 0). Release form: crontab line 81 runs `tools/website-dependency-audit.js` from the record's working tree, so the fix reaches
  the next 06:43Z run as soon as the tree carries it (it does from `b77bea8`); that run's success deletes `failing` and writes the state
  (code path `audit()` lines 179–183). Who checks the live state: the next run's line in `cron.log` and any `INBOX.md` entry it appends —
  `tail -n 3 ~/.local/state/website-dependency-audit/cron.log`, shown working above; no agent is scheduled to read it (the block's End
  step: "Its result reaches the record without a reader").

**Defect 2 — the UAT stack leaves its container's anonymous volume on the box.**
- Cause: `undo()` (`docker rm -f "$id"`, base line 152) and `cmd_down` (`docker rm -f "$NAME"`, base line 297) remove a `postgres:16`
  container started by `docker run -d` without `--rm`; `postgres:16` declares a volume at `/var/lib/postgresql/data`, and `docker rm -f`
  keeps it.
- Instrument: a real-docker probe, `diagnosis-docker-volumes.txt` — `docker create postgres:16` twice (never started), mounts read by
  `docker inspect`; after `docker rm -f` the volume is PRESENT (then removed by the probe), after `docker rm -fv` it is GONE; 0 probe
  containers left. This also shows the identity of the stub's `-fv` argument: the flag the test asserts is the one that removes the volume.
- Residue on the box: `docker volume ls` (dangling and all, each written to a file and counted by `grep -c ''`) = 0 and 0; no
  `hooks-postgres-local` container (`diagnosis-residue.txt`). Nothing to clear.
- Base vs fix: no behaviour is routed out of scope.

## Change

Commit `b77bea8` (diff `b77bea8^..b77bea8`; no other commit since `1cd8274e` touches these paths, `git log 1cd8274e..b77bea8^ -- <the four
paths>` empty):

- `tools/website-dependency-audit.js` — `EXPORTED` split into `REQUIRED` (`package.json`, `pnpm-lock.yaml`) and `OPTIONAL`
  (`pnpm-workspace.yaml`, `patches`); `exportLockfile` reads the optional paths the ref has (`git ls-tree --name-only <sha> -- …OPTIONAL`,
  under `check`, so a failed read fails the run naming `git ls-tree`) and archives `REQUIRED` plus those; usage text says so;
  `REVIEW` marker `pending review at 1cd8274`.
- `tools/websiteDependencyAudit.test.js` — the pnpm stub's expected file set is overridable (`WANT`); `releaseWithout()` commits a release
  without named paths and moves `origin/master`; four cases (below).
- `tools/uat-local-stack.sh` — `rm -fv` at both sites; header says `down` and the undo remove the anonymous volumes; header carries
  `# Review state: pending review at 1cd8274`.
- `tools/uatLocalStack.test.js` — the four `rm -f stubcontainerid` expectations become `rm -fv stubcontainerid`; the `down` case asserts
  `rm -fv hooks-postgres-local` and names the volumes in its title.

Behaviours preserved or relied on, each with its control (Test): a required path absent still fails the run naming `git archive` and the
path (control `required-paths-made-optional`); optional paths the ref has are still exported (control
`present-optional-paths-not-exported`); a failed optional-path read fails the run naming `git ls-tree` (control
`ls-tree-failure-unchecked`); the undo removes the call's container with its volume (control `undo-removal-keeps-volumes`); `down` does
(control `down-removal-keeps-volumes`). Messages and exit codes of both tools are unchanged.

Production lines added: 16 (`git diff --numstat b77bea8^ b77bea8`: `website-dependency-audit.js` 8, `uat-local-stack.sh` 8, comment and
usage-text lines included) — under 20, so no QA Phase 2 and no `mutant-gen.js` run.

Irreversible side effect the fix adds: deleting the container's anonymous volume (its database) · routes `down` and the undo after a
failed `up` · precondition: `down` removes only a container carrying the tool's label (refusal case "refuses to remove a same-named
container it did not label", `mutating()` = `[]`), the undo only containers carrying the call's own label value (case "… removes it by the
label value unique to the call, never by the name"; "a same-named, tool-labelled container another session created in the gap is left as
found") · the volume removed is the container's own anonymous one (`-v` never touches named volumes; the tool creates none).

Lifetime — the anonymous volume, acquired at `docker run` (created with the container), now released with it:

| Exit after acquire | Disposition | Case seen red with the release removed |
|---|---|---|
| `up` succeeds | kept with the running container, by design | — |
| `up` fails after `RUN_BEGUN=1` (run fails having created, push/seed/id/count fail, no id printed) → `undo()` by call label | released (`rm -fv <id>`) | `undo-removal-keeps-volumes`: 3 cases |
| SIGTERM / SIGINT / SIGHUP during `docker run` → `finish` → `undo()` | released | `undo-removal-keeps-volumes`: 3 signal cases |
| `docker rm` refused in `undo()` | container and volume left, reported by id (unchanged) | existing case "a removal docker refuses …" |
| `up` on an existing container (`STARTED=1`) fails → `docker stop` | kept with the stopped container, by design (unchanged) | — |
| `down` | released (`rm -fv hooks-postgres-local`) | `down-removal-keeps-volumes`: 1 case |

No `await` is involved (shell). The change declines no work.

## Test

**Red run** (tests at their final form for these cases, production at base `1cd8274e`, in the tree before the change):
`node --test tools/websiteDependencyAudit.test.js` → exit 1, 26 tests, 25 pass, 1 fail: "audits a released ref that has no
pnpm-workspace.yaml and no patches/, reporting its advisory", failing with `git archive: exit 128 fatal: pathspec 'pnpm-workspace.yaml'
did not match any files` — the production error (`red-audit.txt`). `node --test tools/uatLocalStack.test.js` → exit 1, 111 tests, 104
pass, 7 fail: the `down` case (actual `rm -f hooks-postgres-local`) and the six undo cases (actual `rm -f stubcontainerid`)
(`red-stack.txt`).

**Green run** after the change: 26/26 and 111/111, both exit 0 (`green-audit.txt`, `green-stack.txt`). After adding the `git ls-tree`
case and committing, at `b77bea8` in the tree (tree equal to `b77bea8` on the four paths, `git diff --quiet b77bea8 -- …`): 27/27 exit 0,
111/111 exit 0 (`final-audit-b77bea8.txt`, `final-stack-b77bea8.txt`).

**Cases added that passed at the red run, and each preserved behaviour — negative controls.** Five mutants of `b77bea8`
(`verification/fix-record-tool-defects/mutants.json`), each in its own `git archive` export of `tools/`, run by
`verification/fix-record-tool-defects/controls.sh` under `timeout -k 10 300` (whole process group), inside
`systemd-run --user --scope -p RuntimeMaxSec=1800 -p MemoryMax=4G -p TasksMax=1024`; output files and `table.tsv` in
`verification/fix-record-tool-defects/controls-b77bea8/`:

| Control | Exit | Tests / pass / fail | Failing cases |
|---|---|---|---|
| unmutated | 0 | 138 / 138 / 0 | — |
| `required-paths-made-optional` (required paths read through `ls-tree` too) | 1 | 27 / 25 / 2 | both required-path cases (`pnpm-lock.yaml`, `package.json`) |
| `present-optional-paths-not-exported` | 1 | 27 / 10 / 17 | 17 cases whose release carries both optional paths |
| `ls-tree-failure-unchecked` (`check` removed) | 1 | 27 / 26 / 1 | "fails naming git ls-tree … tree cannot be read" |
| `undo-removal-keeps-volumes` | 1 | 111 / 105 / 6 | the six undo cases |
| `down-removal-keeps-volumes` | 1 | 111 / 110 / 1 | the `down` case |

Counts read from each run's `ℹ tests/pass/fail` lines (`grep -oP`, before any filter, by the driver).

Doubles: the audit's `pnpm` stub is loaded by production's own form (`--pnpm <path>`) and checks the exported file set; git is the real
git over real fixture repositories. The stack's docker stub is loaded by production's form (`ULS_DOCKER`) and records argv; the meaning
of the argument it records (`-v` removes the volume) is shown by the real-docker probe in Diagnosis.

**Instrument disclosure.** `python3 ~/.claude/tools/mutation-run.py` refused the record's tree at `b77bea8`
(`mutation-run: tree tracks bytecode: verification/019/analysis/instruments/research-lifted/tools/__pycache__/mods.cpython-310.pyc`, a
path no chain of mine touched); the controls ran in the definition's fallback, per-mutant `git archive` exports. The first `controls.sh`
run wrote nothing (relative out path under its `cd`); the driver now resolves its paths, and the table above is the second run. The
record's stamp gate (`stamp-gate-hook`) refused this document's first write for a typed changelog stamp; the row was re-stamped from the
clock through `record-edit.js` (`{now}`), a gate satisfied.

## Verification

- Existing tests, by step 2's command: base `1cd8274e` — audit 23/23 exit 0, stack 111/111 exit 0 (`base-audit-suite.txt`,
  `base-stack-suite.txt`); at `b77bea8` — audit 27/27 exit 0 (23 + 4 added), stack 111/111 exit 0.
- Build verification: the workspace `CLAUDE.md` names none for the record's tools; `node --check tools/website-dependency-audit.js` exit 0;
  `bash -n tools/uat-local-stack.sh` exit 0.
- Lint: the record has no lint script or eslint config (`ls -d package.json eslint.config.* .eslintrc*`: none); `shellcheck` is not
  installed. `node ~/.claude/tools/convention-check.js /usr/local/bin/hooks/agent-output --since=1cd8274e` exit 0, 0 FAIL, 0 CANDIDATE;
  all four chain files SKIP — the two `.js` files and the test files "under a record repository — exempt from every check", the `.sh`
  "outside the examined set": **unchecked** by that tool.
- No package-manager operation ran.

## User-visible flows

None: both are record tools with no product surface. Operator-visible: the daily audit runs again over a website release without
`pnpm-workspace.yaml`; `uat-local-stack.sh down` (and its undo) leave no volume behind.

## Handoff

- SHA: `b77bea8` (agent-output, `master`). Reviewer: `code-reviewer-fix-record-tool-defects` (spawn cue to `steering-hooks-cleanup`, no
  reviewer session live), which also runs both test files and the red tests (the block's stage set). No QA Phase 2 (16 production lines).
- Merge: none — the fix is on `master`; the push is `steering-hooks-cleanup`'s once the review approves (the record has no workflow
  directory; the block: "the push deploys nothing"). The `pending review at 1cd8274` markers in both tools are set to `reviewed` after the
  review's verdict. Done at `0c740df` (marker-only: `git show --numstat 0c740df` = 1/1 in each tool), after the verdict APPROVED_WITH_COMMENTS at `b77bea8` read in the review document's header; CR-1 (LOW) is carried by `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` per steering.

## Changelog

| Date | Agent | Change |
|---|---|---|
| 2026-11-28T21:44 | fixer-fix-record-tool-defects | Document created; fix committed at `b77bea8` (commit time 21:40Z); diagnosis, red, green, controls recorded; handoff to code review |
| 2026-11-28T22:01 | fixer-fix-record-tool-defects | Review markers in both tools set to `reviewed` at `0c740df` after Round 1 APPROVED_WITH_COMMENTS at `b77bea8`; SHA sent to steering |
| 2026-11-28T22:12 | steering-hooks-cleanup | Document closed. Status: Released. Pushed with the record's master (`aa3e255e`); review verdict at `0c740df` (`code-review/closed/fix-record-tool-defects-code-review.md`). The audit's next scheduled run (06:43Z) is its first over the fixed export; a failure there appends its own `INBOX.md` entry. |
