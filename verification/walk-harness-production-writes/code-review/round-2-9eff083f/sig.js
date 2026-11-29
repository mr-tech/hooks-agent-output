'use strict';
// Runs one walk whose step waits, so the caller can signal it mid-run. Usage: node sig.js <export tools dir> <out dir>
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const harness = require(path.join(process.argv[2], 'walk-harness', 'walk-harness.js'));
const srv = http.createServer((req, res) => { res.writeHead(200, { 'content-type': req.url.startsWith('/api/auth') ? 'application/json' : 'text/html' }); res.end(req.url.startsWith('/api/auth') ? '{}' : '<p>x</p>'); });
srv.listen(0, '127.0.0.1', async () => {
  const step = path.join(process.argv[3], 'step.js');
  fs.writeFileSync(step, "module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [ { id: 'wait', run: async (c) => { await c.page.goto(c.base + '/'); process.stdout.write('READY\\n'); await new Promise((r) => setTimeout(r, 30000)); return { pass: true }; } } ] };");
  await harness.runWalk({ steps: step, base: `http://127.0.0.1:${srv.address().port}`, mode: 'signed-out', out: path.join(process.argv[3], 'out'), params: {}, headed: false, stepTimeout: 60 }, {});
  srv.close();
});
