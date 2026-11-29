# Record read: real-Postgres test driver (scoping input)

Read-only pass over the record and the website test config. Nothing else was written. Every count below comes from the command shown beside it.

## 1. Recommendation 7 (fixer-batch-2026-11-20 retrospective)

File: `/usr/local/bin/hooks/agent-output/retrospectives/closed/fixer-batch-2026-11-20-retrospective.md`
Status: `Processed` (line 5; `Status-Detail` says pi batch 38 extracted it on 2026-11-25).

Verbatim, line 182 (`sed -n '182p'`):

> 7. **Pin a real-postgres router driver for website.** Files: a new driver under `agent-output/tools/`, built from `verification/fix-personal-message-access/pg/run-pg.sh` and its three siblings, taking `<sha> <test-file> <out>`; and the workspace `agent-output/CLAUDE.md` Test Conventions, to name it. Each stage keeps its own test file and oracle. Only the staging is shared: export, schema from project-utils, id sequence restart, caps, and container removal on every exit. *Sighted:* chain B (four drivers).

Other passages (`/usr/bin/grep -n -i -E 'real postgres|real-postgres|postgres driver|pg driver|shared driver|testcontainers|real database' <file>`, count `/usr/bin/grep -c` = 2):
- Line 144, "Testing by Hand": chain B "wrote or copied four drivers that do the same staging ... The oracles must stay separate, since their independence is what caught M-001. The driver need not (Recommendation 7)."
- Line 84, "Went well", "Four instruments with four oracles": each stage's test drove the real routers against a throwaway `postgres:16`.
- Line 132 and the table at lines 133 to 141 name the `run-pg.sh`, `run-attack.sh`, `run-second-user.sh`, `run-security.sh` drivers.
- Line 234: Recs 6, 7, 8 "change the record's own tools ... each needs an `INBOX.md` entry from the steering thread."

## 2. Every hit file (`/usr/bin/grep -rlI -i -E '...' architecture/ research/ planning/ retrospectives/ roadmap/ handoff/ CLAUDE.md`)

Command returned 9 files: 1 architecture, 1 planning, 5 retrospectives (all under `retrospectives/closed/`), 2 handoffs. No hit under `research/`, `roadmap/` (absent) or `CLAUDE.md`. The directories are searched recursively, so `closed/` is included. Counts are `/usr/bin/grep -c -i -E '<same pattern>' <file>` on each file.

| # | Path | Status | Count | What bears on the driver |
|---|---|---|---|---|
| 1 | `retrospectives/closed/fixer-batch-2026-11-20-retrospective.md` | Processed | 2 | Rec 7 above. Says the driver should live in `agent-output/tools/`, with its use named in `agent-output/CLAUDE.md`. Oracles stay per-stage. |
| 2 | `handoff/record-tool-builds-chosen-2026-11-28.md` | Open | 2 | Item 2 "Shared real-Postgres test driver", chosen on the owner's "New tools" multi-select (`steering/hooks-cleanup-rulings.md`, block 2026-11-28T22:10:50Z). Says the location (record `tools/` or website `src/**/__tests__/helpers/`) "is the scoping's question". Item 2 "not started". Its Evidence section says none of the three builds exists. |
| 3 | `handoff/closed/record-decisions-carried-from-the-inbox-2026-11-25.md` | Addressed | 4 (lines 28, 76, 78, 148) | 2026-11-20 FYI carrier: "decide whether one shared real-postgres driver goes into the record's tools or the website's `__tests__/helpers/`, with each stage keeping its own oracle. Done here: the carrier. Not done: no driver was written." Line 148 carries it to `record-tool-builds-chosen-2026-11-28.md`. |
| 4 | `planning/closed/017-existing-items-backlog.md` | Released | 5 | Chain 017 used a real-Postgres lane for M5 (line 1216), run by the implementer under `verification/017/m5-pg/` with the container removed "on every exit path". QA's prototype is `verification/017/qa-phase1/pg-order-probe/`. Reason given: the Node tests "substitute the database and cannot tell a locked read ... from an unlocked one". Line 63: a code-review adversarial run against real Postgres 16 (14 of 14 cases). Each stage built its own lane again; no shared driver. |
| 5 | `architecture/closed/017-existing-items-backlog-architecture-findings.md` | Resolved | 1 | Line 17 only: M5-a's locked read "with a real-Postgres lane, conforms". A reference to the lane, no driver decision. |
| 6 | `retrospectives/closed/fixer-batch-2026-11-21-b-retrospective.md` | Processed | 5 | Line 219: "Chain 1's real-postgres harness imported the real `getPostgres`. A chain's briefs carried the database rule, not the harness." Line 254 (Rec 3): lift it into "one reusable record tool", a new `agent-output/tools/` entry. Line 103: a fake kysely driver's `refuseNonInt8` checked against the reviewer's real-postgres probe. |
| 7 | `retrospectives/closed/fixer-batch-2026-11-21-c-retrospective.md` | Processed | 5 | Line 207: Rec 3 "No" (not done); "a fourth chain-local copy" exists at `verification/fix-get-one-absent-not-found/code-review/run-probe.sh`. Line 295 (Rec 7): four chain-local copies; the record's helper policy "lifts at the third duplicate". Line 82: reviewer used project-utils' real `getPostgres`. |
| 8 | `retrospectives/closed/fixes-2026-11-21-steering-hooks-3-retrospective.md` | Processed | 1 | Line 310, Rec 7 (lift the real-postgres harness): "no database in either chain ... No new harness copy." Shows the item was judged not needed in that batch. |
| 9 | `retrospectives/closed/fix-uat-local-stack-id-sequence-retrospective.md` | Processed | 7 | Line 79: each round's real-Postgres run was hand-built; "No committed driver produced the fixer's four captures." Line 79 also says the stack's `tools/uatLocalStack.test.js` gains an opt-in real-Docker case (skipped when docker is absent). Line 58: a `psql` error writes nothing to stdout, so a failed count reads as empty and fails the `= 0` test, which rules out a vacuous pass. Line 71: the reviewer's first run hung to the 300 s cap on EADDRINUSE (`suite-7d59233-attempt1-eaddrinuse.txt`, exit 124) from the suite's own free-port helper; the cause is carried by the open free-port handoff. Seed message sits at 900000000000001. |

