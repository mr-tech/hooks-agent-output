# Site sweep: tests and probes that run website server code against a real Postgres

Date of sweep: 2026-11-29. Read-only. No file changed except this one. Nothing committed.
Workspace: /usr/local/bin/hooks (four repos: website, project-utils, preview-image-generator, agent-output).

Property under scoping: "Tests and probes that exercise the hooks website's server code (tRPC routers, API routes, Prisma queries) against a REAL Postgres database each stand up their own database and their own driver code; there is no shared driver."

Short answer on the property (details in sections 2 and 5):
- The "own database" half holds: each of the ten real-Postgres runners starts its own `postgres:16` container.
- The "own driver" half does not hold uniformly: seven of the ten real-Postgres test files get their driver from the shared `getPostgres` in project-utils (`src/postgres.ts`, a globalThis singleton over one `pg` Pool). Only three build their own pg Pool (see section 2, table B).
- The website's own vitest suite touches no real database. All 28 test files that reference `getPostgres` mock `project-utils`.

Live tree: other sessions write to agent-output during this sweep. One identical `grep -rlI` run returned 101 files for `verification/` and a re-run returned 102, so counts below are the values at the time of each stated command.

## Refusals and forms used (disclosed)

1. A Bash batch of website `git grep` checks was refused by `secret-file-gate-hook` because it cited `preview-image-generator/.github/workflows/prod.yml`. I could not identify which call in that batch the hook matched. I did not retry the batch. I re-issued the website test-mock counts as separate `git grep -l | wc -l` calls, which the hook text lists as permitted forms, and I disclose that re-issue here.
2. A second batch containing `git -C /usr/local/bin/hooks/preview-image-generator grep -l -I -E "$P" -- .` was refused with the same hook and the same stated reason. I did not retry that call, and I did not route the preview-image-generator identifier count through another tool. The preview-image-generator identifier sweep is therefore NOT DONE (section 3). The owner should rule on whether this block was a false positive.
3. Earlier, before any refusal, I ran a loop `for r in website project-utils preview-image-generator agent-output; do git -C /usr/local/bin/hooks/$r grep -c ...` that used a shell variable for the repo path. It ran without a block and produced the preview-image-generator `getPostgres` count in section 3. The hook text says a shell variable is not a remedy. I did not use that loop to get past any refusal, but the owner should know the form was used.
4. A stray probe redirect into `verification/pg-test-driver/.none` failed with "No such file or directory" because that directory did not exist yet at that moment. It created nothing.

## 1. website (tracked files; `git -C /usr/local/bin/hooks/website grep ...`)

### 1a. Predicate and counts

Predicate P1 (case-sensitive): `postgres|\bpg\b|DATABASE_URL|PrismaClient|docker|testcontainers|prisma db push|5432|createdb|initdb|pg_ctl`

```
git -C /usr/local/bin/hooks/website grep -l -I -E '<P1>' -- . | wc -l                    -> 5 (includes pnpm-lock.yaml)
git -C /usr/local/bin/hooks/website grep -c -I -E '<P1>' -- . ':!pnpm-lock.yaml' | wc -l -> 4 files
```

The 4 non-lock files and what they hit:
- `src/env.mjs` (lines 8, 60): zod `DATABASE_URL` schema and `process.env.DATABASE_URL` read. No connection.
- `src/kysely-adapter/index.ts` (lines 12, 13, 28, 52-54, 124): doc comment only (npm install lines, `import { Pool } from "pg"` inside a comment). Line 18 imports `SqliteAdapter` from kysely. No connection.
- `src/scripts/__tests__/backfillValid.report-and-target-guards.test.ts`: pure parser tests of `resolveTargetHost`, `hasConnectionOverrideParams`, `assertNoHostOverride` on URL strings (lines 141-213). No connection.
- `src/scripts/backfillValid.ts`: THE ONLY website script that connects to a real Postgres. Line 3 `import { getPostgres } from 'project-utils'`; `main()` (about lines 244-252) runs `assertNoHostOverride`, `assertConfirmedTarget(host, BACKFILL_CONFIRM)`, then `getPostgres()` and `runBackfill`. It is a production-capable backfill, not a test. It uses the shared driver and creates no database of its own.

