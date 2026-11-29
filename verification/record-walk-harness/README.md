# verification/record-walk-harness/

Runnable material for the `record-walk-harness` fixer chain: the stages' probes, sweep drivers, mutant sets and live-walk captures
(each subfolder is named for the stage or round that wrote it: `qa/`, `code-review/`, `qaf67/` and so on). Bound to commits of this
record. The QA document is `qa/record-walk-harness-qa.md`.

## Instrument limits lodged here

**Six survivors of the live step-file sweep** (QA Phase 2 refresh 3 at `f591102`, `qa/refresh3/live-sweep/table.json` and
`qa/refresh3/live-sweep-c4/table.json`): `editor-signed-out.js:81:&&:2`, `81:walk-first`, `81:walk-last`, `105:&&:2`,
`105:walk-first` and `105:walk-last`. They sit in `tools/walk-harness/steps/editor-signed-out.js`, on W3's Save-enabled conjunct, W6's
box conjunct and the ends of the previews list.

They are not called equivalent. The live site moves box, preview and Save together, and showed at most one preview across 755 step
observations (`qa/refresh3/previews-length.out`). So no live state makes one of those conjuncts the step's sole carrier. Each conjunct's
behaviour is seen detected when it is lost together with its sibling: by control C4 at W3 and C1 at W6. This is a stated limit of a
live-oracle walk. It is not fixed in this chain.

- **Owner**: the QA stage of the next chain or fixer task that changes `tools/walk-harness/steps/editor-signed-out.js`, or the
  website's avatar address dialog.
- **Event trigger**: that change's opening. It re-runs `qa/refresh3/live-sweep-driver.py` over its diff, and an instrument that splits
  the coupled states (for example a dialog fixture under the harness's offline suite) would close these.
- **If no such chain opens before this record's next cleanup**: the entry stands as the stated limit, with no further carrier owed.
