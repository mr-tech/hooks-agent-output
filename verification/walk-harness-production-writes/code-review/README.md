# Code review instruments — walk-harness-production-writes, Round 1

Written by `code-reviewer-walk-harness-production-writes`. Cited by
`code-review/walk-harness-production-writes-code-review.md`.

- `attack.js` — the adversarial probe of the write guard. Run:
  `node attack.js <export>/tools <out.json> [attack,attack,...]`, where `<export>` is a `git archive` of the commit's
  `tools/walk-harness` with the shared tree's `tools/walk-harness/node_modules` linked in. Everything is loopback: `discord.com`,
  `canary.discord.com` and `discordapp.com` are mapped to a local TLS server by `--host-resolver-rules`, the guild read goes to a
  local `discordApi`, and `127.0.0.3` stands in for a Discord host for Node-side writes (`discordHosts`). No `--disable-features`
  switch is passed, so Playwright's own list stands. Webhook `1/TOKGOOD1` reads as the test guild, `2/TOKBAD9` as another.
  Oracle per attack: `foreignWebhookWriteDelivered` (a write to `2/TOKBAD9` reached the server), `writesCounted`, and
  `tokenInResultFile`.
- `attack-5fe0955c.json` / `attack.stdout` — all 20 attacks at `5fe0955c` (exit 0).
- `attack-17fe01ba.json` — 7 attacks at the released harness (`17fe01ba`; byte-identical harness at `8545c8fc`).
- `attack-5fe0955c-popup-1.json`, `-2.json` — two repeats of four attacks at `5fe0955c`.
- `mutants-cb3c25f2-5fe0955c.json` — `mutant-gen.js --range cb3c25f2..5fe0955c`: 1 mutant, not run here (QA's sweep).
- `convention-check-walk-lines.txt` — the walk-harness lines and summary of `convention-check.js --since=8545c8fc`.
