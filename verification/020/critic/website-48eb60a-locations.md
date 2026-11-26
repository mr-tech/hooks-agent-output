# Locations at origin/master (48eb60a), website repo

Method: every read is `git grep` / `git show origin/master:<path>` / `git ls-tree origin/master`. Working-tree src files were not read. Counts were taken from redirected scratch files (`> /tmp/claude-1000/...`, then `wc -l < file`) or from `grep -c` on those files. Scratch files live under /tmp/claude-1000/.

## Q1. `from 'slate` importers under src

Command: `git grep -l "from 'slate" origin/master -- src > /tmp/claude-1000/q1_single.txt; wc -l < /tmp/claude-1000/q1_single.txt`
Output: `39`

Command: `grep -c "src/components/SlateEditor/" /tmp/claude-1000/q1_single.txt`
Output: `38`

Files NOT under `src/components/SlateEditor/` (from `grep -v "src/components/SlateEditor/" /tmp/claude-1000/q1_single.txt`):
- `origin/master:src/@types/slate.d.ts`
  (`git grep -n "from 'slate" origin/master -- src/@types/slate.d.ts` gives 3 lines: `1:import type { BaseEditor, BaseRange } from 'slate';`, `2:import type { HistoryEditor } from 'slate-history';`, `3:import type { ReactEditor } from 'slate-react';`)

Other variants:
- `git grep -l 'from "slate' origin/master -- src > .../q1.dq.txt; wc -l < .../q1.dq.txt` gives `0`
- `git grep -l "require('slate" origin/master -- src > .../q1.req.txt; wc -l < .../q1.req.txt` gives `0`
- `git grep -l "import('slate" origin/master -- src > .../q1.imp.txt; wc -l < .../q1.imp.txt` gives `0`

## Q2. Files under src outside `src/components/SlateEditor/` containing `SlateEditor`

Command: `git grep -l SlateEditor origin/master -- src > /tmp/claude-1000/q2.all.txt; wc -l < ...` gives `13` (4 of them under SlateEditor/, 9 outside).

Command: `git grep -n 'SlateEditor' origin/master -- src ':!src/components/SlateEditor' > /tmp/claude-1000/q2lines.txt; wc -l < ...` gives `14` matching lines, in 9 files.

Test files marked [T] (path contains `__tests__`). `grep -c __tests__` over the 9 outside paths gives `5`.

- [T] `src/app/message/m/[id]/_components/__tests__/MessageNotFound.edit-and-send-pages.test.tsx:99: vi.mock('~/components/SlateEditor', () => ({ default: () => null }));`
- [T] `src/app/message/m/[id]/edit/__tests__/page.sign-in-exit.test.tsx:53: vi.mock('~/components/SlateEditor', () => ({ default: () => null }));`
- `src/app/message/m/[id]/edit/page.tsx:108:    void import('~/components/SlateEditor');`
- `src/components/DiscordContentEditor/Desktop.tsx:6: import SlateEditor from '../dynamics/SlateEditor';`
- `src/components/DiscordContentEditor/Desktop.tsx:93: <SlateEditor`
- `src/components/DiscordContentEditor/Mobile.tsx:7: import SlateEditor from '../dynamics/SlateEditor';`
- `src/components/DiscordContentEditor/Mobile.tsx:97: <SlateEditor`
- [T] `src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:18: vi.mock('~/components/dynamics/SlateEditor', () => {`, `:19: const SlateEditorStub = ...`, `:24: return { default: SlateEditorStub };`
- [T] `src/components/DiscordContentEditor/__tests__/DiscordContentEditor.mobile-opens-after-engine-settles.test.tsx:14: vi.mock('~/components/dynamics/SlateEditor', () => ({`
- `src/components/dynamics/SlateEditor.tsx:3: export default dynamic(() => import('~/components/SlateEditor'), { ssr: true, loading: () => null });`
- [T] `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:3: import frozen from '../../../components/SlateEditor/__tests__/helpers/data/emojiSpans.json';` and `:6: } from '../../../components/SlateEditor/__tests__/helpers/emojiInputs';`

## Q3. Inventory of `src/components/SlateEditor/` at origin/master

Command: `git ls-tree -r --name-only origin/master -- src/components/SlateEditor > /tmp/claude-1000/q3all.txt; wc -l < ...`

(a) Total files: `62`

(b) Paths containing `/__tests__/`: `grep -c '/__tests__/' /tmp/claude-1000/q3all.txt` gives `43`
(Breakdown: 9 helper files under `__tests__/helpers/` incl. `data/emojiSpans.json`, 2 `.bench.ts` files, 32 `.test.ts(x)` files; 9 + 2 + 32 = 43.)

