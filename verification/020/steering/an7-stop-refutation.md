# Refutation of the AN-9 "rebuild-clean-sel-fold within base plus a quarter" conclusion

Verdict: **NOT REFUTED** for the claimed scope (a🙂 lines up to 1,000), and also not refuted on the scope steering added (plain `a` up to 2,048 and empty up to 4,097). No cell exceeds 1.25. Worst ratio 1.05 (empty and plain, undo/redo). No line differed from a fresh load in any checked cell.

## What was run (my own probe, not the analyst's harness)

- Export: `git -C /usr/local/bin/hooks/website archive 48eb60a | tar -x -C .../an7-refutation/ex`. `pnpm install --offline --frozen-lockfile` succeeded in the export (exit 0, own `node_modules`; shared tree untouched).
- Prototype files copied from the analyst's `prototype/src/*.txt` (`passes.ts`, `harness.ts`, `engineCode.ts`) into `ex/src/components/SlateEditor/proto/`. Form selected by `AN9_EMOJI_FORM=rebuild-clean-sel-fold` (read from code, `passes.ts` line 161: the env is the form switch; the prototype's own header names the fold form).
- Own probe: `own/probe.test.ts` (a🙂, sizes 200/500/1000, 11 samples x 5 rounds) and `own/probe-fill.test.ts` (same, fill from `RF_FILL`: plain `a` sizes 200/2048, empty sizes 200/4097, 5 samples x 5 rounds). Per sample: place caret, edit timed (call to end of `flush`), `undo()` timed with flush, `redo()` timed with flush, then untimed undo. Base = `editorHolding` (48eb60a's real editor), prototype = `proto-history` (slate-history plus the passes in `onChange`); both timed identically through the same 4-microtask `flush`. Median per round, median of five rounds. This measures edit, undo and redo in one sample, which differs from the analyst's separate edit harness (an7) and undo harness (an9a-undo); the figures agree with theirs within load noise (e.g. base 1000 line-2 third backtick edit 32.8 ms vs their 32.7; undo 1,690 vs 1,572).
- Fresh-load check: `freshLoadDiff` (the analyst's harness function: line type, code state, lang, quote prefix, children text and emoji sources, against `loadLines` for the prototype and `getInitialValue` for base) after the first edit, first undo and first redo of every member and size, plus a text check (undo returns pre-edit text, redo returns post-edit text) on every sample, and a restored-text check at the end.
- Commands: `own/run.sh` (emoji ABBA runs 1-3), `own/run2.sh` (gated driver: emoji base run 4b, then plain and empty ABBA), each run `systemd-run --user --unit=refute-020-an7-<n> -p MemoryMax=6G --wait --collect ... unshare -rn npx vitest run --project node --pool=forks --maxWorkers=1 --no-file-parallelism --testTimeout=3000000 <probe>` (vitest 4.1.2 rejects `--poolOptions`; `--maxWorkers=1 --no-file-parallelism` is the single-worker equivalent). All 11 counted runs exit 0 (`own/*.exit`). Box: `nproc` 18. Summary: `python3 -I own/summary.py` -> `own/summary.txt`.
- ABBA order: emoji = base run 1, proto 2, proto 3, base **4b** (replacement for run 4, see below). Plain = runs 1-4 base, proto, proto, base. Empty likewise. Ratio = mean of the two proto medians over mean of the two base medians.

## Load

- Steering's 10:45Z notice (load 85-143 box-wide): emoji ABBA run 4 (base, started 10:42:12Z) overlapped it, was killed, and is kept as `own/set-aside/abba-4-base.*` (NOTE.txt there). It does not count. The `run-fill.sh` plain/empty runs queued behind it were killed before starting any run (no files kept).
- Counted runs (start and end `cat /proc/loadavg` 1-minute figure; max over per-round readings in the jsonl):
  - emoji 1: start 5.26, end 5.16, max 6.79. emoji 2: 5.16 / 6.70, max 7.27. emoji 3: 6.70 / 7.65, max 7.65.
  - **emoji 4b (base, re-run): start 16.71, end 4.82, max round 15.93.** Below 18 throughout but the box was still draining the other chain's load at its start (below the 18-core count, not load-skewed by the stated rule, but elevated). Disclosure: it was the same ABBA slot, run about 35 min after the others.
  - plain 1-4: max 5.97, 7.34, 6.95, 7.16 (start/end <= 14.69 at one start, 10.80 on another run's end figure). Plain run 1 started 4.82, ended 4.30; the 14.69 and 10.80 are the 15-minute/5-minute columns, not the 1-minute one.
  - empty 1-4: max 4.36, 4.78, 4.89, 4.28; start/end 1-minute 3.2 to 4.1.
- Gate: each further run waited for 1-minute load < 18 and was discarded if any round >= 18 (none was).

## Result tables (ms; base = mean of two base runs, proto = mean of two proto runs, ratio = proto/base; fresh-load = 0 differing lines after edit, undo and redo in every row; texts ok and restored in every row)

### a🙂 lines

| size | member | edit base | edit proto | ratio | undo base | undo proto | ratio | redo base | redo proto | ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| 200 | third backtick, line 2 | 5.74 | 2.37 | 0.41 | 71.59 | 60.18 | 0.84 | 28.42 | 21.85 | 0.77 |
| 200 | Backspace on ``` line 2 | 7.56 | 3.19 | 0.42 | 29.47 | 22.83 | 0.77 | 69.78 | 57.90 | 0.83 |
| 200 | third backtick closing mid | 4.46 | 1.73 | 0.39 | 9.87 | 6.89 | 0.70 | 20.75 | 16.50 | 0.80 |
| 200 | Backspace closing ``` mid | 3.69 | 1.88 | 0.51 | 20.76 | 16.92 | 0.81 | 9.26 | 6.65 | 0.72 |
| 500 | third backtick, line 2 | 15.45 | 6.92 | 0.45 | 427.73 | 371.84 | 0.87 | 156.89 | 128.82 | 0.82 |
| 500 | Backspace on ``` line 2 | 18.98 | 8.67 | 0.46 | 154.45 | 128.21 | 0.83 | 411.15 | 363.38 | 0.88 |
| 500 | third backtick closing mid | 11.04 | 4.71 | 0.43 | 44.73 | 35.37 | 0.79 | 110.23 | 94.50 | 0.86 |
| 500 | Backspace closing ``` mid | 9.26 | 4.17 | 0.45 | 110.21 | 95.03 | 0.86 | 42.95 | 34.20 | 0.80 |
| 1000 | third backtick, line 2 | 32.77 | 18.04 | 0.55 | 1690.04 | 1544.38 | 0.91 | 575.60 | 497.71 | 0.86 |
| 1000 | Backspace on ``` line 2 | 42.12 | 21.31 | 0.51 | 578.59 | 524.01 | 0.91 | 1681.21 | 1602.03 | 0.95 |
| 1000 | third backtick closing mid | 23.71 | 11.85 | 0.50 | 156.17 | 138.25 | 0.89 | 410.82 | 385.35 | 0.94 |
| 1000 | Backspace closing ``` mid | 19.94 | 10.77 | 0.54 | 420.50 | 388.97 | 0.93 | 154.52 | 136.07 | 0.88 |

Worst: edit 0.55, undo 0.93, redo 0.95.

### plain `a` lines

| size | member | edit base | edit proto | ratio | undo base | undo proto | ratio | redo base | redo proto | ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| 200 | third backtick, line 2 | 5.72 | 2.27 | 0.40 | 29.11 | 23.10 | 0.79 | 27.91 | 22.24 | 0.80 |
| 200 | Backspace on ``` line 2 | 6.59 | 2.97 | 0.45 | 28.13 | 22.33 | 0.79 | 26.99 | 22.00 | 0.82 |
| 200 | third backtick closing mid | 4.35 | 1.57 | 0.36 | 11.06 | 6.90 | 0.62 | 10.37 | 6.88 | 0.66 |
| 200 | Backspace closing ``` mid | 3.78 | 1.46 | 0.39 | 8.97 | 7.06 | 0.79 | 8.98 | 6.51 | 0.73 |
| 2048 | third backtick, line 2 | 84.65 | 47.64 | 0.56 | 2245.95 | 2179.50 | 0.97 | 2234.03 | 2187.88 | 0.98 |
| 2048 | Backspace on ``` line 2 | 87.28 | 54.58 | 0.63 | 2151.13 | 2227.33 | 1.04 | 2148.56 | 2243.77 | 1.04 |
| 2048 | third backtick closing mid | 49.12 | 27.52 | 0.56 | 550.23 | 553.78 | 1.01 | 555.93 | 553.44 | 1.00 |
| 2048 | Backspace closing ``` mid | 46.65 | 26.86 | 0.58 | 560.56 | 554.20 | 0.99 | 554.06 | 553.58 | 1.00 |

Worst: edit 0.63, undo 1.04, redo 1.04.

### empty lines

| size | member | edit base | edit proto | ratio | undo base | undo proto | ratio | redo base | redo proto | ratio |
|---|---|---|---|---|---|---|---|---|---|---|
| 200 | third backtick, line 2 | 5.45 | 2.23 | 0.41 | 26.40 | 22.90 | 0.87 | 25.52 | 22.28 | 0.87 |
| 200 | Backspace on ``` line 2 | 6.29 | 2.61 | 0.41 | 26.59 | 21.25 | 0.80 | 25.47 | 21.15 | 0.83 |
| 200 | third backtick closing mid | 3.91 | 1.49 | 0.38 | 8.89 | 6.78 | 0.76 | 8.67 | 6.66 | 0.77 |
| 200 | Backspace closing ``` mid | 3.26 | 1.48 | 0.45 | 8.68 | 6.57 | 0.76 | 8.16 | 6.50 | 0.80 |
| 4097 | third backtick, line 2 | 224.71 | 157.02 | 0.70 | 9202.03 | 9237.47 | 1.00 | 9157.43 | 9199.87 | 1.00 |
| 4097 | Backspace on ``` line 2 | 236.43 | 164.60 | 0.70 | 9102.46 | 9220.22 | 1.01 | 9141.45 | 9228.81 | 1.01 |
| 4097 | third backtick closing mid | 125.65 | 85.23 | 0.68 | 2145.15 | 2146.79 | 1.00 | 2161.22 | 2147.18 | 0.99 |
| 4097 | Backspace closing ``` mid | 121.35 | 83.26 | 0.69 | 2142.81 | 2164.75 | 1.01 | 2147.96 | 2168.71 | 1.01 |

Worst: edit 0.70, undo 1.01, redo 1.01.

Cells over 1.25: none. Fresh-load differences: none (0 in all 28 member x size rows, for the proto and for base). Text after every undo and redo: correct on every sample of every run.

## Reasons to distrust or qualify

- The emoji base run 4b ran at a draining load (start 16.71, round max 15.93) and later in the day than runs 1-3. Using base run 4b alone as base, the worst per-pairing ratios are edit 0.59, undo 1.02, redo 1.06; with base run 1 alone: edit 0.55, undo 0.89, redo 0.93. All within 1.25 either way. (Computed by an inline python read of the jsonl; not saved as a script.)
- Plain (2048) and empty (4097) used 5 samples x 5 rounds, not the 11 (undo/redo) or 25 (edit) of the analyst's method, because those undo/redo cells take 2 to 9 s each. Fewer samples per round means a noisier median.
- Fresh-load check runs on the first sample of the first round only, per member and size (the text check runs on every sample). Sizes checked at 1000 (emoji), 2048 (plain), 4097 (empty): the analyst's own fresh-load runs were only at 8 and 200 lines, so these are new.
- Undo/redo ratios at 2048 and 4097 sit at 1.00-1.05, i.e. parity, not a gain; the margin to 1.25 is about 0.2, which is bigger than the base's own run-to-run spread seen here (the two base runs differ by up to 4%), but is not as large as the edit's.
- The core editor is driven without a React render, as in the analyst's runs; nothing of a mounted render is measured. Read from code, not run: the claim that the prototype's `onChange` passes are fully inside the timed `flush` window (the wrapper is synchronous inside `onChange`, which slate calls in a microtask; the figures also show the passes working, since line-2 edits cost real time and base and prototype texts agree).
- "Every fence member AN-7 timed" was read as the four fence members of AN-7's other-lines part. AN-7's keystroke part also has fenced texts (`fencedQuote`, `manyUnit`, `codeLineEnter`) and quote members; those were not run.
- Analyst's own runs (`an9a-abba2-*`, `an9a-abba2-summary.txt`) read from file, not re-run; their ratios (edit 0.39-0.57, undo 0.92-1.01, redo 0.96-0.97) agree with mine for 1000 a🙂 lines.

## Files

- `/usr/local/bin/hooks/agent-output/verification/020/steering/an7-refutation/own/` : `probe.test.ts`, `probe-fill.test.ts`, `run.sh`, `run2.sh`, `summary.py`, `summary.txt`, per-run `*.jsonl|.log|.start|.end|.exit`, `set-aside/`.
- Nothing committed.
