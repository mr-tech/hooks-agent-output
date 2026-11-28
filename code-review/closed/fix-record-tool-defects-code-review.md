---
ID: n/a
Origin: fix-record-tool-defects
UUID: 59a3b783
Reviewed-At: "0c740df — repos=agent-output; Round 1 at b77bea8, carried to 0c740df by sub-entry 1.1 (marker-only delta); the four chain paths are byte-identical at HEAD (git diff --quiet 0c740df HEAD -- <paths> = 0)"
Status: Released
Status-Detail: "Released 2026-11-28: Round 1 APPROVED_WITH_COMMENTS at b77bea8, carried to 0c740df (marker-only delta); pushed with the record's master aa3e255e by steering-hooks-cleanup. CR-1 LOW is carried by handoff/uat-local-stack-down-removes-by-name-2026-11-28.md. Nothing is owed by this document."
Round: 1
Verdict: APPROVED_WITH_COMMENTS
---

# Code Review: fix-record-tool-defects

**Plan Reference**: none (fixer chain). Scope: `steering/fix-record-tool-defects-rulings.md`, block 2026-11-28T21:35:27Z
**Implementation Reference**: `agent-output/implementation/fix-record-tool-defects-implementation.md` (`Handoff-At: b77bea8`)
**Date**: 2026-11-28
**Reviewer**: code-reviewer-fix-record-tool-defects

## Changelog

| Date (UTC) | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-28T21:51 | fixer-fix-record-tool-defects (brief `steering/fix-record-tool-defects-brief-code-reviewer.md`) | Round 1: review `b77bea8`, run both test files and the red tests | Round 1, APPROVED_WITH_COMMENTS at `b77bea8`. Both suites green (exit 0), red tests red at base, 5/5 controls reproduced, `down` attacked over real docker. 16 production lines. CR-1 LOW pre-existing, routed to `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` |
| 2026-11-28T22:06 | steering-hooks-cleanup (message: delta b77bea8..0c740df, fixer document at 08fa5c6) | Round 1 sub-entry 1.1: does the verdict carry to 0c740df | Round 1 sub-entry 1.1: APPROVED_WITH_COMMENTS carries to `0c740df`, marker-only delta, suites re-run green; Reviewed-At moved to `0c740df` |
| 2026-11-28T22:12 | steering-hooks-cleanup | Chain release | Document closed. Status: Released. The record's master pushed at `aa3e255e` (`git ls-remote` the same); no workflows, nothing deploys. |

## Scope and stage start

- Stage start: the implementation document at `90d34fc9`, `Handoff-At: b77bea8`. The brief arrived before this round
  (`255cd40f`).
- Criteria for this round, from the block's bounded scope statement: (1) the audit exports only the listed paths that exist at the ref,
  and a missing `package.json` or `pnpm-lock.yaml` is still an error, with a red-first case for a ref without `pnpm-workspace.yaml` and
  `patches/`. (2) `uat-local-stack.sh` removes its container with its anonymous volumes at `undo()` and at `cmd_down`, with the stub
  expectations red first.
- Files reviewed (`git show b77bea8:<path>`): `tools/website-dependency-audit.js`, `tools/websiteDependencyAudit.test.js`,
  `tools/uat-local-stack.sh`, `tools/uatLocalStack.test.js`. These are the document's whole Change list and the commit's whole stat.
- **Production lines.** I re-derived the count: `git diff --numstat b77bea8^ b77bea8` over the two production paths gives 8 for
  `website-dependency-audit.js` and 8 for `uat-local-stack.sh`, **16** in total (GLOSSARY, "Production line"). That is under 20, so
  there is no QA Phase 2 and nothing goes to steering about the count.
- Orphan check: `code-review/` did not exist before this document, so there were no orphans.

## Architecture Alignment

**System Architecture Reference**: `agent-output/architecture/system-architecture.md`. It exists (`ls -d` and `git ls-tree HEAD --
architecture/`).
**Alignment Status**: ALIGNED. Nothing under `architecture/` names either tool: `grep -rlE 'website-dependency-audit|uat-local-stack'
architecture/` gives 0 files. The fix keeps each tool's own idiom. The audit routes its new `git ls-tree` read through the file's existing
`check()`/`gitIn()` pair, so a failed read fails the run with the same message form. The stack script changes only the flag at its two
existing removal sites.

## TDD Compliance Check

**TDD Table Present**: the fixer document has no table titled "TDD Compliance". Its Test section records the red-first runs per case
(red at base `1cd8274e`, green at `b77bea8`) and one control per preserved behaviour. That matches the fixer route's document form.
**All Rows Complete**: Yes. Each preserved behaviour named in Change has a control, and I re-ran every one (below).
**Concerns**: none. Doubles: the pnpm stub is loaded the way production loads pnpm (`--pnpm <path>`), git is real, and the docker stub
is loaded through `ULS_DOCKER`. The fixer's real-docker probe and my own (below) show what the stub's recorded `-fv` means. All four tests
are spec-form, none bug-form.