Blind spot of P1: it is case-sensitive, so `Postgres` inside `getPostgres` is not matched. `git -C /usr/local/bin/hooks/website grep -l -I 'Postgres' -- . | wc -l` -> 44 files. Those are covered by 1c.

Other website hits in the same predicate: `pnpm-lock.yaml` (5 files total with the lock) matches only dependency names (`pg@8.11.1`, `is-docker`, `postgres-array`, ...). No connection.

### 1b. Database-related configuration

- `vitest.config.ts`: four projects, `node`, `dom`, `discord-node`, `discord-dom`, all built by one `project()` factory with the `~` and `bot` aliases. No `globalSetup`, no `test.env`, no database setup, no DATABASE_URL. The `node` project includes `src/**/*.test.ts` and `bot/**/*.test.ts`.
- `vitest.setup.dom.ts`: sets `IS_REACT_ACT_ENVIRONMENT = true`. Nothing about a database.
- `package.json` scripts (`grep -n` on the scripts block): `typecheck`, `test` (`vitest run --project node --project dom`), `test:discord`, `test:watch`. There is no db, prisma or postgres script. Dependencies: `@prisma/client ^4.11.0` (line 34), `prisma ^4.11.0` (line 128).
- There is no `prisma/` directory in website (`ls -la` lists none).
- CI: `website/.github` has 0 tracked files, and 0 files on disk (`find .github -type f | wc -l` -> 0), and it is git-ignored. `git grep -l -I -E 'services:|postgres:' -- .github` -> 0. So no CI Postgres service is visible for website.
- `.env.local` and `.env.local.bak-2026-08-27` exist in website and are untracked. Not read. Their key names are not in the tracked-file grep.

### 1c. Test helpers (`src/**/__tests__/helpers/`)

- `git -C /usr/local/bin/hooks/website ls-files -- 'src/**/__tests__/helpers/*' | wc -l` -> 54 files across 8 helper directories (`src/utils`, `src/components`, `src/providers/MessageProvider`, `src/server/api/__tests__`, `src/server/api/utils`, `src/server/api/routers`, `src/utils/markdown`, `src/components/SlateEditor`).
- None of the 54 appears in the P1 hit list, so none contains a Postgres or DATABASE_URL token.
- Server-side helpers that relate to data access: `src/server/api/utils/__tests__/helpers/capturingDatabase.ts` (an in-memory Kysely with `PostgresAdapter` and a fake `Driver` whose `executeQuery` records CompiledQuery objects and returns `respond(query)`; it opens no connection), `listBoundSites.ts`, `previewWorld.ts`, `src/server/api/routers/__tests__/helpers/saveErrorCapSpecs.ts`, `saveListBoundSpecs.ts`, `src/server/api/__tests__/helpers/apiResponse.ts`. None is a real-Postgres helper.
- `git ... grep -l -I -E 'createCapturingDatabase|capturingDatabase' -- src | wc -l` -> 18 files (the helper and its users).

### 1d. Who uses `getPostgres` in website (shared driver, from project-utils)

- `git -C /usr/local/bin/hooks/website grep -l -I -E "getPostgres" -- 'src/**/__tests__/**' | wc -l` -> 28 test files.
- `git -C /usr/local/bin/hooks/website grep -l -I -E "vi\.mock\(['\"]project-utils['\"]" -- 'src/**/__tests__/**' | wc -l` -> 28.
- Membership check (sorted lists in scratchpad): `comm -23` (getPostgres but not mocked) -> 0; `comm -13` (mocked but not getPostgres) -> 0; `comm -12` (both) -> 28. So every test that references `getPostgres` replaces `project-utils` with a mock. No website test reaches a real database through the shared driver.
- `git ... grep -l -I -E "project-utils" -- src | wc -l` -> 43 src files (the production routers and utils, plus the 28 tests and some scripts).
- Production code using `getPostgres` (non-test): `src/server/api/trpc.ts`, `src/server/api/utils/shared.ts`, `src/server/api/utils/previewImage.ts`, `src/server/api/utils/authorizeGuildUser.ts`, `src/server/api/utils/getAccount.ts`, `src/server/api/utils/guild.ts`, `src/pages/api/v1/guilds/[guildId]/messages.ts`, `src/pages/api/v1/guilds/[guildId]/messages/[id].ts`, `src/scripts/backfillValid.ts`. Listed by `git grep -l -I getPostgres -- .`.
- Website tests importing a DB-client module (`from 'kysely'` only, type or `sql`; no pg, no prisma client): `src/server/__tests__/auth.hydrated-recent-messages.test.ts`, `src/server/api/routers/__tests__/message.get-one-not-found.test.ts`, `message.personal-ownership.test.ts`, `src/server/api/utils/__tests__/previewImage.commit-statement.test.ts`, `shared.upsert-valid.test.ts`. They use `CompiledQuery` or `sql` for assertions, not a connection.
- Server test files in total: `git ls-files 'src/server/**/__tests__/*.test.ts' | wc -l` -> 35.

