// Code review 020 M2, round 1: checks that the frozen fixtures under
// src/components/SlateEditor/__tests__/helpers/ are the captured values the implementation document names.
// Reads the website tree at a commit by `git show`; writes nothing.
// Usage: node fixture-provenance.mjs <website repo> <sha> <agent-output repo>
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const [repo, sha, record] = process.argv.slice(2);
const show = (path) => execFileSync('git', ['-C', repo, 'show', `${sha}:${path}`], { encoding: 'utf8' });
const results = [];
const check = (name, ok, detail) => { results.push({ name, ok, detail }); };

const history = JSON.parse(show('src/components/SlateEditor/__tests__/helpers/data/historySelections.json'));
const base = readFileSync(`${record}/verification/020/analysis/prototype/an1.jsonl`, 'utf8')
  .split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((r) => r.form === 'base');
const sel = (s) => { const p = JSON.parse(s); return { anchor: p.a, focus: p.f }; };
const key = (r) => `${r.member}|${r.n ?? r.lines}|${r.fill}`;
const baseBy = new Map(base.map((r) => [key(r), r]));
let matched = 0;
const misses = [];
history.forEach((cell) => {
  const row = baseBy.get(key(cell));
  if (!row) { misses.push(`no base row for ${key(cell)}`); return; }
  const same = JSON.stringify(sel(row.undo.sel)) === JSON.stringify(cell.undo)
    && JSON.stringify(sel(row.redo.sel)) === JSON.stringify(cell.redo);
  if (same) matched += 1; else misses.push(`differs: ${key(cell)}`);
});
check('historySelections.json cells equal an1.jsonl base rows', misses.length === 0,
  `${history.length} cells, ${matched} equal, ${base.length} base rows; ${misses.slice(0, 5).join('; ')}`);

const helper = show('src/components/SlateEditor/__tests__/helpers/namedMembers.ts');
const b1 = JSON.parse(readFileSync(`${record}/verification/019/analysis/an9/b1-texts.json`, 'utf8'));
const b1Block = helper.slice(helper.indexOf('B1_TEXTS'), helper.indexOf('];', helper.indexOf('B1_TEXTS')));
const b1Texts = [...b1Block.matchAll(/\{ text: '((?:[^'\\]|\\.)*)', line: (\d+) \}/g)]
  .map((m) => ({ text: eval(`'${m[1]}'`), line: Number(m[2]) }));
const b1Same = b1Texts.length === b1.length
  && b1Texts.every((t, i) => t.text === b1[i].text && t.line === b1[i].line);
check('B1_TEXTS equal b1-texts.json (text and line, in order)', b1Same, `${b1Texts.length} helper, ${b1.length} source`);

const keys = JSON.parse(readFileSync(`${record}/verification/020/qa/phase1/paste-diff/freshfail-keys-48eb60a.json`, 'utf8'));
const indices = new Set(keys.map((k) => k.split('|')[0]));
const pasteBlock = helper.slice(helper.indexOf('QUOTE_LED_PASTES'), helper.indexOf('];', helper.indexOf('QUOTE_LED_PASTES')));
const pastes = [...pasteBlock.matchAll(/^ {2}'((?:[^'\\]|\\.)*)',$/gm)].map((m) => eval(`'${m[1]}'`));
check('QUOTE_LED_PASTES count equals the distinct paste indices the keys name', pastes.length === indices.size,
  `${pastes.length} helper texts, ${keys.length} keys, ${indices.size} distinct indices; text identity against the probe's ALL list not checked`);
check('every QUOTE_LED_PASTES text starts with "> " or " > "', pastes.every((p) => /^ ?> /.test(p)), `${pastes.length} texts`);

const control = JSON.parse(JSON.stringify(history));
control[3].undo.anchor.offset += 1;
const controlMiss = control.some((cell) => {
  const row = baseBy.get(key(cell));
  return !row || JSON.stringify(sel(row.undo.sel)) !== JSON.stringify(cell.undo);
});
check('control: one shifted offset is detected', controlMiss, 'cell 3 undo anchor offset +1');

results.forEach((r) => console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name} — ${r.detail}`));
process.exitCode = results.every((r) => r.ok) ? 0 : 1;
