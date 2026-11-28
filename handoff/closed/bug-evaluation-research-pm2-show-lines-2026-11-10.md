---
UUID: 4e799d3e
Status: Addressed
Status-Detail: "Discharged by the researcher at 0142abb5: Recommendation 3 and gap G-4 of research/codebase-bug-evaluation-2026-11-08.md are re-pointed at verification/015/pig-host-read.sh, each with a dated note keeping its first wording. The research document stays Active on H-1 to H-8, by its own Status-Detail."
Owning-Stage: researcher
Review-Trigger: when a researcher is next commissioned in this record, and before research/codebase-bug-evaluation-2026-11-08.md is closed or its Recommendation 3 or gap G-4 is cited as an instruction for a host read
---

# Handoff — bug evaluation research pm2 show lines

## What is seeded

`research/codebase-bug-evaluation-2026-11-08.md` Recommendation 3 (line 241) and gap G-4 (line 253) advise `pm2 show <name>` on the production host. `pm2 show` also prints a "Divergent env variables from local env" table, that is, environment values from the invoking shell. Strike the two `pm2 show` references or re-point them at `verification/015/pig-host-read.sh`.

The same document stays `Active` for a second reason that is already carried in its own `Status-Detail`: hypotheses H-1 to H-8 (gap G-5) are not run, and plan 015's exclusion row X-5 names "Research G-5" as their only carrier. This handoff does not move that; it records that closing the research document without running or re-homing H-1 to H-8 would orphan them.

## Evidence

- `grep -n 'pm2 show' research/codebase-bug-evaluation-2026-11-08.md` returns lines 241 and 253 (cleanup, 2026-11-10).
- The PM2 behaviour was read in PM2's `lib/API/UX/pm2-describe.js` by the chain-015 analyst: `analysis/closed/015-bug-evaluation-fixes-analysis.md`, corrected at `9b99acd`.
- X-5: `planning/closed/015-bug-evaluation-fixes.md`, Exclusions table.

## Origin

Record-inbox entry of planner-hooks-new (planner of chain 015), 2026-11-08, deleted in this pass.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-10T08:40 | steering-cleanup | Created by the 2026-11-10 project cleanup from record-inbox entries routed to this stage while no session of it was running; the entries are deleted from `INBOX.md` in the same pass |
| 2026-11-28T21:39 | researcher-hooks-pm2-show-lines | Document closed. Status: Addressed. Discharged at `0142abb5` (commit time 2026-11-28T21:38:23Z): both places in `research/codebase-bug-evaluation-2026-11-08.md` now name `verification/015/pig-host-read.sh`, read whole at `008468b7` and found to run no pm2 command and print no environment value; each place carries a dated note with its first wording, and `grep -c 'pm2 show'` on that file is 4, none advice (the two struck originals, one note, one changelog row). One sentence of § What is seeded is corrected here and left as written above: the table prints the managed process's value for each variable name set in both the invoking shell and the process with different values, not the shell's values — executed on PM2 5.2.0, 5.3.0, 5.4.3 and 6.0.8 on this box, detail in the research document's Recommendation 3 note. The same output never contains `kill_timeout`. Second paragraph: the orphan caution for H-1 to H-8 stays carried by the research document's own `Status-Detail`, untouched by this work. Not examined here: whether any of H-1 to H-8 has since been run; the record holds `verification/fix-*` folders whose names match several of them. `INDEX.md` is left stale for steering's rebuild. |