### 1e. Result for website

Website's own suite (`pnpm test`, node and dom projects) does not start, connect to or mock a real Postgres in a way that needs one. Its only real-database code path is the backfill script (1a). It exercises the server through mocked `project-utils` and the capturing Kysely helper. No Postgres driver is shared between website tests, since none connects.

## 2. agent-output (`verification/`, `tools/`, `research/`, `retrospectives/`)

Predicates and counts were taken on disk (`grep -rlI`, which includes untracked files).

### 2a. Predicate counts

- Start predicate S: `docker (run|exec|start|compose)|testcontainers|pg_ctl|initdb|createdb|pg_isready|uat-local-stack|prisma db push`
  - `grep -rlI -E '<S>' verification | wc -l` -> 102
  - `... tools | wc -l` -> 2
  - `... research | wc -l` -> 1
  - `... retrospectives | wc -l` -> 12
  - combined -> 117 (a run before the tree moved gave 116 with verification at 101).
- Connect predicate C: `new Pool|new Client\(|require\(['"]pg['"]\)|from ['"]pg['"]|postgres(ql)?://|DATABASE_URL|5432|getPostgres|PrismaClient`. Union S ∪ C, restricted to script-type files (`.sh .js .mjs .cjs .ts .mts .py`): 116 candidates. The list is in scratchpad (`drivers_all.txt`), and includes 9 `node_modules` bundles, which are excluded below.
- Website-code predicate W (used for the feature table): `vitest|tsx |src/server|appRouter|createCaller|website/src|~/server|node --import` (code loading), and `localhost:3000|/api/trpc|hooks\.gg|curl` (served site). Per-file feature counts are in scratchpad `features.tsv`, one row per candidate, from `grep -c` on each file.

Too broad, not used for classification: the wider website predicate `website/|src/server/|appRouter|createCaller|trpc|~/server|src/pages/api|localhost:3000|next (dev|start|build)|pnpm (dev|test|exec)|vitest|tsx |/api/` matches 94 script-type candidates, mostly Playwright walkers and vitest-run scripts that do not start a database.

### 2b. Real Postgres AND website server code (the property's positive hits)

Ten runners. Each one starts its own `postgres:16` container, applies a schema, and runs vitest on website code. Line counts are `wc -l`.

