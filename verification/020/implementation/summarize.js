#!/usr/bin/env node
// usage: node summarize.js <report.json> [<exit-file>]
// Prints the vitest JSON report's counters, the exit code, and each failing case's file, title and first message lines.
const fs = require('fs');
const path = require('path');

const [report, exitFile] = process.argv.slice(2);
const r = JSON.parse(fs.readFileSync(report, 'utf8'));
const exit = exitFile && fs.existsSync(exitFile) ? fs.readFileSync(exitFile, 'utf8').trim() : 'unknown';
console.log(`exit=${exit} files=${r.testResults.length} total=${r.numTotalTests} passed=${r.numPassedTests} failed=${r.numFailedTests} pending=${r.numPendingTests} todo=${r.numTodoTests}`);
for (const file of r.testResults) {
  const rel = path.relative(process.cwd(), file.name);
  if (file.status === 'failed' && !file.assertionResults.some((a) => a.status === 'failed')) {
    console.log(`FILE ${rel}: ${String(file.message).split('\n').slice(0, 6).join(' | ')}`);
  }
  for (const a of file.assertionResults) {
    if (a.status !== 'failed') continue;
    const msg = (a.failureMessages || []).join('\n').split('\n').filter((l) => l && !/^\s*at /.test(l)).slice(0, 6).join(' | ');
    console.log(`FAIL ${rel} :: ${a.fullName} :: ${msg.slice(0, 700)}`);
  }
}
