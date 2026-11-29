'use strict';
// Usage: node probe-real-signal.js <tool.js>   Real docker: SIGTERM the tool while its `docker run` is in flight;
// reports whether a labelled container named for the run exists afterwards, then removes it by id.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn } = require('node:child_process');
const TOOL = path.resolve(process.argv[2]);
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pgtd-crreal-'));
const fake = path.join(root, 'fake');
fs.mkdirSync(fake);
const genv = { ...process.env, GIT_AUTHOR_NAME: 'f', GIT_AUTHOR_EMAIL: 'f@e.invalid', GIT_COMMITTER_NAME: 'f', GIT_COMMITTER_EMAIL: 'f@e.invalid' };
const git = (repo, ...a) => execFileSync('git', ['-C', repo, ...a], { env: genv }).toString().trim();
const exe = (f, body) => { fs.writeFileSync(f, `#!/usr/bin/env node\n'use strict';\n${body}\n`); fs.chmodSync(f, 0o755); };
const website = path.join(root, 'website');
fs.mkdirSync(website);
git(website, 'init', '-q');
fs.writeFileSync(path.join(website, 'a.txt'), 'a');
git(website, 'add', '-A'); git(website, 'commit', '-qm', 'w');
const sha = git(website, 'rev-parse', 'HEAD');
exe(path.join(fake, 'pnpm'), '');
const sql = path.join(root, 's.sql');
fs.writeFileSync(sql, 'select 1;\n');
const caseFile = path.join(root, 'case.pg.test.ts');
fs.writeFileSync(caseFile, 'x');
const delayMs = Number(process.argv[3] || 0);
const child = spawn(process.execPath, [TOOL, '--sha', sha, '--test', caseFile, '--out', path.join(root, 'out'), '--website', website,
  '--schema-sql', sql, '--pnpm', path.join(fake, 'pnpm'), '--work', root], { stdio: ['ignore', 'ignore', 'pipe'] });
let err = '';
child.stderr.on('data', (d) => { err += d; });
const exited = new Promise((res) => child.on('exit', (code) => res(code)));
const inFlight = () => {
  for (const p of fs.readdirSync('/proc').filter((d) => /^\d+$/.test(d))) {
    try {
      const stat = fs.readFileSync(`/proc/${p}/stat`, 'utf8');
      const ppid = Number(stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1]);
      if (ppid !== child.pid) continue;
      const cmd = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').split('\0');
      if (cmd.includes('run') && cmd.includes('--cidfile')) return true;
    } catch { /* process gone */ }
  }
  return false;
};
(async () => {
  const dl = Date.now() + 20000;
  while (!inFlight() && Date.now() < dl) await new Promise((res) => setImmediate(res));
  const sawRun = inFlight();
  if (delayMs) await new Promise((res) => setTimeout(res, delayMs));
  child.kill('SIGTERM');
  const code = await exited;
  await new Promise((res) => setTimeout(res, 6000));
  const name = `pgtd-${sha.slice(0, 7)}-${child.pid}`;
  const ids = execFileSync('docker', ['ps', '-aq', '--no-trunc', '--filter', 'label=hooks.pg-test-driver=1', '--filter', `name=^${name}$`]).toString().trim().split('\n').filter(Boolean);
  const left = ids.map((id) => ({ id, state: execFileSync('docker', ['inspect', '-f', '{{.State.Status}}', id]).toString().trim() }));
  for (const { id } of left) execFileSync('docker', ['rm', '-fv', id]);
  const after = execFileSync('docker', ['ps', '-aq', '--filter', `name=^${name}$`]).toString().trim();
  console.log(JSON.stringify({ delayMs, sawRunInFlight: sawRun, toolExit: code, stderr: err.trim(), leftAfterToolExit: left, removedByProbe: after === '' }, null, 2));
  fs.rmSync(root, { recursive: true, force: true });
})();
