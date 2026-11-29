# Brief — security-website-audit-paracord

Duties negated: none.

Common file: `/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-briefs/security-website-audit-paracord-common.md`, read whole first.

**Your work.** A targeted dependency-reachability audit of `website` at `4dcbf7d` (its `origin/master`, the released ref the tool
audits) over the 74 advisories in the common file. All of them come in through `paracord` (`github:mr-tech/paracord#3f203086`). For each
advisory, judge from the code whether it reaches hooks.gg, and give its disposition in the schema of the tool's help: one key
`"<module>|<GHSA id>"` with `disp`, `ships` and a non-empty `how` (where installed versions differ, each field names each version).

**Your document.** `security/website-audit-paracord-security-audit.md` (your only write target is `agent-output/security/`). Put a
section `## Dispositions` holding exactly one fenced `json` block: one object whose keys are the 74 `"<module>|<GHSA id>"` keys, each value
in the schema. Steering copies that block verbatim into `tools/website-audit-dispositions.json`, so give the 74 keys, no more and no fewer.
Name any advisory you judge REACHED or CONDITIONAL, with what a fix would take, under its own heading. Steering puts each such item to
the owner as its own scoping; this assessment fixes nothing.

**Method constraints.** Read the code in a `git archive` export of `website` `4dcbf7d` with its own install (the workspace `CLAUDE.md`,
"Builds and lints run in an export"); never install into the shared tree. A probe that sends a request goes to loopback names only: a
Node-side request to a production name reaches production whatever a browser's resolver map says. Commit by pathspec (`git commit
--only`, `--intent-to-add` for a new file first). Write record documents with the Edit or Write tool only.

**Consuming stage:** none; steering reads your committed document. Message `steering-hooks-cleanup` when the document is committed (that
is your completion cue: steering's next act waits on it), or for a `BLOCKED:` or an owner-needing item.
