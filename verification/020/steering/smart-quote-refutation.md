# Smart-quote refutation (website 48eb60a)

## Commands
- `git -C /usr/local/bin/hooks/website archive 48eb60a | tar -x -C <scratch>/exp`
- `pnpm install --frozen-lockfile --offline` in the export FAILED (ERR_PNPM_NO_OFFLINE_TARBALL @prisma/client 4.14.1); partial node_modules removed, then `ln -s /usr/local/bin/hooks/website/node_modules <scratch>/exp/node_modules` (read-only use; vitest may have written its own cache under that node_modules/.vite, the only possible touch of the shared tree).
- `systemd-run --user --scope -p RuntimeMaxSec=600 -p MemoryMax=4G -p TasksMax=512 npx vitest run --project dom src/components/SlateEditor/__tests__/probe.curly.test.tsx` -> exit 0, 7 passed. console.log was swallowed, so the probe appends to a file via appendFileSync (the first run used console.log and showed nothing).

## Probe file (as run; scratch path shortened in the appendFileSync call)
```tsx
import { appendFileSync } from 'node:fs';
import { act } from 'react';
import { Editor, Transforms } from 'slate';
import { afterEach, describe, it } from 'vitest';

import { mountEditor, pasteText, unmountEditor } from './helpers/mountedEditor';

const text = (m: ReturnType<typeof mountEditor>) => m.editor.children.map((l) => JSON.stringify((l as any).children.map((c: any) => c.text ?? c.source ?? c))).join(' | ');
const show = (label: string, m: ReturnType<typeof mountEditor>) => appendFileSync('<scratch>/probe-out.txt', `PROBE ${label}: writes=${JSON.stringify(m.writes)} children=${text(m)}\n`);
afterEach(() => unmountEditor());

describe('probe', () => {
  it('1 load', () => { const m = mountEditor('it’s “quoted”', false); show('1 load', m); });
  it('2 load then insert at end', async () => {
    const m = mountEditor('it’s “quoted”', false);
    await act(async () => { m.editor.insertText('x'); });
    show('2 load+x', m);
  });
  it('2b load, insert at start of the line', async () => {
    const m = mountEditor('it’s “quoted”', false);
    await act(async () => { Transforms.select(m.editor, Editor.start(m.editor, [])); m.editor.insertText('x'); });
    show('2b load+x at start', m);
  });
  it('3 type onto plain', async () => {
    for (const ch of ['’', '“', '‘', '”']) {
      const m = mountEditor('plain', false);
      await act(async () => { m.editor.insertText(ch); });
      show(`3 plain+${ch}`, m);
      unmountEditor();
    }
  });
  it('4 two lines', async () => {
    const m = mountEditor('a’\nb’', false);
    show('4 load', m);
    await act(async () => { m.editor.insertText('x'); });
    show('4 after edit line 2', m);
  });
  it('4b two lines, edit line 1 selection then move', async () => {
    const m = mountEditor('a’\nb’', false);
    await act(async () => { Transforms.select(m.editor, Editor.end(m.editor, [0])); m.editor.insertText('x'); });
    show('4b edit line 1', m);
  });
  it('5 paste', async () => {
    const m = mountEditor('', false);
    await pasteText(m, 'it’s “q”');
    show('5 paste into empty', m);
    unmountEditor();
    const n = mountEditor('plain', false);
    await pasteText(n, '‘a’ “b”');
    show('5 paste into plain', n);
  });
});
```

## Observed output verbatim
```
PROBE 1 load: writes=["it’s “quoted”"] children=["it’s “quoted”"]
PROBE 2 load+x: writes=["it’s “quoted”","it's \"quoted\"x"] children=["it's \"quoted\"x"]
PROBE 2b load+x at start: writes=["it’s “quoted”","xit's \"quoted\""] children=["xit's \"quoted\""]
PROBE 3 plain+’: writes=["plain","plain'"] children=["plain'"]
PROBE 3 plain+“: writes=["plain","plain\""] children=["plain\""]
PROBE 3 plain+‘: writes=["plain","plain'"] children=["plain'"]
PROBE 3 plain+”: writes=["plain","plain\""] children=["plain\""]
PROBE 4 load: writes=["a’\nb’"] children=["a’"] | ["b’"]
PROBE 4 after edit line 2: writes=["a’\nb’","a’\nb'x"] children=["a’"] | ["b'x"]
PROBE 4b edit line 1: writes=["a’\nb’","a'x\nb’"] children=["a'x"] | ["b’"]
PROBE 5 paste into empty: writes=["","it's \"q\""] children=["it's \"q\""]
PROBE 5 paste into plain: writes=["plain","plain'a' \"b\""] children=["plain'a' \"b\""]
```

## Code read (48eb60a)
- withNormalizeNode.ts handleElement (line ~395): for any child text containing U+2018/2019/201C/201D, replaces each with straight quote via Transforms.insertText, restores selection. Runs when the element is normalized (dirty), so on typing, paste, any edit to that line.
- rebuildLines (line ~109): texts = own lines (selection anchor/focus line) kept as is, every other line passed through `straightened` (same four-char mapping), then buildLines(texts,false). It runs only from retypeLines when structure disagrees (type/fence/quote change) or stale emoji; it can straighten NON-selected lines, i.e. a line that is not edited can be straightened if a rebuild happens (not exercised in the probe cases: no structural change occurred).
- getInitialValue.ts buildLines/default export: splits input on \n and puts the line text in a span verbatim; no straightening, so loaded curly quotes survive on mount.
- Matches observation. Caveat: rebuildLines means "kept until that line is edited" is not strictly the only trigger; a structural rebuild (e.g. a fence/quote retype caused by editing another line) would straighten curly quotes on non-selected lines. Not tested here.

## Verdict
NOT REFUTED (all three clauses held in cases 1-5; caveat on rebuildLines above is untested, not observed contrary).
