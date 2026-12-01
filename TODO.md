# TODO — Agent Output

What is not started. Any session may append. **Resolution is deletion, not a tick** — the memory is
the change it caused: the edit, the commit, the file that now exists.

This file holds work an agent could do. Decisions only the owner can take go in `OPEN_QUESTIONS.md`.

---

## Put the competitor-research feature selection to the owner — last

Lodged 2026-11-11 by `steering-queue-hooks`. `research/competitive-feature-landscape-2026-11-08.md`
still waits on his pick of S1 to S33 (and R0). His words when asked on 2026-11-11: "move this to the
end of questions and after any other work in this project is completed. in other words, this new
stuff is planned after the existing items are handled" (`steering/queue-hooks-rulings.md`, selections
1 to 4, prompt 2). Do not put it to him while other work in this project is open; when none is, ask
which items to plan, or none and the research closes.

## website lint debt in `src/utils/index.ts` and its resolver test

Lodged 2026-11-11 by `steering-queue-hooks` from an inbox entry of
`code-reviewer-fix-website-save-gate-embeds` (its CR-3). 34 eslint findings at website `6d78b19`: 2 in
`src/utils/index.ts` (`import/no-cycle`, `no-nested-ternary`) and 32 formatting findings in
`src/utils/__tests__/utils.disposition-resolver.test.ts`. Capture:
`verification/fix-website-save-gate-embeds/code-review-round1/lint-base-6d78b19.txt`. The reviewer
ruled the save-gate fix lint-neutral against them. A chore for the next website effort that touches
either file; the `import/no-cycle` one is a module-structure question, not a format fix.

## `check-repo.js` CHECK 4 has no stage suffix for two artifact kinds stages actually produce

Demoted here from `INBOX.md` 2026-08-25 by steering-hooks-013-3, its author's ask having been
*"nothing blocking"*. **Verified at the tree by that author before filing**, not relayed.

`STAGE_SUFFIXES` (`tools/check-repo.js:545`) maps `deployment/` to the single suffix `deployment`, and
the match at line 577 accepts only `rest === s`, `rest.endsWith('-'+s)` or `rest.includes('-'+s+'-')`.
So under `deployment/` the only legal basename tail is `-deployment`. Three SCOPE failures follow, two
readiness documents and one carry-forward code-review pass.

**It is a model gap, not a naming error.** A readiness assessment is produced *before* the release act
and can return NO-GO; the record is produced *by* it. Naming a readiness document `-deployment` would
make the checker pass by making the corpus wrong, and `STAGE_ORDER` would then order two unlike
documents as the same stage. **Both devops sessions independently declined to coin a name to satisfy
the validator, and each disclosed the failure in its own document.** That call was right and is not
being revisited.

**Not fixed, and here is what fixing it needs.** The obvious candidates are `-readiness` under
`deployment/` and something for a carry-forward pass under `code-review/`. **Adding a suffix silently
blesses whatever name is chosen for every future document**, so it is a convention decision, not a
patch. `tools/` is source: **the change needs the owner's approval, and the convention should be
settled before it is asked for.**

## `verification/` needs a convention: a probe directory must not hold an editable second copy of a file the tree executes

Proposed by `qa-hooks-013-3` 2026-08-25 **with its reason and deliberately not enacted** — it judged enacting
it mid-chain to be displacement while the observation count stands at zero, and I agree. Recorded here so
the proposal survives the session that made it.

**The incident it generalises.** QA's independent oracle was adopted into `website/src/utils/__tests__/`
and a copy remained under `verification/013/probe-qa-verify-rider2/`. Two review findings were then
corrected **in the copy only**. Three stages — QA, `uat`, and this thread — reported or relied on a fix
that had not shipped; `code-reviewer-013-4` caught it by measuring the tree (`grep -c "D13"`: shipped
**0**, probe **5**; 186 lines against 215). **No behaviour was affected** — all sixteen `id`/`expected`
pairs were byte-identical — so the whole cost was to the record.

