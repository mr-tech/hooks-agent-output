# QA Phase 1 captures — plan 020 (revision 1)

Cited by `qa/020-slate-editor-rebuild-qa.md`. All runs were in an export of website `48eb60a` (`git archive 48eb60a | tar -x`)
with its own `pnpm install --frozen-lockfile --prefer-offline`, under `systemd-run --user --scope` caps. Nothing ran in the shared
tree. The export lived in the qa session's scratchpad and was removed at run end.

- `base-48eb60a/`: the baseline at the chain base. `install.log`; `offline-report.json` and `offline.log` (projects node and dom
  under `unshare -rn` with `lo` up, `netns.txt`); `typecheck.log` (bare export) and `typecheck-with-next-env.log` (with the shared
  tree's `next-env.d.ts`, hash in `next-env-sha.txt`); `eslint-slateeditor.json` and `eslint.log` (`eslint --max-warnings=0 -f json
  src/components/SlateEditor`); `discord-report.json`, `discord.log` and `discord.loads.txt` (`pnpm test:discord`'s projects).
- `census/`: `qaprobe.census.test.ts.txt` (copied into the export as `src/components/SlateEditor/__tests__/qaprobe.census.test.ts`,
  run with `--project node`, env `B1_TEXTS` and `CENSUS_OUT`), output `census-48eb60a.json`.
- `paste-diff/`: 019's `crprobe.paste-differential.test.tsx.txt` from `verification/019/code-review/m6fix3-2b82972/`, run unmodified
  (`probe-source-sha.txt`) with `--project dom` under `unshare -rn`. The full output is `paste-differential-48eb60a.json.gz`. The
  summaries are `paste-summary.py.txt` → `paste-summary-48eb60a.out.txt`, plus `paste-place-48eb60a.out.txt` (the inline breakdown
  by base and place). The 81 fresh-load failure keys (`<text index>|<base index>|<place>`) are in `freshfail-keys-48eb60a.json`.
