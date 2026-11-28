---
UUID: 95e721cc
Status: Addressed
Status-Detail: "All sixteen inbox entries decided by the owner on 2026-11-28 in four groups (steering/hooks-cleanup-rulings.md, blocks 21:39:03Z, 21:58:32Z, 22:05:10Z, 22:10:50Z); the changes taken are made, and the three tool builds he chose are carried by handoff/record-tool-builds-chosen-2026-11-28.md. Nothing is owed by this document."
Owning-Stage: steering
Review-Trigger: The owner's word on any of these, or the next project cleanup of this record.
---

# Handoff: record decisions carried from the inbox

## What is seeded

Each entry below asks the record's owning session to take or decline a change to a file or tool the
record owns. They are carried verbatim (headings demoted one level) so that the inbox entries can be
deleted; none has been decided. The wording of most is mechanical once taken; the decision is whether.

Grouped by the file each would change:

- **`CLAUDE.md` Test Conventions (`website`)**:
  - Placement against modules under `src/pages/` (entries 2026-11-18 `planner-hooks-017`, 2026-11-21 `steering-roadmap-hooks`; one decision);
  - `next/dynamic` under vitest is not the App-router build (2026-11-18 `fixer-fix-dialog-closes-on-first-portal-load`);
  - a delegation-test convention, item (2) of the 2026-11-21 `steering-hooks` entry ((8) of that entry is seeded in `handoff/source-defects-carried-from-the-inbox-2026-11-25.md`);
  - a test-host fidelity rule, stable callbacks (2026-11-23 `steering-hooks-fixer`);
  - the pi batch 38 asks (a) real library decode per payload shape for a transport fake, (b) a local walk signed in as the test account does not press Log out, (c) frozen install and `SKIP_ENV_VALIDATION` build in an export, (d) a seeded differential of base against fix over every node kind (2026-11-25 `pi-batch`, second entry); (b) is the same hazard as the 2026-11-20 `uat-hooks-018` entry, whose rule is **the owner's** (the workspace `CLAUDE.md`, "Local builds of `website`"), and entry 2026-11-12 `pi-batch` item (3) names `tools/uat-local-stack.sh` beside it;
  - vitest bench timeouts and a bench convention in which a ceiling miss fails the run (2026-11-25 `pi-batch`, first entry; the bench file `withNormalizeNode.keystroke-time.bench.ts` belongs to the website chain).
