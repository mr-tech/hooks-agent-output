'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

const [tool, report] = process.argv.slice(2);
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pgtd-timeout-'));
const env = { ...process.env, GIT_AUTHOR_NAME: 'p', GIT_AUTHOR_EMAIL: 'p@example.invalid', GIT_COMMITTER_NAME: 'p', GIT_COMMITTER_EMAIL: 'p@example.invalid' };
const website = path.join(root, 'website');
fs.mkdirSync(website);
execFileSync('git', ['-C', website, 'init', '-q'], { env });
fs.writeFileSync(path.join(website, 'package.json'), '{}');
execFileSync('git', ['-C', website, 'add', '-A'], { env });
execFileSync('git', ['-C', website, 'commit', '-q', '-m', 'w'], { env });
const sha = execFileSync('git', ['-C', website, 'rev-parse', 'HEAD']).toString().trim();

const exe = (file, body) => { fs.writeFileSync(file, `#!/usr/bin/env node\n${body}\n`); fs.chmodSync(file, 0o755); };
const id = 'ab'.repeat(32);
exe(path.join(root, 'docker'), `
const fs = require('node:fs');
const a = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(path.join(root, 'docker.log'))}, JSON.stringify(a) + '\\n');
if (a[0] === 'run') { fs.writeFileSync(a[a.indexOf('--cidfile') + 1], '${id}'); console.log('${id}'); }
if (a[0] === 'port') console.log('127.0.0.1:55432');
if (a[0] === 'exec' && a[1] === '-i') fs.readFileSync(0);
if (a[0] === 'exec' && a.includes('-tAc')) console.log('900000000000001|f');
if (a[0] === 'inspect') process.exit(1);
`);
exe(path.join(root, 'vitest.js'), `
require('node:fs').writeFileSync(${JSON.stringify(path.join(root, 'vitest.pid'))}, String(process.pid));
setInterval(() => {}, 1000);
`);
exe(path.join(root, 'pnpm'), `
const fs = require('node:fs');
fs.mkdirSync('node_modules/.bin', { recursive: true });
fs.copyFileSync(${JSON.stringify(path.join(root, 'vitest.js'))}, 'node_modules/.bin/vitest');
fs.chmodSync('node_modules/.bin/vitest', 0o755);
`);
fs.writeFileSync(path.join(root, 'schema.sql'), 'select 1;\n');
fs.writeFileSync(path.join(root, 'probe.pg.test.ts'), 'probe');

const started = Date.now();
const r = spawnSync(process.execPath, [tool, '--sha', sha, '--test', path.join(root, 'probe.pg.test.ts'),
  '--out', path.join(root, 'out'), '--schema-sql', path.join(root, 'schema.sql'), '--timeout', '2',
  '--website', website, '--docker', path.join(root, 'docker'), '--pnpm', path.join(root, 'pnpm'), '--work', root],
{ encoding: 'utf8', timeout: 60000 });
const elapsedMs = Date.now() - started;
const vitestPid = Number(fs.readFileSync(path.join(root, 'vitest.pid'), 'utf8'));
let vitestAlive = true;
try { process.kill(vitestPid, 0); } catch { vitestAlive = false; }
if (vitestAlive) process.kill(vitestPid, 'SIGKILL');
const removals = fs.readFileSync(path.join(root, 'docker.log'), 'utf8').split('\n').filter(Boolean)
  .map((l) => JSON.parse(l)).filter((a) => a[0] === 'rm');
const result = { exit: r.status, signal: r.signal, elapsedMs, vitestAlive, removals, stderr: r.stderr };
fs.writeFileSync(report, `${JSON.stringify(result, null, 2)}\n`);
fs.rmSync(root, { recursive: true, force: true });
process.exit(r.status === 124 && !vitestAlive && removals.length === 1 && removals[0][2] === id ? 0 : 1);
