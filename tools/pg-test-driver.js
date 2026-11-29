'use strict';

const REVIEW = 'pending review at the Handoff-At of implementation/pg-test-driver-implementation.md';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');

const USAGE = `Usage: node tools/pg-test-driver.js --sha <website-commit> --test <file>[:<dest>] [--test ...] --out <dir>
  [--schema-sql <file>] [--env NAME=value ...] [--timeout <seconds>] [--work <dir>]
  [--website <repo>] [--project-utils <repo>] [--docker <path>] [--pnpm <path>]

Stages a throwaway postgres:16 for one website commit and runs the caller's test files against it under
vitest. The caller keeps its test file and its oracle; this tool does the staging only:

  1. Exports the commit with \`git archive\` into a fresh folder under --work (default the system temp
     folder) and installs it there with \`pnpm install --frozen-lockfile --offline --ignore-scripts\`. The
     website's own tree is never written; its untracked files (.env.local among them) never reach the export.
  2. Copies each --test file into the export, at <dest> relative to the export's root (default
     src/server/__tests__/<basename>). Before anything is staged, a --test file or --schema-sql file that
     does not exist, a <dest> that is absolute or leaves the export, and an --env naming DATABASE_URL,
     NODE_ENV or SKIP_ENV_VALIDATION (the tool sets those) are refused (exit 2); a <dest> the commit already
     tracks is refused once the export exists (exit 2).
  3. Starts postgres:16 with \`docker run -d\`, named pgtd-<sha7>-<pid>, labelled
     hooks.pg-test-driver=1, published on 127.0.0.1 at a port the docker daemon picks, its id written to a
     --cidfile. The container is removed by that id (\`docker rm -fv <id>\`, anonymous volumes with it) on
     every exit path: success, any failure, the --timeout, and SIGINT, SIGTERM or SIGHUP to this process.
     Every child runs in its own process group. At a signal, each child but a \`docker run\` in flight is
     killed; the tool then waits up to 60 s for every child to exit, so a \`docker run\` in flight finishes
     writing its cidfile before the id is read. A \`docker run\` that was started but left no id is reported
     on stderr and in run.json.
  4. Loads the schema: without --schema-sql, the prisma/schema.prisma of the project-utils commit that the
     export's pnpm-lock.yaml resolves it to (the one "resolution: {commit: <40 hex>" under its project-utils@
     package keys; none, or more than one distinct commit, stops the run, exit 3), read from --project-utils
     with \`git show\`, turned into SQL by the
     export's own \`prisma migrate diff --from-empty --to-schema-datamodel <file> --script\`; with
     --schema-sql, that file as given. Then runs
     ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001, and reads the sequence back: a read
     that is not exactly "900000000000001|f" stops the run before vitest.
  5. Builds DATABASE_URL from \`docker port <id> 5432/tcp\`, and refuses (exit 2), on the environment
     vitest is about to receive, any DATABASE_URL host that is not loopback (127.0.0.1, ::1, localhost).
  6. Runs \`vitest run --project node --maxWorkers=<nproc - 4, at least 1> --reporter=default
     --reporter=json --outputFile.json=<out>/vitest.json <dests>\` in the export, in its own process
     group, with stdin from /dev/null and output to <out>/vitest.log. Its environment is built, not
     inherited: PATH, HOME, LANG, TERM and TZ from this process, then NODE_ENV=test,
     SKIP_ENV_VALIDATION=1, DATABASE_URL, then each --env. No other variable of the caller's reaches it.
  7. Exits with vitest's exit code.

Exit codes: vitest's own; 2 for a usage error or a refusal; 3 when a staging step fails (the step is named
on stderr and in <out>/run.json) or an unexpected error stops it (its message on stderr); 124 when --timeout (default 240 s) kills vitest's process group;
128 + n on signal n.

Files under --out: install.log, schema.prisma (when derived), schema.sql, schema-apply.log, vitest.log,
vitest.json, container-rm.log, and run.json (container name and id, port, each step's result, exit code).

Limits:
  - It runs the node vitest project only, with the export's own vitest.config.ts. A runner that needs its
    own vitest config, a unix-socket database or \`unshare -rn\` is not served.
  - The test files' own mocks decide what the code under test reaches. The tool only withholds the caller's
    environment; it does not stub env.mjs, Pusher, S3 or redis, and website code that reads those with
    the real values it is handed by --env can reach them.
  - --offline installs only what this box's pnpm store holds for the commit's lockfile; a miss fails the
    install step (exit 3).
  - The schema step needs prisma's schema engine already cached on this box (--ignore-scripts downloads
    nothing).
  - One database per run, created fresh; nothing is reset between the caller's test files.
  - The tool caps vitest by --timeout only. Memory and task caps are the caller's: run it under
    \`systemd-run --user --scope -p RuntimeMaxSec=... -p MemoryMax=... -p TasksMax=...\`.
  - A SIGKILL to this process cannot be caught. The child in flight (vitest, pnpm install, prisma or
    docker run) then keeps running in its own process group, no longer bounded by --timeout, and stays in
    the systemd-run scope above when there is one; the container stays too, findable by the label
    hooks.pg-test-driver=1 and its name. Both are the caller's: the child's process group to kill, the
    container to remove by id.

Review state: ${REVIEW}`;

