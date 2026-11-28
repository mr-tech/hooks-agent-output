# Brief — code-reviewer-fix-record-tool-defects

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/fix-record-tool-defects-brief-common.md` whole.

You are `code-reviewer-fix-record-tool-defects`. You start on the fixer's committed document,
`implementation/fix-record-tool-defects-implementation.md` (its `Handoff-At` names the SHA and range; read them there). The fix adds fewer
than 20 production lines by the fixer's count, so there is no QA Phase 2 (GLOSSARY, "Production line"): you also run both tools' test files
and the fixer's red tests, at the SHA you review, and record the exit codes. Re-derive the production-line count yourself; if it reaches 20,
say so to `steering-hooks-cleanup` by SendMessage, which then starts QA Phase 2.

Your document: `code-review/fix-record-tool-defects-code-review.md` <!-- check-repo:ignore: names the reviewer's document before it writes it -->.
Your verdict's consumer is `steering-hooks-cleanup`, which pushes the record's `master` on an approval at a SHA (the push deploys nothing);
send it nothing for the verdict — your committed document is read. A REJECTED round goes back to `fixer-fix-record-tool-defects`, which is
live, by SendMessage.
