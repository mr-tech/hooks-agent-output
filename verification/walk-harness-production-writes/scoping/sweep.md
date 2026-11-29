# Scoping sweep: walk harness, production writes, Discord sends

Date: 2026-11-29 (read at about 08:30Z). Read-only sweep; this file is the only file written in the repos. Scratch hit lists are in `/tmp/claude-1000/-usr-local-bin-hooks/23db0254-b7f8-48c5-8e39-e14e89f167ac/scratchpad/` (outside the repos).

Harness state read: `tools/walk-harness/walk-harness.js` at `17fe01ba` (committed 2026-11-29 07:54:41Z, `git status --short -- tools/walk-harness/` empty at 08:30Z, so the working copy equals HEAD). Its `REVIEW` constant is `'reviewed'`.

## Key findings

1. **The owner's standing word exists.** `steering/hooks-cleanup-rulings.md:186-189` (block 2026-11-29T08:18:23Z): "a test step may file save, delete or send on production hooks.gg as a test account as a standing rule". The record's `handoff/record-tool-builds-chosen-2026-11-28.md:48-50` and `:72` carry it too.
2. **The shipped harness still blocks it.** `walk-harness.js:13` (`PRODUCTION_HOSTS = ['hooks.gg']`), `:14` (`DISCORD_HOSTS`), `:329-337` (`isBlocked` / `guardWrite`; a production write aborts and fails the run). The abort text at `:337` reads "(OQ-4: no standing word on scripted production writes)", which the 08:18Z ruling has made stale.
3. **A step file states the superseded position.** `tools/walk-harness/steps/access-two-account.js:14`: "Creating and deleting the message are writes: on production they wait for the owner's word (research OQ-4), so this file does neither." That file's mtime is 07:53:44Z, before the ruling.
4. **A known hole the owner has seen.** `steering/hooks-cleanup-rulings.md:225-226`: `navigator.sendBeacon` from a step's initial `about:blank` page reached the production-marked server, and the run passed with 0 writes counted, in three runs. The `USAGE` text (`walk-harness.js:41-54`) does not name it.
5. **The selection is recorded.** `steering/hooks-cleanup-rulings.md:231-245` (08:24:24Z): "Agent: build the change now (Recommended)" was chosen. The stated bound is that sends are allowed "only to the agents' test server's webhooks", and "if telling those webhooks apart needs design work, it comes back to him as a plan first". The same block lists `PRODUCTION_HOSTS`, `DISCORD_HOSTS`, the guard at lines 329-336, and the `sendBeacon` hole as the words the prompt replaced. `steering/selection-ledger/2026-11-29.md:8-12` holds the three options.
6. **No code today tells a test-server webhook from another.** `test-estate.json` names webhooks (3 lines match `grep -c -i webhook`; `:76` is the `"webhooks": [` array). The harness has no webhook-id or guild allowlist. The one record script that sends to Discord, `verification/016/corpus/resend.py`, checks `guild_id` against the test server at line 62 (`assert st == 200 and ch.get("guild_id") == GUILD`), with `GUILD = "1566742402180456559"` at line 22. That is a precedent for a guild guard, not a harness rule.
7. **Tests that the change flips.** `tools/walkHarness.test.js` has 83 `it`/`test` titles. The `describe('walk-harness write counter')` block (`:824-1112`) holds 22 `it` cases that assert aborts on production, including `:1112` "aborts the first write to production before it leaves the browser and fails the run" and `:885` "aborts the site's write to Discord's API on a production run". `:282` "treats hooks.gg and its subdomains as production, and nothing else" pins the host list.
8. **A separate standing line on direct writes.** `/home/dev/.claude/skills/discord-test-browser/SKILL.md:52` says test accounts "sign in live on production sites and write their own and the test server's rows without asking ... directly to the database". This concerns UI-driven writes, not scripted ones, but it is the closest standing statement to the property and has no counterpart in the harness.
9. **OQ-4 is a collision label.** The Slate efforts use "OQ-4" for unrelated questions (undo, colouring, the highlight surface, the Discord formatter): 25 lines across nine Slate documents, plus two non-Slate documents (attribution, save-raise), all listed in section 4. The production-writes question's own text is `research/closed/hooks-walk-runner-2026-11-28.md:258` and the handoff above. `OPEN_QUESTIONS.md` holds no OQ-4 now (an answered question is deleted, per its header).

