// usage: node pass-set-compare.js <before.json> <after.json>
// Compares two vitest JSON reports file by file (by repository-relative path): case count, and the full titles of passing
// cases. Prints, per file whose set moved, the titles only before and only after; then the file lists' membership difference.
const fs = require('fs');

const [beforePath, afterPath] = process.argv.slice(2);
const rel = (name) => name.replace(/^.*?\/website\//, '');
const read = (path) => {
  const report = JSON.parse(fs.readFileSync(path, 'utf8'));
  const files = new Map();
  for (const file of report.testResults) {
    files.set(rel(file.name), {
      count: file.assertionResults.length,
      passed: new Set(file.assertionResults.filter((a) => a.status === 'passed').map((a) => a.fullName)),
    });
  }
  return { report, files };
};

const before = read(beforePath);
const after = read(afterPath);
console.log(`before: ${before.files.size} files, ${before.report.numPassedTests}/${before.report.numTotalTests}`);
console.log(`after: ${after.files.size} files, ${after.report.numPassedTests}/${after.report.numTotalTests}`);
let equal = 0;
for (const [path, b] of before.files) {
  const a = after.files.get(path);
  if (!a) continue;
  const gone = [...b.passed].filter((t) => !a.passed.has(t));
  const added = [...a.passed].filter((t) => !b.passed.has(t));
  if (!gone.length && !added.length && a.count === b.count) { equal += 1; continue; }
  console.log(`\nMOVED ${path}: count ${b.count} -> ${a.count}`);
  gone.forEach((t) => console.log(`  - ${t}`));
  added.forEach((t) => console.log(`  + ${t}`));
}
console.log(`\nfiles with an identical count and pass set: ${equal}`);
console.log(`only before: ${[...before.files.keys()].filter((p) => !after.files.has(p)).join(', ') || 'none'}`);
console.log(`only after: ${[...after.files.keys()].filter((p) => !before.files.has(p)).join(', ') || 'none'}`);