**Why every existing safeguard missed it**, which is the part worth keeping: **every instrument in that
directory hashes or compares the copy against itself.** None asserts anything about the shipped file, so
all of them are tuned to detect a copy falling **behind**. `uat`'s formulation: *"a copy that lags looks
wrong on inspection; a copy that leads looks like progress."* The reviewer placed it as `probe-cr1` /
`probe-cr10`'s fossil defect **running in reverse**.

**QA's three proposals, in its own order of preference:**

1. **A probe directory must not hold an editable second copy of a file the tree executes.** Its sentence:
   *"the moment my oracle was adopted into `src/utils/__tests__/`, my copy stopped being an instrument and
   became a rival."*
2. **Where a copy must exist, its manifest hashes the SHIPPED file**, so it fails on divergence in
   **either** direction.
3. **Cheapest and best: keep a pointer and a SHA, not a copy. A pointer cannot run ahead.**

**Not decided.** `verification/`'s scope was ruled by QA at P3.16 — the directory is the chain's, and each
stage indexes its own instruments — so a convention over it is the agent-output domain's to set, and it
binds every future chain's probes. It should be settled deliberately rather than as a fix round.


## Seven of the owner's eight 013 checks were never traced back to a milestone criterion

Raised by `qa-hooks-013-4` as its §V.38 Assumption Not Checked, 2026-08-25, and routed to steering as the
party that lifts operator text into `OWNER-QUEUE.md`. **Owned by the planner** — a check that must bind
enters by plan revision, not by queue text alone.

**The gap.** `Criteria-At` names one artifact; the owner executed **eight** checks. QA's Blocking Release
Condition register is the mapping from those checks back to milestone criteria. **QA traced item 8 by
hand** (BC-4 → M3-c, `Milestones` byte-identical rev 49→50). **Items 1–7 it did not trace.**

**QA's stated falsity signature:** the owner executes an item, it fails, and no plan criterion and no QA
assertion corresponds to what he ran — *"the failure has nowhere to land and gets settled by argument over
whether it was really a criterion."*

**Why this is parked rather than commissioned.** Two reasons, and the second is the load-bearing one:

1. **All seven passed.** The signature QA names requires a failure, so for these seven it can no longer
   fire. What remains is record integrity — the chain would claim criteria were validated by checks whose
   binding to them was never established — which is a retrospective concern, not a release blocker.
2. **Commissioning a planner pass would expire both freshly re-issued verdicts.** QA re-anchored to plan
   rev 50 at `4600880` and `uat` at rev 45; a plan write moves the criteria axis and expires them again.
   **Steering did exactly this tonight by accident** — a D53 registration pass one minute after a gate was
   issued — and the cost was a full re-issue round on both stages. Doing it deliberately, to bind checks
   that have already passed, would be a worse version of the same mistake.

**The analysis does not require a plan write; only binding the result does.** The seven traces can be
derived against the existing register at any time and registered later, so this does not have to wait for
a quiet moment in the plan.

**Do it before the next chain's click-through, not after.** QA's point stands in general even though it is
mooted for these seven: tracing is cheap in advance and unsettleable in arrears.

## This repo has no roadmap and no release tracker, across twelve chains

Established by the roadmap pass 2026-08-25 by direct listing: `agent-output/roadmap/` holds **only
`.gitkeep`**. No Master Product Objective, no epics, no release tracker — and none under another name
(`INDEX.md` is generated from front-matter and carries no version, commit or release identifier).

`README.md:107` describes `roadmap/` as holding the Master Product Objective, priority-ordered epics and
the release tracker. **That expectation has never been populated.** Plan 013's own header records the
effort as owner-directed through a handoff rather than through an epic.

**The consequence that reaches beyond the directory**: devops' §16.9 next-actions name *"the roadmap
subagent — the release tracker needs updating"*, so a downstream stage now routes work to an artifact
that does not exist. That will recur every chain until it is settled.

**Three ways out, as the roadmap stage ranked them:**

1. **Rule that this repo does not keep a roadmap**, and stop devops' next-actions naming the stage.
   Cheapest and consistent with twelve chains of practice. **The roadmap stage's own recommendation.**