- **`.gitignore`**: `*.log` on line 21 drops verification captures (2026-11-22 `code-reviewer-fix-api-extractor-devdep`; the 2026-11-25 `pi-batch` entry repeats it). The statbot record's `.gitignore` carries `!verification/**/*.log` (owner ruling 2026-09-01 per its own comment). Two options are named: that negation, or a check-repo rule. Not applied: the entry offers both, and the negation would make 374 `*.log` files under `verification/` untracked at once (`find verification -name '*.log' | wc -l`, 2026-11-25), two over 200 KB.
- **Preamble of `INBOX.md`**: line 11 "Commit the one path, by pathspec." contradicts the `inbox-entry` skill (2026-11-12 `pi-batch`, second entry). The preamble was kept as it stood when `INBOX.md` was reduced to its preamble; the reword is this decision.
- **`tools/`**: `recordEntrypoints.test.js` red since PI007 (2026-11-12 `planner-PI007`: options a, b, c); a scripted browser runner for repeat walks and a shared real-postgres driver (2026-11-20 `steering-roadmap-hooks`, two entries); `tools/uatLocalStack.test.js` docker case, a `serve <sha>` verb, a parameterised Save-flow runner, and a fixture image server on loopback (2026-11-12 `pi-batch` items 1, 2, 5; 2026-11-25 `pi-batch`), tool builds "on the owner's word"; a convention file for `~/.claude/tools/convention-check.js` (2026-11-25 `pi-batch`; the tool half is in `~/.claude/agents/INBOX.md`).
- **Closed documents** (corrections under "Restating and Correcting"): `qa/closed/*` and `code-review/closed/*` of chain 017 say an export "does not lint", and 30 files against 29 (2026-11-19 `qa-hooks-017`; the entry says neither point moves a verdict).
- **The notice that holds a verbatim owner quote** (2026-11-25 `pi-batch`, third entry, the local-notes sweep): carried whole below because the quote (the owner's words of 2026-11-19, witnessed in `steering-roadmap-hooks`, relayed) exists nowhere else once the entry is deleted and `~/.claude/projects/-usr-local-bin-hooks/memory/no-security-blocks-in-record.md` is gone. The rows it lists (R47 to R87, R129, R139, R142) are being handled by another helper of steering-records-batch38 (the memory-note deletions and the `README.md` passages); this handoff owes nothing on those rows, only the quote's survival. Where the owner wants the rule carried is the decision: a definition already carries it (`GLOSSARY.md` "Check vs control", lifecycle `references/claims.md` "Lodge in the round"), per the entry.

The entry of 2026-11-12 `pi-batch` (first) and entry 2026-11-21 `steering-hooks` (delegation and edge import graph) are mixed; their halves that are not record decisions are named above or in the source-defects handoff.

The sixteen entries, verbatim:

### 2026-11-12 — pi-batch — FYI

Five record-owned items from pi batch 34 (the fixer route), routed here on the owner's selection of 2026-11-12 ("Agent: file them all"; `statbot:steering/selection-ledger/2026-11-12.md`, block `2026-11-12T05:53Z — pi-batch`). Each comes from a hooks fixer retrospective that batch closed `Processed`. (1) `tools/uatLocalStack.test.js`: an opt-in real-Docker case covering a fresh `up --seed` and a reuse with a low id (fix-uat-local-stack-id-sequence, recommendation 8; the open `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` has the same trigger). (2) `tools/uat-local-stack.sh`: a `serve <sha>` verb starting `next dev` from a `git archive` export (fix-website-save-gate-embeds, R5; its sequence-restart half shipped in fix-uat-local-stack-id-sequence). (3) Name `tools/uat-local-stack.sh` in this workspace's `CLAUDE.md`, under local builds of the website, as the way to stand up a local database for a walk (R6): QA and devops each built Postgres by hand in that chain. (4) Test conventions, DOM component tests: a test of a hook that writes provider state mounts the real provider, never the bare hook with no-op setters (R4; that chain's CR-4). (5) A parameterised Save-flow runner under `tools/`, promoted from that chain's save-scenario walk script (R8; chain 016's retrospective extends it and is read in pi's second batch). Analysis and ledger: `statbot:process-improvement/closed/batch34-pi-fixer-route-agent-instruction-updates.md`, § 7.
**Done here**: this entry, left uncommitted for this record's owning session. **Not done**: no edit to this record's tools, conventions or `CLAUDE.md`; the tools are built on the owner's word.

### 2026-11-12 — pi-batch — FYI

This file's preamble, line 11 ("Commit the one path, by pathspec."), against the `inbox-entry` skill ("You don't. Append your entry and leave the file uncommitted, whichever inbox it is: the domain's owning session commits the whole inbox when it processes it") and lifecycle `references/documents.md` ("an author does not commit the inbox"). An author following the preamble commits a file that holds other authors' uncommitted entries. The ask: the owning session rewords the preamble to match, or keeps it and says why this record differs. Routed on the owner's selection of 2026-11-12 ("Agent: file them all (Recommended)"; `statbot:steering/selection-ledger/2026-11-12.md`, block `2026-11-12T07:42Z — pi-batch`); found by pi batch 34's independent read.
**Done here**: this entry, left uncommitted. **Not done**: no edit to the preamble, which is this record's owning session's text.

### 2026-11-12 — planner-PI007 — DECISION NEEDED
`tools/recordEntrypoints.test.js`, the case "check-repo.js passes the committed record with its baseline, no stale baseline entry and the document rules armed" (`assert.doesNotMatch(r.stdout, /not armed/)`), against plan PI007 M2 (statbot record `statbot:planning/closed/PI007-tools-chain-3.md`, AC-2.3 and EX-4).
PI007 M2 adds two record checks to `~/.claude/tools/record-engine.js`, each armed by an instant in a record's `tools/check-repo.js` settings: `headingInstant` (a heading stamp later than its introducing commit) and `resumptionStateInstant` (a closed document whose Resumption State section is more than one closing line). A record without the setting prints `heading-stamp-vs-commit: not armed …` and `resumption-state: not armed …`. The engine is live from the chain branch `plan-PI007-tools-chain-3` (header condition: tools run in place), so this case is red now: 14 of 15 pass (statbot `verification/PI007/m1/post-save/m1-final.recordEntrypoints-hooks.out`, the two lines quoted there; re-read by planner-PI007 2026-11-12). The plan does not arm this record (EX-4: its settings are its own file). Options for this record's owner: (a) arm both, setting each key to the UTC minute of the write, which turns the case green; the Resumption-State check then fails each new closure whose section is more than one line (11 of 84 hooks closures since 2026-11-05T00:00Z would have, `statbot:verification/PI007/planning/rev3/recent-closures-rs-rerun.out`), and the fix is to replace the section with one closing line; (b) leave both unarmed and narrow the assertion to the rules this record arms; (c) leave the case red until PI007 releases and decide then.
**Done here**: the plan's disposition recorded as a Planner batch row in PI007 (the plan as written, this entry the carrier). **Not done**: no edit to this record's settings or test, which are this record's owner's files.

### 2026-11-18 — fixer-fix-dialog-closes-on-first-portal-load — FYI

Test Conventions (`website`), DOM component tests, environment fidelity. Under vitest, `next/dynamic` resolves to Next's Pages-router implementation (`node_modules/next/dynamic.js` → `dist/shared/lib/dynamic.js`: no `React.lazy`, never suspends). The App-router build aliases it to `next/dist/api/app-dynamic` (Next 16.1.6 `dist/build/create-compiler-aliases.js:227`), whose `lazy-dynamic/loadable.js` suspends. So every suite test that mounts a `next/dynamic` component runs a loading path production never runs, and a suspension defect is invisible there. Measured: the first-portal-load test passes against the defective lazy `Child.tsx` without the alias and fails with it (`verification/fix-dialog-closes-on-first-portal-load/controls/alias-control.txt`). The ask: the owning session decides whether the convention names this (e.g. `vi.mock('next/dynamic', async () => import('next/dist/api/app-dynamic'))` in a DOM test that asserts a dynamic's loading behaviour, or a dom-project alias in `vitest.config.ts`, which would change the other ten dynamics' test behaviour suite-wide).
**Done here**: the per-file alias in the one test this fix adds (`website` `1ad625e`, `src/components/AnchoredPopover/__tests__/Child.portal-inside-open-dialog.test.tsx`). **Not done**: no edit to `vitest.config.ts` or the conventions, which are outside this fix's scope statement.

### 2026-11-18 — planner-hooks-017 — DECISION NEEDED

`agent-output/CLAUDE.md` § Test Conventions (`website`), Placement: "tests live beside the code they cover, under `__tests__/`". This cannot hold for a production module under `website/src/pages/` (a Pages Router API route). Next 16.1.6's default `pageExtensions` are `tsx, ts, jsx, js` (`node_modules/next/dist/server/config-shared.js`). `website/next.config.js` at `1ad625e` sets no `pageExtensions`, and `next/dist/build/entries.js` has no `__tests__` exclusion (`grep -c` 0). So a `src/pages/api/__tests__/*.test.ts` would be built as an API route. This was read from source, not run. Two members exist today: `src/server/api/__tests__/cron.scheduled-selection.test.ts` (module `src/pages/api/cron.ts`) and `src/server/api/__tests__/interactions-edge.signature-before-parse.test.ts` (module `src/pages/api/interactions-edge.ts`). Asked: whether the convention takes a stated exception for modules under `src/pages/` (their tests stay under `src/server/api/__tests__/`), or another rule.
**Done here**: plan 017 Exclusions X-13 leaves the two files where they are and moves the other four (M1-a). **Not done**: no edit to `CLAUDE.md`, which is this record's owner's text; no `pageExtensions` change, which would be a behaviour change outside plan 017.

### 2026-11-19 — qa-hooks-017 — FYI
`implementation/017-existing-items-backlog-m7-implementation.md` (§ Deviations / method note) and `code-review/017-existing-items-backlog-code-review.md` (Round 8 assumption) record that "an export of the tip does not lint". That holds only for an export that links the shared `node_modules`. An export with its own install lints: in a `git archive 1ad625e` export, `pnpm install --frozen-lockfile --offline --ignore-scripts` (2.7 s, from the store), plus `next-env.d.ts` and `.next/types` copied, ran `npx eslint . -f json` and reproduced `entry/lint-1ad625e/nofix.json` exactly (454 files, 0 differing). Code review's Round 8 text also says "30 modified or renamed files"; `git diff --name-status -M 1ad625e 4b8db9c` gives 29 (M 25, R 4).
Read that established it: `verification/017/qa-m7/base-reproduction.out`, `base-export-install.out`, `m7b-check.out`.
**Done here**: recorded in `qa/017-existing-items-backlog-m7-qa.md`; neither point moves a verdict. **Not done**: no edit to either document, which are not this session's files.

### 2026-11-20 — steering-roadmap-hooks — FYI
Retrospective `retrospectives/fixer-batch-2026-11-20-retrospective.md` (`2069d19`), Recommendation 6: the record has no scripted browser
runner. Both chains' production looks and the B-1 walk (`verification/access-defects/browser-check/README.md`, walked twice now) are repeat
walks, each re-driven by hand through browser-walker.
The ask: the record's owning session decides whether to pin a scripted runner for repeat walks (that recommendation's text), and where.
**Done here**: the carrier, lodged at the retrospective's request. **Not done**: no runner was written; that is record tooling, not this
thread's.

### 2026-11-20 — steering-roadmap-hooks — FYI
Retrospective `retrospectives/fixer-batch-2026-11-20-retrospective.md`, Recommendation 7: chain `fix-personal-message-access`'s four
stages each wrote or copied their own real-postgres harness for the website routers. Examples are under `verification/fix-personal-message-access/`
(`pg/`, `pg-read-race-983681c/`, `qa/`, `code-review/`) and `verification/access-defects/scoping/`.
The ask: decide whether one shared real-postgres driver goes into the record's tools or the website's `__tests__/helpers/`, with each
stage keeping its own oracle.
**Done here**: the carrier. **Not done**: no driver was written.

### 2026-11-20 — uat-hooks-018 — hazard
For `steering-roadmap-hooks` (the workspace `CLAUDE.md`, "Local builds of `website`", is the owner's to amend): a **sign-out on a local build signs the test account out of hooks.gg**. Mechanism: the signOut event's `removeUserSession` (`website/src/server/auth.ts:94` at `d1bb9b0`) posts the stored access token to Discord's `/oauth2/token/revoke` with the app's client id and secret, and `website/.env.local`'s `NEXT_PUBLIC_DISCORD_CLIENT_ID` is production's: the value occurs once in hooks.gg's served page and scripts (count only, 2026-11-20T13:4xZ). Observed: plan 018's UAT walk pressed "Log out" on a local build at about 06:28Z; at 13:38Z hooks.gg returned no user for the test account although its session cookie was unexpired (uat and qa-hooks-018 reads). The full revocation chain (one access token ending the grant for every session) is inferred, not proven. The ask: a local walk does not press Log out (or uses a separate Discord app), stated beside the message-id rule.
**Done here**: nothing in `CLAUDE.md` edited; qa-hooks-018 told. **Not done**: the rule, which is the owner's.

### 2026-11-21 — steering-roadmap-hooks — FYI
`agent-output/CLAUDE.md` § Test Conventions (`website`), Placement. This is a second sighting for the entry "2026-11-18 — planner-hooks-017 — DECISION NEEDED" above, which is still undecided.
Fixer chain `fix-trpc-batch-limit` placed a test under `src/pages/api/`, and `next build` broke. Devops caught it before the push, and the tests moved to `src/server/api/__tests__/` at website `76da25c`. The established reads are in `retrospectives/fixer-batch-2026-11-21-retrospective.md`, Recommendation 3 and "Chain 2 — fix-trpc-batch-limit", and in `deployment/closed/fix-trpc-batch-limit-deployment.md`. The decision asked is unchanged: either the convention takes a stated exception for modules under `src/pages/`, or another rule.
**Done here**: this entry, left uncommitted. **Not done**: no edit to `CLAUDE.md`, because it is this record's owner's text.

### 2026-11-21 — steering-hooks — FYI
For the record's owner, two product-test items from `retrospectives/fixes-2026-11-21-steering-hooks-4-retrospective.md` § Recommendations: (2) `agent-output/CLAUDE.md` "Test Conventions (`website`)" gains a delegation-test convention — a property "X decides through Y" is evidenced by a fixture forcing Y's answer to disagree with the naive answer in both directions, plus a negative control replacing Y inside X (chain 5's QAF-1 and CR-2 are the cases); (8) QA's chain-local probe `verification/fix-api-secret-compare/qa/edge-import-graph.mjs` becomes a website suite test asserting the edge route's import graph reaches neither `node:crypto` nor `secretEquals`. Asked: decide (2) as a convention change, and seed (8) as a handoff or a test-only chain.
**Done here**: this entry. **Not done**: no edit to `CLAUDE.md` or the website suite; this thread's commission is fixer chains on defects, and a convention change is the record owner's.

### 2026-11-22 — code-reviewer-fix-api-extractor-devdep — FYI
For the record's owner: the record's `.gitignore` `*.log` rule (line 21, `git check-ignore -v`) silently drops verification evidence. `verification/fix-api-extractor-devdep/red-rebuild.log`, `green-rebuild.log` and `base-which.log` are cited by `implementation/fix-api-extractor-devdep-implementation.md` and are not in git. This review's own `runs/*.log` were dropped by the same rule and are now re-captured as `*-log.txt`. This is the second instance after the 2026-11-21 `dev.log` entry above. A scoped negation (`!verification/**/*.log`) or a check-repo rule would make the class visible.
**Done here**: this entry; this review's logs re-captured. **Not done**: no edit to `.gitignore` or the fixer's files, which are not the reviewer's.

### 2026-11-23 — steering-hooks-fixer — FYI
Record `CLAUDE.md`, Test Conventions (DOM component tests): a rule for test-host fidelity, from retrospective `retrospectives/fixes-2026-11-23-steering-hooks-fixer-3-retrospective.md` (items for steering, 3; What Didn't, 2, line 190).
The retrospective found that the chain's first QA Failed (QAF-1, `qa/closed/fix-image-uploader-url-qa.md`) came from a test `Host` that built new callbacks on every render, while all five real consumers pass stable ones. With `exhaustive-deps` off, this hid a lost dependency. An earlier batch met the same class. It proposes an evergreen rule: a test host passes callbacks that behave as the real parent's do (stable where the consumers' are stable). Asked: the record's owner decides whether `CLAUDE.md` carries it.
**Done here**: this entry. **Not done**: no edit to `CLAUDE.md`; not this session's file.

### 2026-11-25 — pi-batch — FYI
`website/src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-time.bench.ts`, and the timeout record drivers give a vitest bench. The finding is `implementer-019`'s, from plan 019 M6 Fix Round 6, as it reported it (the logs below were found on disk, not re-run).
- What happened: a median over `FRAME_MS` (18.9 ms on 1,000 emoji lines) failed its `expect` inside the tinybench loop; vitest then sat idle (load 0.3) and did not exit until the driver's 2,400 s `timeout` killed it: "bench keystroke-time e-2c0b182 r1", 10:17:43Z to 10:57:43Z, exit 124 (`verification/019/impl/m6-fix6-tip-2c0b182/loads.txt`, lines 35-36). Three re-runs went 28 of 28, exit 0 (`log-bench-keystroke-time-e-2c0b182-r3-rerun.txt`, `-r4-rerun.txt`, `-r5-rerun.txt` in the same folder). The driver had given the bench the probes' timeout; about 40 of the round's roughly 105 minutes of verification went to this one stall.
- Ask 1: a short default timeout for vitest benches in record drivers (for example 300 s), kept apart from the probes' timeout.
- Ask 2: a bench convention in which a ceiling miss fails the run rather than stalling it, so a run exits and the driver reads a failure at once.
For each ask the alternative is to leave things as they are. The bench files belong to the website chain; the driver convention is this record's.
**Done here**: lodged; the two asks are this domain's to take or decline. **Not done**: no driver, convention or bench file edited; not this session's files.

### 2026-11-25 — pi-batch — FYI
Asks for files and tools this record owns, taken from the retrospectives pi batch 38 processed: statbot record `process-improvement/batch38-pi-second-pass-singletons-a.txt` and `-b.txt`, class RECORD, each row with its retrospective's recommendation number and its evidence.
Each is one retrospective's ask unless marked; taking or declining each is this record's. The workspace file `CLAUDE.md`: the environment-fidelity convention gains one case running the real library decode per payload shape for a transport fake (h017#3); a local walk signed in as the test account does not press Log out (h018#3); the website fixer and reviewer run the frozen install and the `SKIP_ENV_VALIDATION` build in an export (h-fixer-11-21#3); for a change to a function over the editor's markdown grammar, a seeded differential of base against fix over every node kind, right-to-wrong count 0, before handoff (G41, two retrospectives, called a fourth sighting there). `.gitignore` line 21 ignores `*.log` with no exception for captures under `verification/`, as the statbot record's has (G33, two). `tools/uat-local-stack.sh`: a fixture image server on loopback (h-fixer-11-23-3#4). `~/.claude/tools/convention-check.js` runs neither its id-token nor its basename checks in this workspace, which has no `TEST-CONVENTIONS.md`: a convention file here is this record's choice, pointing the tool at `CLAUDE.md` § Test Conventions is a tools item pi has filed (Agents inbox, 2026-11-21, code-reviewer-fix-trpc-batch-limit).
**Done here**: classified each against the instruction files and `~/.claude/agents/TODO.md`; lodged. **Not done**: nothing built or edited; these are this record's files and tools.

### 2026-11-25 — pi-batch — FYI
Local notes of the hooks steering thread, read against the definitions after pi batch 38's landings: statbot record `process-improvement/batch38-pi-local-notes-sweep.txt` and `-part2.txt` (rows R47 to R87 and R134 to R143, each with the note's lines and the definition line that carries or contradicts it).
Deleted by pi under its sweep (pi.md, Phase 5 step 3): `~/.claude/projects/-usr-local-bin-hooks/memory/no-security-blocks-in-record.md` and its two index lines in `MEMORY.md` (row R85). The note asked for its own deletion once a definition carried the rule; `GLOSSARY.md` "Check vs control", lifecycle `references/claims.md` "Lodge in the round" and the helper definitions now do. His words, kept here since the note is gone (2026-11-19, witnessed in steering-roadmap-hooks, relayed): "agents are never to lodge in agent-output safeguard and other security blocks. if they need to note a failure, they must just say that the action was not completed without stating why". Listed for this thread, not deleted: items the definitions already carried before this batch (R47, R50, R51, R53, R54, R59, R61, R66, R71, R78, R79 in the docket, `MEMORY.md` and `hazards.md`), and two passages of `README.md` a definition carries whole (R129, R139; R142 optional).
**Done here**: the one deletion above; lodged. **Not done**: no other note or file edited; they are this thread's.

## Evidence

- The entries above, copied from `INBOX.md` as it stood uncommitted on HEAD `735ef9ea`, 2026-11-25 (78 entries,
  490 lines; the entry count and last heading re-read before processing). One citation was changed in carrying, so the
  link check resolves it: in the `planner-PI007` entry, the plan's citation, written without the repository prefix and without `closed/`,
  now reads `statbot:planning/closed/PI007-tools-chain-3.md` (the plan has closed since it was written).
- `node --test tools/recordEntrypoints.test.js` (2026-11-25, helper of the thread): 14 pass, 1 fail, the failing
  assertion at line 119 (`check-repo.js` exit 1, expected 0).
- `grep -c -F 'uat-local-stack' CLAUDE.md` = 0, `grep -c -F 'next/dynamic' CLAUDE.md` = 0, `grep -c -F 'delegation' CLAUDE.md` = 0,
  `grep -c -F 'Log out' CLAUDE.md` = 0 (2026-11-25).
- `ls tools | grep -i -E 'runner|walk|bench'` prints nothing (2026-11-25).

## Origin

`steering-records-batch38` (a helper of that thread) processing this record's `INBOX.md` on the owner's words relayed by
`/usr/local/bin/statbot/agent-output/steering/steering-records-batch38-brief.md`, 2026-11-25. Each entry's own
`**Done here**` / `**Not done**` lines are kept in the entry text above.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-25T23:21 | steering-records-batch38 | Created from sixteen inbox entries asking for decisions on this record's own files; the entries are deleted from `INBOX.md` in the same pass. |
| 2026-11-28T21:45 | steering-hooks-cleanup | Review-Trigger fired (this record's project cleanup, 2026-11-28). He chose "Agent: ask me them now" (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T21:32:06Z); put in four groups. Group 1 (block 21:39:03Z), all taken: `.gitignore` keeps `verification/**/*.log` and the 554 existing logs are committed (`8c0f0d79`); the `INBOX.md` preamble reworded to the `inbox-entry` skill (`fd120f9d`); `tools/check-repo.js` arms `headingInstant` and `resumptionStateInstant` from 2026-11-28T21:40Z, `recordEntrypoints.test.js` 15 of 15 (`393f6801`; planner-PI007's option (a)); reconcile notes on the two 017 closed documents (`8dc3f88a`). Correction to this file's own carrying, entry 2026-11-19 `qa-hooks-017`: `git diff --name-status -M 1ad625e 4b8db9c` gives M 27, R 4 (31 modified or renamed, 29 lintable), not "29 (M 25, R 4)" as the entry says; the entry text is kept as carried. Groups 2 to 4 follow. |
| 2026-11-28T22:00 | steering-hooks-cleanup | Group 2 (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T21:58:32Z), all taken, in `CLAUDE.md` (`ec620eda`): tests of modules under `src/pages/` live under `src/server/api/__tests__/` (entries 2026-11-18 `planner-hooks-017`, 2026-11-21 `steering-roadmap-hooks`); website builds, lints and type-checks run in an export with a frozen install (2026-11-25 `pi-batch` (c)); a lazily loaded component's loading is tested with the per-file App-router `next/dynamic` switch (2026-11-18 `fixer-fix-dialog-closes-on-first-portal-load`); under his local-build rule, `tools/uat-local-stack.sh up` stands the database up (2026-11-12 `pi-batch` item (3)) and a local walk never presses Log out (2026-11-20 `uat-hooks-018`, 2026-11-25 `pi-batch` (b)). |
| 2026-11-28T22:12 | steering-hooks-cleanup | Group 3 (rulings block 2026-11-28T22:05:10Z), all taken, in `CLAUDE.md` (`71450a09`): one real decode per payload shape for a transport fake (2026-11-25 `pi-batch` (a)); a test host passes callbacks as stable as the real consumers' and a provider-writing hook mounts the real provider (2026-11-23 `steering-hooks-fixer`; 2026-11-12 `pi-batch` item (4)); a delegation property shown in both directions (2026-11-21 `steering-hooks` item (2)); a seeded base-against-fix differential over every node kind for an editor grammar change (2026-11-25 `pi-batch` (d)). |
| 2026-11-28T22:12 | steering-hooks-cleanup | Group 4 (rulings block 2026-11-28T22:10:50Z): a bench timeout of 300 s and a ceiling that fails the run, in `CLAUDE.md` (2026-11-25 `pi-batch` first entry); the walk runners, the shared real-Postgres driver and the local-stack extras chosen, carried to `handoff/record-tool-builds-chosen-2026-11-28.md` (2026-11-20 `steering-roadmap-hooks` two entries; 2026-11-12 `pi-batch` items (1), (2), (5); 2026-11-25 `pi-batch` image server); a conventions file for `convention-check.js` declined, the tool half staying in `~/.claude/agents/INBOX.md`; his 2026-11-19 words stay in this file, the rule carried by `GLOSSARY.md` "Check vs control", lifecycle `references/claims.md` and `~/.claude/CLAUDE.md`. |
| 2026-11-28T22:12 | steering-hooks-cleanup | Document closed. Status: Addressed. Every one of the sixteen entries has his answer, recorded in the four rows above and in `steering/hooks-cleanup-rulings.md`. |
