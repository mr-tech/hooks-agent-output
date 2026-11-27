# Plan 020, M3's re-derivation reads (revision 9)

Run 2026-11-27T13:0xZ by `planner-hooks-020`, read-only against `/usr/local/bin/hooks/website` (branch
`chain/020-slate-editor-rebuild`, HEAD `e97cc3b`). The rollback revert ran in a scratch clone of the website, removed after the run.

## Serving ref and branch shape

```
$ git -C website ls-remote origin
48eb60a02f4af4f27f1a5426bbe7e58301b1d148	HEAD
854bbbc2aafc7bbd65958e9d0930de4027347364	refs/heads/backup
d21b32ec12e59025e0b7d11333462ef4088f85f1	refs/heads/external-message-api
48eb60a02f4af4f27f1a5426bbe7e58301b1d148	refs/heads/master
4fe53b6c6f3f1effd454662b8822705ead2262c1	refs/heads/redesign
d5f2dc8c8b31398531fc23ddf51fdd60d5fe922a	refs/heads/regex-refactor
$ git -C website rev-list --count 48eb60a..HEAD          # 13
$ git -C website rev-list --merges --count 48eb60a..HEAD # 0
$ git -C website merge-base --is-ancestor 48eb60a HEAD   # exit 0
```

## Release move, dry run to the Phase 2 tip

```
$ node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master e97cc3b --dry-run
untracked 17 path(s) left alone
evidence none: a real move refuses without --qa-record or --reason
checks   ff-from-remote ok; sibling serving refs (none) on one line ok
workflows none — /usr/local/bin/hooks/website/.github/workflows absent: a push to master triggers no GitHub Actions workflow in this repository
DRY RUN: every check passed; nothing moved
```

Devops re-runs it at the release tip.

## M3's rollback command, run on a clone at `e97cc3b`

```
$ git clone -q --no-checkout /usr/local/bin/hooks/website rb && cd rb && git checkout -q -b master-sim e97cc3b
$ git revert --no-edit 48eb60a..e97cc3b        # exit 0
$ git rev-list --count e97cc3b..HEAD            # 13 revert commits
$ git diff --quiet 48eb60a HEAD                 # exit 0
$ git rev-parse 48eb60a^{tree} HEAD^{tree}
f50f8aa46b0111cd389e68557d4918a3f8f306d7
f50f8aa46b0111cd389e68557d4918a3f8f306d7
```

The revert of the range returns the tree to `48eb60a`'s exactly. It does not cover a housekeeping commit added after `e97cc3b`;
the range at release is `48eb60a..<tip>`.

## Stored representation

```
$ git -C website grep -n -E 'localStorage|sessionStorage|indexedDB' HEAD -- src/components/SlateEditor src/components/DiscordContentEditor src/components/dynamics/SlateEditor.tsx
(no output, exit 1)
$ git -C website ls-tree -r --name-only HEAD -- src/components/SlateEditor | grep -c withNormalizeNode   # 0
```