2. **A tracker-only `roadmap/release-tracker.md`** — no Master Product Objective, no epics, recording 013 <!-- check-repo:ignore — names a path that is absent on purpose: an option's proposed file, never created (project cleanup 2026-11-10) -->
   forward with earlier chains left blank rather than backfilled. A new landmark document with a
   permanent maintenance cost.
3. **A full `product-roadmap.md`** — **blocked outright**: its Strategic Vision and Master Product
   Objective are owner-only fields, so no agent can author the one field the document exists to protect.

**Owner-only.** The roadmap pass could not establish whether a roadmap has been deliberately withheld
here or simply never started — nothing in the repo distinguishes those, and it correctly declined to
create one either way.

## `check-repo.js --status`'s FAILING/BLOCKING flag is 0-for-5 — every flag on this repo is a false positive

Measured 2026-08-25 by `steering-hooks-012-2`, prompted by `uat-hooks-012-2`'s U-12. Command:
`node tools/check-repo.js --status`. The flag renders only in `--status`; the default run never
shows it, which is why it goes unnoticed.

**Five flags, none indicating anything actionable.** Precision owed to `uat-hooks-012-2`, which
corrected an earlier overreaching form of this line: **four of the five sit on chains that are
closed; chain 012 is an OPEN chain with seven open documents**, and it is the flagged *document*
that carries `Status: Released`. The conclusion is unchanged — every flagged document is at a
released or terminal state — but "all on closed chains" would be false.

| Flagged | Why it fires | Real state |
|---|---|---|
| chain 012 `planning` | `REJECTED`, narrating review rounds 1 and 2 | Released, UAT-approved unconditional |
| chain 013 `qa` / `uat` / `deployment` | historical verdict text | chain CLOSED and released |
| chain 5 `qa` | `Status: QA Failed` | fully closed chain; superseded by a second `qa` doc |

**Three independent causes, all in `tools/check-repo.js`:**

1. **No notion of negation.** `FAILING` (line 663) is a bare alternation including `NOT[ _-]EXECUTED`,
   tested against `status + " " + detail`. UAT's `Status-Detail` said **"16 EXECUTED, 4 SUPERSEDED,
   0 NOT EXECUTED"** — *the clause announcing that nothing is blocked rendered the chain as
   `⚠ FAILING/BLOCKING`.* UAT fixed its own field in the round it was found (`4bd552e`); the matcher
   is unfixed and the next such field will do it again.
2. **No notion of tense.** `Status-Detail` legitimately narrates closed review rounds, so a chain
   that was rejected at round 1 and approved at round 6 reads as failing forever.
3. **Inconsistent closed-handling.** Line 702 pushes the flag regardless of `d.closed`; line 720
   filters `!d.closed`. Same predicate, two behaviours in one function.

**Why it is worth closing.** A gate that is wrong every time it fires trains readers to ignore it,
and this repo already has one recorded instance of that disease — `OPEN_QUESTIONS.md` item 1, where
`build-index.js --check` can never pass on the committed form. Two red-by-default instruments is a
pattern, not a coincidence. The failure mode is not noise: it is that a *real* blocked chain would
be indistinguishable from the four standing false positives.

**Requires the owner's approval before landing** — `tools/check-repo.js` is source code off a chain
branch, so it falls under the standing gate rather than the agent-output-document exception.

**Explicitly NOT the fix**: rewording chain 012's planning `Status-Detail` to avoid the word
`REJECTED`. That record is accurate; editing an accurate record to satisfy a naive matcher is
corrupting the record to please the instrument. If the owner nevertheless wants the field reworded,
it is the planner's body text and needs a planner pass, not a steering registration.

## The record tools' tests have no stated naming convention