| # | Runner (path) | runner lines | What it starts | How it loads website code | Test file (lines) | Driver the test uses |
|---|---|---|---|---|---|---|
| 1 | verification/fix-personal-message-access/pg/run-pg.sh | 37 | `docker run -d --name fpma-pg-<sha>-<pid> -p 127.0.0.1:PORT:5432 postgres:16`; schema via `psql < schema-749606d.sql` | `git archive` export of the sha, `node_modules` symlinked, `npx vitest run --project node` | pg/ownership.pg.test.ts (236) | shared `getPostgres` (project-utils) |
| 2 | verification/fix-personal-message-access/code-review/run-attack.sh | 37 | same pattern | same | code-review/attack.pg.test.ts (304) | shared `getPostgres` |
| 3 | verification/fix-personal-message-access/qa/run-second-user.sh | 54 | same pattern | same | qa/second-user.pg.test.ts (291) | shared `getPostgres` |
| 4 | verification/fix-personal-message-access/security/run-security.sh | 49 | same pattern | same; `NEXTAUTH_SECRET` dummy | security/identity.pg.test.ts (348); security/read-race.pg.test.ts (218) | shared `getPostgres` |
| 5 | verification/fix-get-one-absent-not-found/code-review/run-probe.sh | 41 | same pattern | same | code-review/getone.pg.test.ts (84) | shared `getPostgres` |
| 6 | verification/fix-recent-message-ids/code-review/run-probe.sh | 39 | same pattern | same | code-review/recent.pg.test.ts (175) | shared `getPostgres` |
| 7 | verification/017/code-review/m5/attack/run.sh | 26 | `docker run -d --rm --network none -v SOCK:/var/run/postgresql postgres:16`; `unshare -rn` with loopback up | `git archive` export, `node_modules` symlinked, `vitest run --config vitest.attack.config.mjs` | attack.test.ts (235) | own: `import pg` by path into website's pnpm store, and its own Pool; imports `upsertMessage` and `deleteMessagePreviewImages` from website |
| 8 | verification/017/m5-pg/run.sh | 24 | same socket pattern, container `--network none` | `cd /usr/local/bin/hooks/website` (the LIVE tree, not an export), `npx vitest run --config vitest.config.mjs` with `WEBSITE_SRC` | pg-lane.test.ts (156) | own: `new Pool` and `new Kysely` with `PostgresDialect` |
| 9 | verification/017/qa-m5/pg-lane/run-qa.sh | 33 | container `qa017-pglane` (own name), same socket pattern | runs the 017 pg-lane files; links `node_modules` into the lane only if absent | reuses pg-lane.test.ts (per the script header) | own, as 8 |
| 10 | verification/017/steering-refute-access/run.sh | 21 | `docker run -d --rm --name ... --network none`, socket dir | export passed in as `$2`; `systemd-run --user --scope`; `unshare -rn`; `vitest run --config vitest.config.mjs` | probe.test.ts (86) | `getPostgres` x2 and its own pg Pool x1 |

Test-file driver counts (`grep -c` per file, run in this sweep):
- `getPostgres(` calls: 1 each in the seven pg.test files (ownership, attack.pg, second-user, identity, read-race, getone.pg, recent.pg); 0 in attack.test.ts and pg-lane.test.ts; 2 in probe.test.ts.
- Own Pool or PostgresDialect: 0 in the seven pg.test files; 1 in attack.test.ts; 3 in pg-lane.test.ts; 1 in probe.test.ts.
- Own `import pg` (bare or by path): 0 in the seven pg.test files; 1 in attack.test.ts; 1 in pg-lane.test.ts; 1 in probe.test.ts.

So seven of the ten test files use the SHARED project-utils driver. Only attack.test.ts, pg-lane.test.ts and probe.test.ts build their own driver.

Count check: the feature table gives 10 rows with a PG start tool AND a website code load (`awk` over features.tsv), matching the 10 runners above.

### 2c. Real Postgres, NO website server code loaded (not counted as the property)

- verification/017/qa-phase1/pg-order-probe/probe.sh (80 lines): `docker run -d --rm --network none postgres:16`, `psql` through `docker exec`. The SQL (an upsert reimplemented in SQL with `clock_timestamp()`) is written in the script. It imports no website module (website-code count 0). Not a driver of website code.
- verification/fix-uat-local-stack-id-sequence/code-review-round1/reuse-low-id-probe.sh (20 lines): real docker through the uat tool, container `hooks-postgres-local`, `psql` queries on a synthetic `probe` database. Tests the stack tool, not website code.
- verification/fix-record-tool-defects/review/probe-down-real-docker.sh (40 lines): creates and removes containers and volumes (`docker create`, `docker rm -fv`) to probe `uat-local-stack.sh down`. Tool test, no website code.
- verification/fix-record-tool-defects/review/run-suites.sh (25 lines): `node --test` of `tools/uatLocalStack.test.js` and the tool, each in its own export. Real docker through the tool.
- tools/uat-local-stack.sh (310 lines): the shared stack launcher. `DOCKER=${ULS_DOCKER:-docker}`, runs the container with the `hooks.uat-local-stack` label, `pg_isready` and `psql` through `$DOCKER exec`. It pushes `project-utils/prisma/schema.prisma` with the website's prisma CLI (`/usr/local/bin/hooks/website/node_modules/.bin/prisma`). It does not load website server modules. It is the one shared database starter in the record.
- tools/uatLocalStack.test.js (1064 lines): `node --test` for the stack tool; 14 docker-start hits and 9 pg-tool hits, real docker.
- verification/017/uat/db.sh (4 lines) and verification/018/uat/local/db.sh (4 lines): `exec docker exec hooks-postgres-local sh -c 'psql ...'`. These use the shared uat container and do not start one.
- verification/fix-personal-message-access/owner/residue-read.sh (19 lines): owner-run. `read -rsp` a production DATABASE_URL (hidden), then `docker run --rm -i --network host postgres:16 psql` in a read-only session (`PGOPTIONS=-c default_transaction_read_only=on`). This is a read path to production. No website code. Recorded because it is a real-Postgres driver in the record.
- verification/019/qa/m6/fix/browser/gt-caret-walk.js (57 lines) and the gt-caret-walk and gt-run scripts under verification/020/uat/**/scripts/: they mention `uat-local-stack.sh` only in a comment (`local database from uat-local-stack.sh`). They start nothing. They are browser walkers.

