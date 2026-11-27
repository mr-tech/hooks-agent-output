// Code review 020 M2, Round 1 sub-entry on QA's commit d6593c8: emojiEngineControls.json against QA's probe.json oracle side.
// Each frozen member must match one probe row by name and surface, with the same text. Its expected lines must be the text
// split on newlines. Each element must hold the probe oracle's per-line [start, end] (oracle, not editor), and its source must be
// the line's text sliced at that range. Reads the website tree at a commit by `git show`; writes nothing.
// Usage: node engine-controls-provenance.mjs <website repo> <sha> <agent-output repo>
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const [repo, sha, record] = process.argv.slice(2);
const frozen = JSON.parse(execFileSync('git', ['-C', repo, 'show',
  `${sha}:src/components/SlateEditor/__tests__/helpers/data/emojiEngineControls.json`], { encoding: 'utf8' }));
const probe = JSON.parse(readFileSync(`${record}/verification/020/qa/phase2/emoji-controls/probe.json`, 'utf8'));
const byKey = new Map(probe.map((row) => [`${row.name}\u0000${row.surface}`, row]));

function check(list) {
  const bad = [];
  const used = new Set();
  for (const member of list) {
    const key = `${member.name}\u0000${member.surface}`;
    const row = byKey.get(key);
    const lines = member.text.split('\n');
    const ok = row && !used.has(key) && row.text === member.text
      && member.expected.length === lines.length && row.oracle.length === lines.length
      && member.expected.every((line, i) => line.text === lines[i]
        && line.elements.length === row.oracle[i].length
        && line.elements.every(([start, end, source], j) => start === row.oracle[i][j][0] && end === row.oracle[i][j][1]
          && source === lines[i].slice(start, end)));
    if (ok) used.add(key); else bad.push(`${member.name} on ${member.surface}`);
  }
  return { bad, used: used.size };
}

const result = check(frozen);
const withElements = frozen.filter((m) => m.expected.some((l) => l.elements.length)).length;
const pass = result.bad.length === 0 && result.used === frozen.length && frozen.length === probe.length;
console.log(`${pass ? 'PASS' : 'FAIL'} frozen members equal the probe's oracle ranges — ${frozen.length} members, ${result.used} equal, `
  + `${probe.length} probe rows, ${withElements} holding an element${result.bad.length ? `; differing: ${result.bad.join(', ')}` : ''}`);

const planted = structuredClone(frozen);
const target = planted.find((m) => m.expected.some((l) => l.elements.length));
const line = target.expected.find((l) => l.elements.length);
line.elements[0][0] += 1;
const control = check(planted);
const fires = control.bad.length === 1;
console.log(`${fires ? 'PASS' : 'FAIL'} control: one element start shifted by +1 is detected (${target.name})`);
process.exit(pass && fires ? 0 : 1);
