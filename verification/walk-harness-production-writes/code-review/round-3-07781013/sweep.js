'use strict';
// Plants entries in a scratch temp root, runs one walk with internal.tmpDir pointing there, reports what the start-of-run sweep left.
// Usage: node sweep.js <export tools dir> <temp root> <live pid> <out json> [--no-walk-browser]
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [tools, root, livePid, outFile] = process.argv.slice(2);
const harness = require(path.join(tools, 'walk-harness', 'walk-harness.js'));

function deadPid() {
  const r = spawnSync(process.execPath, ['-e', 'process.stdout.write(String(process.pid))'], { encoding: 'utf8' });
  return Number(r.stdout);
}

const dead = deadPid();
const target = path.join(root, 'link-target');
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, 'keep.txt'), 'must survive');
const plant = {
  deadDir: `walk-harness-netlog-${dead}-aaaaaa`,
  liveDir: `walk-harness-netlog-${livePid}-bbbbbb`,
  pidOneDir: 'walk-harness-netlog-1-cccccc',
  deadSymlink: `walk-harness-netlog-${dead}-symlnk`,
  deadFile: `walk-harness-netlog-${dead}-file00`,
  deadLocked: `walk-harness-netlog-${dead}-locked`,
  hugePid: 'walk-harness-netlog-99999999999999999999-dddddd',
  zeroPid: 'walk-harness-netlog-0-eeeeee',
  oldFormat: 'walk-harness-netlog-Ab12Cd',
  unrelated: 'other-thing-123-x',
};
for (const [k, name] of Object.entries(plant)) {
  const full = path.join(root, name);
  if (k === 'deadSymlink') fs.symlinkSync(target, full);
  else if (k === 'deadFile') fs.writeFileSync(full, 'x');
  else {
    fs.mkdirSync(full);
    fs.writeFileSync(path.join(full, 'netlog.json'), '{}');
    if (k === 'deadLocked') {
      fs.mkdirSync(path.join(full, 'sub'));
      fs.writeFileSync(path.join(full, 'sub', 'f'), 'x');
      fs.chmodSync(path.join(full, 'sub'), 0o500);
    }
  }
}

const srv = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': req.url.startsWith('/api/auth') ? 'application/json' : 'text/html' });
  res.end(req.url.startsWith('/api/auth') ? '{}' : '<p>x</p>');
});
srv.listen(0, '127.0.0.1', async () => {
  const step = path.join(root, '..', 'sweep-step.js');
  fs.writeFileSync(step, "module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [ { id: 'open', run: async (c) => { await c.page.goto(c.base + '/'); return { pass: true }; } } ] };");
  const out = path.join(root, '..', `sweep-out-${Date.now()}`);
  let result;
  try {
    result = await harness.runWalk({ steps: step, base: `http://127.0.0.1:${srv.address().port}`, mode: 'signed-out', out, params: {}, headed: false, stepTimeout: 30 }, { tmpDir: root });
  } catch (e) {
    result = { error: e.message };
  }
  const left = {};
  for (const [k, name] of Object.entries(plant)) {
    let state;
    try {
      const st = fs.lstatSync(path.join(root, name));
      state = st.isSymbolicLink() ? 'symlink present' : st.isDirectory() ? 'dir present' : 'file present';
    } catch {
      state = 'removed';
    }
    left[k] = state;
  }
  const report = {
    dead,
    livePid: Number(livePid),
    status: result.status || result.error,
    stopReason: result.stopReason && result.stopReason.kind,
    left,
    linkTargetIntact: fs.existsSync(path.join(target, 'keep.txt')),
    ownLogsLeft: fs.readdirSync(root).filter((n) => n.startsWith(`walk-harness-netlog-${process.pid}-`)),
  };
  try { fs.chmodSync(path.join(root, plant.deadLocked, 'sub'), 0o700); } catch {}
  fs.writeFileSync(outFile, `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report)}\n`);
  srv.close();
});