### 2d. Real-Postgres-named files that do not run website code (disclosure)

Start-only script files: `comm -23 start.txt connect.txt | grep -E '\.(sh|js|mjs|cjs|ts|mts|py)$' | wc -l` -> 13. They are: verification/017/m5-pg/run.sh, verification/017/qa-m5/pg-lane/run-qa.sh, verification/017/qa-phase1/pg-order-probe/probe.sh, verification/017/uat/db.sh, verification/018/uat/local/db.sh, verification/fix-record-tool-defects/review/run-suites.sh, verification/019/qa/m6/fix/browser/gt-caret-walk.js, verification/020/uat/fix-round/walk/e/scripts/c-gt-caret-walk.js, verification/020/uat/fix-round/walk/e/scripts/gt-caret-walk.js, verification/020/uat/fix-round/walk/e/scripts/gt-run.js, verification/020/uat/walk/b/scripts/gt-caret-walk.js, verification/020/uat/walk/c/scripts/gt-caret-walk.js, verification/020/uat/walk/c/scripts/gt-run.js. Of these, the six browser walkers (019 and 020 files) start nothing and only mention the tool in a comment; the db.sh helpers only exec into the shared uat container.

### 2e. Mock or fake drivers (website code loaded, no real Postgres started in the file or its runner)

Feature class: `webLoad > 0`, no in-file PG start tool, excluding `node_modules`. `awk` over features.tsv gives 40 rows. Of these:
- 9 are real-PG test files whose runner starts the container (section 2b: the seven `.pg.test.ts`, pg-lane.test.ts, probe.test.ts).
- 31 are not real-PG. Of those, 20 mock `project-utils` (`vi.mock('project-utils', () => ({ getPostgres: () => mocks.db }))`, a per-file fake driver) and 11 do not mock project-utils (unit tests, Python mutators, and mirrored copies).
- Dead-port DATABASE_URL (the URL names a closed port, so no real database is reached): verification/012/probe-cr4-guard-attack/attack.sh (`DATABASE_URL=postgresql://u:p@127.0.0.1:1/x`), verification/015/d28-folder-switch/server.sh (`next dev` with `DATABASE_URL=...127.0.0.1:1/probe`), verification/017/steering-refute-preview-fallback/web-probe.sh (`DATABASE_URL=postgresql://x:x@127.0.0.1:1/x`, `next dev`). Also verification/013/probe-preexisting-seed-route/013-qa-seed-route-envelope-and-persist.test.ts (its header says DATABASE_URL is set to a dead port so an accidental connection cannot reach a database).
- The mirror copies under verification/014/analyst-rig/mirror/ (website src copied in, with its own test 012-backfill-report.test.ts): counted as copies, not drivers.

Full list of the 31 non-real-PG rows and their line counts: scratchpad `mockclass31.txt`, from `awk` over features.tsv.

### 2f. Per-directory summary (script-type candidates, 116)

Start-tool or start-doc rows by top directory (`awk ... | sort | uniq -c` over features.tsv): tools 1 (uatLocalStack.test.js), verification/017 6, verification/018 1, verification/019 1, verification/020 6 (all browser walkers, start nothing), verification/fix-get-one-absent-not-found 1, verification/fix-personal-message-access 5, verification/fix-recent-message-ids 1, verification/fix-record-tool-defects 2, verification/fix-uat-local-stack-id-sequence 1.