## 1. Text sweep

### Predicates, first pass (case-insensitive, `git grep -c -i`, rejected as too broad)

Counts are lines, from `git -C <repo> grep -c -i -E '<pattern>' -- . | awk` summed. Recorded to show why the narrowed predicates below were used.

| Predicate (`-i -E`) | agent-output lines / files |
|---|---|
| `production[ -_]?writ\|writ[a-z]* .{0,30}production\|scripted (write\|production)\|harness writ\|writ(es)? .{0,40}(production\|hooks\.gg)` | 5913 / 814 |
| `PRODUCTION_HOSTS\|DISCORD_HOSTS\|isProduction\|isDiscordHost\|production-write\|productionHosts` | 901 / 213 |
| `walk[- ]?harness\|walk harness\|tools/walk-harness` | 17255 / 1240 |
| `OQ-?4` | 293 / 151 |
| `test server\|1566742402180456559\|webhook` | 6192 / 1233 |
| `hooks\.gg` | 8246 / 1638 |

Website for the first-pass `test server|1566742402180456559|webhook` predicate: 439 lines in 56 files. Website `hooks.gg`: 85 in 19. project-utils `test server|webhook`: 7 in 4 (all `webhookUrl` schema or generated types). preview-image-generator `hooks\.gg`: 1, `.github/workflows/prod.yml:58` (`PREVIEW_ENDPOINT: https://hooks.gg/preview`, a deploy read, no write rule).

### Predicates, narrowed (no `-i`; the counts used below)

Each is `git -C <repo> grep -c -I -E '<pattern>' -- .`; the shared-tree dirs use `grep -rc -I -E '<pattern>' /home/dev/.claude/agents /home/dev/.claude/skills /home/dev/.claude/agent-skills /home/dev/.claude/CLAUDE.md`.

| ID | Pattern | agent-output | website | project-utils | preview-image-generator | shared agent dirs |
|---|---|---|---|---|---|---|
| A1 | `(writes?\|sends?\|saves?\|deletes?\|POSTs?\|PATCHes?) (to\|on\|against) (production\|prod\|hooks\.gg)` | 969 lines / 736 files | 0 | 0 | 0 | 0 |
| A2 | `(production\|hooks\.gg) (writes?\|sends?\|saves?\|deletes?)\b` | 461 / 298 | 0 | 0 | 0 | 0 (non-synced) |
| A3 | `production[- ]writes?\|scripted (writes?\|production)\|OQ-?4\|standing word` | 1204 / 369 | 0 | 0 | 0 | 2 (false positives, below) |
| A4 | `walk-harness refused\|production-write\|blockedbyclient\|a write to production\|write to a Discord host\|Discord host on a production run` | 1154 / 327 | 0 | 0 | 0 | 0 |
| A5 | `(send\|sends\|sent\|sending) (to\|through\|via) (Discord\|a webhook\|the webhook)` | 8 / 7 | 0 | 0 | 0 | 0 |
| A6 | `Discord test server\|agents.? Discord\|test server[^\|]{0,20}webhook\|webhook[^\|]{0,20}test server` | 24 / 23 | 0 | 0 | 0 | 2 |
| A7 | `1566742402180456559` | 176 / 100 | 0 | 0 | 0 | 6 |
| A8 | `refused (every\|any\|all\|each)? ?writes?\|(every\|any\|all) writes? (is\|are\|must be\|must) (refused\|aborted\|counted)` | 26 / 15 | 0 | 0 | 0 | 0 |

Website also returned 0 for `test server|1566742402180456559|agents.? (Discord|test)`. Its 492 `test server|webhook|Discord` lines are product code (`sendWebhook.ts` and similar), not a rule about tests or walks.

Hit lists for A5, A6, A8 and the shared-dir hits are read in full below. A1, A2, A3, A4 and A7 run to hundreds of lines, so they are summarised by file, not listed line by line. The per-file counts (`git grep -c`) are as follows. A3 and A4 are dominated by mutant-run output under `verification/record-walk-harness/qa/refresh/`, `code-review/attack-*`, and `tools/walkHarness.test.js` (19 and 22 lines).

### Rule statements (path:line, one phrase each)

