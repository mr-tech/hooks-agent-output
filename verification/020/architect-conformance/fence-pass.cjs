// Probe: one code-state pass that sets an attribute on every line below a fence opened on line 0,
// as the plan's passes model would after a fence keystroke. Slate 0.123.0 + slate-history 0.113.1, read-only from website node_modules.
const NM = '/usr/local/bin/hooks/website/node_modules/';
const { createEditor, Editor, Transforms } = require(NM + 'slate');
const { withHistory } = require(NM + 'slate-history');
function run(label, lines) {
  const editor = withHistory(createEditor());
  editor.children = lines.map((t) => ({ type: 'line', children: [{ text: t }] }));
  editor.onChange = () => {};
  const t0 = performance.now();
  let ops = 0;
  const origApply = editor.apply; editor.apply = (op) => { ops += 1; origApply(op); };
  Editor.withoutNormalizing(editor, () => {
    Transforms.insertText(editor, '```', { at: { path: [0, 0], offset: 0 } });
    for (let i = 1; i < editor.children.length; i += 1) Transforms.setNodes(editor, { codeBlockState: { inside: true } }, { at: [i] });
  });
  const ms = performance.now() - t0;
  const batch = editor.history.undos.at(-1);
  console.log(`${label}: lines=${lines.length} ops=${ops} ms=${ms.toFixed(1)} undoBatchOps=${batch.operations.length}`);
}
for (let r = 0; r < 3; r += 1) {
  run('empty x4097', Array(4097).fill(''));
  run('a x2048', Array(2048).fill('a'));
  run('a x200', Array(200).fill('a'));
}
