# Planning entry: read-only facts (020)

Collected 2026-11-26. No repository was written to, no branch switched, no build or test run in /usr/local/bin/hooks/website. Raw outputs sit beside this file in this folder (OUT). Every count below was taken with `grep -c` or `find`/`ls-remote`/`cat-file` output written to a file, not from a filtered display.

## Deviations from the brief (disclosed)

1. **release-move `--report` form.** The literal command `node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master 48eb60a --report` failed with `error: unexpected argument master`, exit 2 (file `release-move-report-literal-form-attempt.txt`). Its usage line is `release-move.js <repo-path> --report`, so the report was run in that form (file `release-move-report.txt`, exit 0).
2. **Sweep tool location.** `/usr/local/bin/hooks/agent-output/tools/open-handoff-trigger-sweep.py` does not exist (`find / -name 'open-handoff*'`). The only copy of that name is `/usr/local/bin/statbot/agent-output/tools/open-handoff-trigger-sweep.py` (a different record root, `statbot-agent-output`). Its header was read in full with the Read tool (lines 1-22 are its usage text). It was run with `python3 -I` over the hooks record root `/usr/local/bin/hooks/agent-output` only. It is read-only per its header ("Nothing is fetched or written").
3. **Pattern syntax.** The brief's patterns were passed as `NAME=REGEX` with the name equal to the pattern. `package.json` therefore matches with `.` as a regex wildcard. `src/@types/slate` and `DiscordContentEditor` returned zero matches.
4. **rtk output.** Commands run through the rtk hook may show condensed listings (e.g. `ls -la` shows `775  name  size`). Counts were therefore taken from `find`, `grep -c` and `git` plumbing, not from those listings.
5. **`website-tracked-build-output-count.txt`** was first written with the `exit=` line counted (value 1). It was rewritten to 0 after confirming `website-tracked-build-output-only.txt` is empty.

## Facts

**1a. Hooks**
- `git -C /usr/local/bin/hooks/website config core.hooksPath`: unset, exit 1. File `website-core-hooksPath.txt`.
- `git -C /usr/local/bin/hooks/agent-output config core.hooksPath`: unset, exit 1. File `agent-output-core-hooksPath.txt`.
- Non-sample files in `<repo>/.git/hooks` (`find ... -maxdepth 1 -type f ! -name '*.sample'`): website 0, agent-output 0. Files `*-hooks-nonsample-find.txt`.
- No `.husky` directory in either repo (`ls` error, `ls -a` root listings in `*-root-listing.txt`).

**1b. Root listing and .claude**
- `ls -a` root listings: `website-root-listing.txt`, `agent-output-root-listing.txt`. Both have a `.claude/` entry.
- `website/.claude/` contains one file, `scheduled_tasks.lock` (197 bytes). File `website-dotclaude-listing.txt`.
- `agent-output/.claude/` is empty. File `agent-output-dotclaude-listing.txt`.
- `grep -rl Stop` over both `.claude` dirs: no matches (exit 1). Files `*-dotclaude-stop-grep.txt`.

**1c. Build output tracked**
- `git -C website ls-files .next dist build out`: 0 paths. Files `website-tracked-build-output-only.txt` (empty listing) and `website-tracked-build-output-count.txt` (0).

**1d. HEAD, origin/master, status**
- website: HEAD `48eb60a02f4af4f27f1a5426bbe7e58301b1d148`, origin/master `48eb60a02f4af4f27f1a5426bbe7e58301b1d148`. File `website-rev-parse.txt`.
- website status (`git status --short --branch | head -5`): `## master...origin/master`, one untracked `?? .playwright-mcp/`. Files `website-status-head5.txt`, `website-status-full.txt` (2 lines).
- agent-output: HEAD `d7ef4098c429203beebaca870d94082b7271b338`, origin/master `735ef9ea825651f3018fcd90ae160e398c1592e6`. File `agent-output-rev-parse.txt`.
- agent-output status: `## master...origin/master [ahead 9]`, with modified and untracked files from other sessions. Files `agent-output-status-head5.txt`, `agent-output-status-full.txt` (172 lines, not interpreted).

**2. Serving refs and workflows**
- `git -C website ls-remote origin` (whole output, exit 0): `HEAD`, `refs/heads/master` and four other branches (`backup`, `external-message-api`, `redesign`, `regex-refactor`). `master` = `48eb60a02f4af4f27f1a5426bbe7e58301b1d148`. File `website-ls-remote-origin.txt`.
- `ls -la /usr/local/bin/hooks/website/.github/workflows`: absent, exit 2. File `website-workflows-listing.txt`. `.github/` exists with `prompts` (`website-github-find.txt`).
- `release-move.js <repo> master 48eb60a --dry-run` (exit 0): all checks passed, "DRY RUN: every check passed; nothing moved". Lines: `local master 48eb60a...`, `remote origin/master 48eb60a...`, `untracked 17 path(s) left alone`, `evidence none: a real move refuses without --qa-record or --reason`, `workflows none`. File `release-move-dry-run.txt`.
- `release-move.js <repo> --report` (exit 0): "one serving ref at origin (master); no pair". File `release-move-report.txt`.

