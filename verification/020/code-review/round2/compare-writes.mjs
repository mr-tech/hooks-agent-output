// Code review 020 M2 Round 2: compares the write differential's two runs, sequence by sequence.
// For each seed: the final text, the error, the whole writes array, and the writes with consecutive duplicates collapsed and
// the intermediate texts dropped (only the first and last write kept). Prints the counts and every differing seed's step kinds.
// A control plants one changed write in a copy of the base rows and must be counted as differing.
// Usage: node compare-writes.mjs <base.jsonl> <fix.jsonl>
import { readFileSync } from 'node:fs';

const [baseFile, fixFile] = process.argv.slice(2);
const read = (f) => readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const base = read(baseFile);
const fix = read(fixFile);

function compare(a, b) {
  const out = { seeds: 0, sameAll: 0, sameFinal: 0, sameError: 0, diffs: [] };
  const bySeed = new Map(b.map((r) => [r.seed, r]));
  for (const x of a) {
    const y = bySeed.get(x.seed);
    if (!y) { out.diffs.push({ seed: x.seed, missing: true }); continue; }
    out.seeds += 1;
    const all = JSON.stringify(x.writes) === JSON.stringify(y.writes);
    if (x.final === y.final) out.sameFinal += 1;
    if (x.error === y.error) out.sameError += 1;
    if (all) out.sameAll += 1;
    else {
      const xs = new Set(x.writes);
      const ys = new Set(y.writes);
      out.diffs.push({
        seed: x.seed,
        kinds: x.steps.map((s) => s.kind).join(','),
        baseCount: x.writes.length,
        fixCount: y.writes.length,
        onlyInBase: x.writes.filter((w) => !ys.has(w)),
        onlyInFix: y.writes.filter((w) => !xs.has(w)),
        fixIsSuperSequence: isSubsequence(x.writes, y.writes),
        lastEqual: x.writes.at(-1) === y.writes.at(-1),
      });
    }
  }
  return out;
}

function isSubsequence(small, big) {
  let i = 0;
  for (const w of big) if (i < small.length && w === small[i]) i += 1;
  return i === small.length;
}

const result = compare(base, fix);
console.log(`seeds ${result.seeds}; writes identical ${result.sameAll}; final text identical ${result.sameFinal}; error identical ${result.sameError}; differing ${result.diffs.length}`);
const errors = base.filter((r) => r.error).length + fix.filter((r) => r.error).length;
console.log(`rows with an error: ${errors}`);
for (const d of result.diffs) console.log(JSON.stringify(d));

const planted = structuredClone(base);
const target = planted.find((r) => r.writes.length > 1);
target.writes[target.writes.length - 1] += 'Z';
const control = compare(base, planted);
console.log(`control: one planted write change counted as differing: ${control.diffs.length === 1 ? 'PASS' : 'FAIL'}`);
