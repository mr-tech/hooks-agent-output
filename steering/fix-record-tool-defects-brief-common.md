# Brief common — fixer chain fix-record-tool-defects

Read whole before your own brief's lines. Written by `steering-hooks-cleanup`, 2026-11-28.

- **Determination, stage set and scope:** `/usr/local/bin/hooks/agent-output/steering/fix-record-tool-defects-rulings.md`, block
  2026-11-28T21:35:27Z, read whole. Stage set as written there: fixer → code reviewer (who also runs both test files and the red tests;
  QA Phase 2 only at 20 or more added production lines); no devops; the push is steering's and deploys nothing.
- **Where the code lives:** the shared record repository `/usr/local/bin/hooks/agent-output`, on `master`, over the chain's paths alone
  (the block lists them). No branch is created or switched. `/usr/local/bin/hooks` is not a repository: `git -C <repo>` always. Other
  sessions may be writing in this tree: commit by pathspec (`~/.claude/CLAUDE.md`, Git), read `git diff <path>` before each commit.
- **Architecture citations:** none apply — `architecture/` names neither tool (the sweep's record read). Standing prohibitions this brief
  relies on: none beyond `~/.claude/CLAUDE.md` and the workspace `CLAUDE.md`.
- **Hazard-bearing analysis (each a candidate to re-derive):** (1) `tools/website-dependency-audit.js` is run daily by crontab at 06:43Z
  from the record root with `--pnpm /home/dev/.local/share/pnpm/pnpm`; a run with default options writes `INBOX.md` and the state file —
  any manual run sends `--inbox` and `--state` to a scratch path. (2) `tools/uatLocalStack.test.js` has a known free-port race
  (`handoff/uat-local-stack-test-free-port-race-2026-11-11.md`): a run that hangs on EADDRINUSE is repeated, not fixed in this chain.
  (3) The record's shell-write hook refuses a shell redirect into a record document; tools and tests are source, edited with the file
  tools.
- **Not checked by this brief:** whether `pnpm audit` succeeds over today's website lockfile once the export works; whether any caller of
  `uat-local-stack.sh` relies on the volume surviving `down` (the sweep found none in `tools/` or the product repos).
- **Return channel:** owner-needing items, a `BLOCKED:` and a spawn cue go to `steering-hooks-cleanup` by SendMessage. A status report is
  not sent; your document is read.