const DEFAULTS = {
  website: '/usr/local/bin/hooks/website',
  projectUtils: '/usr/local/bin/hooks/project-utils',
  docker: 'docker',
  pnpm: 'pnpm',
  timeout: 240,
  work: os.tmpdir(),
};
const SEQUENCE_SQL = 'ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001;';
const SEQUENCE_READ = 'select last_value, is_called from "Messages_id_seq"';
const SEQUENCE_EXPECTED = '900000000000001|f';
const LOOPBACK = new Set(['127.0.0.1', '::1', '[::1]', 'localhost']);
const PASSED_ENV = ['PATH', 'HOME', 'LANG', 'TERM', 'TZ'];
const SIGNALS = { SIGHUP: 1, SIGINT: 2, SIGTERM: 15 };
const TOOL_ENV = new Set(['DATABASE_URL', 'NODE_ENV', 'SKIP_ENV_VALIDATION']);
const CHILD_GRACE_MS = 60000;

class Stop extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

function parseArgs(argv) {
  const opts = { ...DEFAULTS, tests: [], env: [] };
  const value = (i) => {
    if (i + 1 >= argv.length) throw new Stop(2, `${argv[i]} needs a value`);
    return argv[i + 1];
  };
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i];
    if (flag === '--help' || flag === '-h') throw new Stop(0, USAGE);
    const v = value(i);
    if (flag === '--sha') opts.sha = v;
    else if (flag === '--test') opts.tests.push(testSpec(v));
    else if (flag === '--out') opts.out = path.resolve(v);
    else if (flag === '--schema-sql') opts.schemaSql = path.resolve(v);
    else if (flag === '--env') opts.env.push(v);
    else if (flag === '--timeout') opts.timeout = Number(v);
    else if (flag === '--work') opts.work = path.resolve(v);
    else if (flag === '--website') opts.website = v;
    else if (flag === '--project-utils') opts.projectUtils = v;
    else if (flag === '--docker') opts.docker = v;
    else if (flag === '--pnpm') opts.pnpm = v.includes('/') ? path.resolve(v) : v;
    else throw new Stop(2, `unknown option ${flag}`);
  }
  if (!opts.sha || !opts.out || opts.tests.length === 0) throw new Stop(2, '--sha, --out and at least one --test are required');
  if (!Number.isFinite(opts.timeout) || opts.timeout <= 0) throw new Stop(2, '--timeout must be a positive number of seconds');
  for (const e of opts.env) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*=/.test(e)) throw new Stop(2, `--env ${e} is not NAME=value`);
    const name = e.slice(0, e.indexOf('='));
    if (TOOL_ENV.has(name)) throw new Stop(2, `--env ${name} is set by the tool and cannot be given`);
  }
  if (opts.schemaSql && !fs.existsSync(opts.schemaSql)) throw new Stop(2, `--schema-sql ${opts.schemaSql} does not exist`);
  return opts;
}

