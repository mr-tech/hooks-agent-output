---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Status-Detail: "Written after the chain's close-out; awaiting pi on the owner's scheduling. Nothing else is owed by this document."
---

# Retrospective 020: The editor rebuild (the website's Slate layer on Discord's model)

**Plan Reference**: `agent-output/planning/closed/020-slate-editor-rebuild.md` (Revision 15, Status Released)
**Date**: 2026-11-28
**Retrospective Facilitator**: retrospective (`retrospective-020`, a subagent of `steering-020`)

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-28T04:33 | steering-020 (brief in its spawn message) | Retrospective for plan 020 after its close-out | Written from the closed chain documents, the rulings file and the two cost readouts. Value delivered against the value statement as restated at revision 15. Ten recommendations; four of them add this chain's sightings to tool items already filed in `~/.claude/agents/TODO.md`. No handoff created. |

## Summary

**Corpus**:
- **Read whole by this session:**
  - `steering/020-rulings.md` (lines 1 to 1037, which end at block 2026-11-28T03:36Z) and `steering/020-standing.md`;
  - `uat/closed/020-slate-editor-rebuild-uat.md` and `deployment/closed/020-slate-editor-rebuild-deployment.md`.
- **Read through helpers, with spot reads by this session:**
  - The plan, critique, architecture findings, analysis, M2 implementation, code review and QA documents were extracted by four `general-purpose-sonnet` helpers. Their reports are at line-numbered paths in this session's scratchpad.
  - The handoffs, INBOX.md, and the 018 and 019 retrospectives' recommendations were extracted by one `general-purpose` helper.
  - Spot reads: plan lines 1-12 and 172-186; QA lines 955-965; INBOX.md lines 72-78; `architecture/website.md` and `architecture/system-architecture.md`, their 2026-11-26 to 11-28 rows.
  - A count or finding taken from a helper report is cited to the document and line the helper named. It was re-read here only where this document says so.
- **Measured here:**
  - The cost readouts (`cc-usage.py chain`, § Cost).
  - `git diff --numstat` over the shipped range.
  - `check-repo.js`.
  - The `~/.claude/agents/TODO.md` rows V-123, V-124 and the tools section.
- **Outside the corpus (unverifiable by construction, not refuted):**
  - Words and rulings given in a chat that no block records.
  - The statbot record's `steering/coordinator-rulings.md`, which the blocks cite and this session did not read.
  - The steering thread's block-less turns after 03:36Z: the release turn and the handoff closures at 04:24Z.
  - The test-case scoring running beside this document.
  - Any defect a stage corrected before writing.
  - The roadmap: `roadmap/` holds only `.gitkeep`, and the plan header names no epic.

**Value Statement**: "As a Hooks user editing a Discord message, I want the message editor to keep its code blocks, quote lines and emoji right after every edit, without an error, a lost keystroke or a long pause, and to show a loaded message exactly as it shows the same text typed, so that a long message is as safe to edit as a short one and the editor shows what I wrote whichever way it arrived." (plan lines 172-174). Its "long pause" paragraph was restated twice by his selections, D-9 and D-14 (plan line 183).

**Value Delivered**: YES, against the value statement as restated at revision 15.
- UAT's fix-round pass at website `4dcbf7d` walked every saved-text row and passed it (uat lines 56-86, 121-134).
- The stated limits are X-21 (typing speed at parity, not faster) and X-22 (b) (a range grabbed by its picture moves only the picture).
- B-8's post-deploy read is still open on its carrier. It gates nothing.

**Implementation Duration**:
- 37 h 41 min from the last pre-code approval (critique cycle 4 APPROVED, plan R-24, 2026-11-26T13:48) to UAT APPROVED FOR RELEASE (R-44, 2026-11-28T03:29).
- 50 h 02 min from the scoping determination (rulings block 2026-11-26T02:15Z) to the push (2026-11-28T04:16:44Z).

**Overall Assessment**:
- **What shipped.** The rebuild shipped as designed: one builder, passes after each change, per-line emoji, and the hidden quote marker. Production lost 397 lines net (+486 −883, 13 files), and the release went out with a re-derived rollback.
- **Where the time went.** Most of the elapsed time went to three things, not to building:
  - Nine plan revisions in the 11½ hours before code, four of them reworking one limb.
  - About 8½ hours waiting for him to launch an Opus implementer twice, because `tmux-agent spawn` cannot set a model.
  - A UAT failure (UAT-1 HIGH) on a criterion row that QA's headless drive had already seen fail at the tip. QA routed that row to a walk and did not report it as a finding. The resulting fix round ran from 16:31Z to 00:36Z, about 8 hours.