(c) Files matching `\.test\.tsx?$`: `grep -cE '\.test\.tsx?$' /tmp/claude-1000/q3all.txt` gives `32`

(d) Production files (path without `/__tests__/`): `grep -v '/__tests__/' /tmp/claude-1000/q3all.txt > /tmp/claude-1000/q3prod.txt; wc -l < ...` gives `19`.
Line totals, computed by the loop below (the first run piped `git show | wc -l` directly; the second run, redirecting each blob to a scratch file, gave the same sum):
```
while IFS= read -r p; do git show "origin/master:$p" > /tmp/claude-1000/q3blob.tmp; wc -l < /tmp/claude-1000/q3blob.tmp >> /tmp/claude-1000/q3loc2.txt; done < /tmp/claude-1000/q3prod.txt
awk '{s+=$1} END {print "sum", s}' /tmp/claude-1000/q3loc2.txt
```
Output: `sum 1558`
Per file (lines, path), from `paste -d' ' q3loc2.txt q3prod.txt`:
```
154 src/components/SlateEditor/index.tsx
9 src/components/SlateEditor/utils/RenderLeaf.tsx
20 src/components/SlateEditor/utils/codeFence.ts
5 src/components/SlateEditor/utils/common.ts
92 src/components/SlateEditor/utils/decorator.tsx
169 src/components/SlateEditor/utils/emojiLift.ts
15 src/components/SlateEditor/utils/flattenNodeText.ts
65 src/components/SlateEditor/utils/getInitialValue.ts
18 src/components/SlateEditor/utils/highlightScan.ts
43 src/components/SlateEditor/utils/index.tsx
36 src/components/SlateEditor/utils/onChange.ts
41 src/components/SlateEditor/utils/onCopy.ts
59 src/components/SlateEditor/utils/onKeyDown.ts
11 src/components/SlateEditor/utils/quoteMarker.ts
63 src/components/SlateEditor/utils/renderElementFactory.tsx
30 src/components/SlateEditor/utils/runUnit.ts
19 src/components/SlateEditor/utils/unitParse.ts
109 src/components/SlateEditor/utils/unitStyles.ts
600 src/components/SlateEditor/utils/withNormalizeNode.ts
```

(e) `.bench.ts` / `.bench.tsx` under src: `git ls-tree -r --name-only origin/master -- src | grep -E '\.bench\.tsx?$'` gives 2 files, both under `src/components/SlateEditor/utils/__tests__/`:
- `src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-time.bench.ts`
- `src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-time.bench.ts`

## Q4. Test data and identifiers

Pattern hit counts (`git grep -c -F -- <p> origin/master -- src`): MOUNTED_GENERATOR_COUNT 6; `272` 23; corpus 49; CORPUS 33; seed 26; SEED 6; generator 29; mulberry 10; prng 0; 1662 2; 1_662 0; `1,662` 3; seeds 0; blockLayer 17; block-layer 7; BASE_RED 0; holdsEmoji 0; EMOJI_SURFACES 5; emojiInputs 10; emojiSpans.json 3; nativeSurfaceParse 6; typedDeepEqual 6; setOnInsert 10; MAX_PASTE_LENGTH 2.
(`272`, corpus and 1662 match many JSON data lines; the byte-size check showed those hits are single very long lines, so JSON was excluded where a line was not needed.)

a. MOUNTED_GENERATOR_COUNT: `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts` (under SlateEditor/)
   `origin/master:src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts:68:export const MOUNTED_GENERATOR_COUNT = Number(process.env.MOUNTED_GENERATOR_COUNT ?? 400);`
   Consumers: `SlateEditor.pasted-text-reaches-the-message.test.tsx:9,59` and `SlateEditor.typed-generated-text-reaches-the-message.test.tsx:6,11` (both under SlateEditor/__tests__/).

b. Corpus of 272 inputs: `src/utils/markdown/__tests__/helpers/discordInputs.ts` (under src/utils/markdown/), data file `src/utils/markdown/__tests__/helpers/data/discordCorpus.json`
   `origin/master:src/utils/markdown/__tests__/helpers/discordInputs.ts:10:export const CORPUS: readonly CorpusCase[] = corpus;`
   Count: `git show origin/master:src/utils/markdown/__tests__/helpers/data/discordCorpus.json > /tmp/claude-1000/corpus.json; grep -o '"id"' /tmp/claude-1000/corpus.json > /tmp/claude-1000/corpus_ids.txt; wc -l < ...` gives `272`
   Assertion: `origin/master:src/utils/markdown/__tests__/discordInputs.lifted-data.test.ts:9:    expect(CORPUS).toHaveLength(272);` (elsewhere: src/utils/markdown/)
   SlateEditor tests name it "the 272-case corpus", e.g. `src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:98`.