function testSpec(spec) {
  const at = spec.indexOf(':');
  const src = path.resolve(at < 0 ? spec : spec.slice(0, at));
  const dest = path.normalize(at < 0 ? path.join('src', 'server', '__tests__', path.basename(src)) : spec.slice(at + 1));
  if (path.isAbsolute(dest) || dest === '..' || dest.startsWith(`..${path.sep}`)) throw new Stop(2, `test destination ${dest} is outside the export`);
  if (!fs.existsSync(src)) throw new Stop(2, `test file ${src} does not exist`);
  return { src, dest };
}

function assertLoopback(url) {
  const host = new URL(url).hostname;
  if (!LOOPBACK.has(host)) throw new Stop(2, `refusing DATABASE_URL host ${host}: not loopback`);
}

function pinnedProjectUtils(lockfile) {
  const commits = new Set();
  for (const m of lockfile.matchAll(/^ {2}project-utils@[^\n]*:\n {4}resolution: \{commit: ([0-9a-f]{40}),/gm)) commits.add(m[1]);
  if (commits.size !== 1) throw new Stop(3, `pnpm-lock.yaml resolves project-utils to ${commits.size} commits, not one`);
  return [...commits][0];
}

function workerCap() {
  return Math.max(1, os.availableParallelism() - 4);
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    process.stderr.write(`${e.message}\n`);
    if (e.code === 2) process.stderr.write(`\n${USAGE}\n`);
    process.exit(e.code);
  }

  fs.mkdirSync(opts.out, { recursive: true });
  const out = (name) => path.join(opts.out, name);
  const record = { sha: opts.sha, steps: [] };
  const state = { children: new Map(), containerId: null, cidfile: null, dockerRunStarted: false, work: null, finishing: false };

  const run = (cmd, args, { cwd, env, stdin, stdout, stderr, timeoutMs, tag } = {}) => new Promise((resolve) => {
    const fds = [];
    const open = (f) => { const fd = fs.openSync(f, 'a'); fds.push(fd); return fd; };
    const stdio = [stdin === undefined ? 'ignore' : 'pipe', stdout ? open(stdout) : 'pipe', stderr ? open(stderr) : 'pipe'];
    const child = spawn(cmd, args, { cwd, env: env || process.env, stdio, detached: true });
    let closed;
    state.children.set(child, { tag, closed: new Promise((r) => { closed = r; }) });
    let text = '';
    let errText = '';
    if (child.stdout) child.stdout.on('data', (d) => { text += d; });
    if (child.stderr) child.stderr.on('data', (d) => { errText += d; });
    let timedOut = false;
    let timer = null;
    if (timeoutMs) {
      timer = setTimeout(() => {
        timedOut = true;
        killGroup(child, 'SIGTERM');
        setTimeout(() => killGroup(child, 'SIGKILL'), 10000).unref();
      }, timeoutMs);
    }
    if (stdin !== undefined) child.stdin.end(stdin);
    child.on('error', (err) => { errText += String(err); });
    child.on('close', (code, signal) => {
      if (timer) clearTimeout(timer);
      state.children.delete(child);
      closed();
      for (const fd of fds) fs.closeSync(fd);
      resolve({ code: code === null ? 128 + (SIGNALS[signal] || 9) : code, stdout: text, stderr: errText, timedOut });
    });
  });

  const step = async (name, promise, ok = (r) => r.code === 0) => {
    const r = await promise;
    record.steps.push({ step: name, code: r.code });
    if (!ok(r)) throw new Stop(3, `${name} failed (exit ${r.code})${r.stderr ? `: ${r.stderr.trim().split('\n').pop()}` : ''}`);
    return r;
  };

  const removeContainer = async () => {
    let id = state.containerId;
    if (!id && state.cidfile && fs.existsSync(state.cidfile)) id = fs.readFileSync(state.cidfile, 'utf8').trim();
    if (!id && state.dockerRunStarted) {
      record.removed = { id: null, dockerRunStarted: true };
      process.stderr.write(`docker run was started but left no container id; look for label hooks.pg-test-driver=1 and name ${record.container.name}\n`);
    }
    if (!id) return;
    const rm = await run(opts.docker, ['rm', '-fv', id], { stdout: out('container-rm.log'), stderr: out('container-rm.log') });
    const gone = (await run(opts.docker, ['inspect', id])).code !== 0;
    record.removed = { id, rmExit: rm.code, gone };
    if (!gone) process.stderr.write(`container ${id} was not removed; remove it by id\n`);
  };

  const finish = async (code) => {
    if (state.finishing) return;
    state.finishing = true;
    for (const [child, { tag }] of state.children) if (tag !== 'docker run') killGroup(child, 'SIGKILL');
    const grace = new Promise((r) => { setTimeout(r, CHILD_GRACE_MS).unref(); });
    await Promise.race([Promise.all([...state.children.values()].map((c) => c.closed)), grace]);
    for (const child of state.children.keys()) killGroup(child, 'SIGKILL');
    await removeContainer();
    record.exit = code;
    try {
      if (state.work) fs.rmSync(state.work, { recursive: true, force: true });
      fs.writeFileSync(out('run.json'), `${JSON.stringify(record, null, 2)}\n`);
    } catch (e) {
      process.stderr.write(`${e.message}\n`);
    }
    process.exit(code);
  };

  for (const [signal, n] of Object.entries(SIGNALS)) {
    process.on(signal, () => {
      record.signal = signal;
      process.stderr.write(`stopped by ${signal} (exit ${128 + n})\n`);
      finish(128 + n);
    });
  }

  const stage = async () => {
    const resolved = await run('git', ['-C', opts.website, 'rev-parse', '--verify', `${opts.sha}^{commit}`]);
    if (resolved.code !== 0) throw new Stop(2, `${opts.sha} is not a commit in ${opts.website}`);
    record.sha = resolved.stdout.trim();
    const sha7 = record.sha.slice(0, 7);

    state.work = fs.mkdtempSync(path.join(opts.work, `pgtd-${sha7}-`));
    const exportDir = path.join(state.work, 'export');
    fs.mkdirSync(exportDir);
    const tarball = path.join(state.work, 'export.tar');
    await step('git archive', run('git', ['-C', opts.website, 'archive', '--output', tarball, record.sha]));
    await step('tar extract', run('tar', ['-x', '-f', tarball, '-C', exportDir]));
    fs.rmSync(tarball);
    await step('pnpm install', run(opts.pnpm, ['install', '--frozen-lockfile', '--offline', '--ignore-scripts'], {
      cwd: exportDir, stdout: out('install.log'), stderr: out('install.log'),
    }));

    const dests = [];
    for (const { src, dest } of opts.tests) {
      const abs = path.resolve(exportDir, dest);
      if (fs.existsSync(abs)) throw new Stop(2, `test destination ${dest} is a file the commit already has`);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.copyFileSync(src, abs);
      dests.push(path.relative(exportDir, abs));
    }

    let schema;
    if (opts.schemaSql) {
      schema = fs.readFileSync(opts.schemaSql, 'utf8');
      record.schema = { from: opts.schemaSql };
    } else {
      const pin = pinnedProjectUtils(fs.readFileSync(path.join(exportDir, 'pnpm-lock.yaml'), 'utf8'));
      const shown = await step('project-utils schema', run('git', ['-C', opts.projectUtils, 'show', `${pin}:prisma/schema.prisma`]));
      fs.writeFileSync(out('schema.prisma'), shown.stdout);
      const diff = await step('prisma migrate diff', run(path.join(exportDir, 'node_modules', '.bin', 'prisma'),
        ['migrate', 'diff', '--from-empty', '--to-schema-datamodel', out('schema.prisma'), '--script'], { cwd: exportDir }));
      schema = diff.stdout;
      record.schema = { projectUtils: pin };
    }
    fs.writeFileSync(out('schema.sql'), schema);

    const name = `pgtd-${sha7}-${process.pid}`;
    state.cidfile = path.join(state.work, 'cid');
    record.container = { name };
    const password = crypto.randomBytes(12).toString('hex');
    state.dockerRunStarted = true;
    const started = await step('docker run', run(opts.docker, ['run', '-d', '--name', name, '--cidfile', state.cidfile,
      '--label', 'hooks.pg-test-driver=1', '-e', `POSTGRES_PASSWORD=${password}`, '-p', '127.0.0.1::5432', 'postgres:16'], { tag: 'docker run' }));
    const id = started.stdout.trim();
    if (!/^[0-9a-f]{64}$/.test(id)) throw new Stop(3, `docker run printed no container id: ${id}`);
    state.containerId = id;
    record.container.id = id;

    let ready = false;
    for (let i = 0; i < 60 && !ready; i += 1) {
      ready = (await run(opts.docker, ['exec', id, 'pg_isready', '-U', 'postgres', '-h', '127.0.0.1'])).code === 0;
      if (!ready) await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    if (!ready) throw new Stop(3, 'postgres did not become ready in 60 s');

    await step('schema apply', run(opts.docker, ['exec', '-i', id, 'psql', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-h', '127.0.0.1'], {
      stdin: `${schema}\n${SEQUENCE_SQL}\n`, stdout: out('schema-apply.log'), stderr: out('schema-apply.log'),
    }));
    const seq = await step('sequence read', run(opts.docker, ['exec', id, 'psql', '-U', 'postgres', '-h', '127.0.0.1', '-tAc', SEQUENCE_READ]));
    if (seq.stdout.trim() !== SEQUENCE_EXPECTED) throw new Stop(3, `"Messages_id_seq" reads "${seq.stdout.trim()}", not ${SEQUENCE_EXPECTED}`);

    const port = await step('docker port', run(opts.docker, ['port', id, '5432/tcp']));
    const line = port.stdout.trim().split('\n')[0] || '';
    const sep = line.lastIndexOf(':');
    const host = line.slice(0, sep);
    record.container.port = line;
    const databaseUrl = `postgresql://postgres:${password}@${host.includes(':') && !host.startsWith('[') ? `[${host}]` : host}:${line.slice(sep + 1)}/postgres`;

    const env = {};
    for (const k of PASSED_ENV) if (process.env[k] !== undefined) env[k] = process.env[k];
    Object.assign(env, { NODE_ENV: 'test', SKIP_ENV_VALIDATION: '1', DATABASE_URL: databaseUrl });
    for (const e of opts.env) {
      const at = e.indexOf('=');
      env[e.slice(0, at)] = e.slice(at + 1);
    }
    assertLoopback(env.DATABASE_URL);

    const vitest = await run(path.join(exportDir, 'node_modules', '.bin', 'vitest'), ['run', '--project', 'node',
      `--maxWorkers=${workerCap()}`, '--reporter=default', '--reporter=json', `--outputFile.json=${path.resolve(out('vitest.json'))}`, ...dests], {
      cwd: exportDir, env, stdout: out('vitest.log'), stderr: out('vitest.log'), timeoutMs: opts.timeout * 1000,
    });
    record.steps.push({ step: 'vitest', code: vitest.code, timedOut: vitest.timedOut });
    return vitest.timedOut ? 124 : vitest.code;
  };

  stage().then((code) => finish(code), (e) => {
    const code = e instanceof Stop ? e.code : 3;
    record.error = e.message;
    if (!record.signal) process.stderr.write(`${e.message}\n`);
    finish(code);
  });
}

function killGroup(child, signal) {
  try {
    process.kill(-child.pid, signal);
  } catch {
    child.kill(signal);
  }
}

main();
