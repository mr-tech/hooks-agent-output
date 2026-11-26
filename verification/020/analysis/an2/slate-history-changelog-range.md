## 0.144.0

### Minor Changes

- [#6323](https://github.com/ianstormtaylor/slate/pull/6323) [`075a4a0`](https://github.com/ianstormtaylor/slate/commit/075a4a05ff53d649b582e492350d5b82a6fad4c3) Thanks [@dylans](https://github.com/dylans)! - Undo and redo now account for changes applied with `HistoryEditor.withoutSaving`. Saved steps are moved past each unsaved operation, so inserting a block above earlier typing, or inserting text before it, no longer makes undo remove the wrong characters. Steps whose content was removed, or that can no longer be applied, are dropped instead of changing other content.

- [#6314](https://github.com/ianstormtaylor/slate/pull/6314) [`64b036b`](https://github.com/ianstormtaylor/slate/commit/64b036b10d2b75017ba6562db868e7b0bcb0cdef) Thanks [@dylans](https://github.com/dylans)! - Add `Transforms.setChildren(editor, children)` and the overridable `editor.setChildren` method, which apply an outside document through Slate operations instead of replacing `editor.children`. Unchanged nodes are kept, matched by identity or deep equality; shared nodes move with `move_node`; and text changes become `insert_text`/`remove_text`, so the selection, refs and history stay valid.

  `withHistory` records each `setChildren` call as one undo step, separate from typing before and after it.

  `BaseEditor` now requires `setChildren`. `createEditor` supplies it, but editors built by hand and test mocks must add it.

## 0.140.0

### Patch Changes

- [#6308](https://github.com/ianstormtaylor/slate/pull/6308) [`15064b5`](https://github.com/ianstormtaylor/slate/commit/15064b541c9cc066fed40ef988a158c4e4595ea1) Thanks [@dylans](https://github.com/dylans)! - Keep a transform's normalization in the same undo step inside `HistoryEditor.withoutMerging`. Undo steps now start only when the document is normalized, so undoing them no longer throws `Cannot find descendant at path` or restores a selection that points at a missing node.

## 0.139.0

### Patch Changes

- [#6301](https://github.com/ianstormtaylor/slate/pull/6301) [`9ac0e7f`](https://github.com/ianstormtaylor/slate/commit/9ac0e7f357b44c5f4ee9dc70ac7200b7f4089c77) Thanks [@dylans](https://github.com/dylans)! - Restore a saved history selection on undo and redo even when the current selection is null, including undo after removing the final block.

## 0.128.1

### Patch Changes

- [#6063](https://github.com/ianstormtaylor/slate/pull/6063) [`6ec6ab5c`](https://github.com/ianstormtaylor/slate/commit/6ec6ab5c7a8cf7771990c40eab8b1a99532c2b88) Thanks [@suyash-vyas](https://github.com/suyash-vyas)! - Fix `HistoryEditor.withMerging`, `HistoryEditor.withNewBatch` and `HistoryEditor.withoutMerging` leaving the history flags corrupted when `fn` throws, and a nested `withNewBatch` that applies no operation clearing the pending split of the enclosing `withNewBatch`.

## 0.115.0

### Patch Changes

- [#5866](https://github.com/ianstormtaylor/slate/pull/5866) [`7f5f9e1c`](https://github.com/ianstormtaylor/slate/commit/7f5f9e1c626e61ec476087212b22ee9ff86538e4) Thanks [@nabbydude](https://github.com/nabbydude)! - Fix certain undos undoing more than they should

- [#5862](https://github.com/ianstormtaylor/slate/pull/5862) [`98b115b7`](https://github.com/ianstormtaylor/slate/commit/98b115b7e1ce8a9bfec57f80bcb9a4e11152eca5) Thanks [@12joan](https://github.com/12joan)! - Increase minimum `slate` version to `0.114.3`

- [#5859](https://github.com/ianstormtaylor/slate/pull/5859) [`72532fd2`](https://github.com/ianstormtaylor/slate/commit/72532fd2d7be594251ea26fefb5c1ce8337b76ed) Thanks [@12joan](https://github.com/12joan)! - Optimize `isElement`, `isText`, `isNodeList` and `isEditor` by removing dependency on `is-plain-object` and by performing shallow checks by default. To perform a full check, including all descendants, pass the `{ deep: true }` option to `isElement`, `isNodeList` or `isEditor`.
