'use strict';
// Usage: node probe-orphan.js <tool.js>   SIGTERM the tool while a slow fake `pnpm install` runs; reports whether pnpm outlives the tool.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn } = require('node:child_process');
const TOOL = path.resolve(process.argv[2]);
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pgtd-crorph-'));
const genv = { ...process.env, GIT_AUTHOR_NAME: 'f', GIT_AUTHOR_EMAIL: 'f@e.invalid', GIT_COMMITTER_NAME: 'f', GIT_COMMITTER_EMAIL: 'f@e.invalid' };
const website = path.join(root, 'website');
fs.mkdirSync(website);
execFileSync('git', ['-C', website, 'init', '-q']);
fs.writeFileSync(path.join(website, 'a.txt'), 'a');
execFileSync('git', ['-C', website, 'add', '-A']);
execFileSync('git', ['-C', website, 'commit', '-qm', 'w'], { env: genv });
const sha = execFileSync('git', ['-C', website, 'rev-parse', 'HEAD']).toString().trim();
const marker = path.join(root, 'pnpm-alive');
const pnpm = path.join(root, 'pnpm');
fs.writeFileSync(pnpm, `#!/usr/bin/env node\nrequire('node:fs').writeFileSync(${JSON.stringify(marker)}, String(process.pid));\nsetTimeout(() => {}, 4000);\n`);
fs.chmodSync(pnpm, 0o755);
fs.writeFileSync(path.join(root, 'c.pg.test.ts'), 'x');
const child = spawn(process.execPath, [TOOL, '--sha', sha, '--test', path.join(root, 'c.pg.test.ts'), '--out', path.join(root, 'out'),
  '--website', website, '--pnpm', pnpm, '--docker', '/bin/false', '--work', root], { stdio: 'ignore' });
const exited = new Promise((res) => child.on('exit', (code) => res(code)));
(async () => {
  const dl = Date.now() + 15000;
  while (!fs.existsSync(marker) && Date.now() < dl) await new Promise((res) => setTimeout(res, 20));
  const pnpmPid = Number(fs.readFileSync(marker, 'utf8'));
  child.kill('SIGTERM');
  const code = await exited;
  let alive;
  try { process.kill(pnpmPid, 0); alive = true; } catch { alive = false; }
  console.log(JSON.stringify({ toolExit: code, pnpmAliveAfterToolExit: alive }));
  if (alive) process.kill(pnpmPid, 'SIGKILL');
  fs.rmSync(root, { recursive: true, force: true });
})();
