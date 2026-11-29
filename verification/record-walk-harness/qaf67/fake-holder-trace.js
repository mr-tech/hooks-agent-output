'use strict';
// Trace a fake holder's /proc cmdline over 2 s, and its exit. Usage: node fake-holder-trace.js old|fixed
// old: the suite's fakeChrome args before f591102 (the flag straight after -e's script); fixed: the flag after '--'.
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const args = process.argv[2] === 'fixed' ? ['-e', 'setTimeout(() => {}, 60000)', '--', '--user-data-dir=/x'] : ['-e', 'setTimeout(() => {}, 60000)', '--user-data-dir=/x'];
const c = spawn(process.execPath, args, { argv0: 'chrome', stdio: ['ignore', 'ignore', 'pipe'] });
let err = '';
c.stderr.on('data', (d) => { err += d; });
const t0 = Date.now();
c.on('exit', (code, sig) => console.log(`exit event at ${Date.now() - t0} ms: code ${code}, signal ${sig}, stderr ${JSON.stringify(err.trim().slice(0, 120))}`));
let last = null;
(async () => {
  while (Date.now() - t0 < 2000) {
    let a;
    try { a = fs.readFileSync(`/proc/${c.pid}/cmdline`, 'utf8'); } catch (e) { a = `ERR:${e.code}`; }
    const k = JSON.stringify(a).slice(0, 90);
    if (k !== last) { console.log(`${Date.now() - t0} ms ${k}`); last = k; }
    await new Promise((r) => setImmediate(r));
  }
  c.kill();
})();