**The harness and its rulings**
- `steering/hooks-cleanup-rulings.md:186-196`: the 08:18:23Z standing ruling (production writes by a test step allowed); says the shipped harness still aborts.
- `steering/hooks-cleanup-rulings.md:198-213`: the inbox dependency-audit block, unrelated to writes.
- `steering/hooks-cleanup-rulings.md:215-229`: the premises block; names the `sendBeacon` hole, the 307/308 hop and the refutation run.
- `steering/hooks-cleanup-rulings.md:231-245`: the 08:24:24Z selection, "build the change now", bounded to test-server webhooks.
- `steering/selection-ledger/2026-11-29.md:8-12`: the three options as put to him.
- `handoff/record-tool-builds-chosen-2026-11-28.md:17-25`: walk-runner item 1, harness released at `45cff593`, production-writes question open.
- `handoff/record-tool-builds-chosen-2026-11-28.md:48-50`: "Production writes: answered 2026-11-29, standing", harness fails a production run at first write; changing it "is a build, put to him".
- `handoff/record-tool-builds-chosen-2026-11-28.md:72`: 08:18 entry recording the answer.
- `research/closed/hooks-walk-runner-2026-11-28.md:258`: OQ-4 (production writes by a scripted walk) routed to the handoff.
- `steering/hooks-cleanup-briefs/researcher-walk-runner.md:25`: "Run nothing that saves a message, sends to Discord outside the agents' test server, or presses Log out".
- `steering/record-walk-harness-brief-qa.md:14-16`: "No run of yours writes to production `hooks.gg` or sends to Discord outside the agents' test server" (a QA hazard line from the 01:31Z rulings).
- `steering/015-rulings.md:440` (hit under A6): "the agents' Discord test server is 1566742402180456559 ... always, and no new server is made".

**The harness code, its usage text and its steps**
- `tools/walk-harness/walk-harness.js:13-14`: `PRODUCTION_HOSTS = ['hooks.gg']`, `DISCORD_HOSTS = ['discord.com', 'discordapp.com']`.
- `tools/walk-harness/walk-harness.js:41-54`: the USAGE "Writes:" paragraph; any write to a production host aborts and fails the run "on any run"; a production run also aborts Discord-host writes; names the WebSocket and prototype-route gaps; does not name `sendBeacon`.
- `tools/walk-harness/walk-harness.js:121-128`: `isProduction` and `isDiscordHost`.
- `tools/walk-harness/walk-harness.js:329-337`: `isBlocked` and `guardWrite`; the abort text carries "(OQ-4: no standing word on scripted production writes)" at 337.
- `tools/walk-harness/walk-harness.js:340-347` and `:349-370`: the browser route guard and the `context.request` wrapper (`maxRedirects: 0`, redirect hop check).
- `tools/walk-harness/walk-harness.js:431-441`: `ROUTING` names withheld from steps; `context.newCDPSession` and `context.browser()` are blocked.
- `tools/walk-harness/steps/access-two-account.js:14`: production writes "wait for the owner's word (research OQ-4), so this file does neither" (stale after 08:18Z).
- `tools/walk-harness/steps/editor-signed-out.js`: no write call and no production or Discord host reference (the `discordapp.com` strings at lines 3 and 6 are image URLs read as data).
- `tools/walkHarness.test.js:282`: "treats hooks.gg and its subdomains as production, and nothing else".
- `tools/walkHarness.test.js:824-1112`: the `describe('walk-harness write counter')` block, 22 `it` cases on aborts, counts, redirects and route refusals; the change flips these.
- `implementation/closed/record-walk-harness-implementation.md:136`, `:229`, `:592`: the Node-side redirect rule and the CR-4 ruling.
- `code-review/closed/record-walk-harness-code-review.md:193`: the redirect remedy and the Playwright route-API limit.