`tools/recordEntrypoints.test.js` and `tools/uatLocalStack.test.js` are `node --test` files; the
Test Conventions in `CLAUDE.md` are scoped to `website`. Under that scope one new title ("… documents
of chains before 012 …") would match the bare-`0NN` ID-token class. Either state that the record
tools' tests fall outside the conventions, or say which rules bind them. Raised as residue by
`qa-hooks-record-engine` (`qa/closed/fix-hooks-record-shared-engine-qa.md`, Residue) and by the code
review's CR-4; lodged by `steering-cleanup-hooks`, 2026-11-10.

## Take over three open carriers whose route names a steering thread (retired `steering-roadmap-hooks`)

Lodged 2026-11-21 by `steering-roadmap-hooks`, which the owner retired. The next hooks steering thread becomes the owning stage of
these. Each waits on its own `Review-Trigger`, so nothing is due until a trigger fires:
- `handoff/website-018-standing-risks-save-toast-and-lint-stack-2026-11-20.md` (Owning-Stage `steering`).
- `handoff/website-trpc-batching-refusal-outside-caller-read-2026-11-21.md` (Owning-Stage `steering`).
Start from `steering/website-deps-review-rulings.md`, block "2026-11-21T03:42Z — retire" and the blocks after it.

## website editor: nested formatting loses the outer style (fixer chain `fix-decorator-nested-styles`, after 9f)

A run following a sibling inside an outer run loses the outer run's style (`||**a** __b__||`: `b` without spoiler), 3,641 of 7,137
grammar-oracle rows (`verification/fix-decorator-offsets/code-review/tip-e6a5766/oracle-tip.json.gz`); the code-line analogue (a nested
highlight scope whose outer scope is a line's first range: python `f"a {b} c"`, ruby `"a #{b} c"`, `/** @param */`, fixer's
`round6/nested-probe.out`); CR-6 (zero-length highlight.js scopes, 2 of 193 languages); and the emoji chain's CR-3 (the decorator emits ranges past the line's end
on some lines with `#`: 3 probe rows at website `c2fee5c`, 20 at base `febf20e`, `code-review/fix-emoji-pretransform-widths-code-review.md`,
record `b7f2aac4`). Pre-existing; display only. Rulings
`steering/fix-decorator-offsets-rulings.md` blocks 21:21 onward. Also from the emoji chain, both display only and the same at base: the
`_` inside a renamed `slight_smile` pairing with a user-typed `_` (3 of 1,662 probe rows, `code-review/fix-emoji-pretransform-widths-code-review.md`
line 115, record `83e02c84`); and the static (unfocused) render of `wow :ok🙂 hi` showing 🆗 + `slight_smile: hi`, since the static
parser's rename manufactures `:ok:` (`qa/fix-emoji-pretransform-widths-qa.md` line 83).

## website proxy: the `/preview` matcher entry runs the proxy where nothing reads its header (fixer chain, after 9e)

`src/proxy.ts`'s matcher still lists `/preview`. The proxy sets `x-pathname`, and its only reader is imported by the message layout, so on
`/preview` the proxy runs for nothing (the code review's CR-1, LOW, `code-review/closed/fix-middleware-dead-matcher-code-review.md`, record
`4823fb3`). Ruled not to ride that release: `steering/fix-middleware-dead-matcher-rulings.md` block "2026-11-22T17:40". Carried under his
"fix everything" (effort rulings block "2026-11-22T04:50"). Carrier added on the batch retrospective's item 1
(`retrospectives/fixes-2026-11-23-steering-hooks-fixer-retrospective.md`).

## website editor tests: lift the decorator chain's comparison corpus and editor-walk runner into the suite (fixer chain, after the editor fixes)

The batch retrospective's recommendations 1 and 6 (`retrospectives/fixes-2026-11-23-steering-hooks-fixer-retrospective.md`): every review
or QA catch in its seven chains came from a wider instrument than the fixer's own cases — the grammar-oracle corpus, a seeded random probe,
mutants. Their inputs sit chain-local under `verification/fix-decorator-offsets/`. A suite case driving the real parser over that corpus
(literal oracle, axiom E) would carry them into every later editor fix. Website test work; carried under "fix everything".

## Take over the hooks fixer queue and its carriers (retired `steering-hooks-fixer`)