- **Owner questions.** The speed sentence reached him twice: the first figure he chose rested on a single, unpaired browser reading.

## What Went Well and What Didn't (process focus: workflow, collaboration, quality gates)

**Went well**
- **Refutation before every owner prompt.** Steering briefed `general-purpose-sonnet` helpers with the conclusion alone, before putting a prompt to him. It changed or confirmed what reached him at least six times:
  - the iPhone keyboard route was partly refuted (blocks 03:02Z, 03:55Z);
  - the launch-route conclusion was partly refuted (13:46Z);
  - AN-7's stop was released on the helper's own ABBA runs, widened to the empty and plain fills on the architect's AF-10 (10:14Z, 13:22Z);
  - UAT-1 and UAT-2 were reproduced on production (14:13Z, 17:21Z);
  - UAT-6's medians were recomputed (03:34Z).

  UAT-2's production reproduction (2 of 6 runs) is what let him put it in the fix round, not ship it as a limit.
- **The three-revisions rule stopped the churn.** The Fragments drag write and AC-2.11 changed at revisions 5, 6 and 7, and each fold opened a new sub-HIGH item. Steering's decision (blocks 13:33Z and 13:41Z) limited that limb to one more narrow round. Steering recorded the implementation start at 13:45Z, as soon as it read revision 8's approvals.
- **The oracle standard was applied as a read, not an inference.** His words "In all cases, do what Discord does, if able" (D-7) were met by reads of Discord's box:
  - AN-8: 16 of 16 quote routes;
  - the arrow and click walk (block 21:51Z), which overturned the plan's own AC-2.6 click row before code was written for it.
