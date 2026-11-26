## 0.147.4

### Patch Changes

- [#6351](https://github.com/ianstormtaylor/slate/pull/6351) [`18de0a4`](https://github.com/ianstormtaylor/slate/commit/18de0a4bca9f6cc2b59554f4aa84ef10a2eecc70) Thanks [@dylans](https://github.com/dylans)! - `editor.insertText` with an explicit `at` now inserts there when the editor has no selection, and no longer applies or clears pending `editor.marks`, which belong to the selection.

- [#6349](https://github.com/ianstormtaylor/slate/pull/6349) [`5939eb4`](https://github.com/ianstormtaylor/slate/commit/5939eb443a99e65229a70b317f03d5ba88fb8ae3) Thanks [@Marve10s](https://github.com/Marve10s)! - Forward options from `Editor.insertText` and `Editor.insertNode` to the corresponding editor methods. Explicit insertion locations and other supported options now take effect instead of being silently ignored.

## 0.146.0

### Minor Changes

- [#6332](https://github.com/ianstormtaylor/slate/pull/6332) [`4e73172`](https://github.com/ianstormtaylor/slate/commit/4e7317263b4e70fabbc408bd687537e092729a4d) Thanks [@dylans](https://github.com/dylans)! - Add `Node.findPath(root, node)`, which finds a node's path by walking the tree and returns `undefined` if the node isn't there. It doesn't depend on rendering, so it works without slate-react, for example on a server. `DOMEditor.findPath` uses it as its fallback when the rendered node maps are stale.

### Patch Changes

- [#6331](https://github.com/ianstormtaylor/slate/pull/6331) [`cfd8049`](https://github.com/ianstormtaylor/slate/commit/cfd804918bd1eebe566349c68b45d94fe2821a81) Thanks [@dylans](https://github.com/dylans)! - Batches inside `Editor.withoutNormalizing` spend less time on dirty path bookkeeping. An operation that can't map two dirty paths onto one, which is every path-changing operation except `merge_node`, no longer rebuilds the dirty path key set. 5,000 splits of one block in a batch go from about 7.9 s to 3.7 s. The dirty paths and their order are unchanged.

## 0.144.0

### Minor Changes

- [#6314](https://github.com/ianstormtaylor/slate/pull/6314) [`64b036b`](https://github.com/ianstormtaylor/slate/commit/64b036b10d2b75017ba6562db868e7b0bcb0cdef) Thanks [@dylans](https://github.com/dylans)! - Add `Transforms.setChildren(editor, children)` and the overridable `editor.setChildren` method, which apply an outside document through Slate operations instead of replacing `editor.children`. Unchanged nodes are kept, matched by identity or deep equality; shared nodes move with `move_node`; and text changes become `insert_text`/`remove_text`, so the selection, refs and history stay valid.

  `withHistory` records each `setChildren` call as one undo step, separate from typing before and after it.

  `BaseEditor` now requires `setChildren`. `createEditor` supplies it, but editors built by hand and test mocks must add it.

### Patch Changes

- [#6320](https://github.com/ianstormtaylor/slate/pull/6320) [`a21292f`](https://github.com/ianstormtaylor/slate/commit/a21292f93f8f3c1e7a6318687d932c66cb5563f7) Thanks [@Marve10s](https://github.com/Marve10s)! - Fix `Editor.positions` and `Transforms.move` returning points inside consecutive non-selectable elements, or inside a non-selectable first child of a void or read-only element. Deleting beside two non-selectable blocks, or beside a read-only block whose content is all non-selectable, now removes them instead of merging their text.

## 0.143.0

### Minor Changes

- [#6321](https://github.com/ianstormtaylor/slate/pull/6321) [`9ed1e7d`](https://github.com/ianstormtaylor/slate/commit/9ed1e7da9f78345d190afafb2d0b899247d923f4) Thanks [@dylans](https://github.com/dylans)! - Add `editor.getSplitProperties(node, path)` to choose the properties copied to the new right-hand node by `Transforms.splitNodes`. The default remains `Node.extractProps(node)`. Applications can omit or replace IDs while preserving text marks for Enter, fragment insertion and partial-range transforms.

  `BaseEditor` now requires `getSplitProperties`; `createEditor` supplies it. Structural editor implementations and mocks must add the method.

## 0.142.1

### Patch Changes

- [#6318](https://github.com/ianstormtaylor/slate/pull/6318) [`f48edfa`](https://github.com/ianstormtaylor/slate/commit/f48edfa3bdd99cf038431afb5e68eca8ffab2323) Thanks [@dylans](https://github.com/dylans)! - Fix insertions at a collapsed selection that isn't in a text node, such as one pointing at an inline element in an unnormalized document, throwing `Cannot get the leaf node`. The opt-in edge affinity now leaves those points to the transform, as before 0.141.

## 0.142.0

### Minor Changes

- [#6316](https://github.com/ianstormtaylor/slate/pull/6316) [`342facf`](https://github.com/ianstormtaylor/slate/commit/342facf51d75762e4d15d8f0776c3b4a04aef284) Thanks [@dylans](https://github.com/dylans)! - `createEditor` takes an optional type parameter. `createEditor()` still returns `Editor`; `createEditor<BaseEditor>()` returns a plain `BaseEditor`, so a plugin chain is type-checked against the plugins actually applied rather than the fully extended `CustomTypes` editor.

## 0.141.0

### Minor Changes

- [#6311](https://github.com/ianstormtaylor/slate/pull/6311) [`a1852f8`](https://github.com/ianstormtaylor/slate/commit/a1852f8a635457dc8db06cb2a4ec277a4b7a0366) Thanks [@dylans](https://github.com/dylans)! - Add opt-in `inlineEdgeAffinity` and `leafEdgeAffinity` editor hooks and `Editor.insertionPoint` for consistent insertion at inline and mark boundaries. Implicit text, fragment and inline-node insertion at collapsed carets follows the configured rules, and `Editor.marks` reports the receiving leaf’s marks. Both hooks default to `null`, preserving existing behavior.

  `BaseEditor` now requires the two affinity hooks and the `insertionPoint` query. Editors created through `createEditor` receive them automatically; structurally constructed editors and editor mocks must supply them. Slate React disables native insertion when affinity changes the receiving point, while retaining compatibility with older supported Slate peers that lack the helper.

  Committed Android typing that changes receiving leaves uses the existing action reconciliation path, so a native mutation does not remain rendered in the old leaf. Active composition retains its existing diff path.

- [#6310](https://github.com/ianstormtaylor/slate/pull/6310) [`407a066`](https://github.com/ianstormtaylor/slate/commit/407a0666fa60984e0912908e3c4d366329e2169b) Thanks [@dylans](https://github.com/dylans)! - Add a `filter` option to `insertFragment`. It is called for each node in the fragment with the destination block entry and returns `false` to skip that node.

### Patch Changes

- [#5937](https://github.com/ianstormtaylor/slate/pull/5937) [`428fd70`](https://github.com/ianstormtaylor/slate/commit/428fd70d0fb81ee86be8774012f5dd165db51b88) Thanks [@kinaluo](https://github.com/kinaluo)! - `insertFragment` now splits the block when block-level nodes such as a void image are pasted mid-block, so they land between the two halves instead of above the block, and the cursor moves to the start of the second half. Dropping a dragged block void onto the middle of a paragraph splits it the same way. Schemas that don't allow blocks inside a structure (for example a list item's text wrapper) should override `insertFragment` to move those nodes elsewhere before calling the original.

## 0.140.0

### Patch Changes

- [#6304](https://github.com/ianstormtaylor/slate/pull/6304) [`cbc9586`](https://github.com/ianstormtaylor/slate/commit/cbc958693139396c84331e0f99baa648a77a16e4) Thanks [@dylans](https://github.com/dylans)! - Insert the empty text required by normalization when fragment replacement leaves an insertion point at a block-leading or trailing inline. Resolve the adjacent text within the block so insertion stays there and works before emptied containers normalize.

  An invalid `mergeNodes` call combining block children with text or inline children now throws with both node paths instead of allowing normalization to discard content. Empty children, text-node merges and the previous-node removal policy keep their existing behavior.

## 0.139.0

### Minor Changes

- [#6300](https://github.com/ianstormtaylor/slate/pull/6300) [`c348692`](https://github.com/ianstormtaylor/slate/commit/c348692e8c623a343fece865519171e75e814d2e) Thanks [@dylans](https://github.com/dylans)! - Add Editor.withRemoteChanges and Editor.isRemoteChange. Bindings can opt into inward affinity for expanded selections while applying remote operations, keeping text inserted at selection edges outside the selected content. Collapsed carets and local editing retain their existing behavior.

### Patch Changes

- [#6301](https://github.com/ianstormtaylor/slate/pull/6301) [`9ac0e7f`](https://github.com/ianstormtaylor/slate/commit/9ac0e7f357b44c5f4ee9dc70ac7200b7f4089c77) Thanks [@dylans](https://github.com/dylans)! - Honor `voids: true` when deleting an expanded target before inserting a fragment, and insert at the surviving start point when the range ends inside an inline element. Include text boundaries after inline voids in position traversal, and restart word segmentation there so `Editor.positions` agrees with `Editor.before` and `Editor.after`.

## 0.138.2

### Patch Changes

- [#6288](https://github.com/ianstormtaylor/slate/pull/6288) [`919cc72`](https://github.com/ianstormtaylor/slate/commit/919cc722d70a3ad5e83f9a59b78569140ed0b186) Thanks [@dylans](https://github.com/dylans)! - Restore the faster `Text.equals` comparison for `loose: true` without `ignore`. 0.138.0 routed every loose comparison through a generic property filter, which made loose comparisons, used when normalization merges adjacent text nodes, about 1.8x slower.

## 0.138.1

### Patch Changes

- [#6287](https://github.com/ianstormtaylor/slate/pull/6287) [`b0462a1`](https://github.com/ianstormtaylor/slate/commit/b0462a1505f7e6025419e8ffbe1f9ce7da0c9800) Thanks [@dylans](https://github.com/dylans)! - Limit whole-block deletion of a hanging selection, and native triple-click selections, to top-level blocks. Nested blocks such as table cells and list items keep the previous behavior, so cutting or dragging across cells in editors without `editor.isIsolated` no longer removes cells. After undoing a whole-block deletion, the default `scrollSelectionIntoView` scrolls to the restored text instead of the start of the following block.

- [#6286](https://github.com/ianstormtaylor/slate/pull/6286) [`4744a82`](https://github.com/ianstormtaylor/slate/commit/4744a824659b3adce0f2050edeb7af5e2d0c2257) Thanks [@dylans](https://github.com/dylans)! - Fix `insertText` leaving the selection past the end of the text when an `apply` override changes the inserted text. By default the selection follows the operation again, as before 0.138.0, and `select: true` selects the end of the text that was actually applied.

## 0.138.0

### Minor Changes

- [#6278](https://github.com/ianstormtaylor/slate/pull/6278) [`1b70b23`](https://github.com/ianstormtaylor/slate/commit/1b70b231f41395f239b89c2a9ded1dd659be7d7b) Thanks [@dylans](https://github.com/dylans)! - Add `isWordCharacter` to `Editor.before`, `Editor.after` and `Editor.positions` options for custom boundaries with `unit: 'word'`, matching the callback supported by `Editor.word`.

- [#6282](https://github.com/ianstormtaylor/slate/pull/6282) [`f64a47f`](https://github.com/ianstormtaylor/slate/commit/f64a47f90911284b6f5f405344c0cdd135bb92b9) Thanks [@dylans](https://github.com/dylans)! - `Editor.deleteFragment` removes wholly selected sibling blocks when the selection starts at the start of a block and ends at the start of a later sibling, instead of emptying them. Ranges inside `editor.isIsolated` elements keep the previous behavior.

- [#6281](https://github.com/ianstormtaylor/slate/pull/6281) [`261fa43`](https://github.com/ianstormtaylor/slate/commit/261fa43f013a6b4072655e04628839b2fad78f3a) Thanks [@dylans](https://github.com/dylans)! - Support `select` on `insertText`, `insertFragment`, `splitNodes`, `moveNodes` and `liftNodes`, complementing `insertNodes`. An explicit `select: true` moves the caret to the result even with an explicit `at`. Insertion and splitting select by default when `at` is omitted; moving retains its existing selection-following behavior by default. `select: false` prevents explicit reselection while operations still transform the existing selection.

  `insertText` preserves a null selection by default; use `select: true` to create a caret after inserting into an unfocused document.

- [#6277](https://github.com/ianstormtaylor/slate/pull/6277) [`3d13180`](https://github.com/ianstormtaylor/slate/commit/3d13180115347d7b5173d4d685b527fd5a961424) Thanks [@dylans](https://github.com/dylans)! - Add `ignore` to `Text.equals` options to exclude selected top-level properties from comparison, independently of the existing `loose` option.

## 0.137.0

### Minor Changes

- [#6272](https://github.com/ianstormtaylor/slate/pull/6272) [`4235516`](https://github.com/ianstormtaylor/slate/commit/4235516b3af1c76b35625050408a275d14fb633e) Thanks [@dylans](https://github.com/dylans)! - `Transforms.setNodes` and `editor.setNodes` accept a function `(node, path) => props` to compute properties per matched node. `editor.setNodes` now also accepts the `replace` option in its type.

## 0.136.0

### Minor Changes

- [#6268](https://github.com/ianstormtaylor/slate/pull/6268) [`1e9e7e1`](https://github.com/ianstormtaylor/slate/commit/1e9e7e1bc1b970af5201c28319145e628981795c) Thanks [@dylans](https://github.com/dylans)! - Add `Editor.word`, which returns the range of the word around a point within its block. Words can cross mark changes and inline links but stop at voids, and `isWordCharacter` lets you define your own word characters. `ReactEditor.getWord` also includes text an input method is still composing.

  The `'word'` unit (word deletion, word movement, and `Editor.before`/`after`/`positions`) now uses `Intl.Segmenter`, where available, to split runs of word characters. Chinese, Japanese and Thai text without spaces now deletes and moves one word at a time instead of a whole phrase. Text with spaces between words is unaffected.

## 0.135.0

### Minor Changes

- [#6269](https://github.com/ianstormtaylor/slate/pull/6269) [`c526ecd`](https://github.com/ianstormtaylor/slate/commit/c526ecd457b85d68692cbc876c91404aa7c2db55) Thanks [@dylans](https://github.com/dylans)! - Add `editor.isIsolated(element)` for elements such as table cells whose content must not flow across their edges. Backspace, Delete and range deletion don't merge across an isolated element's edge, and `insertBreak` doesn't split one.

- [#6267](https://github.com/ianstormtaylor/slate/pull/6267) [`193cd35`](https://github.com/ianstormtaylor/slate/commit/193cd359e76bdc505a5934d2aedd68557c9b8ecc) Thanks [@dylans](https://github.com/dylans)! - Add a `replace` option to `Transforms.setNodes` that removes every property not in `props`, in the same operation, so changing a node's type doesn't carry over properties from the old type. Undo restores them.

## 0.134.1

### Patch Changes

- [#6258](https://github.com/ianstormtaylor/slate/pull/6258) [`d5b2fbd`](https://github.com/ianstormtaylor/slate/commit/d5b2fbd949d9ae5aaf764a1fd01fe72e9e0da425) Thanks [@nabbydude](https://github.com/nabbydude)! - Speed up tree-altering operations by using faster array functions when copying and replacing children.

## 0.134.0

### Minor Changes

- [#6256](https://github.com/ianstormtaylor/slate/pull/6256) [`f5b29a0`](https://github.com/ianstormtaylor/slate/commit/f5b29a0e28850a9b6160df28b8fdc38e6401d06d) Thanks [@dylans](https://github.com/dylans)! - Add Editor.hasRange to core and have DOMEditor.hasRange and ReactEditor.hasRange use it, falling back to the path check with older slate versions.

- [#6259](https://github.com/ianstormtaylor/slate/pull/6259) [`1691cc0`](https://github.com/ianstormtaylor/slate/commit/1691cc0cb1e32b31fecb183b19ab8c9b9161f07f) Thanks [@dylans](https://github.com/dylans)! - Support Symbol.dispose on path, point and range refs so using declarations can release tracked locations automatically. TypeScript consumers now need TypeScript 5.2 or later with `esnext.disposable` in `lib`, or `skipLibCheck`.

- [#6254](https://github.com/ianstormtaylor/slate/pull/6254) [`ff18f28`](https://github.com/ianstormtaylor/slate/commit/ff18f284ecdb54ae30add72dc17bf8cb1a0d973c) Thanks [@dylans](https://github.com/dylans)! - Add a height option to Transforms.liftNodes to lift matched nodes through multiple ancestors.

### Patch Changes

- [#6252](https://github.com/ianstormtaylor/slate/pull/6252) [`2c83cc2`](https://github.com/ianstormtaylor/slate/commit/2c83cc2c82c3c9f903deae98cd00288aac7c8318) Thanks [@dylans](https://github.com/dylans)! - Include the next dirty path in normalization loop errors to help locate the normalizeNode logic that keeps a node invalid.

- [#6244](https://github.com/ianstormtaylor/slate/pull/6244) [`acccce1`](https://github.com/ianstormtaylor/slate/commit/acccce1b10f39432086303ba1f7178f055103c51) Thanks [@dylans](https://github.com/dylans)! - Respect partial inline selections when unwrapping nodes with `split: true`, preserving unselected portions of the inline.

## 0.133.7

### Patch Changes

- [#6230](https://github.com/ianstormtaylor/slate/pull/6230) [`30f0a23`](https://github.com/ianstormtaylor/slate/commit/30f0a23584a7a28976baf907b72c3d4b96644c80) Thanks [@dylans](https://github.com/dylans)! - Keep unselected text outside an inline wrapper when `wrapNodes` splits a selection across an existing inline boundary.

## 0.133.3

### Patch Changes

- [#6213](https://github.com/ianstormtaylor/slate/pull/6213) [`e2c702c`](https://github.com/ianstormtaylor/slate/commit/e2c702c84a6a95ce5b22883a6625932186e236cf) Thanks [@dylans](https://github.com/dylans)! - Preserve selection endpoints at the end of the document when inserting fragments so pasting over select-all removes trailing voids and empty paragraphs.

## 0.133.1

### Patch Changes

- [#6204](https://github.com/ianstormtaylor/slate/pull/6204) [`94b1fcd`](https://github.com/ianstormtaylor/slate/commit/94b1fcd899dbb1db75c499e44180807306ab8b99) Thanks [@dylans](https://github.com/dylans)! - Keep a valid insertion point when replacing a selection whose end node is removed: a void node for insertNodes or a read-only node for insertFragment.

## 0.132.0

### Minor Changes

- [#6187](https://github.com/ianstormtaylor/slate/pull/6187) [`d8cdecd`](https://github.com/ianstormtaylor/slate/commit/d8cdecd97d866321a1c83bc4ad36161501b0a818) Thanks [@dylans](https://github.com/dylans)! - Add `Range.direction(range)`, which returns `'forward'`, `'backward'` or `'collapsed'`. `Range.isForward` and `Range.isBackward` are unchanged; a collapsed range still counts as forward, which is now documented.

### Patch Changes

- [#6137](https://github.com/ianstormtaylor/slate/pull/6137) [`63134d0`](https://github.com/ianstormtaylor/slate/commit/63134d044fe784ee8b10bf56c9e1ed8708221d51) Thanks [@cpruijsen](https://github.com/cpruijsen)! - Fix the `PropsMerge` type for `Transforms.setNodes` so the `merge` option can return scalar property values, not just objects.

## 0.131.0

### Minor Changes

- [#6173](https://github.com/ianstormtaylor/slate/pull/6173) [`7850c31`](https://github.com/ianstormtaylor/slate/commit/7850c312a65c3557687605529e148223e3fae8ac) Thanks [@dylans](https://github.com/dylans)! - `Transforms.wrapNodes` and `Transforms.unwrapNodes` now unhang a range by default and accept `hanging`, like `setNodes`, `insertNodes`, `mergeNodes` and `removeNodes`. A selection that ends at the start of the next block no longer wraps or unwraps that block. Pass `hanging: true` to keep the old behavior.

### Patch Changes

- [#6177](https://github.com/ianstormtaylor/slate/pull/6177) [`fdc3dac`](https://github.com/ianstormtaylor/slate/commit/fdc3dacd3dc8d269237d6d2002f0dd2c8e7c314e) Thanks [@dylans](https://github.com/dylans)! - Only refill an emptied editor when a delete runs at the selection. In 0.130, `Transforms.delete(editor, { at: path })` also inserted an untyped empty block when it removed the last node, which left an extra block behind in code that deletes every block and then inserts new content. Programmatic deletes with an explicit `at` now act like `removeNodes` again.

- [#6176](https://github.com/ianstormtaylor/slate/pull/6176) [`22cf872`](https://github.com/ianstormtaylor/slate/commit/22cf8729384cb0085ceb0448c2dc1c29196dc07d) Thanks [@dylans](https://github.com/dylans)! - Fix `insertFragment` into an editor whose only block is empty, which left an extra untyped empty block before the inserted content (a regression in 0.130).

- [#6181](https://github.com/ianstormtaylor/slate/pull/6181) [`ec75af0`](https://github.com/ianstormtaylor/slate/commit/ec75af0f56be3046179af7723e8b187eb3d42235) Thanks [@dylans](https://github.com/dylans)! - Backspace at the start of a block that follows a list or table no longer pulls that block into the list or table. An empty previous block is now only removed in place of the merge when it's a sibling; otherwise the block merges into it as usual.

## 0.130.1

### Patch Changes

- [#6165](https://github.com/ianstormtaylor/slate/pull/6165) [`4a96e69`](https://github.com/ianstormtaylor/slate/commit/4a96e690d43e2443a23c5ecbf8e57860bb088b53) Thanks [@dylans](https://github.com/dylans)! - Make `Node.fragment` only walk the top-level blocks the range covers, so copying or cutting in a large document no longer takes time proportional to the whole document.

## 0.130.0

### Minor Changes

- [#6158](https://github.com/ianstormtaylor/slate/pull/6158) [`c760f06`](https://github.com/ianstormtaylor/slate/commit/c760f06381181e30e39816abdef8fcd6fc1efd84) Thanks [@dylans](https://github.com/dylans)! - Deleting the only node in the editor, such as a lone image, now leaves an empty block instead of an editor with no children. An empty editor had no start point, so focusing or typing threw "Cannot get the start point in the node at path [] because it has no start text node".

## 0.129.0

### Minor Changes

- [#6141](https://github.com/ianstormtaylor/slate/pull/6141) [`1604e5f`](https://github.com/ianstormtaylor/slate/commit/1604e5feee47145c2949da00791e614866f60563) Thanks [@dylans](https://github.com/dylans)! - Deleting a character or word from an empty block next to a block void now removes the empty block and selects the void, instead of deleting the void. This matches native editors. The previous behaviour deleted the image when pressing Backspace in an empty paragraph after it.

### Patch Changes

- [#6132](https://github.com/ianstormtaylor/slate/pull/6132) [`ff63fad`](https://github.com/ianstormtaylor/slate/commit/ff63fadcb0ff0fb641448ca1675c532374f650fd) Thanks [@dylans](https://github.com/dylans)! - Deleting a single character next to, or inside, an empty non-void inline now removes the inline, instead of skipping over it and deleting the character on its other side.

## 0.128.0

### Patch Changes

- [#6115](https://github.com/ianstormtaylor/slate/pull/6115) [`52f05bf8`](https://github.com/ianstormtaylor/slate/commit/52f05bf8b614407423fab40525862f044c51884b) Thanks [@giaBaoJS](https://github.com/giaBaoJS)! - - When deleting a void element backward from a cursor inside it, place the cursor before the removed void instead of moving it into the following node

  - In Chrome and Safari, pressing Delete on a selected void now deletes forward instead of backward

- [#6003](https://github.com/ianstormtaylor/slate/pull/6003) [`50cdf5e9`](https://github.com/ianstormtaylor/slate/commit/50cdf5e940ed474c8b57acceecde9d47c66dfaa0) Thanks [@nabbydude](https://github.com/nabbydude)! - Changed type signature of `Editor#setSelection` to allow non-Range properties of Selections (functionality unchanged)

## 0.126.2

### Patch Changes

- [#6092](https://github.com/ianstormtaylor/slate/pull/6092) [`4231105d`](https://github.com/ianstormtaylor/slate/commit/4231105dbe7cab405406eabd23cf40261e56b9fc) Thanks [@12joan](https://github.com/12joan)! - Deeply compare nested data structures inside array properties on nodes for the purpose of merging identical text nodes. Previously, items in array properties were shallowly compared using `===`.

## 0.126.1

### Patch Changes

- [#6083](https://github.com/ianstormtaylor/slate/pull/6083) [`ad3eaee5`](https://github.com/ianstormtaylor/slate/commit/ad3eaee5c02360a024cb2af0ae2b3c1313bf9655) Thanks [@12joan](https://github.com/12joan)! - Broaden the types of `Transforms.setNodes` and `editor.setNodes` to allow setting optional node properties to null (which has the effect of unsetting them).

## 0.126.0

### Patch Changes

- [#6074](https://github.com/ianstormtaylor/slate/pull/6074) [`c5ea32ea`](https://github.com/ianstormtaylor/slate/commit/c5ea32eac49d8730be10fd4f8208d01e1cbced80) Thanks [@greymoth-jp](https://github.com/greymoth-jp)! - Treat Indic conjunct clusters as a single grapheme in `getCharacterDistance`, implementing Unicode UAX #29 rule GB9c. Character-by-character cursor movement (`Editor.positions` with `unit: 'character'`, and the `Editor.before` / `Editor.after` it powers) over scripts such as Devanagari and Bengali no longer stops inside a `Consonant + virama + Consonant` conjunct.

## 0.124.1

### Patch Changes

- [#6040](https://github.com/ianstormtaylor/slate/pull/6040) [`20a1a937`](https://github.com/ianstormtaylor/slate/commit/20a1a9371538dda1911d533e0f02b1655ffffa12) Thanks [@12joan](https://github.com/12joan)! - - Harden property accessors against untrusted keys
  - Fix incorrect argument types for the `compare` and `merge` options of `Transforms.setNodes`

## 0.124.0

### Minor Changes

- [#6006](https://github.com/ianstormtaylor/slate/pull/6006) [`72e4f025`](https://github.com/ianstormtaylor/slate/commit/72e4f025761ea7670d4944c0f25fc6da97f1e5f5) Thanks [@skorenb](https://github.com/skorenb)! - Added `force` property to `normalizeNode` passed from `normalize` method

### Patch Changes

- [#6018](https://github.com/ianstormtaylor/slate/pull/6018) [`91321bdc`](https://github.com/ianstormtaylor/slate/commit/91321bdcd2c6c0baef010bbcde3079e11841e69f) Thanks [@12joan](https://github.com/12joan)! - Do not allow paths to contain strings when getting nodes

- [#6024](https://github.com/ianstormtaylor/slate/pull/6024) [`a1729221`](https://github.com/ianstormtaylor/slate/commit/a1729221a0c5785f48493177beb81b4b8ef08594) Thanks [@juliankrispel](https://github.com/juliankrispel)! - Fix normalization hanging when merging text under non-selectable elements
