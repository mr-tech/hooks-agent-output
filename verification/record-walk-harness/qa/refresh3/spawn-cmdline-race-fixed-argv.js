'use strict';
// Does /proc/<pid>/cmdline read straight after child_process.spawn() returns ever show the parent's argv or nothing,
// rather than the child's? Fixed-argv variant (flag after '--') of refresh2/spawn-cmdline-race.js; mirrors the suite's fakeChrome at f591102: spawn(process.execPath, ['-e', ..., '--user-data-dir=X'], { argv0: 'chrome' }).
// Usage: node spawn-cmdline-race.js <iterations>. Prints counts by what argv[0] read as.
const fs = require('node:fs');
const { spawn } = require('node:child_process');
const n = Number(process.argv[2] || 2000);
const seen = {};
(async () => {
  for (let i = 0; i < n; i++) {
    const c = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)', '--', '--user-data-dir=/x'], { argv0: 'chrome', stdio: 'ignore' });
    let a0;
    try { a0 = fs.readFileSync(`/proc/${c.pid}/cmdline`, 'utf8').split('\0')[0]; } catch (e) { a0 = `read-error:${e.code}`; }
    const k = a0 === 'chrome' ? 'chrome' : a0 === '' ? 'EMPTY' : `other:${a0.slice(0, 40)}`;
    seen[k] = (seen[k] || 0) + 1;
    c.kill('SIGKILL');
    await new Promise((r) => c.once('exit', r));
  }
  console.log(JSON.stringify({ iterations: n, seen }));
})();