### Runs at the reviewed SHA (brief: both test files and the red tests)

Instrument: `verification/fix-record-tool-defects/review/run-suites.sh`, run as `run-suites.sh b77bea8 1cd8274e <scratch>`. It makes one
`git archive` export of `tools/` per form. The **red** form puts `b77bea8`'s tests over `1cd8274e`'s two production files. Output:
`verification/fix-record-tool-defects/review/runs-b77bea8/` (`exits.tsv` plus one file per run).

| Form | File | Exit | tests / pass / fail |
|---|---|---|---|
| tip | websiteDependencyAudit.test.js | 0 | 27 / 27 / 0 |
| tip | uatLocalStack.test.js | 0 | 111 / 111 / 0 |
| red | websiteDependencyAudit.test.js | 1 | 27 / 25 / 2 |
| red | uatLocalStack.test.js | 1 | 111 / 104 / 7 |

Red failures, read from the run files:
- **Audit, "audits a released ref that has no pnpm-workspace.yaml and no patches/ …"**: fails with the production error, `git archive:
  exit 128 fatal: pathspec 'pnpm-workspace.yaml' did not match any files`.
- **Audit, "fails naming git ls-tree …"**: fails because the base has no `ls-tree` read. This case was added after the fixer's red run,
  and it also turns red under its own control (below).
- **Stack**: the `down` case and the six undo cases, matching the fixer's record.

The fixer's 26/1 red figure predates the ls-tree case, so 27/2 here reconciles with it.

### Controls reproduced

I re-ran the fixer's driver myself, unchanged: `verification/fix-record-tool-defects/controls.sh` with `mutants.json` at `b77bea8`, under
`systemd-run --user --scope -p RuntimeMaxSec=1800 -p MemoryMax=4G -p TasksMax=1024`. Output:
`verification/fix-record-tool-defects/review/controls-rerun-b77bea8/table.tsv`.

The table is identical to the fixer's: unmutated 138/138 exit 0; `required-paths-made-optional` 2 fail; `present-optional-paths-not-exported`
17 fail; `ls-tree-failure-unchecked` 1 fail; `undo-removal-keeps-volumes` 6 fail; `down-removal-keeps-volumes` 1 fail.

Each mutant was read back from its export by `diff` against `git show b77bea8:<file>` (`readback.txt`). Each one shows exactly its one
intended replacement.

The severity floor is met. These are the preserved behaviours and the test that each control turns red:

| Preserved behaviour | Test that turns red under the control |
|---|---|
| A missing required path fails the run naming `git archive` | the two "fails naming git archive and the path …" cases |
| Optional paths the ref has are still exported | 17 cases whose release carries both optional paths |
| A failed optional-path read fails naming `git ls-tree` | "fails naming git ls-tree … tree cannot be read" |
| The undo removes the volume | six undo cases |
| `down` removes the volume | the `down` case |

`mutation-run.py` was not used: the fixer recorded it refusing the tree over a tracked `.pyc`. The driver above is the definition's
fallback (`git archive` exports).

### Adversarial execution — `down`, an irreversible delete, against real docker

**Process whose output is the evidence:** the reviewed `uat-local-stack.sh` (`git show b77bea8:tools/uat-local-stack.sh`) run against
the real docker daemon. The instrument is mine and the artifact is not.

**Module-scope branches:** the script parses `ULS_ENV_FILE`, refuses a host that is not loopback, and reads `ULS_DOCKER` (unset, so real
docker). The env file was a scratch file with a loopback URL, so `website/.env.local` was never read. A container named
`hooks-postgres-local` was absent before the run (the probe aborts otherwise).

**Input class:**
- container state at the tool's name: absent; no label; label `hooks.uat-local-stack=0`; the tool's label `=1`;
- crossed with the mounts on that container: the image's anonymous volume, a named volume, a bind mount.

**Oracle:**
- the tool's exit code and message;
- `docker inspect` of the container;
- `docker volume inspect` of the anonymous volume and of the named volume;
- the bind directory's marker file.

**Instrument:** `verification/fix-record-tool-defects/review/probe-down-real-docker.sh <sha> <scratch>`.

| Case | `b77bea8` (`probe-down-b77bea8.txt`) | Control at base `1cd8274e` (`probe-down-1cd8274e-control.txt`) |
|---|---|---|
| absent | exit 0, "no container" | same |
| no label | exit 2, refused; container, anon, named and bind all PRESENT | same |
| label value 0 | exit 2, refused; all PRESENT | same |
| tool's label | exit 0; container GONE, **anon GONE**, named PRESENT, bind kept | container GONE, **anon PRESENT** |

