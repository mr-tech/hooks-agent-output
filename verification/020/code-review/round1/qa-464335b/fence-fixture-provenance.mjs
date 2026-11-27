// Code review 020 M2, Round 1 sub-entry on QA's commit 464335b: historySelectionsFences.json against the AN-9a capture.
// Every fixture cell must equal one "editor":"base" row of an9a-forms-rebuild-clean-sel.jsonl, by (member, n), on its edit, undo
// and redo selections; every base row must be used once. Reads the website tree at a commit by `git show`; writes nothing.
// Usage: node fence-fixture-provenance.mjs <website repo> <sha> <agent-output repo>
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const [repo, sha, record] = process.argv.slice(2);
const cells = JSON.parse(execFileSync('git', ['-C', repo, 'show',
  `${sha}:src/components/SlateEditor/__tests__/helpers/data/historySelectionsFences.json`], { encoding: 'utf8' }));
const rows = readFileSync(`${record}/verification/020/analysis/an9/an9a-forms-rebuild-clean-sel.jsonl`, 'utf8')
  .split('\n').filter(Boolean).map((line) => JSON.parse(line)).filter((row) => row.editor === 'base');

const sel = (s) => { const v = JSON.parse(s); return { anchor: v.a, focus: v.f }; };
const key = (member, n) => `${member}\u0000${n}`;
const base = new Map(rows.map((row) => [key(row.member, row.n), {
  edit: sel(row.selAfterEdit), undo: sel(row.selAfterUndo), redo: sel(row.selAfterRedo),
}]));

function compare(list) {
  let equal = 0;
  const used = new Set();
  const bad = [];
  for (const cell of list) {
    const k = key(cell.member, cell.lines);
    const want = base.get(k);
    const same = want && ['edit', 'undo', 'redo'].every((f) => JSON.stringify(cell[f]) === JSON.stringify(want[f]));
    if (same && !used.has(k)) { equal += 1; used.add(k); } else bad.push(`${cell.member} @${cell.lines}`);
  }
  return { equal, bad, unused: base.size - used.size };
}

const result = compare(cells);
const pass = result.equal === cells.length && result.unused === 0 && cells.length > 0;
console.log(`${pass ? 'PASS' : 'FAIL'} fixture cells equal the capture's base rows — ${cells.length} cells, ${result.equal} equal, `
  + `${base.size} base rows, ${result.unused} unused${result.bad.length ? `; differing: ${result.bad.join(', ')}` : ''}`);

const planted = structuredClone(cells);
planted[3].undo.anchor.offset += 1;
const control = compare(planted);
const fires = control.equal === cells.length - 1;
console.log(`${fires ? 'PASS' : 'FAIL'} control: one shifted offset is detected — cell 3 undo anchor offset +1, ${control.bad.length} differing`);
process.exit(pass && fires ? 0 : 1);
