# verification/pg-test-driver/code-review/

The code reviewer's instruments for `code-review/pg-test-driver-code-review.md`, Round 1, against `tools/pg-test-driver.js` at
`645ad192` (extracted with `git show 645ad192:tools/pg-test-driver.js > <scratch>/tool-645ad192.js`). Each probe builds its own
throwaway git repos under the system temp folder and removes them. None edits the tool.

| File | What it runs | Output | Finding |
|---|---|---|---|
| `probe.js <tool>` | Fake docker/pnpm/prisma/vitest. (a) `--env DATABASE_URL=postgresql://u:p@10.1.2.3:5432/prod`; (b) `--schema-sql` naming an absent file; (c) `--sha feat/slash` (a branch whose name has a slash); (d) SIGTERM while a slow fake `docker run` is in flight | `probe-645ad192.json` | (a) CR-2, (b)(c) CR-3. (d) is **not evidence**: the fake writes its cidfile by path after the tool has removed the work folder and crashes, while real docker holds the cidfile open. `probe-real-signal.js` replaces it. |
| `probe-real-signal.js <tool> [delayMs]` | The **real** docker daemon and `postgres:16`, fake pnpm, `--schema-sql`. Waits for the tool's `docker run` child to appear in `/proc`, waits `delayMs`, sends the tool SIGTERM, waits 6 s, then lists containers labelled `hooks.pg-test-driver=1` with the run's exact name and **removes each by id** | `probe-real-signal-645ad192.json` (delays 0, 50, 150), `probe-real-signal-sweep-645ad192.txt` (delays 10–120) | CR-1 |
| `probe-orphan.js <tool>` | SIGTERM while a slow fake `pnpm install` runs; whether pnpm outlives the tool (then SIGKILLs it) | `probe-orphan-645ad192.json` | CR-1 |
| `convention-check.txt`, `comment-gate.txt` | `convention-check.js … --since=caf0f501` (SKIPs both files: record repository) and `comment-gate.js --files <abs path> --tests --gate`, once per file | as named | none |

After every run, `docker ps -aq --filter label=hooks.pg-test-driver=1` counted 0 and no `/tmp/pgtd-cr*` folder remained.

## Round 1 sub-entry 1, against `6fa2451b`

The same probes, unedited, run against `git show 6fa2451b:tools/pg-test-driver.js`:
- `probe-6fa2451b.json`, the fake world. Probe (d) is now valid, because the tool keeps the work folder until an in-flight `docker run`
  exits.
- `probe-orphan-6fa2451b.json`.
- `probe-real-signal-sweep-6fa2451b.txt`: 21 delays, 0 to 2500 ms. The 1500 ms row stopped at `schema apply` on its own, because the
  probe's SQL has no `Messages_id_seq`.
- `parse-reattack-6fa2451b.txt`: the parse-time refusals, seven escaping `--test` destinations and four `--env` forms, run with
  `--docker /bin/false --pnpm /bin/false`.
- `comment-gate-6fa2451b.txt`: the comment gate, one file per call.

Afterwards, no labelled container and no `/tmp/pgtd-cr*` folder remained.