Lodged 2026-11-25 by `steering-hooks-fixer`, which the owner retired with `/retire`. Plan 019 is released, and no chain is in flight. A new
hooks steering thread starts from `steering/fixer-queue-2026-11-21-standing.md` (read whole), then
`steering/fixer-queue-2026-11-21-rulings.md` from block "2026-11-25T18:13Z — /retire run by him: inventory" to the tail.
- **The fixer queue** (his commission, standing entry 1, "fix everything", entry 2), not started: website v1 `id: Number(m.id)` precision
  (`messages.ts:40`, `[id].ts:42`); the `/preview` matcher above; and the items on `handoff/website-leftovers-outside-the-formatting-region-2026-11-25.md`
  (dead `hasThumbnail` prop and CSS, the generator 304 on a revisited `/preview`). For each: a re-sweep at `origin/master`, a refutation,
  a determination, the coordinator's go for the tree switch, then `chain/<slug>`.
- **Carriers this thread owned:**
  - `handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md`: trigger is the first user report or the rebuild's scoping.
  - `handoff/website-leftovers-outside-the-formatting-region-2026-11-25.md`.
  - `handoff/website-trpc-batch-size-and-deps-review-leftovers-2026-11-20.md`: items 4, 5 and 7, routing.
- **This thread's open TODO items:**
  - Batches c and e used the pathspec `src/**/__tests__/**`, missing `src/__tests__/` (unchecked).
  - Handoff 5b19c3e4 (emoji picker): `discord-test-browser` for the guild-picker limb; the IME limb needs a phone.
  - F-7 (handoff 017): a per-frame focus sampler with a browser-walker at its next touch.
  - A stale `.next/types/validator.ts` makes the in-tree typecheck exit 2 (build output, held).

## Take over the hooks-cleanup carriers (retired `steering-hooks-cleanup`)

Lodged 2026-12-01 by `steering-hooks-cleanup`, which the owner retired with `/retire`. No chain is in flight. All three record-tool
builds he chose on 2026-11-28 are released (`handoff/closed/record-tool-builds-chosen-2026-11-28.md`). A new hooks steering thread starts
from `steering/hooks-cleanup-standing.md` (read whole), then `steering/hooks-cleanup-rulings.md` from block "2026-12-01T10:22:21Z —
HIS COMMAND, typed in this session: `/retire`" to the tail.
- **Carriers this thread owned (Owning-Stage steering).** Each fires at the next `tools/walk-harness/` scoping or edit, which PI008's M12
  (the walk runner) may be:
  - `handoff/walk-harness-serve-wiring-2026-11-30.md`. Its first step file is B-1's sign-in walk (retrospective Recommendation 6).
  - `handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md`.
  - `handoff/walk-harness-signalled-run-ends-pass-2026-11-29.md`.
  - `handoff/walk-harness-killed-run-browser-temp-dirs-2026-11-29.md`.
  - `handoff/walk-harness-first-live-write-walk-relay-2026-11-29.md`.
- **This thread's open TODO items:**
  - QA's six step-file survivors from `record-walk-harness` are lodged only in `verification/record-walk-harness/README.md`. Decide
    whether they need a handoff.
  - Not recorded in its document: the 06:43Z (2026-11-29) audit run shows `fix-record-tool-defects`' Assumption Not Checked holds true.
  - The retrospectives `retrospectives/fixes-2026-11-29-steering-hooks-cleanup-3-retrospective.md` and
    `retrospectives/fixes-2026-11-30-steering-hooks-cleanup-retrospective.md` stay Active. Pi is his word alone.

## Scheduling for Hooks.gg — start a steering thread when he says open the chain

Lodged 2026-12-01 by `steering-hooks-new2` (retired). The owner's decision is in `OWNER-QUEUE.md`, held by `steering-coordinator`.
A new thread starts from `steering/scheduling-research-rulings.md`: read every block, and the "Requirement ledger" section, which
holds 322 rows, all uncarried. That file also has the research, at `research/scheduling-groundwork-2026-12-01.md`, and the design,
at `architecture/scheduling-sender-architecture-findings.md` and in system-architecture.md D-007. The briefs for the stopped
researcher-scheduling and architect-scheduling sessions are in `steering/hooks-new2-briefs/`, and their Resumption States are in their
own Checkpoints. The thread's first act is the scoping determination (steering.md), with the coordinator's go for the website tree.
Related: the item above about the competitor-research selection (S1–S33) covers scheduling as S1, S2 and S26, so settle the two
together.