c. Input generator with committed seed: `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts` (SlateEditor/) holds the seed; the generator itself is elsewhere.
   `origin/master:src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts:4:export const GENERATOR_SEED = 20261123;`
   `origin/master:src/utils/markdown/__tests__/helpers/markdownGenerator.ts:164:export function generateInputs(seed: number, count: number): Generated[] {` (src/utils/markdown/)
   `origin/master:src/utils/markdown/__tests__/helpers/markdownGenerator.ts:13:export function mulberry32(seed: number): () => number {` (src/utils/markdown/)
   Use: `roundTripInputs.ts:66: export const generatorTexts = (count: number): string[] => generateInputs(GENERATOR_SEED, count).map((g) => g.text);`
   No `prng` hits.

d. Probe text of 1,662 lines: `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts` (SlateEditor/)
   `origin/master:src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts:34:export function probeLines(): string[] {`
   Assertion: `origin/master:src/components/SlateEditor/__tests__/roundTripInputs.classes.test.ts:15:    expect(lines).toHaveLength(1662);`
   Size from source: 12 FIXED_LINES (roundTripInputs.ts lines 30-31) + 1500 generated strings + 150 fenced lines (loop `n + 1 < 300`, step 2) = 1662.
   Other hits: `withNormalizeNode.emoji-set-equals-the-engines.test.tsx:73` and `getInitialValue.stored-text-loads-unchanged.test.ts:101` (titles with "1,662-line probe"), both under SlateEditor/. `src/utils/markdown/__tests__/helpers/data/discordResidueList.json` contains 1662 as data, unrelated.

e. Block-layer seeds: `src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts` (SlateEditor/)
   `origin/master:src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts:52:export function blockLayerTexts(count: number): string[] {`
   `origin/master:src/components/SlateEditor/__tests__/helpers/roundTripInputs.ts:53:  const rnd = mulberry32(GENERATOR_SEED);`
   Pattern `seeds` gave 0 hits; `block-layer` in test titles, e.g. `SlateEditor.pasted-text-reaches-the-message.test.tsx:61: ['300 seeded block-layer texts', 'block'],`. Helper: `src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts:9`.

f. BASE_RED: NOT FOUND. Patterns tried: `git grep -n -F -- BASE_RED origin/master -- src` (0 hits); `git grep -n -i -E 'base_?red|base-red|baseRed' origin/master -- src` (0 hits).

g. holdsEmoji: NOT FOUND. Patterns tried: `git grep -n -F -- holdsEmoji origin/master -- src` (0 hits); `git grep -n -i -E 'holds_?emoji|holds-emoji|holdsemoji' origin/master -- src` (0 hits).

h. EMOJI_SURFACES: definition `src/components/SlateEditor/__tests__/helpers/emojiInputs.ts` (SlateEditor/)
   `origin/master:src/components/SlateEditor/__tests__/helpers/emojiInputs.ts:11:export const EMOJI_SURFACES = ['content', 'embedDescription', 'fieldValue', 'embedTitle', 'embedTitleWithUrl', 'v2Text'] as const;`
   Users: `getInitialValue.emoji-spans-equal-the-engines.test.ts:26` (it.each) and `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:13` (it.each, outside SlateEditor/).
   emojiInputs definition: `origin/master:src/components/SlateEditor/__tests__/helpers/emojiInputs.ts:19:export const emojiInputs = (): EmojiInput[] => [` (SlateEditor/). It concatenates corpusTexts(), linkTexts(), probeLines() and generatorTexts(GENERATOR_COUNT = 1000), lines 20-23.

i. emojiSpans.json: `src/components/SlateEditor/__tests__/helpers/data/emojiSpans.json` (SlateEditor/)
   Importers (`git grep -n -F -- emojiSpans.json origin/master -- src`):
   - `src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts:6` (inside)
   - `src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:12` (inside)
   - `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:3` (OUTSIDE SlateEditor/): `import frozen from '../../../components/SlateEditor/__tests__/helpers/data/emojiSpans.json';`