No owner ruling on the driver's location or oracle split is quoted in any hit file. The only owner decision is the selection of item 2 (record-tool-builds handoff, line 2 of the body, block 2026-11-28T22:10:50Z). Location is still open.

Failures the separate drivers caused, as recorded in the hit files: a port collision that hung a suite for 300 s (#9, line 71, EADDRINUSE from the free-port helper); a `psql`-empty-output trap that could read a failed count as a pass (#9, line 58, ruled out); the seed message at 900000000000001 as the id-range boundary (#9). Leftover containers and the `down`-by-name removal are carried by the open handoffs in § 3, not by a hit file's text. The four chain-local copies of the router harness (#6, #7) are the duplication cost that Rec 7 names.

## 3. `tools/uat-local-stack.sh` header (lines 1 to 60, read)

Path: `/usr/local/bin/hooks/agent-output/tools/uat-local-stack.sh` (310 lines, `/usr/bin/grep -n -c ''`).

- Container name `hooks-postgres-local` (line 23 `NAME=hooks-postgres-local`), image `postgres:16` (line 26), labelled `hooks.uat-local-stack=1`.
- Port: from `website/.env.local` `DATABASE_URL`, default 5432 when the URL has none (line 82). Host must be loopback; non-loopback is refused before any container act.
- Schema: `prisma db push --schema project-utils/prisma/schema.prisma --skip-generate` with `DATABASE_URL` set (line 224).
- Sequence: `setval('"Messages_id_seq"', greatest(900000000000000, max(id)))` (line 238); fails if a stored message id is below 900000000000001.
- `up --seed` applies `verification/015/upload-dialog/seed.sql` (default path, `ULS_SEED`) only to an empty container this call created.
- `down` removes the named container and its anonymous volumes; refuses a same-named container it did not label.

Reusable by the tests? Partly, and not as a test driver. It is a single fixed-name operator container on the `.env.local` port, with no per-run isolation, no schema reset between runs, and no concurrency. Two open handoffs cover exactly those edges and were read by Status only (not body):
- `handoff/uat-local-stack-test-free-port-race-2026-11-11.md`, Status: Open
- `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`, Status: Open

The record's own scoping (`record-tool-builds-chosen-2026-11-28.md`, item 3) lists those two handoffs as firing on the same file edits.

## 4. `website/package.json` scripts and `vitest.config.ts`

Command: `/usr/bin/grep -n -E '"(test|test:[a-z-]+|typecheck)"' website/package.json`:
- `typecheck`: `tsc --noEmit && tsc --noEmit -p tsconfig.test.json` (line 6)
- `test`: `vitest run --project node --project dom` (line 7)
- `test:discord`: `vitest run --project discord-node --project discord-dom` (line 8)
- `test:watch`: `vitest` (line 9)

No `test:pg` or similar script exists.

Command: `cat website/vitest.config.ts`. Four projects, all with `resolve.alias` for `~` and `bot`:
- `node`: `src/**/*.test.ts`, `bot/**/*.test.ts`, environment node
- `dom`: `src/**/*.test.tsx`, environment jsdom, `setupFiles: ./vitest.setup.dom.ts`
- `discord-node`, `discord-dom`: `src/**/__tests__/discord/**`

No `globalSetup`, no container, no real-database project. `vitest.setup.dom.ts` sets only `IS_REACT_ACT_ENVIRONMENT`.

Real-DB check: `/usr/bin/grep -rlI -F 'postgres:16' website/src --include='*.test.ts' --include='*.test.tsx'` returns 0 files; the same for `testcontainers`, `docker`, `new Pool` (all 0). `getPostgres` appears in 28 test files (48 lines). A sampled file (`src/server/api/routers/__tests__/message.personal-ownership.test.ts`, line 24) mocks it: `vi.mock('project-utils', () => ({ getPostgres: () => mocks.db }))`. Of the 48 lines, 24 match `mock|fake|stub` on the same line (`/usr/bin/grep -rI -n 'getPostgres' ... | /usr/bin/grep -c -E 'vi\.mock|mock|fake|stub'`). The other 24 were not read one by one, so "all mocked" is not established by this pass.

Conclusion: website's suite has no real-database project today. Its router tests substitute the database.

Helper directories that exist: `src/server/api/routers/__tests__/helpers/` (`saveErrorCapSpecs.ts`, `saveListBoundSpecs.ts`) and `src/server/api/utils/__tests__/helpers/` (empty). Neither is a database helper.

## Not done in this pass

- No driver, no container, no test run, no commit.
- The two open port/cleanup handoffs were read by Status only.
- Hit files were read by the matched lines and their context; full bodies of the 017 planning and the 2026-11-21 retrospectives were not read.