- **Release discipline held.**
  - Devops re-derived the deploy mechanism, re-ran the rollback on a scratch clone (21 reverts, tree equal to `48eb60a`'s), and dry-ran the move with the QA record.
  - It read Vercel's build from `4dcbf7d` and checked the served wasm hash against the tip's build.
  - It swept the eight chain documents for owed items (99 rows, 7 uncarried, each then carried). All of this is in deployment lines 116-197.
- **Memory caps held under heavy box contention.** The oom-killer count rose from 8 to 44 during the chain. Steering read each new kill and attributed none to a 020 run after 17:33Z (blocks 08:13Z to 2026-11-28T01:29Z). One kill came in a box-wide out-of-memory while the implementer's capped suite was the heaviest job (17:35Z). After it, one heavy job ran at a time, with `--maxWorkers` set.

**Didn't go well**
- **A failing criterion row left QA as a walk, and QA declared Complete.**
  - At about 05:20Z on 11-27, QA's node row for AC-2.6's "a caret placed inside an emoji element" failed at the tip, and the same drive failed at `48eb60a`.
  - QA reasoned that the browser places the caret through the DOM, so the node case "could only pin the headless path". It did not commit the case and minted the walk row B-14 (qa lines 961-962, read here).
  - QA Complete followed at 13:02Z. UAT walked B-14 at 14:06Z and failed it (UAT-1 HIGH).
  - Between the first red and the walk, QA never put the row in a browser, though it held the test-account browser for other reads that day.
- **A criterion's expected value came from research inference under an oracle standard.** AC-2.6's click row and B-14's `a🙂zb` cited research P1-9. Discord's box selects the emoji on a click (block 21:51Z), so the row's expected value was wrong as well as unmet. Revision 13 (D-12, D-13) rewrote it after UAT. M1's oracle reads (AN-8) covered curly quotes only.
- **A single unpaired timing reached him as a comparison.**
  - UAT's first pass stated "46 to 63 ms … production reads 60 to 83 ms" and assessed "the rebuild is faster" (uat lines 207, 276-277). Those were separate runs, not alternating ones.
  - That figure became the premise of his 16:31Z choice (D-9). UAT's alternating run at `4dcbf7d` read 72.05 against 72.0 ms (UAT-6), and the sentence went back to him (D-14, 03:36Z).
  - Steering's own block 03:32Z names the miss: "An alternating run would have caught it."
- **An Opus launch cost about 8½ hours of owner waits.**
  - V-123 needs the implementer on Opus. `tmux-agent spawn` passes no model (blocks 13:45Z, 13:46Z), so each launch was his: 13:46Z to 17:19Z, and 16:31Z to 21:29Z.
  - Block 21:29Z: "Between 17:53Z and 21:29Z every next act waited on him."
  - The same gap kept V-124's Opus leg from running at all: every critic row in the readout is on the pinned model, and none on Opus (§ Cost).
- **M2's cap fired unseen for about two hours.** Review and QA hours passed implementation hours at about 12:07Z, during QA Phase 2. Steering's 12:28Z checkpoint and its 12:54Z and 13:24Z checks did not evaluate the cap; it was applied at 14:09Z (block 14:09Z, the thread's own error).
- **A value-statement question was left out of a prompt.** Block 14:13Z told him that UAT-2 would ship as a limit, but did not put the value-statement question that limit raised ("without an error"). Critique F-28 HIGH caught it, and it took a second prompt (16:39Z, 17:21Z).
- **Tool gaps produced owner questions and rule breaches.**
  - **`plan-row-commit.js`.** It refused steering's registration set (a Decisions Register row plus its changelog row), which needed his sanction (blocks 13:14Z, 13:17Z). He then ruled that such asks were not wanted (block 13:18Z).
  - **Python in-place writes passed `record-write-gate-hook`** five times: steering's block 03:02Z, the code reviewer's header and changelog, two implementer writes, and the planner at revision 11.
  - **The hook also refused shell-variable writes to a docket or a scratch path** five times: steering 10:47Z, 13:3xZ and 04:54Z, the reviewer's `$S`, and this run's plan helper.
  - **`secret-file-gate-hook`** refused four searches that never targeted the flagged workflow file: steering 20:24Z, the reviewer at 02:1xZ, the implementer's fix round, and UAT-7. His ruling at 11:48Z ("false positive anything inside of a GitHub workflow file is not a secret") came after the first two, and two came after it.
- **Typed stamps, seven sightings across five roles:**
  - steering, 14:25Z, flagged only after commit `d4dad896`, and the eight 04:24Z rows this session's brief records, all corrected before any commit;
  - UAT's 14:06 row;
  - the implementer, twice;
  - the code reviewer;
  - the analyst.

  The stamp gate caught each one. They cost one round apiece and no wrong record.
- **A block was cited before it was committed**, twice (blocks 09:11Z and 22:14Z). The rule exists; both were committed minutes later.
- **Context growth.** The implementer reached 415K tokens 30 minutes after launch and 698K at hand-off (blocks 17:50Z, 02:06Z). QA reached 657K and the critic 387K. Each forced a checkpoint-and-clear cycle at its seam. V-123's own success measure quotes him: "a switch to opus mandates that it not do that" (TODO V-123).

## Testing by Hand (QA, and UAT where the chain ran it: what ran by hand, its cost, how it could run unattended)

No document records time or tokens per activity. Costs below are session rows from § Cost, and times come from changelog and block stamps.

| Segment | Run by hand | Cost / time in the record | Unattended form |
|---|---|---|---|
| QA Phase 1 | Test-account browser checks on hooks.gg: a planted `console.error` and a planted throw (qa lines 241-245); a copy-type read of Discord's box (10:13Z, `verification/020/qa/phase1/rev5/`) | Within session `c0ca8ee9`, $10.48 for every Phase 1 re-key; minutes each | The planted-error liveness control is a fixed script. It now exists only inside `b15-walk.js`; the pinned runner below would hold it once |
| QA Phase 2 | The B-8 curly-quote base read on production, typed `it’s` read by code point in the JSON view (14:08:39Z). It waited from 13:23Z because UAT's walker held the one test-account profile | 45 min waiting, a few minutes of reading | Devops's B-8 kit (`verification/020/post-deploy/kit/`) later ran the same base read as a script (03:38Z) and told the two editors apart (deployment line 120-123). QA's base read can be that script, which needs no signed-in profile |
| QA Phase 2 | The B-15 ten-run read: 40 headless runs of UAT's `gt-caret-walk.js` against production builds of base and fix, in two reads (00:23Z to 00:43Z and 02:13Z to 02:32Z), each read on a freshly built pair of trees | About 40 min of runs plus four production builds; inside session `29b2a728` and the previous QA session | Already scripted (`b15-walk.js`). What repeats by hand is the build-and-serve of a given commit and the copying of the walk script: three copies of `gt-caret-walk.js` were compared by sha256 (qa lines 660-667) |
| QA Phase 2 | Mutation sweeps in both passes, plus a mini-run per QA test commit, each with a driver written for that pass (`run-sweep.sh`, `make-qa-mutants.py`, `make-r3-mutants.py`) | Stage A 03:47Z to 05:20Z, Stage B 05:20Z to 08:31Z | `mutation-run.py` runs them. The per-pass driver is the residue, already in TODO Y-3 (the mutation runner) |
| UAT pass 1 at `e97cc3b` | A production build in an export, `next start` as a user unit, `uat-local-stack.sh up`, three `browser-walker` runs (A, B, C) and one look of its own; 019's scripts re-pointed (`gt-caret-walk.js`, `run-paste.js`, `run-drag.js`, `b1-firefox.js`) | Spawned 13:04Z, verdict 14:06Z. Session `uat-hooks-020` $22.75 over both passes, of which browser-walker $9.17 (443 requests) | The flows are fixed steps with expected values (uat lines 184-223), the shape a pinned runner takes. The stack is already a script (`tools/uat-local-stack.sh`). A served build of a given commit is TODO Y-6 |
| UAT pass 2 at `4dcbf7d` | The same stack rebuilt, three more walker runs (D, E, F) and a look; every saved-text row re-walked because the fix reached every text write | QA PASS 02:39Z to UAT verdict 03:29Z | As pass 1. Walk F's alternating local/production run is the timing instrument R-4 asks for |
| Steering (helpers) | UAT-1 re-run on production (14:13Z); UAT-2's walk ported to a headless helper, 6 runs (17:21Z); the arrow and click oracle walk on Discord's box (21:51Z), whose repeat walker had no `mcp__playwright__*` tools and ran nothing (21:59Z); UAT-6's `f-prod.js` ported again (03:34Z) | Steering's subagent rows: browser-walker $0.54, `general-purpose-sonnet` $3.22 over the chain | Each was a port of a walk a stage had already scripted. With one runner holding the walks, a refutation runs the stage's own script, and a walker missing its tools fails at start, not silently |
| Analysis (M1) | A browser-walker on Discord's box as the test account (AN-6, AN-8), 10 messages sent in the test server | analyst subagent browser-walker $0.59 | The Discord-box oracle reads are the "scripted Discord command walk" of TODO Y-4 |

**Already covered by a standing suite:**
- The click-selects-emoji and arrow-crosses-emoji cases (implementer: 25 and 23 cases).
- Typed keys settling one per task.
- QA's X-19 members, 84 emoji controls and the caret rows.

All of these run in `pnpm test`. B-14's browser placement of the caret inside the void stays walk-only, because jsdom does not reproduce it (qa lines 961-962).

## Lessons Learned

1. **A red at the tip is a finding, even when it is also red at the base and even when the node drive is suspect.** The cheapest place to settle "the browser may differ" was one QA look, the morning the red appeared. Turning the red into a register row passed it to the last gate before release.
2. **"Do what Discord does" is a standard about every behaviour row, not only the row that prompted it.** Each expected value written under it needs a read of Discord's box, and research prose is not one. The chain paid for this once pre-code (OQ-2, iPhone route, `> > pq`) and once post-UAT (click and arrows).
3. **A timing comparison exists only as an alternating run.** The analysis and steering's AN-7 refutation did this correctly (ABBA, load-gated, capped). UAT's first pass did not, and its number became his premise.
4. **A tool gap that makes the owner act is more expensive than any agent's error in this chain.** The two Opus launches account for about 8½ of the 50 hours. The tool item (a launch-time model for `tmux-agent spawn`) has been filed since pi batch 38 as "Not started".
5. **A cap is only real when it is computed at each check.** M2's cap was a correct rule that went unread for three checks.
6. **Revision churn on one limb is a design question surfacing as text.** The three-revisions rule ended it. Where a limb changes twice running, the rule's question belongs at the second revision, not the third.

## Recommendations (each naming the file it would change)

Each is sighted in plan 020 alone; this is one planned chain, not a batch.

1. **`~/.claude/agents/qa.md` (Phase 2, before `QA Complete`).**
   - A case for a criterion row that fails at the tip goes one of two ways before QA Complete: a QA finding to the implementer, or a single QA browser look at the tip. This holds whether it is committed or not, even where the base fails too and the drive is suspected of not modelling the browser.
   - It is never turned into a UAT register row while QA declares Complete.
   - Sighting: B-14, qa lines 961-962 → UAT-1 HIGH → a fix round of about 8 hours.
2. **`~/.claude/agents/planner.md` (acceptance criteria) and `~/.claude/agents/analyst.md`.**
   - Where an owner ruling makes an outside product the oracle (here D-7), each behaviour row's expected value names the oracle read that set it.
   - A row resting on research inference is marked so and read in the analysis milestone before implementation approval.
   - Sighting: AC-2.6's click row (research P1-9) against Discord's box, read only at block 21:51Z.
3. **`~/.claude/agents/uat.md` and `~/.claude/agents/qa.md` (timing), and `~/.claude/agents/steering.md` (Prompting the owner).**
   - A speed comparison between two builds is stated only from alternating runs in one session, at a recorded load.
   - A one-off pair is labelled "unpaired" and never assessed as faster or slower.
   - An option's measured premise names its pairing.
   - Sighting: UAT-3 → D-9 → UAT-6 → D-14.
4. **`~/.local/bin/tmux-agent` (his file; the launch-time model item, `~/.claude/agents/TODO.md` Y-7, "Not started").**
   - No new item: this adds the chain's cost of the gap. About 8½ hours of owner waits (blocks 13:46Z to 17:19Z, 16:31Z to 21:29Z), and V-124's Opus leg ran zero requests over 15 critic passes.
   - Until it lands, `~/.claude/agents/steering.md` (Implementer) can put the trial's launch to him at the scoping determination, with the printed command for every launch the trial will need. He then knows that each fix round is also his launch.
5. **`~/.claude/agents/steering.md` (Standing check).**
   - Each standing check and each checkpoint generation writes the cap's arithmetic line: implementation hours, review plus QA hours, and fired or not.
   - It is written from commit times, not judged.
   - Sighting: the cap fired at about 12:07Z and was applied at 14:09Z.
6. **`~/.claude/tools/plan-row-commit.js`.**
   - Accept the registration write set that `~/.claude/agent-skills/stage-procedures/steering-registration.md` defines: one Decisions Register row and its changelog row. Refuse every other hunk as now.
   - Sighting: blocks 13:14Z and 13:17Z, an owner question raised by a tool's refusal.
7. **`~/.claude/tools/record-write-gate-hook.js` (TODO Y-2, filed).**
   - Not re-proposed. This chain's sightings for the item's A-class (scripted writes that pass) and B-class (non-record targets refused) are in § What Didn't, with the blocks and document rows named.
8. **`~/.claude/tools/secret-file-gate-hook.js`, and the `Secret-Files` field of `handoff/preview-image-generator-api-key-in-workflow-files-2026-11-08.md`.**
   - Under his 11:48Z words, the workflow-file entry stops refusing searches that do not target it.
   - Two refusals came after his ruling (the implementer's fix round, UAT-7). Steering lodged his words in `~/.claude/agents/INBOX.md`; this adds the count.
9. **`agent-output/tools/` (a pinned browser-walk runner, TODO Y-4, filed) and a served build of a given commit (TODO Y-6), with `~/.claude/agents/qa.md`, `~/.claude/agents/uat.md` and `~/.claude/agents/browser-walker.md`.**
   - Not re-proposed. This chain's sightings:
     - three copies of `gt-caret-walk.js` compared by hash;
     - two helper ports of UAT walks;
     - a repeat walker with no browser tools that reported nothing run;
     - six production builds stood up by hand (UAT twice, QA four);
     - a QA read that waited 45 minutes for the one test-account profile, a read devops's kit later ran as a headless script.
   - The runner should fail at start when its browser tools are absent.
10. **`~/.claude/agents/steering.md` (Standing check, the three-revisions rule).**
    - The rule's question is asked at the second consecutive revision of one limb, before the third fold opens.
    - Sighting: the Fragments drag write and AC-2.11 at revisions 5, 6 and 7 (block 13:33Z).

Trial readings for pi (not recommendations):
- **V-123.** Code review's first pass on M2 was REJECTED at the severity floor, with one test-only fix round. In the UAT fix round, Round 2 was APPROVED_WITH_COMMENTS and Round 3 REJECTED at the floor, with a test-only fix. The implementer's peak context was 698K at M2 hand-off. Implementer cost was $87.15, 17.5% of the non-steering total.
- **V-124.** The Opus leg did not run (zero Opus critic requests). The critic was 32.4% of the non-steering total, at $0.39 a main request, within the row's baseline of 21.6 to 34.4%.
- **V-80.** QA was 15.4% of the non-steering total.

## Cost

**Readouts** (run this session; raw output in the scratchpad, named in the hand-back):
- `python3 ~/.claude/tools/cc-usage.py chain hooks-020 --since 2026-11-26T02:15 --until 2026-11-28T04:17`:
  - 33 sessions, all resolved from the registry cache, none unrecoverable;
  - 5,731 requests, **$498.85**.
- `python3 ~/.claude/tools/cc-usage.py chain steering-020 --since 2026-11-26T02:15 --until 2026-11-28T04:17`:
  - 10 sessions, 9 from the cache and the live `e8967a0d`, bounded to the window, so this retrospective is outside it;
  - 1,513 requests, **$78.99**.
  - Its first row, `8cba4a2f` ($3.87), is the same session as the `steering-hooks-new` readout ($3.87), renamed at the ID's minting, so it is counted once.
- **Chain total: $577.84.**

| Role | Sessions | $ | Share of non-steering |
|---|---|---|---|
| critic | 5 | 161.50 | 32.4% |
| implementer | 6 | 87.15 | 17.5% |
| QA | 4 | 77.06 | 15.4% |
| planner | 6 (2 with no request in the window) | 54.02 | 10.8% |
| analyst | 3 | 33.68 | 6.8% |
| code reviewer | 3 | 30.48 | 6.1% |
| architect | 3 | 24.45 | 4.9% |
| UAT | 1 | 22.75 | 4.6% |
| devops | 2 | 7.73 | 1.5% |
| steering | 10 | 78.99 | — |

**Subagent usage** is filed under the parent rows:
- UAT's browser-walker: $9.17, 443 requests.
- devops's `general-purpose-sonnet`: $2.39.
- steering's refutation helpers: $3.22, and its browser-walker: $0.54, across its rows.
- The implementer's and QA's `general-purpose` helpers: under $1 each.

**Outside the readout:**
- The statbot `steering-coordinator`'s relays of his words (blocks 02:12Z, 13:46Z, 17:40Z, 11:39Z, 21:29Z, 22:58Z, 01:45Z, 02:46Z). That session serves other efforts and is not separable.

**Per line:**
- `git -C /usr/local/bin/hooks/website diff --numstat 48eb60a 4dcbf7d -- . ':(exclude)**/__tests__/**'` gives 13 production files, +486 −883, summed by `awk`. **$577.84 / 486 added production lines = $1.19 a line.**
- Tests were 47 files, +5,576 −866.
- The net change removed 397 production lines, which a per-added-line figure overstates.

## Handoff

- **Architect:** none recommended. Both closing passes ran, A-11 and the Problem Areas were reconciled to `master` `4dcbf7d` (`architecture/website.md` rows 25-27; `system-architecture.md` rows 2026-11-27T13:29 to 2026-11-28T04:24), and the reconciliation handoff is closed Addressed.
- **Roadmap:** the plan names no epic, so nothing is routed.
- **Next:** pi, on the owner's scheduling, extracts the recommendations above and closes this document.
- **Record items found, routed to steering, not edited here** (this stage edits only `retrospectives/`):
  1. `handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md` still reads limb (1) as pending, though 020's closing passes landed it. The handoff has no row saying so.
  2. `check-repo.js` FAIL, 1 unbaselined: `code-review/closed/020-slate-editor-rebuild-code-review.md:34`, stamp 2026-11-28T00:36 against its commit at 00:35Z. This is the same failure `INBOX.md` line 76 names at line 33 (uat-hooks-020, uncommitted in the inbox), so no second entry is written.
- **No handoff created:** no recommendation is for the effort's next chain alone.
