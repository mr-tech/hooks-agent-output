# Brief common — fixer chain record-walk-harness

Read whole before your own brief's lines. Written by `steering-hooks-cleanup`, 2026-11-28.

- **Determination, stage set, scope, hazards:** `/usr/local/bin/hooks/agent-output/steering/record-walk-harness-rulings.md`, block
  2026-11-28T22:39:56Z, read whole, and every later block (a scope ruling on scope item 5 and a production hazard at
  2026-11-29T01:31:32Z). Stage set: fixer → code reviewer → QA Phase 2 → steering's push (deploys nothing).
- **Where the code lives:** the shared record repository `/usr/local/bin/hooks/agent-output`, on `master`, over the chain's paths alone.
  No branch is created or switched. `git -C <repo>` always. Commit by pathspec, `git diff <path>` read before each commit.
- **Source of the specification:** `research/hooks-walk-runner-2026-11-28.md` (or `research/closed/…` once its researcher closes it):
  § Options row 2, P-4, P-6, R-6, System Weaknesses.
- **Architecture citations:** none — `architecture/` names no walk tooling. Standing prohibitions relied on: `~/.claude/CLAUDE.md`
  ("Outbound messages": Discord sends only in the agents' test server) and the workspace `CLAUDE.md` § "Local builds of `website`".
- **Browser:** the test-account profile and its rules are `~/.claude/skills/discord-test-browser/SKILL.md` and
  `~/.claude/agent-skills/stage-procedures/agent-browser.md`; `test-estate.json` beside the skill names the accounts.
- **Not checked by this brief:** whether a second-account profile exists here today; whether the two first step files pass at today's
  production; the record's `.gitignore` treatment of a `node_modules/` under `tools/walk-harness/` (`node_modules/` is ignored at line 12).
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage; no status reports.
