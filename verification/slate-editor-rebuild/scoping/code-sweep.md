# Code sweep: Slate editor rebuild scoping

Read-only sweep for steering thread `steering-hooks-new`. Nothing in any repository was changed; this file is the only output. Not committed.

**Property being swept (verbatim):** "The message editor keeps its document's structure (code-block state, quote lines, emoji elements) up to date inside the editor framework's normalisation step, and builds a loaded message by a different route than an edited one; so an edit can throw the editor's iteration-cap error or leave lines that a fresh load of the same text would build differently."

## Refs read

Every read is `git -C <repo> grep ... origin/master --` or `git -C <repo> ls-tree ... origin/master`, so the working tree is never read. Counts are from `grep -c ''` over files written from the ref output.

| Repo | Ref | SHA (`git rev-parse`) | Remote check |
|---|---|---|---|
| `/usr/local/bin/hooks/website` | `origin/master` | 48eb60a02f4af4f27f1a5426bbe7e58301b1d148 | `git -C ... ls-remote --symref origin HEAD` returned the same SHA |
| `/usr/local/bin/hooks/project-utils` | `origin/master` (remote HEAD symref `refs/heads/master`) | a47e683b1f33288ff89052c5ed7a982237b773aa | `git -C ... symbolic-ref refs/remotes/origin/HEAD` gave `refs/remotes/origin/master`; `ls-remote --symref origin HEAD` returned the same SHA |
| `/usr/local/bin/hooks/preview-image-generator` | `origin/master` (remote HEAD symref `refs/heads/master`) | 8512a1d003af7fdbce56b85ef27218dd885becd1 | same as project-utils |

Paths in the hit lists are relative to each repo root. Lines prefixed `origin/master:` in raw `git grep` output had that prefix removed.

## Sweep 1: surfaces that can have the property

### (a) imports or requires slate, slate-react, slate-history, slate-dom

Commands (per repo): `git -C <repo> grep -n -E "from ['\"]slate" origin/master --` and `git -C <repo> grep -n -E "require\(['\"]slate" origin/master --`

- `website`: from-import lines 87, distinct files 39; require lines 0
- `project-utils`: from-import lines 0, distinct files 0; require lines 0
- `preview-image-generator`: from-import lines 0, distinct files 0; require lines 0

website from-import hits (path:line:content):