- The control discriminates: base leaves the anonymous volume and the fix removes it.
- `-v` reaches neither the named volume nor the bind mount.
- Both refusals hold before any mutation.
- Residue after each run: 0 probe containers, 0 probe volumes; `docker volume ls` is 0 before and 0 after.

The undo path was not run against real docker. Its target is the id list from the call's own label filter, and its argv is covered by
the six stub cases and their control.

### Audit export against the real website ref

Instrument: `verification/fix-record-tool-defects/review/probe-export-real-ref.sh <sha> <scratch>`. It runs the tool at a given SHA over
website `origin/master` = `4dcbf7d`, with a stub pnpm that records the exported file set and returns zero advisories. The inbox, state
and dispositions are scratch copies, so this is not the excluded real audit: no `pnpm audit` ran.

- **`b77bea8`**: exit 0. Exported `./package.json` and `./pnpm-lock.yaml`. `ls-tree` finds neither optional path at the ref.
- **`1cd8274e`**: exit 1 with the production error.

The real `INBOX.md` and the state file hash the same before and after (`probe-export-b77bea8.txt`, `probe-export-1cd8274e.txt`).

### Sweeps re-run (block P1, P2)

Output: `verification/fix-record-tool-defects/review/sweeps-b77bea8.txt`, from `git grep` at `b77bea8` over `tools/`.

**P2:** `git grep -cE '(DOCKER|docker)"? rm -f([^v]|$)'` gives 0 files. The second instrument, every `rm` verb of docker in non-test
`tools/` files, gives 2 hits: `undo()` and `cmd_down`, both `rm -fv`. One `docker run` starts a container (`cmd_up`), and its two
removal paths are those two sites. **Blind spot:** the Docker API, `-v` on a continuation line, and a removal through `docker container
prune` or `compose` (`git grep compose` over `tools/`: 0).

**P1:** git verbs with literal path lists in non-test `tools/` give 2 hits, both in `exportLockfile` (the new `ls-tree` and the
`archive`). `EXPORTED` is gone, and `REQUIRED` and `OPTIONAL` have no other reader. **Blind spot:** a path list built in a variable with
no literal git verb on its line.

### Comments and conventions

`node ~/.claude/tools/convention-check.js` skips all four files, as the fixer recorded, so I ran `comment-gate.js --files … --tests`
directly over the `b77bea8` blobs (`review/comment-gate-b77bea8.txt`).

- **`.js` files:** none of the added lines carries a comment. The two prose comments it lists are in `uatLocalStack.test.js` at lines the
  diff does not touch (pre-existing, outside the diff).
- **`.sh` file:** outside the gate's extension set, so **unchecked by the tool**. Read instead:
  - The added header lines are the script's usage text.
  - The `# Review state: pending review at 1cd8274` line is the marker `fixer.md` requires on an unreviewed record tool.

## Sub-entry 1.1 — marker commit `0c740df` (Round 1)

- **Delta read:** `git diff b77bea8 0c740df -- tools`. The chain's paths carry one commit, `0c740df`, with 2 lines:
  - `website-dependency-audit.js`: `const REVIEW = 'reviewed'`. `REVIEW` has one reader, the `USAGE` text's `Review state:` line.
  - `uat-local-stack.sh`: the `# Review state: reviewed` comment line. It is never executed.
  
  No test file names either marker (`git grep` over both test files at `0c740df`: 0). Production lines added in this sub-entry: 1 per tool,
  so the largest round count stays 16.
- **Foreign commit in the range:** the range also holds `393f6801`, which adds two settings to `tools/check-repo.js`. That file is
  outside the chain's paths and is not under this verdict.
- **Run at `0c740df`** (`review/run-suites.sh 0c740df 1cd8274e`, output in `verification/fix-record-tool-defects/review/runs-0c740df/`):
  | Form | File | Exit | tests / pass / fail |
  |---|---|---|---|
  | tip | audit | 0 | 27 / 27 / 0 |
  | tip | stack | 0 | 111 / 111 / 0 |
  | red | audit | 1 | 27 / 25 / 2 |
  | red | stack | 1 | 111 / 104 / 7 |

  These counts are identical to Round 1.
- **Result:** the delta touches no behaviour and no finding's scope, so no new round opens. The Round 1 verdict, APPROVED_WITH_COMMENTS,
  carries to `0c740df`, and `Reviewed-At` moves there. CR-1 is unchanged and still routed.

## Findings

### Critical
None.

### High
None.

### Medium
None.

### Low/Info

