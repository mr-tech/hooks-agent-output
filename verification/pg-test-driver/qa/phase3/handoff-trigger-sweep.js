// QA Phase 3 (pg-test-driver): open handoff/ records whose whole Review-Trigger value (folded lines included) matches a pattern.
// Usage: node handoff-trigger-sweep.js <record-root> <regex>. Prints the open-count, then path + trigger per match.
const fs = require('fs'), path = require('path');
const [root, pat] = process.argv.slice(2); const re = new RegExp(pat, 'i');
const files = fs.readdirSync(path.join(root, 'handoff')).filter(f => f.endsWith('.md')).map(f => path.join(root, 'handoff', f));
let open = 0; const hits = [];
for (const f of files) {
  const m = fs.readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---/); if (!m) continue;
  const fm = {}; let k = null;
  for (const line of m[1].split('\n')) { const kv = line.match(/^([A-Za-z-]+):\s?(.*)$/); if (kv) { k = kv[1]; fm[k] = kv[2]; } else if (k) fm[k] += ' ' + line.trim(); }
  if (!/^open\b/i.test(fm.Status || '')) continue; open++;
  if (re.test(fm['Review-Trigger'] || '')) hits.push(`${path.relative(root, f)} :: ${fm['Review-Trigger']}`);
}
console.log(`handoff files ${files.length}; open ${open}; matching /${pat}/i: ${hits.length}`); hits.forEach(h => console.log(h));
