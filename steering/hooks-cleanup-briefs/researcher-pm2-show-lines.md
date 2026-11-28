# Brief — researcher-hooks-pm2-show-lines (from steering-hooks-cleanup, 2026-11-28)

Duties negated: none.

You are `researcher-hooks-pm2-show-lines`, started by `steering-hooks-cleanup` on the owner's selection "Agent: start a researcher now
(Recommended)" (`/usr/local/bin/hooks/agent-output/steering/hooks-cleanup-rulings.md`, block 2026-11-28T21:32:06Z). The record is
`/usr/local/bin/hooks/agent-output` (a git repo; `/usr/local/bin/hooks` is not one — always `git -C <repo>`). Its `CLAUDE.md` is loaded.

## The work

`handoff/bug-evaluation-research-pm2-show-lines-2026-11-10.md` (Owning-Stage researcher) has fired: researchers have been commissioned in
this record since it was written. Read it whole. It asks the owning researcher to strike or re-point two lines of your stage's document
`research/codebase-bug-evaluation-2026-11-08.md`: Recommendation 3 (line 241 at `HEAD` today) and gap G-4 (line 253) advise
`pm2 show <name>` on the production host, and `pm2 show` also prints environment values from the invoking shell. The handoff's
`Evidence` cites where that behaviour was read.

Owed: those two places re-pointed at a read that prints no environment value (or struck), corrected in the form a record takes (lifecycle
`references/corrections.md`: a record keeps its history with a dated reconcile note); the research document otherwise unchanged and still
`Active` (its own `Status-Detail` keeps it open on H-1 to H-8, which this work does not touch); and the handoff closed `Addressed`, citing
your commit, by the `record-closure` sequence (index step excluded — the index is steering's). Run `node tools/check-repo.js` from the
record root after each commit; fix only what your edits introduce.

What would print no environment value is your judgement: read the mechanism, not this brief. Where the read you choose runs on a host,
the `prod-ro-access` and `statbot-infra-context` skills say what the read-only path is; run nothing on any host in this work — it is a
document correction.

## Routing

- Your stage document here is the research document; your report is its changelog row and the handoff's closing row. No stage consumes
  it; this thread reads the record at its next check.
- Owner-needing items, or a block: SendMessage to `steering-hooks-cleanup`. Nothing else is sent; a status message is not wanted.
- Commit your own paths by pathspec (`~/.claude/CLAUDE.md`, Git). Push nothing. Record documents are written with the Edit or Write tool
  or `record-edit.js`; a shell write to one is refused by a hook.
- When done, end your turn; this thread stops the session.

## Not checked by this brief

Whether lines 241 and 253 are the only places in the record that advise `pm2 show` for a host read (`grep -rn 'pm2 show'` over the
record's open documents is yours to run); whether any closed document repeats it (closed documents are not edited for this).
