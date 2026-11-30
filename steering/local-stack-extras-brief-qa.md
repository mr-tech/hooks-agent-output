# Brief — qa-local-stack-extras

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/local-stack-extras-brief-common.md` whole.

You are `qa-local-stack-extras`. You run QA Phase 2 for a fixer chain, which has no Phase 1. You start on the code reviewer's committed
verdict in `code-review/local-stack-extras-code-review.md`: read the SHA in its `Reviewed-At`, not in this brief. Later you give the
release-tip verdict (Phase 3) on the tip that devops assembles for the record's `master`. The chain builds on the record's `master`
over the paths the determination enumerates, and no branch exists. Your document is `qa/local-stack-extras-qa.md` <!-- check-repo:ignore: named before it is written -->.
Your consuming stage is devops for the record's `master`. When your Phase 2 verdict is committed, send `steering-hooks-cleanup` the spawn
cue, since no devops session is live.

The review's items for QA are yours as it states them:
- its Assumption Not Checked on Discord sign-in against a served build;
- CR-4's adequacy call on scope item 4;
- INFO-1's race between two simultaneous `serve` runs on one state folder.

Item 4 is the free-port race handoff, and that handoff names QA as the judge of adequacy.

**His selection on `serve`'s env.** That is `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:26:31Z, "Fake Pusher, keep
sign-in". Whether the built tool honours its binding content, read at the mechanism with nothing printed from `.env.local`, is yours to
verify. The update-save error after the DB write is a limit he accepted, not a failure. In the same block, "Discord sign-in may work;
that isn't checked" was what he chose from. Whether you can execute that check, and what it shows, is yours.

A sign-in walk follows the workspace `CLAUDE.md` § "Local builds": it never presses Log out, and it records the message-id range it
wrote. A walk that needs a second account may use test account 2: the coordinator's hold on it ended, per
`steering/hooks-cleanup-rulings.md` block 2026-11-30T01:00:52Z.

The opt-in real-Docker case is the scope's own proof of `up`. Running it opted in, on this box, is in your remit. A run that starts a
container, `next dev` or a server removes what it started, and is capped.

Guidance composed by steering, from his ruling relayed by the coordinator (`steering/hooks-cleanup-rulings.md`, block
2026-11-29T22:02:48Z): keep reads to the part you need, and hand large reads and log trawls to a helper subagent that returns its
conclusion. Commit as you go.