**Discord sends and test-server scope (rules and scripts)**
- `/home/dev/.claude/CLAUDE.md:169-172`: "Outbound messages": the Discord test server is the agents' own; a message reaching a real person is the owner's to send.
- `/home/dev/.claude/skills/discord-test-browser/SKILL.md:50`: "The test server is the agents' own ... a test may type and send ... a webhook".
- `/home/dev/.claude/skills/discord-test-browser/SKILL.md:51`: "Outside the test server it sends nothing".
- `/home/dev/.claude/skills/discord-test-browser/SKILL.md:52`: "Test accounts sign in live on production sites and write their own and the test server's rows without asking ... directly to the database" (see key finding 8).
- `/home/dev/.claude/skills/discord-test-browser/test-estate.json:55`: `_note` "The one standing test server ... always use 1566742402180456559"; `:76` the `"webhooks": [` array.
- `/home/dev/.claude/agents/GLOSSARY.md:187`: "a write the test estate permits (`discord-test-browser`) ... run without an owner step; every other such act is an owner step before it runs".
- `verification/016/corpus/resend.py:2-11`: the docstring "Re-send ... to Discord in the agents' test server only"; sender is a user-created webhook; "Guards, in order, each fatal".
- `verification/016/corpus/resend.py:22` and `:62`: `GUILD = "1566742402180456559"`, the channel `guild_id` assertion; `:75` the webhook POST; `:81` a DELETE of the test message.
- `planning/closed/016-send-check-validity.md:101` (D-6): "Discord sends happen only in the agents' test server; no agent reads the production database".
- `qa/closed/016-send-check-validity-qa.md:74`: `resend.py` used the existing user-created webhook.
- `uat/closed/016-send-check-validity-uat.md:41`: send to a bot-created webhook "uat-016" in the test server's `#general`.
- `verification/016/uat/walk2/send-gate-results.txt:3`: a temporary webhook created and deleted inside each run; "Nothing was sent".
- `handoff/closed/send-check-validity-post-deploy-2026-11-11.md:57`: temporary test-bot webhook in the test server's `#general`.
- `qa/closed/fix-website-save-gate-embeds-qa.md:124`: "Nothing was sent to Discord."
- `handoff/closed/fix-api-secret-compare-post-deploy-2026-11-21.md:27` (A6 hit): the test account in the test server, "if the hooks bot is there".