````text
src/@types/slate.d.ts:1:import type { BaseEditor, BaseRange } from 'slate';
src/@types/slate.d.ts:2:import type { HistoryEditor } from 'slate-history';
src/@types/slate.d.ts:3:import type { ReactEditor } from 'slate-react';
src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts:5:import type { Element } from 'slate';
src/components/SlateEditor/__tests__/helpers/emojiInputs.ts:7:import type { Element } from 'slate';
src/components/SlateEditor/__tests__/helpers/fenceAndQuoteKeystrokes.ts:1:import { Editor, Transforms } from 'slate';
src/components/SlateEditor/__tests__/helpers/fenceAndQuoteKeystrokes.ts:6:import type { Element, Point } from 'slate';
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:1:import { createEditor, Editor, Transforms } from 'slate';
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:3:import { withReact } from 'slate-react';
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:10:import type { Element, Point } from 'slate';
src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx:2:import { Editor, Transforms } from 'slate';
src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx:3:import { ELEMENT_TO_NODE } from 'slate-dom';
src/components/SlateEditor/index.tsx:9:import { createEditor, Editor, Transforms } from 'slate';
src/components/SlateEditor/index.tsx:10:import { withHistory } from 'slate-history';
src/components/SlateEditor/index.tsx:13:} from 'slate-react';
src/components/SlateEditor/index.tsx:25:import type { Descendant } from 'slate';
src/components/SlateEditor/index.tsx:26:import type { EditableProps } from 'slate-react/dist/components/editable';
src/components/SlateEditor/utils/RenderLeaf.tsx:3:import type { RenderLeafProps } from 'slate-react';
src/components/SlateEditor/utils/__tests__/decorator.code-line-scopes.test.tsx:2:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.code-line-scopes.test.tsx:7:import type { Descendant, Element as SlateElement, Range } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts:9:import type { Descendant, Element } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts:12:} from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.one-parse-per-unit.test.ts:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.one-parse-per-unit.test.ts:8:import type { Descendant, Element } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.preview-equals.test.tsx:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.preview-equals.test.tsx:10:import type { Descendant, Element } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.range-bounds.test.ts:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/decorator.range-bounds.test.ts:9:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts:11:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts:1:import { createEditor, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts:9:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:12:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/onCopy.cut.test.tsx:4:} from 'slate';
src/components/SlateEditor/utils/__tests__/onCopy.cut.test.tsx:5:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/onCopy.cut.test.tsx:14:import type { Descendant } from 'slate';
src/components/SlateEditor/utils/__tests__/renderElementFactory.emoji-element.test.tsx:9:import type { EmojiElement } from 'slate';
src/components/SlateEditor/utils/__tests__/renderElementFactory.emoji-element.test.tsx:10:import type { RenderElementProps } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:1:import { createEditor, Editor, Transforms } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:3:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:13:import type { Descendant, Element, Point } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:1:import { createEditor, Transforms } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:3:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:16:import type { Descendant, Element, Editor } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx:1:import { createEditor, Editor } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx:3:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx:11:import type { Descendant, Element, Text } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:1:import { Editor, Range, Transforms } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:17:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:18:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-time.bench.ts:7:import type { Editor } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:1:import { createEditor, Editor, Transforms } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:3:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:19:import type { Element } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:1:import { createEditor, Editor, Transforms } from 'slate';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:2:import { withHistory } from 'slate-history';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:3:import { withReact } from 'slate-react';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:13:import type { Element } from 'slate';
src/components/SlateEditor/utils/common.ts:1:import type { Element, EmojiElement, Text } from 'slate';
src/components/SlateEditor/utils/decorator.tsx:2:import { Text } from 'slate';
src/components/SlateEditor/utils/decorator.tsx:11:} from 'slate';
src/components/SlateEditor/utils/emojiLift.ts:1:import { Text } from 'slate';
src/components/SlateEditor/utils/emojiLift.ts:6:import type { Descendant, Element, EmojiElement } from 'slate';
src/components/SlateEditor/utils/flattenNodeText.ts:1:import { Text } from 'slate';
src/components/SlateEditor/utils/flattenNodeText.ts:5:import type { Descendant } from 'slate';
src/components/SlateEditor/utils/getInitialValue.ts:7:import type { Descendant, Element } from 'slate';
src/components/SlateEditor/utils/index.tsx:3:import type { Editor } from 'slate';
src/components/SlateEditor/utils/onChange.ts:1:import { Transforms } from 'slate';
src/components/SlateEditor/utils/onChange.ts:5:} from 'slate';
src/components/SlateEditor/utils/onCopy.ts:2:import { Editor, Range, Transforms } from 'slate';
src/components/SlateEditor/utils/onCopy.ts:3:import { ReactEditor } from 'slate-react';
src/components/SlateEditor/utils/onCopy.ts:8:import type { Descendant } from 'slate';
src/components/SlateEditor/utils/onKeyDown.ts:1:import { Node, Transforms } from 'slate';
src/components/SlateEditor/utils/onKeyDown.ts:4:import type { CustomRange, Editor, Element } from 'slate';
src/components/SlateEditor/utils/renderElementFactory.tsx:4:import type { EmojiElement } from 'slate';
src/components/SlateEditor/utils/renderElementFactory.tsx:5:import type { RenderElementProps } from 'slate-react';
src/components/SlateEditor/utils/runUnit.ts:1:import { Text } from 'slate';
src/components/SlateEditor/utils/runUnit.ts:5:import type { Descendant, Element } from 'slate';
src/components/SlateEditor/utils/withNormalizeNode.ts:3:} from 'slate';
src/components/SlateEditor/utils/withNormalizeNode.ts:20:} from 'slate';
src/components/SlateEditor/utils/withNormalizeNode.ts:21:import type { ReactEditor } from 'slate-react';
````