j. nativeSurfaceParse: definition `src/utils/markdown/__tests__/helpers/discordOracle.ts:23` (outside SlateEditor/)
   `origin/master:src/utils/markdown/__tests__/helpers/discordOracle.ts:23:export function nativeSurfaceParse(surface: keyof typeof SURFACE_MASK_LITERALS, text: string) {`
   `git grep -c -F nativeSurfaceParse origin/master -- src` per file:
   - `src/utils/markdown/__tests__/helpers/discordOracle.ts`: 1 (definition)
   - `src/utils/markdown/__tests__/discordOracle.surface-masks.test.ts`: 3 (import line 3 plus uses at lines 18 and 25)
   - `src/utils/markdown/__tests__/helpers/discordReportBuild.ts`: 2 (import line 5, use line 68)

k. typedDeepEqual: definition `src/utils/index.ts:429` (elsewhere: src/utils/)
   `origin/master:src/utils/index.ts:429:export function typedDeepEqual<T>(a: T, b: T) {`

l. setOnInsert: definition `src/components/EmojiPicker/utils.tsx` (elsewhere: src/components/EmojiPicker/)
   `origin/master:src/components/EmojiPicker/utils.tsx:51:    setOnInsert: safeSetOnInsert, insertEmoji, showPicker, setShowPicker,` (returned by the hook; type at :17, `useState` at :37, `safeSetOnInsert` at :48)
   Callers: `src/components/SlateEditor/index.tsx:93` (destructured from `useEmojiPickerState()`) and `:95` (`setOnInsert((emoji) => {`).
   Stub callers in tests (`setOnInsert: () => {}`): `src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx:21`, `src/components/SlateEditor/__tests__/SlateEditor.coloured-by-surface.test.tsx:18`, `src/components/SlateEditor/__tests__/SlateEditor.opening-writes-stored-text.test.tsx:22`.

m. MAX_PASTE_LENGTH: definition `src/components/SlateEditor/index.tsx:34` (SlateEditor/)
   `origin/master:src/components/SlateEditor/index.tsx:34:const MAX_PASTE_LENGTH = 6000;`
   Use: `index.tsx:134: } else if (pastedText.length > MAX_PASTE_LENGTH) {`

## Q5. The `surface` prop

`src/components/SlateEditor/index.tsx` (origin/master), lines 38-44, `Props` is an interface (the file declares it with `interface`, not `type`):
```
38 interface Props extends AriaTextFieldProps, FixedEditableProps {
39   initialValue: string;
40   isEmbed?: boolean;
41   onChange: (value: string) => void;
42   surface: Surface;
43   partialMarkdown?: boolean;
44 }
```
`Surface` is imported at index.tsx:24 (`import type { Surface } from '~/utils/markdown/engine';`).

Definition, `src/utils/markdown/engine.ts`:
- line 27: `export const SURFACE_MASKS = {`
- lines 28-33: `content: CONTENT_MASK,` `embedDescription: EMBED_DESCRIPTION_MASK,` `fieldValue: FIELD_VALUE_MASK,` `embedTitle: EMBED_TITLE_MASK,` `embedTitleWithUrl: EMBED_TITLE_WITH_URL_MASK,` `v2Text: V2_TEXT_MASK,`
- line 36: `export type Surface = keyof typeof SURFACE_MASKS;`

Union members of `Surface` (6): content, embedDescription, fieldValue, embedTitle, embedTitleWithUrl, v2Text.

## Q6. Production files under SlateEditor/ (not __tests__) imported from outside SlateEditor/

Method: every line in `src` outside the directory that mentions `SlateEditor` (the 14 lines of Q2), plus `git grep -n -E "from '~/components/SlateEditor'|import\('~/components/SlateEditor'\)|components/SlateEditor['\"]"`. No outside file imports any other production file in the directory by name; the only outside references resolve to `index.tsx`, which is the module `~/components/SlateEditor` (it is the only `src/components/SlateEditor` entry: `git ls-tree -r --name-only origin/master -- src/components | grep -E '^src/components/SlateEditor(\.tsx?|/index\.tsx?)$'` gives `src/components/SlateEditor/index.tsx`).

- importer `src/app/message/m/[id]/edit/page.tsx:108` (`void import('~/components/SlateEditor');`) -> imported `src/components/SlateEditor/index.tsx` (dynamic import, production).
- importer `src/components/dynamics/SlateEditor.tsx:3` (`export default dynamic(() => import('~/components/SlateEditor'), ...)`) -> imported `src/components/SlateEditor/index.tsx` (dynamic import, production).

Not counted as imports (mocks, test-only): `src/app/message/m/[id]/_components/__tests__/MessageNotFound.edit-and-send-pages.test.tsx:99` and `src/app/message/m/[id]/edit/__tests__/page.sign-in-exit.test.tsx:53` (`vi.mock('~/components/SlateEditor', ...)`).
Test-only importers outside the directory: `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:3` (emojiSpans.json) and `:6` (helpers/emojiInputs, under `__tests__`).
