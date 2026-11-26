# Quote paste refutation (D1-D3 and extra case)

## D1 - NOT REFUTED (run)
REST read as test bot (token not printed): GET /channels/1574358729577599086/messages/1575350792657965147 returned content `'> > pq'`
(channel id from verification/020/analysis/an8-walk/step7-stored.raw.json). Same content in that file. Procedure (type, Ctrl+A, paste,
no Delete) is read from analysis 020 line ~279 and an8-walk/step7-after-paste.json (quote line kept, text `> pq` inside it); the keystrokes
themselves were not re-driven. Caveat: the analysis labels it "older formatter path"; paste was synthetic on the editable.

## D2 - NOT REFUTED (read from evidence, not re-run)
an8-walk/step6-a-typed.json: after typing `> pq` a blockquoteContainer div. step6-b-deleted.json (after Ctrl+A Delete): single plain `div`,
empty text leaf, no blockquote. step6-c-z / step6-stored: typed `z` stored as `z` (message 1575350745975365664), so the line is plain.
Same caveat (older formatter path, test account).

## D3 - NOT REFUTED for the saved text, with a path caveat (read + run)
Read: uat/closed/019-slate-formatting-discord-engine-uat.md line 100-101 records UAT-1: Delete leaves an empty quote line, saves `> `,
paste then saves `> > pq`.
Run: isolated export of 48eb60a (node_modules symlinked), dom-project test written only in the export, mounted real SlateEditor via the
existing helpers mountEditor/typeText/pasteText; command
`systemd-run --user --scope -p MemoryMax=4G timeout 300 npx vitest run --project dom <test>`, exit 0, 3 passed. Results (onChange writes):
- typed `> pq`, Ctrl+A (Transforms.select over Editor.range), `editor.deleteFragment()`: children = one blockQuote with text ""; last write `> `.
  Then paste `> pq`: last write `> > pq`, child blockQuote with text `> pq`.
Caveat: Delete was driven as `editor.deleteFragment()` (what Slate's beforeinput path calls), not a real keydown/beforeinput; Ctrl+A as a
programmatic selection of the whole range. The empty quote line and `> > pq` match UAT-1, which was a real-browser observation.

## Extra case - run
At 48eb60a, Ctrl+A then paste `> pq` over `> pq` with NO Delete saves `> > pq` (children: blockQuote with text `> pq`). Run twice:
text typed in (writes ... `> pq`, then `> > pq`) and text loaded as initialValue `> pq` (writes `> pq`, `> > pq`). So the current editor
matches Discord's D1 result for this case; the Delete step is not what produces `> > pq` in either editor.

## Implication
Both editors save `> > pq` for paste-over-select-all and paste-into-empty-quote (site only; Discord's Delete leaves a plain line, so
pasting after Delete in Discord was not run by me and is not in D1/D2). Raw output: quote-paste-refutation.res.jsonl (same directory).

## Cleanup
Export directory (scratchpad exp48) removed by rm -rf with its full literal path. Shared tree untouched; nothing committed or sent.