CR-1 LOW Round 1
**Category**: Irreversible action. **Title**: `down` removes by name the container it checked by name.
- **Location**: `tools/uat-local-stack.sh`, functions `cmd_down` and `inspect`, at `b77bea8`.
- **Class**: A removal or stop the tool decides by a check on a container is addressed by the container's name rather than the id the
  check read, so a container swapped in between the check and the act is the one acted on.
- **Enumeration**: `git grep -nE '"\$DOCKER" (rm|stop)' b77bea8 -- tools/uat-local-stack.sh` gives 3 hits:
  - `cmd_down`'s `rm -fv "$NAME"`, in the class;
  - `undo()`'s `rm -fv "$id"`, id-bound, not in the class;
  - `undo()`'s `stop "$NAME"`, in the class but reversible.

  **Blind spot:** the predicate cannot see acts through `docker exec` or the API.
- **Issue**: this is a pre-existing shape. `b77bea8` makes its consequence irreversible: a swapped-in, unlabelled container's data volume
  is now deleted with it, where before it survived as a dangling volume. Magnitude: an unmeasured hypothesis. The window is the gap
  between two docker CLI calls and needs a concurrent remove and re-create under that name. The fixer document's precondition ("`down`
  removes only a container carrying the tool's label") holds at check time only.
- **Required Action**:
  - **Preferred (structural)**: `inspect` also reads `{{.Id}}`, and every act decided on its result addresses that id. A stub case
    asserts the id in the `rm` argv and is seen red with the name restored.
  - **Minimum**: the same change at `cmd_down` alone.
  - **Cost**: `inspect` has five call sites: `undo` (2), `cmd_up` (2) and `cmd_status`, plus `cmd_down`. Its parse
    `${line#* }` takes the whole remainder as the label, so the id must be added as a separately parsed field. With that done, `STATE`
    and `LABELLED` keep their values at every caller and no caller's behaviour changes.
- **Disposition**: ROUTED. It does not move the verdict and it is outside the block's scope statement. Its property is target binding,
  not P2. It goes to `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` (Owning-Stage fixer, Review-Trigger "when
  tools/uat-local-stack.sh is next edited after fixer chain fix-record-tool-defects closes"), and the content is written there.

## Verdict

**Status**: APPROVED_WITH_COMMENTS, at `b77bea8` (agent-output). Carried to `0c740df` by sub-entry 1.1.
**Rationale**:
- Both scope items are met at their sites, and the class sweeps find no other member in `tools/`.
- Each preserved behaviour has a control that turns its named test red, and I re-ran every control.
- Both suites exit 0 at the SHA, and the red tests are red at base.
- The irreversible delete was attacked against real docker with a discriminating control.
- The one finding is LOW and pre-existing in shape, and it is routed.

This verdict reads the rulings block 2026-11-28T21:35:27Z and the implementation document at `90d34fc9`. A change to any of the four
chain paths after `0c740df` expires it.

## Required Actions

None before the push. CR-1 is carried by its handoff.

## Assumption Not Checked

Round 1. This review assumes that `pnpm audit --prod --json`, run over an export holding only `package.json` and `pnpm-lock.yaml` of
website `4dcbf7d` (no `pnpm-workspace.yaml`), returns an audit with an `advisories` object. It does not test that: every run here used a
stub pnpm, and a real audit run is excluded by the block.

- **Falsity signature:** the next 06:43Z line in `~/.local/state/website-dependency-audit/cron.log` reads `website-dependency-audit
  failed: pnpm audit gave no advisories …`, written by `main`'s `console.error` from `runAudit`'s throw at `b77bea8`, and the run appends
  a failure entry to `INBOX.md`.
- **Release form:** crontab line 81 runs the tool from the record's working tree, which already carries `b77bea8`.
- **Count before release:** `cron.log` has 8 lines. The 3 failures are 2026-11-26, -27 and -28, all the `git archive` pathspec error.
  The last good run was 2026-11-25, with 57 advisories at website `5ec0621`.
- **Owner:** `steering-hooks-cleanup`, through the record's inbox processing that reads the failure entry. Named again in Next Steps.

## Next Steps

- No QA Phase 2 and no devops: there are 16 production lines and the stage set has neither.
- `steering-hooks-cleanup` reads this document and pushes the record's `master` (no `.github/` directory: `ls -d .github` fails, so the
  push deploys nothing). It also owns the Assumption Not Checked above, through the next 06:43Z run's `cron.log` line or `INBOX.md`
  entry.
- The `pending review at 1cd8274` markers in both tools (`REVIEW` in `website-dependency-audit.js`, `# Review state:` in
  `uat-local-stack.sh`) are set to `reviewed` after this verdict, per the fixer document's Handoff. That edit is the fixer's. A
  marker-only change takes a scoped sub-entry check here if steering asks for one.
- CR-1: `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`.
