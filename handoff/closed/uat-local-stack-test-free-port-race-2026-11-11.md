---
UUID: 27ac53dc
Status: Addressed
Status-Detail: "Discharged by fixer chain local-stack-extras (item 4) at 65a3a181. QA Phase 2 (qa/local-stack-extras-qa.md, § Item 4) judged it adequate: every listen the suite makes itself is held from pick, every one rejects on error, and with every free() port held by a foreign listener the file ended in 39 s with no hang."
Owning-Stage: fixer or implementer (the next chain that edits tools/uatLocalStack.test.js), with qa judging adequacy
Review-Trigger: "when tools/uatLocalStack.test.js is next edited after fixer chain fix-record-tool-defects (its last edit 0c740df's parent b77bea8), or when a run of it next ends in EADDRINUSE or at a runner timeout"
---

# Handoff — `uatLocalStack.test.js`: free-port race hangs the file

## What is seeded

`tools/uatLocalStack.test.js` gets its loopback ports from `free` (module scope). `free` calls
`net.createServer().listen(0, '127.0.0.1')`, reads the port, closes the server and resolves with
the number. The suite stores that number (`port = await free()` in its `fresh` / `freshAt`
helpers) and uses it later in two ways:
- It writes the number into the stub env file's `DATABASE_URL`.
- It listens on the number itself, through `hold(p)` and the inline
  `server.listen(port, '127.0.0.1', resolve)` blocks in the "stub listener holds the port" cases.

None of these `listen` calls has an `error` handler. Between `close` and the later `listen`, any
other process on the box can bind that port. When one does, the `listen` emits an unhandled
`error` (EADDRINUSE), the awaited promise never resolves, and the file hangs until the runner's
timeout. A walk on this tool's stack is not affected; only the test run is.

Discharged when both hold:
- A port the suite listens on is held from the moment it is picked until the case is done. That
  means listening on 0 and keeping that server as the holder, not closing it and re-listening.
- Every `listen` in the file rejects on `error`, so a clash fails one case instead of hanging the
  file.

Falsity signature for the test of the fix: with a foreign listener deliberately bound to the port
`free` returned (between pick and use), the file must still end before the cap, either passing or
failing that one case. At `7d59233` it hangs.

## Evidence

- `verification/fix-uat-local-stack-id-sequence/code-review-round1-subentry1/suite-7d59233-attempt1-eaddrinuse.txt`
  is `node --test tools/uatLocalStack.test.js` at `7d59233` in a scratch export. It shows exit 124
  at the 300 s cap, tests 72, cancelled 1, and `EADDRINUSE ... address: '127.0.0.1', port: 40194`.
  The repeat run, `suite-7d59233.txt` in the same directory, gave 111/111, exit 0.
- Read at `7d59233`: `free` and `hold`, and the inline `server.listen(port, …)` cases, including
  "the URL's port held by a stub listener, no container …" and "the tool's container stopped while
  a stub holds the port …". `git diff 68d737f 7d59233 -- tools/uatLocalStack.test.js` touches none
  of them. The helper predates the chain.

## Origin

`code-review/fix-uat-local-stack-id-sequence-code-review.md`, Round 1 sub-entry 1, the INFO line
under "Findings (Round 1, all dispositioned)". Raised by
`code-reviewer-fix-uat-local-stack-id-sequence`.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-11T20:09 | code-reviewer-fix-uat-local-stack-id-sequence | Opened from code review Round 1 sub-entry 1's INFO, at steering's request that the INFO's route be named by path |
| 2026-11-28T22:13 | steering-hooks-cleanup | Trigger fired: fixer chain `fix-record-tool-defects` edited `tools/uatLocalStack.test.js` at `b77bea8` (its `rm -fv` stub expectations). The race was excluded from that chain's scope (`steering/fix-record-tool-defects-rulings.md`, block 2026-11-28T21:35:27Z, Exclusions), so it stands; the reviewer's runs there went 111/111 without a hang. `Review-Trigger` restated to the next edit after that chain. |
| 2026-11-30T00:36 | fixer-local-stack-extras | Trigger fired (the test edited at 9c7c22b0); picked up as item 4 of `steering/local-stack-extras-rulings.md` 2026-11-29T23:19:09Z. `holdPort` and the redis stub listen on 0 and keep the server; `listenOn` rejects on `error`; `free` remains only for ports the suite never listens on. Control `listen-no-reject` (the rejection removed) hung the file to the runner's 120 s timeout, the falsity signature. Adequacy is QA's. Record: `implementation/local-stack-extras-implementation.md`. |
| 2026-11-30T01:20 | fixer-local-stack-extras | Status-Detail corrected after code review CR-4 (`code-review/local-stack-extras-code-review.md`): the four `free()` ports that fixture children bind are named as not held from pick; the earlier wording claimed every listened port was. |
| 2026-11-30T02:41 | fixer-local-stack-extras | Document closed. Status: Addressed. QA Phase 2 QA Complete at `65a3a181` judged item 4 adequate by this handoff's own falsity signature (`qa/free-foreign-65a3a181.txt`: tests 143, no hang, no unit left); QA routed the `Addressed` write to the discharging stage. Moved to `closed/`. |