**Production writes, other rules**
- `planning/closed/018-next-upgrade-save-size-cap.md:267`: "test accounts may write to production (his ruling, `steering/015-rulings.md` line 429)".
- `/home/dev/.claude/agent-skills/stage-procedures/agent-browser.md:12`: before building a stack for a walk, list the record's `tools/` for one that stands it. It does not name the walk harness.
- `/home/dev/.claude/agents/INBOX.md:277-279`: the walk-harness `profileHolder` defect (QAF-4) in the walk harness.
- `/home/dev/.claude/agents/INBOX.md:269`: `record-write-gate-hook.js` misses two shell-write shapes to the hooks record (record writes, adjacent, not production).
- `/usr/local/bin/hooks/agent-output/CLAUDE.md:253`: "A local walk never presses Log out" (sign-out revokes the Discord token, which can end the account's hooks.gg session).

**False positives from the predicates (listed so they are not re-read)**
- A3 dotclaude: `/home/dev/.claude/agents/TODO.md:209` and `/home/dev/.claude/skills/council/SKILL.md:37` ("owner's standing word", about model passing).
- A6 dotclaude: none other than the two rules above.
- A7 dotclaude: the `test-estate.json` ids (`:13`, `:38`, `:53`) and the rules above.

### What each predicate cannot see

- A1, A2: adjacency only, case-sensitive, so "Production writes" and "production write" in headings are missed; they miss "post" and "message" wording and any production-database statement; they cannot tell a rule from a description.
- A3: "OQ-4" collides with the Slate questions (see key finding 9); "standing word" catches unrelated text.
- A4: only the guard's own strings; a rule written in other words is missed.
- A5, A8: adjacency and the listed verbs; "post", "POST", "reach" and "refuse" wording are missed.
- A6: the phrase "test server" in other forms, for example "test guild" or "the test estate".
- A7: every mention of the guild id, rules or not.
- All `git grep` predicates search tracked files in the working tree; untracked files (another session's new work) are invisible to them. The shared-dir searches (`grep -r`) see untracked files but include the `synced/` third-party trees, which carry no harness rule and were not excluded from A1-A8.
- Nothing here reads prose for intent: whether a line states a rule, describes one or merely mentions a host is the reader's call.

## 2. Identifier sweep

`git -C /usr/local/bin/hooks/agent-output grep -c -E '<identifier>' -- .` and `git grep -l` for file counts.

| Identifier | Lines | Files |
|---|---|---|
| `PRODUCTION_HOSTS` | 29 | 13 |
| `DISCORD_HOSTS` | 15 | 8 |
| `isProduction` | 118 | 29 |
| `isDiscordHost` | 38 | 14 |
| `production-write` | 719 | 183 |
| `productionHosts` | 21 | 11 |

Union (`PRODUCTION_HOSTS|DISCORD_HOSTS|isProduction|isDiscordHost|production-write|productionHosts`): 901 lines in 213 files.

Token breakdown for `production-write` (`git grep -o -h`): 762 `production-write` and 3 `production-writes` occurrences. Most sit in mutant-run output under `verification/record-walk-harness/` (for example `qa/refresh/sweep-2/mutant-14.stdout` at 22 lines).

Source and test files carrying the identifiers, highest counts first (`git grep -c`):
- `tools/walkHarness.test.js`: 25
- `tools/walk-harness/walk-harness.js`: 13 (the guard at lines 13, 121-126, 257-258, 329-337)
- `code-review/closed/record-walk-harness-code-review.md`: 12
- `implementation/closed/record-walk-harness-implementation.md`: 7
- `qa/closed/record-walk-harness-qa.md`: 6
- `steering/hooks-cleanup-rulings.md`: 3

Documentation and configuration: `git -C /usr/local/bin/hooks/agent-output grep -c -E '<identifiers>' -- '*.json' '*.yml' '*.yaml' '*.sh' '*.md' '*README*'` gives 254 lines, most of them run output under `verification/` (for example `"stopReason": "production-write"` in `verification/record-walk-harness/code-review/attack-cr4-run-1/attack.json:10`). Outside `verification/` (`:!verification`) the same predicate gives 58 lines in documents; the four record documents with the identifiers are `code-review/closed/record-walk-harness-code-review.md`, `implementation/closed/record-walk-harness-implementation.md`, `qa/closed/record-walk-harness-qa.md` and `steering/hooks-cleanup-rulings.md`, and the other `production-write` mentions in documents were not enumerated line by line. No `package.json` or other configuration file in the record names the identifiers. The `website`, `project-utils` and `preview-image-generator` repos return 0 for every identifier.

What this cannot see: a renamed guard, a host literal written as `'hooks.gg'` or `"hooks.gg"` in new code, and guard names that a change introduces. The `hooks.gg` literal and the `ROUTING` names are covered by the text sweep only.

## 3. Open-handoff sweep

`ls /usr/local/bin/hooks/agent-output/handoff/*.md | wc -l` gives **38** open handoffs (top level only; `closed/` excluded). Every one carries `Status: Open`. Each file's whole `Review-Trigger` value was read with a frontmatter parser (folded lines joined), output in `scratchpad/handoff-triggers.txt`. No file lacked frontmatter.

Five triggers match the predicate (`walk[- ]?harness|tools/walk-harness|browser walk|production write|writes? to production|hooks\.gg walk|hooks\.gg|Discord test server|test server|webhook|record-tool`). Each match is stated with what matched.

1. `handoff/message-link-import-loads-only-mentioning-messages-2026-11-21.md`. Matched `Hooks.gg` (a Discord application named in the trigger, not a walk). Trigger, verbatim: "when the Hooks.gg app (1034527356381044828) is granted the Message Content intent, after the owner's application to Discord"
2. `handoff/record-tool-builds-chosen-2026-11-28.md`. Matched `record-tool` builds (the carrier of the production-writes ruling and of items 2 and 3). Trigger, verbatim: "the owner's word starting the first build, or a hooks steering thread's next scoping of record-tool work, whichever comes first; thereafter the close of each build's chain starts the next"
3. `handoff/send-check-validity-excluded-toast-and-file-upload-2026-11-11.md`. Matched `webhook` on `src/utils/sendWebhook.ts` (product code, not a test-server webhook). Trigger, verbatim: "when the owner rules on plan 016's Exclusions X-1 or X-2, or schedules item 3; when src/utils/sendWebhook.ts (its toast or its attachment loop), the File component's editor or add-menu entry, MediaGalleryEditor.tsx, ThumbnailEditor.tsx or ImageUploader.tsx is next edited; when a user reports a send failing with only the generic toast, or asks to upload an image into a component message; or when the existing-items queue of his prompt-2 ruling is done (steering/queue-hooks-rulings.md, selections 1 to 4) and new feature work is next planned"
4. `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`. Matched `record-tool` (in the chain name `fix-record-tool-defects`). Trigger, verbatim: "when tools/uat-local-stack.sh is next edited after fixer chain fix-record-tool-defects closes"
5. `handoff/uat-local-stack-test-free-port-race-2026-11-11.md`. Matched `record-tool` (chain name). Trigger, verbatim: "when tools/uatLocalStack.test.js is next edited after fixer chain fix-record-tool-defects (its last edit 0c740df's parent b77bea8), or when a run of it next ends in EADDRINUSE or at a runner timeout"

None of the 38 triggers names the walk harness, `tools/walk-harness`, browser walks, production writes, or a Discord test-server webhook as its trigger condition, apart from item 2's "record-tool work" scoping.

## 4. Record on the mechanism

Scope: `research/`, `research/closed/`, `architecture/`, `architecture/closed/`, `planning/`, `planning/closed/`. Matched by `git grep -l -i -E 'walk-harness|walk harness|walkHarness|tools/walk|OQ-?4|production writes?|scripted (production )?writes?|scripted writes|writes? to (production|hooks\.gg)|production-write|hooks\.gg walk'`. Thirteen documents (`research`: 3, `architecture`: 4, `planning`: 6, all closed or the system document).

No research, architecture or planning document names `walk-harness` itself. The harness is named in code-review, implementation, QA and handoff documents, which are outside this list.

Documents whose "OQ-4" is the production-writes question (relevant):
- `research/closed/hooks-walk-runner-2026-11-28.md:22`, `:130`, `:258`: the walk-runner research; determines that a hooks.gg runner needs a new site model; routes OQ-4 (production writes by a scripted walk) to the handoff.
- `planning/closed/018-next-upgrade-save-size-cap.md:267`: "test accounts may write to production (his ruling, `steering/015-rulings.md` line 429)". (Its line 175 OQ-4 is an unrelated preview-login question.)

Documents whose "OQ-4" is a different question (collision, listed so they are not mistaken for the production-writes question):
- `research/closed/slate-editor-design-2026-11-25.md:377`, `:414`, `:416`: Slate editor rebuild, colouring and preview under a rebuild.
- `research/closed/slate-formatting-discord-oracle-2026-11-23.md:17`, `:18`, `:595`, `:673`: Slate formatter; the owner chose Discord's published parser.
- `architecture/system-architecture.md:18`: a Problem Areas row from the pre-planning review of the Slate OQ-4.
- `architecture/closed/019-slate-formatting-discord-engine-architecture-findings.md:111`, `:238`: highlight.js public surface (Slate OQ-4).
- `architecture/closed/020-slate-editor-rebuild-architecture-findings.md:55`, `:193`: undo under `slate-history` (Slate OQ-4).
- `architecture/closed/slate-formatting-preview-architecture-findings.md:8`, `:16`, `:24`, `:28`: whether the preview uses Discord's formatter (Slate OQ-4).
- `planning/closed/013-components-v2-editing-surfaces.md:109`, `:212`: attribution instrumentation (a different OQ-4, resolved by leaving it out).
- `planning/closed/017-existing-items-backlog.md:236`: save-raise item 3 (a different OQ-4).
- `planning/closed/019-slate-formatting-discord-engine.md:472`: CF-7 highlight surface (Slate OQ-4).
- `planning/closed/020-slate-editor-rebuild.md:214`, `:345`, `:379`, `:1225`: undo and the preview scope (Slate OQ-4).
- `planning/closed/slate-editor-rebuild-sizing-2026-11-25.md:63`, `:120`, `:134`, `:219`: colouring and preview (Slate OQ-4).

## Raw hit files

All in `scratchpad/` (not in the repos): `A1_*.txt` through `A8_*.txt` (per repo and `.dc.txt` for the shared dirs), `handoff-triggers.txt`, `handoff-hits.txt`, `dc-counts.txt`, `dc-prod-write.txt`, `part4-files.txt`, `part4-lines.txt`. The first pass (`-i`, broad) files were removed when the narrowed set replaced them.

## Not done, and why

- Files written: this `sweep.md` (the output directory was created for it), and hit lists and the handoff-trigger parser in the session scratchpad, which is outside the repos. No repo file was changed.
- One temporary file was created inside this output directory to take a count and removed in the same command; the directory holds only `sweep.md`.
- Counts are `grep -c` or `git grep -c` summed with awk, or a `wc -l` over `git grep -l` / `ls` output; the hit lists were written to files and read back. No `rtk proxy` was used.
- Nothing was run against hooks.gg, Discord or the browser.