**3. Open-handoff trigger sweep** (file `open-handoff-trigger-sweep-full.txt`, exit 0)
- Read: 41 handoff files outside `closed/`. Open: 41. No-review-trigger: 0. Unreadable: 0.
- Match lines: 46, from 22 distinct handoff paths.
- Per-pattern counts: SlateEditor 4, slate 4, Slate 4, withNormalizeNode 2, editor 9, website 14, formatting region 1, markdown-wasm 1, package.json 1, emoji 1, quote 1, rebuild 3, getInitialValue 1, flattenNodeText 0, src/@types/slate 0, DiscordContentEditor 0.
- The 22 matched handoffs with Owning-Stage and whole Review-Trigger value: `handoff-matches.md` (also `handoff-matches-raw.tsv`). Frontmatter key lines confirmed for all 22 (`handoff-frontmatter-crosscheck.txt`: 22 Owning-Stage and 22 Review-Trigger lines).

**4. website at 48eb60a** (all reads via `git show` / `ls-tree` / `cat-file` / `grep` against the commit)
- 4a. `src/components/SlateEditor` holds 62 blobs at 48eb60a (`grep -c '^src/' website-48eb60a-slateeditor-ls-tree.txt` = 62; `website-48eb60a-slateeditor-ls-tree.txt`). Line counts per path in `website-48eb60a-slateeditor-lines.tsv` (header plus 62 rows, `grep -c '^src/'` = 62). Largest: `utils/withNormalizeNode.ts` 600 lines.
- 4b. `git grep -l "from 'slate" 48eb60a -- src`: 39 files (`website-48eb60a-from-slate-files.txt`; `grep -c '^48eb60a:'` = 39). `git grep -l 'slate-history\|slate-react' 48eb60a -- src`: 14 files (`website-48eb60a-slate-history-react-files.txt`; `grep -c '^48eb60a:'` = 14).
- 4c. `package.json` at 48eb60a: `slate` `^0.123.0`, `slate-dom` `^0.123.0`, `slate-history` `^0.113.1`, `slate-react` `^0.123.0`, `@types/slate` `^0.47.11` (`website-48eb60a-package.json.txt`). Lockfile lines matching `slate@|slate-react@|slate-history@|slate-dom@` (`website-48eb60a-lockfile-slate-lines.txt`): resolved `slate@0.123.0`, `slate-react@0.123.0`, `slate-history@0.113.1`, `slate-dom@0.123.0`; 14 matching lines in the lockfile (includes `@types/slate@0.47.11` lines and peer-suffixed keys).
- 4d. `git grep -n "SlateEditor" 48eb60a -- src ':!src/components/SlateEditor'`: 14 matches, exit 0 (`website-48eb60a-slateeditor-refs-outside-dir.txt`). Includes `src/components/DiscordContentEditor/Desktop.tsx:93` and `Mobile.tsx:97` (mounts), `src/components/dynamics/SlateEditor.tsx:3` (dynamic import wrapper), and mocks in two `DiscordContentEditor` tests and two `app/message/m/[id]` tests.
- 4e. `src/@types/slate.d.ts` at 48eb60a saved whole (`website-48eb60a-src-types-slate.d.ts.txt`). The blob is 36 lines (`git cat-file blob 48eb60a:src/@types/slate.d.ts | grep -c ''` = 36); the file has one extra `exit=0` line appended, so `grep -c ''` on the file gives 37.
- 4f. `package.json` at 48eb60a saved whole (`website-48eb60a-package.json.txt`).

**5. Latest npm versions** (`npm view <pkg> version`, exit 0 for each; the network was reachable)
- slate: 0.147.4 (`npm-view-slate.txt`)
- slate-react: 0.147.6 (`npm-view-slate-react.txt`)
- slate-history: 0.144.0 (`npm-view-slate-history.txt`)
- slate-dom: 0.147.3 (`npm-view-slate-dom.txt`)

## Failures

- release-move literal `--report` form: usage error, exit 2 (see deviation 1).
- `website/.github/workflows`: absent, exit 2 (expected per the dry-run's "workflows none").
- No network failures occurred.

## Files

All under `/usr/local/bin/hooks/agent-output/verification/020/planning/entry/`. `file-index.txt` lists the top-level files.