Driver directories with real-PG-and-website runners (section 2b): verification/fix-personal-message-access (4 runners), verification/fix-get-one-absent-not-found (1), verification/fix-recent-message-ids (1), verification/017 (4: code-review/m5/attack, m5-pg, qa-m5/pg-lane, steering-refute-access).

Other agent-output directories: `retrospectives` (12 start-predicate hits, all documents), `research` (1, a document), `tools` (2: uat-local-stack.sh and uatLocalStack.test.js).

Excluded from 2b and 2c as third-party: tools/walk-harness/node_modules (3 bundle files), verification/014/analyst-rig/poc/node_modules (5 files; decimal.js, undici-types, vitest dist).

## 3. project-utils and preview-image-generator

### 3a. project-utils

- Postgres predicate P1 (plus `getPostgres|Kysely`): `git -C /usr/local/bin/hooks/project-utils grep -l -I -E 'postgres|\bpg\b|DATABASE_URL|PrismaClient|docker|testcontainers|prisma db push|5432|createdb|initdb|pg_ctl|getPostgres|Kysely' -- .` -> 11 files including `package-lock.json`; 10 without it.
- The 10 non-lock hits: dist/env.js, dist/index.d.ts, dist/index.js, dist/postgres.js, dist/postgres.js.map, package.json (the `pg` dependency), prisma/schema.prisma (`url = env("DATABASE_URL")`), src/env.js (zod DATABASE_URL), src/index.ts (export), src/postgres.ts.
- The driver: `src/postgres.ts` (28 lines) exports `getPostgres()`, which returns a `Kysely<DB>` built on a `PostgresDialect` over a `pg` `Pool` with `connectionString: env.DATABASE_URL`, cached on `globalThis.postgres`. It is the single shared driver the website tests mock and the real-PG runners share.
- Tests in project-utils: `git -C /usr/local/bin/hooks/project-utils ls-files | grep -c -i test` -> 0. No tests, no probes.
- Hits for a test or probe that starts Postgres in project-utils: 0.

### 3b. preview-image-generator: NOT COMPLETE (blocked)

- Identifier sweep (`uat-local-stack|uatLocalStack|DATABASE_URL`): NOT RUN. Refused by `secret-file-gate-hook` (disclosure item 2). Not retried, not routed through another tool.
- Postgres predicate P1: NOT RUN for the same reason.
- The only count obtained is from the earlier loop (disclosure item 3), before any refusal: `git -C /usr/local/bin/hooks/preview-image-generator grep -c -I -E 'getPostgres' -- . | wc -l` -> 0 tracked files.
- The hook's reason was the tracked `.github/workflows/prod.yml`, which it marks as holding a plaintext secret. That file was not read in this sweep.
- Owner ruling needed to finish: whether this was a false positive, and whether a count-only form may be used for this repo.

## 4. Identifier sweep: `uat-local-stack`, `uatLocalStack`, `DATABASE_URL`

Commands used (tracked files, `git grep -l | wc -l`; `-n` listing where the output is small). Predicate: `uat-local-stack|uatLocalStack|DATABASE_URL`.

| Repo | Any path (files) | Doc/config class (files) | Notes |
|---|---|---|---|
| website | 3 (`git -C .../website grep -l -I -E '<P4>' -- . | wc -l`) | 1 (`git ... grep -l -- '*.md' '*.json' '*.yml' '*.yaml' '*.toml' '*.mjs' '*.cjs' '*.env*'` -> src/env.mjs) | Any-path hits: src/env.mjs, src/scripts/__tests__/backfillValid.report-and-target-guards.test.ts, src/scripts/backfillValid.ts. No `uat-local-stack` or `uatLocalStack` anywhere in tracked website files. `.env.local` is untracked, not seen. |
| project-utils | 5 (`grep -l`) | 0 | dist/env.js, dist/postgres.js, prisma/schema.prisma, src/env.js, src/postgres.ts (`git grep -n` listing, section 3a). |
| preview-image-generator | NOT RUN (blocked, section 3b) | NOT RUN | |
| agent-output (tracked) | 569 (`git -C .../agent-output grep -l -I -E '<P4>' -- . | wc -l`) | 433 (`-- '*.md' '*.json' '*.yml' '*.yaml'`) | CLAUDE.md or README.md in agent-output: 29 (`-- CLAUDE.md README.md '**/README.md' '**/CLAUDE.md'`). Counts are tracked only. Used `-l` rather than `-n` for the 569 files, because the listing is large. |

