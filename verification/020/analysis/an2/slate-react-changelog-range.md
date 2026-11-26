## 0.147.6

### Patch Changes

- [#6364](https://github.com/ianstormtaylor/slate/pull/6364) [`6f00413`](https://github.com/ianstormtaylor/slate/commit/6f004138c4b1ab48949352de53713628407d1165) Thanks [@dannelundqvist](https://github.com/dannelundqvist)! - Copy and cut now use the selection the user just made. Selection changes reach `editor.selection` a little later than they happen, and copy and cut wrote the clipboard from `editor.selection`, so a copy straight after selecting, such as Ctrl+A followed at once by Ctrl+C, could copy the previous selection or nothing at all. Copy and cut now process any pending selection change first, before an `onCopy` or `onCut` handler runs.

## 0.147.5

### Patch Changes

- [#6358](https://github.com/ianstormtaylor/slate/pull/6358) [`a25994b`](https://github.com/ianstormtaylor/slate/commit/a25994b14f52acdd2f473d1d33ee3f6b0510bc85) Thanks [@dylans](https://github.com/dylans)! - On Android, a keyboard correction whose target range points outside the editor now replaces the word before the caret instead of inserting the corrected word after it

## 0.147.3

### Patch Changes

- [#6346](https://github.com/ianstormtaylor/slate/pull/6346) [`b34e312`](https://github.com/ianstormtaylor/slate/commit/b34e312328fc17442b5f01d925b28adf6e725106) Thanks [@dylans](https://github.com/dylans)! - Firefox for Android no longer splits a word across blocks when a keyboard suggestion is accepted in an empty paragraph. Firefox commits the word as one `insertText` per character at offsets it computed first; once the first character re-rendered the empty leaf, the rest of the word went into the next block. A character that arrives within 25 ms of the previous one and targets somewhere other than the editor's selection is now inserted at the selection instead (#6343).

## 0.147.2

### Patch Changes

- [#6344](https://github.com/ianstormtaylor/slate/pull/6344) [`18f1927`](https://github.com/ianstormtaylor/slate/commit/18f19277a4185cfdeacdff4a43dac09a4c01269a) Thanks [@dylans](https://github.com/dylans)! - Chrome's Writing Direction menu command no longer breaks the editor. The command changes the DOM without a `beforeinput` event, wrapping text in a `direction` span, so React later threw `NotFoundError` on `removeChild` and the editor unmounted. Slate now undoes the DOM changes of any `format*` input it was not asked to handle first and keeps the selection.

## 0.147.1

### Patch Changes

- [#6340](https://github.com/ianstormtaylor/slate/pull/6340) [`ca37117`](https://github.com/ianstormtaylor/slate/commit/ca37117d2102517aafd0b3642a53bab33a1daeb9) Thanks [@dylans](https://github.com/dylans)! - Report an element whose `renderElement` didn't render its `children` through `editor.onDOMError` when it mounts, naming the element's `type` and path. Before, nothing was reported, and lookups into the element returned `null` with no hint why.

## 0.147.0

### Minor Changes

- [#6338](https://github.com/ianstormtaylor/slate/pull/6338) [`6c4cab5`](https://github.com/ianstormtaylor/slate/commit/6c4cab53efa2645ba797d12fcbce002e33477b0b) Thanks [@dylans](https://github.com/dylans)! - Add `resolveDOMNode`, `resolveSlateNode`, `resolveSlatePoint` and `resolveSlateRange`, which return `null` instead of throwing, like `resolveDOMPoint` and `resolveDOMRange`. Unlike `suppressThrow: true`, `resolveSlatePoint` and `resolveSlateRange` also return `null` before `Editable` mounts and for a selection with no range. The `to` lookups and `suppressThrow` are unchanged.

## 0.146.1

### Patch Changes

- [#6334](https://github.com/ianstormtaylor/slate/pull/6334) [`0f99057`](https://github.com/ianstormtaylor/slate/commit/0f9905778ffb983c10ede0a4d0efecb61c4c0032) Thanks [@dylans](https://github.com/dylans)! - `resolveDOMPoint` and `resolveDOMRange` no longer report a miss through `editor.onDOMError`. A miss is often ordinary: a layout effect that measures the selection runs before the edited text's DOM is attached, and replacing `editor.children` can leave the selection past the end of the new text, so these were reported as broken rendering when nothing was wrong. Slate no longer calls `editor.onDOMError` itself; the hook stays for apps and plugins.

  `resolveDOMRange` also returns `null` instead of throwing when the editor's window isn't registered yet, for example from a layout effect inside the first render, and checks the focus only when the anchor resolves. Scrolling the selection into view no longer throws when the unhung range ends in an element that doesn't render its children.

## 0.145.1

### Patch Changes

- [#6329](https://github.com/ianstormtaylor/slate/pull/6329) [`3d7b2fa`](https://github.com/ianstormtaylor/slate/commit/3d7b2fa4b624916f8beae1eb089c25271c4c0a9a) Thanks [@dylans](https://github.com/dylans)! - A click inside the editor whose handler changes the clicked node, for example a `<select>` that calls `setNodes` on its element or a suggestion that inserts text, no longer throws "Unable to find the path for Slate node". `Editable`'s click handling now returns when the clicked node is no longer in the document, which its existing check intended but `findPath` started throwing before it since 0.142.

## 0.145.0

### Minor Changes

- [#6327](https://github.com/ianstormtaylor/slate/pull/6327) [`89a74de`](https://github.com/ianstormtaylor/slate/commit/89a74dee54bcbe03dcf84ad6a5cb3da9b856d486) Thanks [@dylans](https://github.com/dylans)! - Add a controlled `value` prop to `Slate`. Pass the value from `onValueChange` back in, and Slate recognizes that exact object and doesn't apply it again. Any other value is applied as a change from outside the editor through `editor.setChildren`, in a layout effect, so the selection and history stay valid. Values passed in aren't reported through `onValueChange`. Updates wait while the user is composing text or Android has pending input, and only the latest is applied. `value` and `initialValue` together throw.

### Patch Changes

- [#6325](https://github.com/ianstormtaylor/slate/pull/6325) [`6cb0eb4`](https://github.com/ianstormtaylor/slate/commit/6cb0eb4388a69b30bcf4ce7635d29a321d97f684) Thanks [@dylans](https://github.com/dylans)! - A DOM selection change made just before the editor loses focus now reaches `editor.selection`. Selection changes are processed a little later than they happen, and since 0.142 changes processed after blur were ignored, so for example clicking an element whose handler blurs the editor could leave `editor.selection` where it was before the click. Blur now processes any pending selection change first.

## 0.142.0

### Minor Changes

- [#6266](https://github.com/ianstormtaylor/slate/pull/6266) [`bc91dca`](https://github.com/ianstormtaylor/slate/commit/bc91dca60f376c34c7397a86cb7eb1030bbc6573) Thanks [@dylans](https://github.com/dylans)! - Add `editor.onDOMError` and the lookups `DOMEditor.resolveDOMPoint`, `DOMEditor.resolveDOMRange` and `DOMEditor.resolveEventRange`.

  The resolve lookups return `null` instead of throwing. While the DOM is still catching up with the model (the editor isn't mounted, a render is pending, or Android input hasn't been applied yet), a missing point is ordinary and isn't reported. Once the DOM has settled, a point that still can't be found means a broken rendering contract, such as an element that doesn't render its `children`, and is reported through `editor.onDOMError`, which passes it to the browser's `reportError` by default.

  Slate's own handlers now use these lookups with no try/catch. ArrowUp near a trailing newline, the `beforeinput` link-end check, shift-clicking past a selected void and restoring the DOM selection no longer throw out of their handlers. Selection syncing, which used to swallow every failure, now reports only the broken-contract case.

  slate-react now requires slate-dom 0.141.0 or later.

## 0.141.0

### Minor Changes

- [#6311](https://github.com/ianstormtaylor/slate/pull/6311) [`a1852f8`](https://github.com/ianstormtaylor/slate/commit/a1852f8a635457dc8db06cb2a4ec277a4b7a0366) Thanks [@dylans](https://github.com/dylans)! - Add opt-in `inlineEdgeAffinity` and `leafEdgeAffinity` editor hooks and `Editor.insertionPoint` for consistent insertion at inline and mark boundaries. Implicit text, fragment and inline-node insertion at collapsed carets follows the configured rules, and `Editor.marks` reports the receiving leaf’s marks. Both hooks default to `null`, preserving existing behavior.

  `BaseEditor` now requires the two affinity hooks and the `insertionPoint` query. Editors created through `createEditor` receive them automatically; structurally constructed editors and editor mocks must supply them. Slate React disables native insertion when affinity changes the receiving point, while retaining compatibility with older supported Slate peers that lack the helper.

  Committed Android typing that changes receiving leaves uses the existing action reconciliation path, so a native mutation does not remain rendered in the old leaf. Active composition retains its existing diff path.

## 0.140.1

### Patch Changes

- [#6084](https://github.com/ianstormtaylor/slate/pull/6084) [`dcae734`](https://github.com/ianstormtaylor/slate/commit/dcae734aafd76894ec7f2e39f0545709c92d7602) Thanks [@a-y-ibrahim](https://github.com/a-y-ibrahim)! - Keep the DOM and Slate value in sync when an insertText override rejects native text input, including insertions at decoration boundaries.

## 0.140.0

### Patch Changes

- [#6105](https://github.com/ianstormtaylor/slate/pull/6105) [`a07df52`](https://github.com/ianstormtaylor/slate/commit/a07df527916fe6439c1c39a9512889a9b33c00dc) Thanks [@janpaepke](https://github.com/janpaepke)! - Stop drops from throwing when the browser resolves the drop position outside of the editor. `<Editable>` resolved the target range from the drop coordinates via `caretRangeFromPoint`, which can land on a DOM node outside of the editor even though the event's target is inside it (e.g. when the page scrolled between the last `dragover` and the `drop`); the resulting "Cannot resolve a Slate point from DOM point" error escaped the event handler and the drop was lost. The dropped data now goes to the current selection instead (the end of the document without one), and internally dragged content stays where it is. `DOMEditor.findEventRange` gained a `suppressThrow` option for this and returns `null` when the range cannot be resolved.

- [#6306](https://github.com/ianstormtaylor/slate/pull/6306) [`c4c990e`](https://github.com/ianstormtaylor/slate/commit/c4c990e0f31d4bb695a53a5693402e60b5b6d4fe) Thanks [@dylans](https://github.com/dylans)! - Expose the placeholder to assistive technology as `aria-placeholder` on the editor root while it is shown, and mark the visual placeholder `aria-hidden` so it isn't read as content.

## 0.138.3

### Patch Changes

- [#6295](https://github.com/ianstormtaylor/slate/pull/6295) [`2d2a520`](https://github.com/ianstormtaylor/slate/commit/2d2a520fbd61620966dd3064ee2a628a9600a740) Thanks [@dylans](https://github.com/dylans)! - Restore an existing editor selection when Tab or Shift+Tab focuses Editable. Keep the browser's initial placement when no selection exists, and preserve mouse-based caret placement.

- [#6294](https://github.com/ianstormtaylor/slate/pull/6294) [`acca98f`](https://github.com/ianstormtaylor/slate/commit/acca98f79624bb831c91b8fae7855e25aa8e393f) Thanks [@dylans](https://github.com/dylans)! - Call caller-provided Editable event handlers in read-only mode while skipping Slate's editing behavior. Read-only editors remain outside the tab order unless a tabIndex is provided.

- [#6290](https://github.com/ianstormtaylor/slate/pull/6290) [`ee31c77`](https://github.com/ianstormtaylor/slate/commit/ee31c77683d78ed65a1055099965d418c306d87b) Thanks [@dylans](https://github.com/dylans)! - Accept `undefined` explicitly in the optional `Editable`, `Slate`, `useSelected` and `createHyperscript` options, so their published types stay compatible with `exactOptionalPropertyTypes` after the TypeScript 6 upgrade.

## 0.138.1

### Patch Changes

- [#6287](https://github.com/ianstormtaylor/slate/pull/6287) [`b0462a1`](https://github.com/ianstormtaylor/slate/commit/b0462a1505f7e6025419e8ffbe1f9ce7da0c9800) Thanks [@dylans](https://github.com/dylans)! - Limit whole-block deletion of a hanging selection, and native triple-click selections, to top-level blocks. Nested blocks such as table cells and list items keep the previous behavior, so cutting or dragging across cells in editors without `editor.isIsolated` no longer removes cells. After undoing a whole-block deletion, the default `scrollSelectionIntoView` scrolls to the restored text instead of the start of the following block.

## 0.138.0

### Patch Changes

- [#6280](https://github.com/ianstormtaylor/slate/pull/6280) [`b397417`](https://github.com/ianstormtaylor/slate/commit/b397417b17051b2d4459fa4128c3286b948eedfe) Thanks [@dylans](https://github.com/dylans)! - Call `scrollSelectionIntoView` when keyboard navigation moves a selection already synchronized with the DOM, including native movement between text lines. Custom callbacks can keep the caret clear of sticky headers. Renders and edits without user input remain excluded from this additional scrolling path.

- [#6282](https://github.com/ianstormtaylor/slate/pull/6282) [`f64a47f`](https://github.com/ianstormtaylor/slate/commit/f64a47f90911284b6f5f405344c0cdd135bb92b9) Thanks [@dylans](https://github.com/dylans)! - Keep the browser's native triple-click selection outside `editor.isIsolated` elements, so Backspace and cut after a triple-click in Chrome and Safari remove the whole block as in a plain contenteditable. Inside isolated elements, triple-click still selects only the current block's contents. Firefox keeps its native non-hanging selection.

- [#6279](https://github.com/ianstormtaylor/slate/pull/6279) [`dabbab7`](https://github.com/ianstormtaylor/slate/commit/dabbab7710cf1bcb13f80c72dc79c2867ab5e0ab) Thanks [@dylans](https://github.com/dylans)! - Use native selection word boundaries for word-navigation shortcuts so Option/Ctrl+Arrow respects native punctuation and language boundaries while synchronizing Slate's selection in the same key event. Fall back to Slate's word transform when native selection movement is unavailable.

## 0.136.0

### Minor Changes

- [#6268](https://github.com/ianstormtaylor/slate/pull/6268) [`1e9e7e1`](https://github.com/ianstormtaylor/slate/commit/1e9e7e1bc1b970af5201c28319145e628981795c) Thanks [@dylans](https://github.com/dylans)! - Add `Editor.word`, which returns the range of the word around a point within its block. Words can cross mark changes and inline links but stop at voids, and `isWordCharacter` lets you define your own word characters. `ReactEditor.getWord` also includes text an input method is still composing.

  The `'word'` unit (word deletion, word movement, and `Editor.before`/`after`/`positions`) now uses `Intl.Segmenter`, where available, to split runs of word characters. Chinese, Japanese and Thai text without spaces now deletes and moves one word at a time instead of a whole phrase. Text with spaces between words is unaffected.

## 0.134.1

### Patch Changes

- [#6260](https://github.com/ianstormtaylor/slate/pull/6260) [`a269d46`](https://github.com/ianstormtaylor/slate/commit/a269d4676c875d69023331232368c79e13dd76fc) Thanks [@dylans](https://github.com/dylans)! - Keep text composed into a new paragraph on Android when the paragraph's block type changes, or nodes are inserted, moved or removed, before the composition ends.

- [#6264](https://github.com/ianstormtaylor/slate/pull/6264) [`03a3e9d`](https://github.com/ianstormtaylor/slate/commit/03a3e9d7bf9fa36260b3adb90cea774122432f4e) Thanks [@dylans](https://github.com/dylans)! - Restore the DOM on Android after a deletion that changes nothing, such as Backspace in an empty editor, so the next composition's text isn't removed while it is typed.

- [#6261](https://github.com/ianstormtaylor/slate/pull/6261) [`58328f9`](https://github.com/ianstormtaylor/slate/commit/58328f9acd79fc5c15d4d0e32b425c24f18bedb1) Thanks [@dylans](https://github.com/dylans)! - Delete a selected void with Backspace or Delete when a composition never ended, as happens on Android after tapping a mention while composing.

## 0.134.0

### Patch Changes

- [#6250](https://github.com/ianstormtaylor/slate/pull/6250) [`b70a400`](https://github.com/ianstormtaylor/slate/commit/b70a4001b25e603ebfde866c3ae86d9786d40ce2) Thanks [@dylans](https://github.com/dylans)! - Fix typing on Android right after toggling a mark with a collapsed selection. The first letter no longer moves the caret past the end of the previous leaf, which closed the soft keyboard and scattered the following letters, and a composition into the new marked text is no longer interrupted by a re-render.

- [#6248](https://github.com/ianstormtaylor/slate/pull/6248) [`f9b0cbf`](https://github.com/ianstormtaylor/slate/commit/f9b0cbfe2c0dba4514ac65a18c1859d4545d2ea6) Thanks [@dylans](https://github.com/dylans)! - Fix an Android crash ("Failed to execute 'removeChild' on 'Node'") when typing starts in an empty editor just as the placeholder appears. The DOM restore that runs before Android renders no longer undoes React's own placeholder changes.

- [#6243](https://github.com/ianstormtaylor/slate/pull/6243) [`56aa3c4`](https://github.com/ianstormtaylor/slate/commit/56aa3c4f1070869c58d0e377f7fa2cb064e66883) Thanks [@dylans](https://github.com/dylans)! - Remove the source void when it is dragged to a new position, preventing duplicate voids when the dragged selection is collapsed.

- [#6249](https://github.com/ianstormtaylor/slate/pull/6249) [`d879fc1`](https://github.com/ianstormtaylor/slate/commit/d879fc1d73c778ee5923f0613f0f61bab7e24de8) Thanks [@dylans](https://github.com/dylans)! - Fix composed text appearing twice in Chrome when the caret sits at the start of a leaf that follows marked text. Chrome composes into the end of the previous leaf, so its copy is removed before Slate inserts the text into the selected leaf.

- [#6251](https://github.com/ianstormtaylor/slate/pull/6251) [`927c228`](https://github.com/ianstormtaylor/slate/commit/927c228218b44601401d5e1c97be2218ac989d6f) Thanks [@dylans](https://github.com/dylans)! - Remove text an IME composes into a selected void element. Slate doesn't insert text into voids, so the browser's copy was left in the void's DOM.

## 0.133.8

### Patch Changes

- [#6238](https://github.com/ianstormtaylor/slate/pull/6238) [`468b58d`](https://github.com/ianstormtaylor/slate/commit/468b58d072fd8c3033c2b8ed5a3e0a38260733bf) Thanks [@dylans](https://github.com/dylans)! - Scroll the caret into view when an edit changes the selection even if the DOM selection already matches the editor, including Backspace between empty paragraphs.

- [#6235](https://github.com/ianstormtaylor/slate/pull/6235) [`22ede7f`](https://github.com/ianstormtaylor/slate/commit/22ede7f5dc29bc7ae8392ef00a6461c76f39d4bb) Thanks [@dylans](https://github.com/dylans)! - Move the caret into an adjacent empty text node when an arrow key leaves an editable inline, so padding does not leave the caret drawn inside the inline.

## 0.133.7

### Patch Changes

- [#6233](https://github.com/ianstormtaylor/slate/pull/6233) [`a0bcf70`](https://github.com/ianstormtaylor/slate/commit/a0bcf7013898a826f894c5d1b7b125064f69abab) Thanks [@dylans](https://github.com/dylans)! - Sync the selection from the DOM before calling an `Editable` `onClick` handler, so `editor.selection` in the handler reflects the click instead of the previous selection.

## 0.133.6

### Patch Changes

- [#6229](https://github.com/ianstormtaylor/slate/pull/6229) [`c486bad`](https://github.com/ianstormtaylor/slate/commit/c486badad7a8af56eaaa7f91461874e16b79d355) Thanks [@dylans](https://github.com/dylans)! - Move the caret to the empty last line of a block that ends with a newline when pressing ArrowUp from the block below in Chrome and Safari, which skipped that block natively.

- [#6226](https://github.com/ianstormtaylor/slate/pull/6226) [`a8329a2`](https://github.com/ianstormtaylor/slate/commit/a8329a27140fe468c306933a8ed1bebd610d88b9) Thanks [@dylans](https://github.com/dylans)! - Copy `initialValue` nodes that another editor is already using, so two `Slate` components given the same value render and edit independently instead of throwing "Unable to find the path for Slate node". Requires slate-dom 0.133.6 or newer.

- [#6225](https://github.com/ianstormtaylor/slate/pull/6225) [`cb788f8`](https://github.com/ianstormtaylor/slate/commit/cb788f8c368adcdb09efb1bb0c94150bab8fa6a3) Thanks [@dylans](https://github.com/dylans)! - Extend the selection from a selected void when Shift-clicking text, instead of leaving it collapsed in the void in Chromium.

## 0.133.5

### Patch Changes

- [#6224](https://github.com/ianstormtaylor/slate/pull/6224) [`84f047c`](https://github.com/ianstormtaylor/slate/commit/84f047c858785112e563ad53a5b5c333817eaec4) Thanks [@dylans](https://github.com/dylans)! - Replace an expanded selection correctly when an IME composition starts right after selecting it. The selection is now synced before the composition starts, and Firefox no longer crashes or leaves the replaced text in the document.

- [#6222](https://github.com/ianstormtaylor/slate/pull/6222) [`c333eed`](https://github.com/ianstormtaylor/slate/commit/c333eed13b9b046d0b161afc57ddda11650dc4e7) Thanks [@dylans](https://github.com/dylans)! - Render an empty block right-to-left when the nearest sibling block with text is right-to-left, so a new line after Hebrew or Arabic text starts on the right.

- [#6220](https://github.com/ianstormtaylor/slate/pull/6220) [`3eed905`](https://github.com/ianstormtaylor/slate/commit/3eed9053d1058cfab8744a965be6156fec259cac) Thanks [@dylans](https://github.com/dylans)! - Keep input, selection and history events from native contenteditable regions nested inside non-editable containers out of the surrounding Slate editor. Preserve Slate text and event hosts inside custom editable islands.

- [#6223](https://github.com/ianstormtaylor/slate/pull/6223) [`8c929a8`](https://github.com/ianstormtaylor/slate/commit/8c929a8fd83bb9f96e758a22a3f005351adc089b) Thanks [@dylans](https://github.com/dylans)! - Keep the Firefox caret on the new line after a trailing soft break without adding zero-width characters to the document. Preserve selection offsets and copied text around the extra rendering newline.

  Requires slate-dom 0.133.5 or newer for the matching DOM selection mapping.

- [#6219](https://github.com/ianstormtaylor/slate/pull/6219) [`8e8cf36`](https://github.com/ianstormtaylor/slate/commit/8e8cf361a9a7bcfa89b56cbd1e6e181140b98ddc) Thanks [@dylans](https://github.com/dylans)! - Stop re-rendering every text node in a block when only one of them changes. Text and leaf components now compare what they use from the parent (its properties, whether the text is its last child, and whether the block is empty) instead of the parent object itself.

- [#6221](https://github.com/ianstormtaylor/slate/pull/6221) [`270a4a0`](https://github.com/ianstormtaylor/slate/commit/270a4a0fe03789b5c82b2107e79474e4eed0f516) Thanks [@dylans](https://github.com/dylans)! - Call deletion overrides in WebKit when Backspace at the start or Delete at the end of a document does not emit beforeinput.

## 0.133.4

### Patch Changes

- [#6215](https://github.com/ianstormtaylor/slate/pull/6215) [`ce3faf8`](https://github.com/ianstormtaylor/slate/commit/ce3faf8996e0d7f19b5428e3dbca9d718fd63c61) Thanks [@dylans](https://github.com/dylans)! - Read the DOM selection when a `beforeinput` event arrives, so input that follows a selection change before the browser fires `selectionchange` goes where the caret is.

## 0.133.3

### Patch Changes

- [#6210](https://github.com/ianstormtaylor/slate/pull/6210) [`ba60596`](https://github.com/ianstormtaylor/slate/commit/ba605969a50f520a38750051e0c56b41538baf4c) Thanks [@dylans](https://github.com/dylans)! - Clip text-node decorations to the node's range so decorations for other nodes are ignored and cross-node ranges use the correct offsets.

## 0.133.2

### Patch Changes

- [#5985](https://github.com/ianstormtaylor/slate/pull/5985) [`5eeea5e`](https://github.com/ianstormtaylor/slate/commit/5eeea5e509cb7df18d98ab4e495a4e1ecb5dc26e) Thanks [@wljray](https://github.com/wljray)! - Flush Android backward text deletions without waiting for another input event, retain the typing delay when no action is pending, cancel superseded flush timers, and avoid an extra change notification when restoring unchanged marks.

- [#6207](https://github.com/ianstormtaylor/slate/pull/6207) [`906eafe`](https://github.com/ianstormtaylor/slate/commit/906eafe6e872bc5c4dbeb6add60da49a219907d6) Thanks [@dylans](https://github.com/dylans)! - Restore Chromium's structural DOM changes before applying multiline composition commits, preventing duplicated text while preserving intervening React updates.

## 0.133.0

### Minor Changes

- [#6198](https://github.com/ianstormtaylor/slate/pull/6198) [`dd6d37f`](https://github.com/ianstormtaylor/slate/commit/dd6d37faf5cc628fffc6c923383bc497d1c30aed) Thanks [@GaurangTandon](https://github.com/GaurangTandon)! - Revert "Ignore input events dispatched by script" (#6117). Input, paste and drop events dispatched by script are handled again, as in 0.127.1.

## 0.132.0

### Minor Changes

- [#6190](https://github.com/ianstormtaylor/slate/pull/6190) [`bac6474`](https://github.com/ianstormtaylor/slate/commit/bac64747a3e520d4dc1d8dc909739e64303018a7) Thanks [@dylans](https://github.com/dylans)! - Type `Editable`'s extra props as `div` attributes (`React.HTMLAttributes<HTMLDivElement>`) instead of `textarea` attributes. Textarea-only props such as `rows`, `cols`, `maxLength`, `wrap` and `value` never did anything on the editor's `div`; they now fail to type-check, so remove them.

### Patch Changes

- [#6192](https://github.com/ianstormtaylor/slate/pull/6192) [`6bcf677`](https://github.com/ianstormtaylor/slate/commit/6bcf67718a8e3c0c3a25bff968c0563230b131a0) Thanks [@dylans](https://github.com/dylans)! - The default `scrollSelectionIntoView` now scrolls just enough to reveal the caret (`block: 'nearest'`) instead of centering it, so moving the caret with the arrow keys past the edge of the viewport no longer jumps the page by half a screen. Pass your own `scrollSelectionIntoView` to keep centering.

## 0.131.0

### Minor Changes

- [#6183](https://github.com/ianstormtaylor/slate/pull/6183) [`35830d7`](https://github.com/ianstormtaylor/slate/commit/35830d78687e61bb56b2d31aeef4713eb42c5cbf) Thanks [@dylans](https://github.com/dylans)! - `initialValue` on `<Slate>` is now optional. When it's left out, the editor's existing `editor.children` are used, for editors created and filled ahead of rendering. Leaving it out while `editor.children` is empty throws with a hint to pass `initialValue={[]}` if an empty editor is intended.

### Patch Changes

- [#6174](https://github.com/ianstormtaylor/slate/pull/6174) [`ae5dc30`](https://github.com/ianstormtaylor/slate/commit/ae5dc3044a88aa9aaeaae58ce1fb6e3c73e1752f) Thanks [@dylans](https://github.com/dylans)! - `autoFocus` now focuses through `ReactEditor.focus`, which selects the start of the document when there's no selection, so you can type right away. Before, Firefox and Safari could end up focused with no selection, especially under React strict mode.

- [#6182](https://github.com/ianstormtaylor/slate/pull/6182) [`835e185`](https://github.com/ianstormtaylor/slate/commit/835e18599d5313743a758a2b04a77c2a922e6c3a) Thanks [@dylans](https://github.com/dylans)! - Ignore DOM selection changes while focus is outside the editor (unless it's read-only). Firefox moves the DOM selection of a blurred editor when its content changes, so inserting text from outside the editor, such as from a toolbar button, used to jump the selection to the start.

- [#6184](https://github.com/ianstormtaylor/slate/pull/6184) [`7a4e15c`](https://github.com/ianstormtaylor/slate/commit/7a4e15c4561e9463355c5071358c4cbb08ce1f97) Thanks [@dylans](https://github.com/dylans)! - Keep the caret in the editor's text when the browser moves it to a spot Slate can't represent, such as below a table that ends the document after pressing ArrowDown. Typing there used to insert the character twice: once in the last cell and once as stray text outside the table.

- [#6175](https://github.com/ianstormtaylor/slate/pull/6175) [`46cd8f9`](https://github.com/ianstormtaylor/slate/commit/46cd8f977c6c509d6160b6b9492530151bab11eb) Thanks [@dylans](https://github.com/dylans)! - An empty `initialValue` is now loaded as one empty block, so the editor has somewhere to put the cursor instead of breaking.

- [#6179](https://github.com/ianstormtaylor/slate/pull/6179) [`25f6353`](https://github.com/ianstormtaylor/slate/commit/25f6353b81292e4ced81b3e5cf6c6f2fa1b6851b) Thanks [@dylans](https://github.com/dylans)! - Fix clicks occasionally being undone when the editor re-renders right after them. A render inside the 100 ms selection-change throttle used to write the previous selection back to the DOM; it now applies the clicked selection instead.

- [#6180](https://github.com/ianstormtaylor/slate/pull/6180) [`13d7c12`](https://github.com/ianstormtaylor/slate/commit/13d7c12aa4ed686ddaf117e865405cb5f415cbb2) Thanks [@dylans](https://github.com/dylans)! - Make the void spacer unselectable (`user-select: none`), so a selection that includes a void element no longer shows a darker band at its edge in Chromium.

## 0.130.2

### Patch Changes

- [#6171](https://github.com/ianstormtaylor/slate/pull/6171) [`7843bd5`](https://github.com/ianstormtaylor/slate/commit/7843bd5d32590835c58808e9f04b21667a9a3d96) Thanks [@dylans](https://github.com/dylans)! - Moving whole lines by dragging or cutting no longer adds an empty line. Whole top-level blocks are now moved as blocks. Nested content, like list items and table cells, is moved without its trailing line break, so no containers get merged. Dropping text back onto its own selection is now a no-op, and drag-and-drop deletes through `editor.deleteFragment`, like cut does, so plugins that guard deletion apply to both.

## 0.130.1

### Patch Changes

- [#6167](https://github.com/ianstormtaylor/slate/pull/6167) [`eb9dc9b`](https://github.com/ianstormtaylor/slate/commit/eb9dc9b81f5ff3bf22087f57b8cb369bb9b0b559) Thanks [@dylans](https://github.com/dylans)! - Add `-webkit-user-select: none` to the default placeholder style so iOS Safari can't partially select the placeholder text.

- [#6166](https://github.com/ianstormtaylor/slate/pull/6166) [`a0bcfaa`](https://github.com/ianstormtaylor/slate/commit/a0bcfaaba0fcf028d6f483d9bf5840c1a171a812) Thanks [@dylans](https://github.com/dylans)! - Shift-clicking a void element now extends the selection to it instead of collapsing the selection onto the void.

## 0.130.0

### Patch Changes

- [#6164](https://github.com/ianstormtaylor/slate/pull/6164) [`209c334`](https://github.com/ianstormtaylor/slate/commit/209c33497c34e90dfef79d2b31e23f1c45715f98) Thanks [@dylans](https://github.com/dylans)! - Fix typed text coming out reversed after a soft break at the end of a leaf in Chrome. Chrome reports the caret after a trailing `\n` as the start of the next text node, and Slate restored its own selection after each insert, so every character landed in front of the last.

## 0.129.0

### Patch Changes

- [#6140](https://github.com/ianstormtaylor/slate/pull/6140) [`7119501`](https://github.com/ianstormtaylor/slate/commit/7119501cca7550174d74262b794840b236a91cc6) Thanks [@dylans](https://github.com/dylans)! - Stop dropping Android input that arrives before the editor re-renders. When the node map was stale, `beforeinput` events were ignored, so the browser's native insert was overwritten by the next render. That lost the first character typed into an emptied editor, or every other character when typing fast. They now resolve against the editor's selection instead of the stale DOM.

- [#6130](https://github.com/ianstormtaylor/slate/pull/6130) [`ab50c3b`](https://github.com/ianstormtaylor/slate/commit/ab50c3bda1c963a45e96b0e188725f57869588e1) Thanks [@dylans](https://github.com/dylans)! - Initialize the editor from `initialValue` when a different `editor` is passed to an already mounted `<Slate>`, such as when React fast refresh re-runs the `useMemo` that creates it. Previously the new editor kept empty `children`, and the next operation threw "Cannot find a descendant at path [0]".

## 0.128.0

### Minor Changes

- [#6117](https://github.com/ianstormtaylor/slate/pull/6117) [`4e8cf0aa`](https://github.com/ianstormtaylor/slate/commit/4e8cf0aa0aa98cad9da21dc03d54d9bf878d10f8) Thanks [@juliankrispel](https://github.com/juliankrispel)! - Ignore input, paste and drop events dispatched by script rather than by the user, so a script running on the page can no longer insert content without the user acting.

  This breaks tests that simulate a paste by dispatching an event, such as `fireEvent.paste` or Cypress's `trigger('paste')`. Drive a real paste instead, with Playwright's keyboard or `cypress-real-events`, or call `editor.insertData` directly.

### Patch Changes

- [#6115](https://github.com/ianstormtaylor/slate/pull/6115) [`52f05bf8`](https://github.com/ianstormtaylor/slate/commit/52f05bf8b614407423fab40525862f044c51884b) Thanks [@giaBaoJS](https://github.com/giaBaoJS)! - - When deleting a void element backward from a cursor inside it, place the cursor before the removed void instead of moving it into the following node
  - In Chrome and Safari, pressing Delete on a selected void now deletes forward instead of backward

## 0.127.1

### Patch Changes

- [#6110](https://github.com/ianstormtaylor/slate/pull/6110) [`fbe8e50b`](https://github.com/ianstormtaylor/slate/commit/fbe8e50befd728ecff7117d2ae3a4b45e0a79d7c) Thanks [@unrevised6419](https://github.com/unrevised6419)! - Declare `@types/react` (`>=18.0.0`) and `@types/lodash` (`^4.14.0`) as optional peer dependencies. The shipped type declarations import from `react` and `lodash` in type positions, but the typings packages were only listed in `devDependencies`. Under a hoisted `node_modules` layout that resolves by accident; under pnpm's isolated linker with a global virtual store it does not, and consumers get `TS7016` implicit-any errors (or silently degraded `any` props) for the editor components. Both entries are optional, so JavaScript-only consumers do not get unmet-peer warnings.

## 0.126.4

### Patch Changes

- [#6099](https://github.com/ianstormtaylor/slate/pull/6099) [`ad04f91c`](https://github.com/ianstormtaylor/slate/commit/ad04f91c7f2e9b254bea324eefff1707b6b13bc7) Thanks [@BetterAndBetterII](https://github.com/BetterAndBetterII)! - Skip `Selection.collapseToEnd()` during composition selection-sync when the live DOM selection has no ranges, so a cleared selection no longer throws `InvalidStateError` and unmounts the editor.

## 0.126.3

### Patch Changes

- [#6096](https://github.com/ianstormtaylor/slate/pull/6096) [`b96028a5`](https://github.com/ianstormtaylor/slate/commit/b96028a57a90099d07c615a0b8d8ae06c3b86f12) Thanks [@melodysdreamj](https://github.com/melodysdreamj)! - Fix IME composition being cancelled on the first character typed into an empty leaf on Android, which left the first character behind as a separate, uncomposed character (typing 안녕 in Korean produced ㅇ안녕).

## 0.126.0

### Minor Changes

- [#6073](https://github.com/ianstormtaylor/slate/pull/6073) [`6fa9a129`](https://github.com/ianstormtaylor/slate/commit/6fa9a129ecdd91d6b3297dedd9ee2707bc3c177c) Thanks [@NikunjSonigara](https://github.com/NikunjSonigara)! - Add a `suppressThrow` option to `useSelected` to return `false` instead of throwing when the element can no longer be found in the editor.

### Patch Changes

- [#6080](https://github.com/ianstormtaylor/slate/pull/6080) [`9265c408`](https://github.com/ianstormtaylor/slate/commit/9265c4085aaf22dbfea95e69ea0b20bf9140a840) Thanks [@isachivka](https://github.com/isachivka)! - Suppress the `findPath` throw when translating `beforeinput` target ranges in `<Editable>` (#3556). A browser target range can point at a DOM node no longer resolvable to a Slate node (stale `NODE_MAP` after a re-render, IME composition, cross-editor click); with `suppressThrow: false` the "Unable to find the path" error escaped the DOM event handler and crashed the app. The two `onDOMBeforeInput` call sites now use `suppressThrow: true` (matching the other `toSlateRange` sites) and degrade gracefully — fall back to synthetic handling, or skip the selection move.

## 0.125.1

### Patch Changes

- [#6033](https://github.com/ianstormtaylor/slate/pull/6033) [`23e6a84e`](https://github.com/ianstormtaylor/slate/commit/23e6a84ecddee0ca2580ff76e69f433115265e63) Thanks [@dannelundqvist](https://github.com/dannelundqvist)! - Fix caret jumping to wrong position when the decorate prop changes asynchronously

- [#6079](https://github.com/ianstormtaylor/slate/pull/6079) [`a6b520ed`](https://github.com/ianstormtaylor/slate/commit/a6b520ed168d15718e1255bef53fef582860e4d4) Thanks [@dylans](https://github.com/dylans)! - Fix Firefox contenteditable text input breaking on editor mount, caused by a forced re-render added in `useDecorateContext` for decoration-driven caret restoration (#6078)

## 0.124.2

### Patch Changes

- [#6054](https://github.com/ianstormtaylor/slate/pull/6054) [`31d8354f`](https://github.com/ianstormtaylor/slate/commit/31d8354ff7795c83ddb1554c3522c984b9e9bc8b) Thanks [@ckale-scorpio](https://github.com/ckale-scorpio)! - fix: add missing `RenderTextProps` export

## 0.124.0

### Patch Changes

- [#6012](https://github.com/ianstormtaylor/slate/pull/6012) [`57bdd4fe`](https://github.com/ianstormtaylor/slate/commit/57bdd4feee71f2805af5baab08cf622ee55bceaa) Thanks [@changlin-cn](https://github.com/changlin-cn)! - Fix Slate component to properly handle editor updates by adding `editor` as a dependency in the useEffect hook.