website require hits: none (0 lines).

### (b) names normalizeNode, Editor.normalize, withoutNormalizing, getDirtyPaths

Command: `git -C <repo> grep -n -E "normalizeNode|Editor\.normalize|withoutNormalizing|getDirtyPaths" origin/master --`

- `website`: lines 24, distinct files 7
- `project-utils`: lines 0, distinct files 0
- `preview-image-generator`: lines 0, distinct files 0

website hits:

````text
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:80:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx:25:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:40:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:276:        Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:217:  const { getDirtyPaths } = editor;
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:218:  editor.getDirtyPaths = (op) => {
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:219:    const paths = getDirtyPaths(op);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:60:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:95:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:101:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:150:    Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:204:      Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:207:      Editor.normalize(editor, { force: true });
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:168:    Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/withNormalizeNode.ts:173:          Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/withNormalizeNode.ts:224:      Editor.withoutNormalizing(editor, () => { rebuildLines(editor, surface, stale); });
src/components/SlateEditor/utils/withNormalizeNode.ts:343:    Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/withNormalizeNode.ts:360:  Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/withNormalizeNode.ts:536:    apply, getDirtyPaths, normalize, normalizeNode,
src/components/SlateEditor/utils/withNormalizeNode.ts:539:  editor.getDirtyPaths = (op) => (rebuilding.has(editor) ? [] : getDirtyPaths(op));
src/components/SlateEditor/utils/withNormalizeNode.ts:563:      Editor.withoutNormalizing(editor, () => { inserted = insertTextData(data); });
src/components/SlateEditor/utils/withNormalizeNode.ts:575:    Editor.withoutNormalizing(editor, () => {
src/components/SlateEditor/utils/withNormalizeNode.ts:587:  editor.normalizeNode = (entry) => {
src/components/SlateEditor/utils/withNormalizeNode.ts:596:    return normalizeNode(entry);
````

### (c) mounts another rich-text or contenteditable editor (path list)

Command: `git -C <repo> grep -n -E "contentEditable|contenteditable|draft-js|lexical|prosemirror|quill|tiptap" origin/master --`

- `website`: lines 8, distinct files 7
- `project-utils`: lines 0, distinct files 0
- `preview-image-generator`: lines 0, distinct files 0

website distinct paths (line numbers in parentheses, from the hit lines):

````text
src/app/_styles/globals.scss:201:[contenteditable="true"] {
src/app/_styles/globals.scss:205:// [contenteditable="true"]:focus {
src/app/message/m/[id]/_components/JsonModalBody.tsx:213:            contentEditable
src/components/ContentEditable.tsx:50:        contentEditable
src/components/DiscordContentEditor/Mobile.tsx:69:          contentEditable
src/components/Drawer/index.tsx:115:    if (event.target instanceof HTMLElement && event.target.closest('.no-drag, input, textarea, select, button, [contenteditable="true"]')) {
src/components/SlateEditor/index.tsx:108:        contentEditable
src/components/SlateEditor/utils/renderElementFactory.tsx:23:            <span contentEditable={false} className="blockQuoteDivider" />
````

### (d) second builder of an editor value from stored text

Command: `git -C <repo> grep -n -E "getInitialValue|initialValue|deserialize" origin/master --`

- `website`: lines 58, distinct files 24
- `project-utils`: lines 0, distinct files 0
- `preview-image-generator`: lines 0, distinct files 0

website hits:

````text
src/components/DiscordContentEditor/Desktop.tsx:95:            initialValue={_value ?? ''}
src/components/DiscordContentEditor/Mobile.tsx:99:                initialValue={value ?? ''}
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:11:  initialValue: string;
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:19:  const SlateEditorStub = ({ initialValue, onChange }: SlateStubProps) => {
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:21:    useEffect(() => { onChange(initialValue); }, []);
src/components/SlateEditor/__tests__/SlateEditor.coloured-by-surface.test.tsx:21:function mount(initialValue: string, surface: Surface, partialMarkdown: boolean) {
src/components/SlateEditor/__tests__/SlateEditor.coloured-by-surface.test.tsx:26:        initialValue={initialValue}
src/components/SlateEditor/__tests__/SlateEditor.opening-writes-stored-text.test.tsx:30:        initialValue={text}
src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts:1:import { flattenNodeText, getInitialValue } from '../../utils';
src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts:12:    const loaded = getInitialValue(text, 'content', false) as Element[];
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:7:import getInitialValue from '../../utils/getInitialValue';
src/components/SlateEditor/__tests__/helpers/keystrokes.ts:24:  editor.children = getInitialValue(text, surface, false);
src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx:26:export function mountEditor(initialValue: string, partialMarkdown: boolean, surface: Surface = partialMarkdown ? 'embedTitle' : 'content'): Mounted {
src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx:32:        initialValue={initialValue}
src/components/SlateEditor/index.tsx:16:  decorator, flattenNodeText, getInitialValue, onChange as onChangeHandler,
src/components/SlateEditor/index.tsx:39:  initialValue: string;
src/components/SlateEditor/index.tsx:48:    initialValue, className, onChange, surface, onKeyDown: propsOnKeyDown,
src/components/SlateEditor/index.tsx:52:  const [descendants, setDescendants] = useState<Descendant[]>(() => getInitialValue(initialValue, surface, partialMarkdown));
src/components/SlateEditor/index.tsx:112:        initialValue={useMemo(() => descendants, [])} // initial value, managed internally from here on
src/components/SlateEditor/index.tsx:154:export default memo(SlateEditor, (prevProps, nextProps) => shallowEqual(omit(prevProps, ['initialValue']), omit(nextProps, ['initialValue'])));
src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts:33:const lifted = (text: string) => getInitialValue(text, 'content', false);
src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts:8:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts:92:      const value = getInitialValue(frozen.text, 'content', false);
src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts:115:    const value = getInitialValue('```a\nb```c```', 'content', false);
src/components/SlateEditor/utils/__tests__/decorator.preview-equals.test.tsx:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/decorator.preview-equals.test.tsx:42:  const value = getInitialValue(text, surface, PARTIAL[surface]);
src/components/SlateEditor/utils/__tests__/decorator.range-bounds.test.ts:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/decorator.range-bounds.test.ts:30:      const value = getInitialValue(input.text, surface, PARTIAL.has(surface));
src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts:5:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts:22:  getInitialValue(text, surface as 'content', PARTIAL_SURFACES.has(surface)) as Element[],
src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts:15:    const value = getInitialValue('a🙂b **c**', 'content', false) as Element[];
src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:20:const loaded = (text: string) => getInitialValue(text, 'content', false);
src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:62:    const lines = getInitialValue(text, 'embedTitle', true);
src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts:112:      .filter((text) => flattenNodeText(getInitialValue(text, partial ? 'embedTitle' : 'content', partial)) !== text);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:10:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:64:  const holding = (text: string) => editorOver(getInitialValue(text, 'content', false));
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:118:    const editor = editorOver(getInitialValue('```\nab\ncd\n```', 'content', false));
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:126:    const editor = editorOver(getInitialValue('```\nab\n```', 'content', false));
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx:148:    const editor = editorOver(getInitialValue(text, 'content', false));
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:10:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx:29:  editor.children = getInitialValue(text, 'content', false);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:95:    const fresh = getInitialValue(expected.fresh, surface, false) as Element[];
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:297:    const fresh = getInitialValue(after, 'embedDescription', false) as Element[];
src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx:317:      getInitialValue(text, 'embedDescription', false) as Element[],
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:7:import getInitialValue from '../getInitialValue';
src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx:215:  const after = lineShapes(getInitialValue(keystroke.changed(size, EMOJI_FILL), 'embedDescription', false) as Element[]);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:9:  flattenNodeText, getInitialValue, onKeyDown, withEmojis, withNormalizeNode,
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:33:  editor.children = getInitialValue(text, 'content', false);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:193:  editor.children = getInitialValue(text, partial ? 'embedTitle' : 'content', partial);
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx:225:    const fresh = getInitialValue(`${base}${pasted}`, 'content', false) as Element[];
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:9:  flattenNodeText, getInitialValue, onKeyDown, withEmojis, withNormalizeNode,
src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx:23:  editor.children = getInitialValue(text, 'content', false);
src/components/SlateEditor/utils/index.tsx:7:export { default as getInitialValue } from './getInitialValue';
src/components/SlateEditor/utils/withNormalizeNode.ts:14:import { buildLines } from './getInitialValue';
````

### package.json entries for slate packages at each ref

Command: `git -C <repo> grep -n -E '"(slate|slate-react|slate-history|slate-dom|@types/slate)[^"]*"' origin/master -- package.json`

- `website`: 5 matching lines

````text
package.json:88:    "slate": "^0.123.0",
package.json:89:    "slate-dom": "^0.123.0",
package.json:90:    "slate-history": "^0.113.1",
package.json:91:    "slate-react": "^0.123.0",
package.json:113:    "@types/slate": "^0.47.11",
````
- `project-utils`: 0 matching lines
- `preview-image-generator`: 0 matching lines

## Sweep 2: identifiers the change will add, remove or rename

Content command per identifier and repo: `git -C <repo> grep -l -w -F "<id>" origin/master --` (word-bounded, fixed string, all tracked files, so docs, config, .ts, .tsx, .js and .md are all covered). File-name command: `git -C <repo> ls-tree -r --name-only origin/master | grep -F "<id>"`. Counts are `grep -c ''` over the written lists. Each path is tagged `[in]` if under `src/components/SlateEditor/` and `[out]` otherwise.

### `withNormalizeNode`

- `website` content: 8 files (in SlateEditor/: 8; outside: 0). File names matching: 10.

````text
[in]  src/components/SlateEditor/__tests__/helpers/keystrokes.ts
[in]  src/components/SlateEditor/index.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/index.tsx
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-time.bench.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-time.bench.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `emojiLift`

- `website` content: 5 files (in SlateEditor/: 5; outside: 0). File names matching: 3.

````text
[in]  src/components/SlateEditor/utils/__tests__/emojiLift.layout-cache.test.ts
[in]  src/components/SlateEditor/utils/__tests__/emojiLift.layout.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/__tests__/emojiLift.layout-cache.test.ts
[in]  src/components/SlateEditor/utils/__tests__/emojiLift.layout.test.ts
[in]  src/components/SlateEditor/utils/emojiLift.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `getInitialValue`

- `website` content: 18 files (in SlateEditor/: 18; outside: 0). File names matching: 4.

````text
[in]  src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts
[in]  src/components/SlateEditor/__tests__/helpers/keystrokes.ts
[in]  src/components/SlateEditor/index.tsx
[in]  src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.preview-equals.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/decorator.range-bounds.test.ts
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/index.tsx
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.emoji-spans-equal-the-engines.test.ts
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.engine-not-ready.test.ts
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts
[in]  src/components/SlateEditor/utils/getInitialValue.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `codeFence`

- `website` content: 5 files (in SlateEditor/: 4; outside: 1). File names matching: 1.

````text
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/unitStyles.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
[out] src/utils/markdown/engine.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/codeFence.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `quoteMarker`

- `website` content: 2 files (in SlateEditor/: 2; outside: 0). File names matching: 1.

````text
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/quoteMarker.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `quotePrefix`

- `website` content: 11 files (in SlateEditor/: 10; outside: 1). File names matching: 0.

````text
[out] src/@types/slate.d.ts
[in]  src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts
[in]  src/components/SlateEditor/__tests__/helpers/emojiInputs.ts
[in]  src/components/SlateEditor/__tests__/helpers/fenceAndQuoteKeystrokes.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/flattenNodeText.ts
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/runUnit.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `startCodeBlock`

- `website` content: 16 files (in SlateEditor/: 15; outside: 1). File names matching: 0.

````text
[out] src/@types/slate.d.ts
[in]  src/components/SlateEditor/__tests__/helpers/fenceAndQuoteKeystrokes.ts
[in]  src/components/SlateEditor/__tests__/helpers/keystrokes.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.code-line-scopes.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.one-parse-per-unit.test.ts
[in]  src/components/SlateEditor/utils/__tests__/emojiLift.layout.test.ts
[in]  src/components/SlateEditor/utils/__tests__/renderElementFactory.emoji-element.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.engine-not-ready.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/emojiLift.ts
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/runUnit.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `carried`

- `website` content: 7 files (in SlateEditor/: 4; outside: 3). File names matching: 0.

````text
[out] src/@types/slate.d.ts
[out] src/app/legal/privacy/page.tsx
[in]  src/components/SlateEditor/__tests__/helpers/mountedEditor.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/onKeyDown.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
[out] src/utils/markdown/__tests__/engine.notice.test.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `codeBlock`

- `website` content: 22 files (in SlateEditor/: 13; outside: 9). File names matching: 0.

````text
[out] eslint.config.mjs
[out] src/@types/slate.d.ts
[out] src/app/_styles/markdown.scss
[in]  src/components/SlateEditor/utils/__tests__/decorator.code-line-scopes.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/decorator.native-box-classes.test.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.one-parse-per-unit.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/decorator.tsx
[in]  src/components/SlateEditor/utils/emojiLift.ts
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/renderElementFactory.tsx
[in]  src/components/SlateEditor/utils/runUnit.ts
[in]  src/components/SlateEditor/utils/unitStyles.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
[out] src/utils/markdown/__tests__/engine.kind-maps.test.ts
[out] src/utils/markdown/__tests__/helpers/canonicalForm.ts
[out] src/utils/markdown/__tests__/helpers/data/discordLegacyTrees.json
[out] src/utils/markdown/__tests__/helpers/data/discordLegacyTreesWebhook.json
[out] src/utils/markdown/engine.ts
[out] src/utils/markdown/preview.tsx
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `blockQuote`

- `website` content: 18 files (in SlateEditor/: 12; outside: 6). File names matching: 0.

````text
[out] src/@types/slate.d.ts
[out] src/app/_styles/markdown.scss
[in]  src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts
[in]  src/components/SlateEditor/__tests__/helpers/emojiInputs.ts
[in]  src/components/SlateEditor/utils/__tests__/decorator.emoji-split-invariance.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/flattenNodeText.ts
[in]  src/components/SlateEditor/utils/getInitialValue.ts
[in]  src/components/SlateEditor/utils/onKeyDown.ts
[in]  src/components/SlateEditor/utils/renderElementFactory.tsx
[in]  src/components/SlateEditor/utils/runUnit.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
[out] src/utils/markdown/__tests__/helpers/canonicalForm.ts
[out] src/utils/markdown/__tests__/helpers/data/discordLegacyTrees.json
[out] src/utils/markdown/__tests__/helpers/data/discordLegacyTreesWebhook.json
[out] src/utils/markdown/__tests__/visibleForm.controls.test.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `rebuildLines`

- `website` content: 1 files (in SlateEditor/: 1; outside: 0). File names matching: 0.

````text
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `linesOf`

- `website` content: 4 files (in SlateEditor/: 4; outside: 0). File names matching: 0.

````text
[in]  src/components/SlateEditor/__tests__/helpers/keystrokes.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `unitAround`

- `website` content: 5 files (in SlateEditor/: 5; outside: 0). File names matching: 0.

````text
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/decorator.tsx
[in]  src/components/SlateEditor/utils/emojiLift.ts
[in]  src/components/SlateEditor/utils/runUnit.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `runUnit`

- `website` content: 4 files (in SlateEditor/: 4; outside: 0). File names matching: 1.

````text
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.keystroke-run-unit-builds.test.tsx
[in]  src/components/SlateEditor/utils/decorator.tsx
[in]  src/components/SlateEditor/utils/emojiLift.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/runUnit.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `flattenNodeText`

- `website` content: 13 files (in SlateEditor/: 13; outside: 0). File names matching: 1.

````text
[in]  src/components/SlateEditor/__tests__/helpers/blockLayerEdits.ts
[in]  src/components/SlateEditor/__tests__/helpers/keystrokes.ts
[in]  src/components/SlateEditor/index.tsx
[in]  src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-keeps-line-text.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.emoji-set-equals-the-engines.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.fence-and-quote-keystrokes-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx
[in]  src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-continues-on-enter.test.tsx
[in]  src/components/SlateEditor/utils/decorator.tsx
[in]  src/components/SlateEditor/utils/index.tsx
[in]  src/components/SlateEditor/utils/onCopy.ts
[in]  src/components/SlateEditor/utils/withNormalizeNode.ts
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/flattenNodeText.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `renderElementFactory`

- `website` content: 4 files (in SlateEditor/: 4; outside: 0). File names matching: 2.

````text
[in]  src/components/SlateEditor/index.tsx
[in]  src/components/SlateEditor/utils/__tests__/renderElementFactory.emoji-element.test.tsx
[in]  src/components/SlateEditor/utils/index.tsx
[in]  src/components/SlateEditor/utils/renderElementFactory.tsx
````


  File-name matches:
````text
[in]  src/components/SlateEditor/utils/__tests__/renderElementFactory.emoji-element.test.tsx
[in]  src/components/SlateEditor/utils/renderElementFactory.tsx
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

### `slate.d.ts`

- `website` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 1.

  File-name matches:
````text
[out] src/@types/slate.d.ts
````

- `project-utils` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.
- `preview-image-generator` content: 0 files (in SlateEditor/: 0; outside: 0). File names matching: 0.

## Sweep 3: files outside `src/components/SlateEditor/` that reference it (website only)

Command (run read-only against the ref): `git -C /usr/local/bin/hooks/website grep -n -E "SlateEditor['\"/]" origin/master -- src`

- all hits: 10 lines
- outside `src/components/SlateEditor/`: 10 lines, 9 distinct files

````text
src/app/message/m/[id]/_components/__tests__/MessageNotFound.edit-and-send-pages.test.tsx:99:vi.mock('~/components/SlateEditor', () => ({ default: () => null }));
src/app/message/m/[id]/edit/__tests__/page.sign-in-exit.test.tsx:53:vi.mock('~/components/SlateEditor', () => ({ default: () => null }));
src/app/message/m/[id]/edit/page.tsx:108:    void import('~/components/SlateEditor');
src/components/DiscordContentEditor/Desktop.tsx:6:import SlateEditor from '../dynamics/SlateEditor';
src/components/DiscordContentEditor/Mobile.tsx:7:import SlateEditor from '../dynamics/SlateEditor';
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:18:vi.mock('~/components/dynamics/SlateEditor', () => {
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.mobile-opens-after-engine-settles.test.tsx:14:vi.mock('~/components/dynamics/SlateEditor', () => ({
src/components/dynamics/SlateEditor.tsx:3:export default dynamic(() => import('~/components/SlateEditor'), { ssr: true, loading: () => null });
src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:3:import frozen from '../../../components/SlateEditor/__tests__/helpers/data/emojiSpans.json';
src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:6:} from '../../../components/SlateEditor/__tests__/helpers/emojiInputs';
````

Broader companion query (same repo, ref and `-- src`, drops the quote/slash requirement): `git -C /usr/local/bin/hooks/website grep -n -E "SlateEditor" origin/master -- src`

- all hits: 23 lines; outside `src/components/SlateEditor/`: 14 lines, 9 distinct files

````text
src/app/message/m/[id]/_components/__tests__/MessageNotFound.edit-and-send-pages.test.tsx:99:vi.mock('~/components/SlateEditor', () => ({ default: () => null }));
src/app/message/m/[id]/edit/__tests__/page.sign-in-exit.test.tsx:53:vi.mock('~/components/SlateEditor', () => ({ default: () => null }));
src/app/message/m/[id]/edit/page.tsx:108:    void import('~/components/SlateEditor');
src/components/DiscordContentEditor/Desktop.tsx:6:import SlateEditor from '../dynamics/SlateEditor';
src/components/DiscordContentEditor/Desktop.tsx:93:          <SlateEditor
src/components/DiscordContentEditor/Mobile.tsx:7:import SlateEditor from '../dynamics/SlateEditor';
src/components/DiscordContentEditor/Mobile.tsx:97:              <SlateEditor
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:18:vi.mock('~/components/dynamics/SlateEditor', () => {
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:19:  const SlateEditorStub = ({ initialValue, onChange }: SlateStubProps) => {
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.desktop-typed-text-reaches-message.test.tsx:24:  return { default: SlateEditorStub };
src/components/DiscordContentEditor/__tests__/DiscordContentEditor.mobile-opens-after-engine-settles.test.tsx:14:vi.mock('~/components/dynamics/SlateEditor', () => ({
src/components/dynamics/SlateEditor.tsx:3:export default dynamic(() => import('~/components/SlateEditor'), { ssr: true, loading: () => null });
src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:3:import frozen from '../../../components/SlateEditor/__tests__/helpers/data/emojiSpans.json';
src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts:6:} from '../../../components/SlateEditor/__tests__/helpers/emojiInputs';
````

## What each predicate cannot see

Applies to every sweep: `git grep` and `git ls-tree` read tracked files at the ref only. Uncommitted, untracked and `.gitignore`d files are invisible by design, binary files are skipped by `git grep`, and every count is of matching lines or files, not of matches within a line.

Sweep 1:
- (a) `from ['"]slate`: cannot see bare side-effect imports (`import 'slate-react/dist/...'`, no `from`), dynamic `import('slate…')`, a module name built at runtime, or a re-export through a barrel that never names `slate` itself.
- (a) `require\(['"]slate`: cannot see `require` called with a template literal or a variable, or `require` of a module path that does not begin with `slate`.
- (b) `Editor\.normalize`: cannot see `normalize(editor)` called on a destructured or aliased `Editor`, and does not name a bare `normalize` override on `editor`; `apply` overrides, the other route into normalisation, are not named at all.
- (b) `normalizeNode`, `withoutNormalizing`, `getDirtyPaths`: matched as substrings, so these over-match identifiers that merely contain them; they cannot see a renamed override that drops these names.
- (c) editor mounts: cannot see `contentEditable` or `contenteditable` supplied through a spread prop (`{...attributes}`, `{...props}`), and cannot see editors whose names are not in the list (Monaco, CodeMirror, any `role="textbox"` surface).
- (c) case: matching is case-sensitive, so `ProseMirror`, `Lexical`, `TipTap`, `DraftJS`, `Quill` (capitalised) and the `ContentEditable` identifier are not matched.
- (d) builders: names only `getInitialValue`, `initialValue`, `deserialize`; cannot see other builders such as `buildLines` (imported by `src/components/SlateEditor/utils/withNormalizeNode.ts` from `./getInitialValue`, not in the pattern), or `editor.children = …` assigned from a value built under another name. The `initialValue` hits are React props, not builders, and cannot be told apart by this pattern.
- package.json: matches only quoted package keys starting with the listed names; cannot see lockfile resolution (`pnpm-lock.yaml`), transitive dependencies, or a nested `package.json`.

Sweep 2:
- Content grep `-w -F`: cannot see identifiers that are longer than the listed name (word bounding excludes them, e.g. `emojiLiftCache`), identifiers assembled at runtime, and renames in generated or minified output.
- File-name grep `grep -F` over `ls-tree`: matches any path containing the string, including directories; cannot see a file that keeps its name while its content changes.
- `slate.d.ts` content grep: a zero count says only that no file's text contains the literal `slate.d.ts`; the path grep is the one that finds the declaration file.

Sweep 3:
- `SlateEditor['"/]` and `SlateEditor` under `-- src`: cannot see importers outside `src` (root scripts, configs), importers that reach the module through a path alias or barrel that does not contain `SlateEditor`, a relative path ending in `SlateEditor.tsx` (no quote or slash after the name), and dynamically built paths.