Doc and config files for DATABASE_URL in website and project-utils: none beyond the `env.mjs`/`env.js` schemas and `prisma/schema.prisma` in project-utils. For agent-output, I did not check which of the 29 CLAUDE.md/README.md hits name the identifiers; the count is the only figure recorded.

## 5. What these predicates cannot see

- Tracked only: `git grep` sees only tracked files. Website `.env.local` (DATABASE_URL), website `.github` (empty on disk), and untracked agent-output files are outside the git counts. The agent-output counts in section 2 are on disk, so they include untracked files; the identifier counts in section 4 do not.
- Case: the first website predicate was case-sensitive and missed `getPostgres`, which has a capital P. The `Postgres` count (44 files) is the measure of that gap; 1c and 1d cover it.
- Extension filter: the 116 candidates keep only `.sh .js .mjs .cjs .ts .mts .py`. Runbooks in `.md`, command logs in `.txt`, `Makefile`s, extensionless scripts, `.bash`, `.ps1` and JSON configs are outside the candidate set. A driver written in one of those would be missed.
- Import-form blind spot: the connect predicate matches `from 'pg'` and `require('pg')` but not a path import of pg. attack.test.ts imports `pg` by absolute path into the website pnpm store and was missed by C; it is found only through its runner. Counted: `grep -c "from ['\"]pg['\"]"` -> 0, `grep -c "node_modules/\.pnpm/pg@"` -> 1.
- Variable-driven docker: the start predicate matches `docker run|exec|...` but not `"$DOCKER" run`. tools/uat-local-stack.sh uses `$DOCKER`; it was found through its literal name `uat-local-stack` only. Any other driver that calls `"$DOCKER" run` without naming the tool would be missed.
- psql-only drivers: a script that calls `psql -h ...` without DATABASE_URL, `postgres://`, `5432` or a docker word is not matched.
- Website-code predicate W is import- and host-word based (`src/server`, `appRouter`, `~/server`, `vitest`, `tsx `, `localhost:3000`, `/api/trpc`). A driver that loads website code some other way (a copied module under a new name, a bundled build) would be counted as not loading website code. The mirror copies in verification/014 show the case.
- The 116 candidates are sampled at one moment of a live tree; counts moved during the sweep (verification 101 to 102).
- For preview-image-generator, nothing beyond the `getPostgres` count is known (section 3b).
- Run-time behaviour is not measured. A file is classed by its text: "starts a container" means a `docker run` line exists, not that the run succeeded.

## 6. Counts at a glance

- website: 4 non-lock files match P1 (5 with lock); 1 script connects to a real DB (src/scripts/backfillValid.ts); 28 test files reference getPostgres, all 28 mock project-utils; 0 website tests reach a real database; 0 CI files.
- agent-output: 117 files match the start predicate (verification 102, tools 2, research 1, retrospectives 12); 116 script-type candidates; 10 runner scripts start their own postgres:16 and run website code; 10 test files behind them (7 share project-utils getPostgres, 3 build their own pool); 40 website-code-loading files with no in-file PG start (9 of them real-PG test files, 31 not real-PG, 20 of those mock project-utils); 3 dead-port probes; 1 owner-run production read (residue-read.sh); 1 shared stack launcher (tools/uat-local-stack.sh).
- project-utils: 11 files match P1 (10 without lock), driver at src/postgres.ts (28 lines), 0 test files.
- preview-image-generator: NOT COMPLETE (blocked). Only `getPostgres` tracked count 0.
- Identifier sweep: website 3 any-path / 1 doc-config; project-utils 5 / 0; agent-output 569 / 433; preview-image-generator NOT RUN.
- Scratchpad working files (kept for reproduction): /tmp/claude-1000/-usr-local-bin-hooks/a22a210b-9766-4913-ac5a-db98f8defef9/scratchpad/start.txt, connect.txt, drivers_all.txt, drivers_web.txt, features.tsv, mockclass40.txt, mockclass31.txt, gp.txt, mock.txt.
