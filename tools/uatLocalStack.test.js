'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { describe, it, before, after, afterEach } = require('node:test');
const { execFileSync, spawn, spawnSync } = require('node:child_process');

const SCRIPT = path.join(__dirname, 'uat-local-stack.sh');
const PASSWORD = 'pw-Zq7!xK9#planted-distinct';
const PASSWORD_ENCODED = 'pw-Zq7%21xK9%23planted-distinct';
const LABEL = 'hooks.uat-local-stack=1';
const NAME = 'hooks-postgres-local';

const DOCKER_STUB = `#!/usr/bin/env bash
S="$STUB_STATE"
printf '%s\\n' "$*" >> "$S/docker.argv"
env | grep -c '^POSTGRES_PASSWORD=' >> "$S/docker.pwenv"
cmd="$1"; shift
has() { [ -e "$S/$1" ]; }
case "$cmd" in
  inspect)
    has exists || { echo "Error: No such object: $*" >&2; exit 1; }
    lbl=$(cat "$S/label" 2>/dev/null); key=\${lbl%%=*}; val=\${lbl#*=}
    [ "$key" = "hooks.uat-local-stack" ] || val=""
    printf '%s %s %s\\n' "$(cat "$S/id" 2>/dev/null || echo stubinspectedid)" "$(cat "$S/state")" "$val"
    ;;
  port)
    has exists || exit 1
    [ -s "$S/published" ] && cat "$S/published"
    exit 0
    ;;
  run)
    [ -n "\${STUB_RUN_FAILS:-}" ] && { echo "docker: run refused" >&2; exit 125; }
    [ -n "\${STUB_RUN_CLASH:-}" ] && {
      : > "$S/exists"; echo running > "$S/state"; printf 'hooks.uat-local-stack=1' > "$S/label"; printf 'hooks.uat-local-stack=1\\n' > "$S/labels"; : > "$S/published"
      [ -n "\${STUB_RUN_JUNK_STDOUT:-}" ] && echo 'WARNING: the requested image platform does not match the host'
      echo 'docker: Error response from daemon: Conflict. The container name "/hooks-postgres-local" is already in use' >&2; exit 125; }
    : > "$S/exists"; echo running > "$S/state"
    lbl=""; pub=""; prev=""; : > "$S/labels"
    for a in "$@"; do
      [ "$prev" = "--label" ] && { printf '%s\\n' "$a" >> "$S/labels"; case "$a" in hooks.uat-local-stack=*) lbl="$a" ;; esac; }
      [ "$prev" = "-p" ] && pub="$a"
      prev="$a"
    done
    printf '%s' "$lbl" > "$S/label"
    printf '%s\\n' "\${pub%:*}" | sed 's/$//' > "$S/published"
    if [ -n "\${STUB_RUN_HOLDS:-}" ]; then
      : > "$S/run.created"
      for _ in $(seq 1 400); do [ -e "$S/run.go" ] && break; sleep 0.05; done
    fi
    [ -n "\${STUB_RUN_PRINTS_NOTHING:-}" ] && exit 0
    [ -n "\${STUB_RELABEL_AFTER_RUN:-}" ] && { printf 'someone-else=1' > "$S/label"; printf 'someone-else=1\\n' > "$S/labels"; }
    [ -n "\${STUB_RUN_CREATES_THEN_FAILS:-}" ] && { echo "stubcontainerid"; echo "docker: start failed" >&2; exit 125; }
    echo "stubcontainerid"
    ;;
  start)
    has exists || exit 1
    [ -n "\${STUB_START_FAILS:-}" ] && { echo "docker: start refused" >&2; exit 1; }
    if [ -n "\${STUB_RELABEL_AFTER_START:-}" ]; then printf 'someone-else=1' > "$S/label"; fi
    echo running > "$S/state"
    if [ -n "\${STUB_START_HOLDS:-}" ]; then
      : > "$S/start.began"
      for _ in $(seq 1 400); do [ -e "$S/start.go" ] && break; sleep 0.05; done
    fi
    echo "$NAME_ARG"
    ;;
  ps)
    has exists || exit 0
    want=""; prev=""
    for a in "$@"; do [ "$prev" = "--filter" ] && want="\${a#label=}"; prev="$a"; done
    [ -n "\${STUB_PS_JUNK:-}" ] && { echo 'WARNING:'; echo '--volumes'; echo '../x'; }
    [ -n "$want" ] && grep -Fxq -- "$want" "$S/labels" 2>/dev/null && { echo stubcontainerid; [ -n "\${STUB_PS_TWO:-}" ] && echo stubsecondid; }
    exit 0
    ;;
  stop)
    has exists || exit 1
    [ -n "\${STUB_STOP_FAILS:-}" ] && { echo "docker: stop refused" >&2; exit 1; }
    echo exited > "$S/state"
    ;;
  rm)
    has exists || exit 1
    [ -n "\${STUB_RM_FAILS:-}" ] && { echo "docker: rm refused" >&2; exit 1; }
    [ -n "\${STUB_RM_FAILS_ID:-}" ] && [ "\${!#}" = "$STUB_RM_FAILS_ID" ] && { echo "docker: rm refused" >&2; exit 1; }
    rm -f "$S/exists" "$S/state" "$S/label" "$S/labels" "$S/published"
    ;;
  exec)
    has exists || exit 1
    all="$*"
    case "$all" in
      *pg_isready*)
        [ -n "\${STUB_NOT_READY:-}" ] && exit 2
        echo "127.0.0.1:5432 - accepting connections"; exit 0 ;;
      *psql*)
        if [ -n "\${STUB_SEED_FAILS:-}" ] && [[ "$all" == *ON_ERROR_STOP* ]]; then cat > /dev/null; exit 3; fi
        if [[ "$all" == *ON_ERROR_STOP* ]]; then cat > "$S/seed.stdin"; echo seed >> "$S/order"; exit 0; fi
        if [[ "$all" == *'from "Messages" where id <'* ]]; then
          echo low-ids >> "$S/order"
          echo "\${STUB_LOW_IDS:-0}"; exit 0
        fi
        if [[ "$all" == *is_called* ]]; then
          echo "\${STUB_NEXT_ID:-900000000000001}"; exit 0
        fi
        if [[ "$all" == *Messages_id_seq* ]]; then
          echo sequence >> "$S/order"
          [ -n "\${STUB_SEQ_FAILS:-}" ] && exit 1
          echo "\${STUB_SEQ_VALUE:-900000000000000}"; exit 0
        fi
        [ -n "\${STUB_TABLES_EMPTY:-}" ] && exit 0
        echo "\${STUB_TABLES:-7}"; exit 0 ;;
    esac
    ;;
  *) echo "docker stub: unexpected $cmd" >&2; exit 64 ;;
esac
`;

const PRISMA_STUB = `#!/usr/bin/env bash
S="$STUB_STATE"
printf '%s\\n' "$*" >> "$S/prisma.argv"
echo push >> "$S/order"
printf 'DATABASE_URL set: %s\\n' "$([ -n "\${DATABASE_URL:-}" ] && echo yes || echo no)" >> "$S/prisma.env"
echo "Datasource db at $DATABASE_URL"
exit "\${STUB_PRISMA_EXIT:-0}"
`;

const FOREIGN = `foreign() {
  [ -n "\${STUB_FOREIGN_PORT:-}" ] || return 0
  setsid "$STUB_NODE" -e "require('net').createServer((c) => c.end('FOREIGN')).listen(\${STUB_FOREIGN_PORT}, '127.0.0.1', () => require('fs').writeFileSync('$STUB_STATE/foreign.pid', String(process.pid)))" </dev/null >/dev/null 2>&1 &
  for _ in $(seq 1 200); do [ -s "$STUB_STATE/foreign.pid" ] && return 0; sleep 0.05; done
}
`;

const SYSTEMD_RUN_WRAPPER = `#!/usr/bin/env bash
${FOREIGN}foreign
exec /usr/bin/systemd-run "$@"
`;

const PNPM_STUB = `#!/usr/bin/env bash
S="$STUB_STATE"
printf '%s\\n' "$*" >> "$S/pnpm.argv"
pwd >> "$S/pnpm.cwd"
${FOREIGN}foreign
if [ -n "\${STUB_PNPM_HOLDS:-}" ]; then
  : > "$S/pnpm.began"
  for _ in $(seq 1 400); do [ -e "$S/pnpm.go" ] && break; sleep 0.05; done
fi
exit "\${STUB_PNPM_EXIT:-0}"
`;

const fakeNext = (out, mode) => `'use strict';
const fs = require('node:fs');
const http = require('node:http');
const a = process.argv.slice(2);
fs.writeFileSync(${JSON.stringify(out)}, JSON.stringify({ argv: a, cwd: process.cwd(), env: process.env, pid: process.pid }));
if (fs.existsSync(${JSON.stringify(mode)}) && fs.readFileSync(${JSON.stringify(mode)}, 'utf8').trim() === 'exit') process.exit(1);
http.createServer((q, r) => r.end('fake next\\n')).listen(Number(a[a.indexOf('-p') + 1]), a[a.indexOf('-H') + 1]);
`;

const POISON = `#!/bin/sh
printf '%s %s\\n' "$0" "$*" >> "$POISON_MARK"
exit 97
`;

const listenOn = (server, p) => new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(p, '127.0.0.1', () => { server.off('error', reject); resolve(server); });
});

const free = async () => {
  const s = await listenOn(net.createServer(), 0);
  const { port } = s.address();
  await new Promise((resolve) => s.close(resolve));
  return port;
};

describe('uat-local-stack.sh', () => {
  let root;
  let bin;
  let port;
  let outputs;
  let poison;
  const marker = () => path.join(root, 'poison.marker');
  const sh = (p, body) => { fs.writeFileSync(p, body, { mode: 0o755 }); };
  const url = (host = '127.0.0.1', p = port, pw = PASSWORD_ENCODED) => `postgresql://hooksuser:${pw}@${host}:${p}/railway?schema=public`;
  const envFile = (databaseUrl) => path.join(root, 'website', '.env.local') && (() => {
    fs.writeFileSync(path.join(root, 'website', '.env.local'), [
      'NODE_ENV=development', '# development', '# DATABASE_URL=postgresql://other:nope@127.0.0.1:1/other',
      '# production', `DATABASE_URL="${databaseUrl}"`, `REDISHOST=127.0.0.1`, `REDISPORT=${port + 1}`, ''].join('\n'));
    return path.join(root, 'website', '.env.local');
  })();
  const stateOf = (name) => { try { return fs.readFileSync(path.join(root, 'state', name), 'utf8'); } catch { return ''; } };
  const docker = () => stateOf('docker.argv').split('\n').filter(Boolean);
  const prisma = () => stateOf('prisma.argv').split('\n').filter(Boolean);
  const container = (state, label = LABEL, published = `127.0.0.1:${port}`) => {
    const s = path.join(root, 'state');
    fs.writeFileSync(path.join(s, 'exists'), '');
    fs.writeFileSync(path.join(s, 'state'), state);
    fs.writeFileSync(path.join(s, 'label'), label);
    fs.writeFileSync(path.join(s, 'published'), `${published}\n`);
  };
  const envFor = (extraEnv = {}) => ({
    PATH: `${poison}:/usr/bin:/bin`,
    POISON_MARK: marker(),
    ULS_DOCKER: path.join(bin, 'docker'),
    HOME: root,
    TMPDIR: path.join(root, 'tmp'),
    STUB_STATE: path.join(root, 'state'),
    ULS_ENV_FILE: path.join(root, 'website', '.env.local'),
    ULS_SCHEMA: path.join(root, 'project-utils', 'prisma', 'schema.prisma'),
    ULS_PRISMA: path.join(bin, 'prisma'),
    ULS_SEED: path.join(root, 'seed.sql'),
    ULS_READY_TRIES: '2',
    ULS_READY_PAUSE: '0',
    ULS_STATE: path.join(root, 'stack-state'),
    XDG_RUNTIME_DIR: process.env.XDG_RUNTIME_DIR || '',
    DBUS_SESSION_BUS_ADDRESS: process.env.DBUS_SESSION_BUS_ADDRESS || '',
    ...extraEnv,
  });
  const appeared = async (name, ms = 10000) => {
    const end = Date.now() + ms;
    while (!fs.existsSync(path.join(root, 'state', name))) {
      if (Date.now() > end) throw new Error(`${name} never appeared`);
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  };
  // Signals the script once the stub has made the change (its marker file appears) and before the stub's docker call
  // returns; the stub returns when the go file appears. The signal lands inside the call, never at its start or end.
  const interrupted = async (args, extraEnv, signal, ready, go) => {
    const child = spawn('bash', [SCRIPT, ...args], { cwd: path.join(root, 'website'), env: envFor(extraEnv), stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    const closed = new Promise((resolve) => child.on('close', (status) => resolve(status)));
    await appeared(ready);
    child.kill(signal);
    fs.writeFileSync(path.join(root, 'state', go), '');
    const status = await closed;
    outputs.push(out);
    return { status, out };
  };
  const run = (args, extraEnv = {}) => {
    const r = spawnSync('bash', [SCRIPT, ...args], {
      cwd: path.join(root, 'website'),
      encoding: 'utf8',
      env: envFor(extraEnv),
      timeout: 30000,
    });
    const out = `${r.stdout}${r.stderr}`;
    outputs.push(out);
    return { status: r.status, out, stdout: r.stdout, stderr: r.stderr };
  };
  const repoState = () => ['website', 'project-utils', 'record'].map((d) => execFileSync('git', ['status', '--porcelain', '--ignored'], { cwd: path.join(root, d), encoding: 'utf8' })).join('|')
    + fs.readdirSync(path.join(root, 'tmp')).join(',');
  const envPath = () => path.join(root, 'website', '.env.local');
  const setEnvLine = (key, value) => {
    const text = fs.readFileSync(envPath(), 'utf8');
    fs.writeFileSync(envPath(), text.replace(new RegExp(`^${key}=.*$`, 'm'), `${key}=${value}`));
  };
  const holdPort = async () => {
    const server = await listenOn(net.createServer((c) => c.end()), 0);
    const held = server.address().port;
    fs.writeFileSync(envPath(), fs.readFileSync(envPath(), 'utf8').split(`127.0.0.1:${port}/`).join(`127.0.0.1:${held}/`));
    port = held;
    return server;
  };
  const pongServer = (mode = 'open') => new Promise((resolve, reject) => {
    const code = `
      const mode = ${JSON.stringify(mode)};
      require('net').createServer((c) => { let authed = mode !== 'auth'; c.on('data', (d) => {
        const t = d.toString();
        if (mode === 'error') return c.write('-NOAUTH Authentication required.\\r\\n');
        if (/^AUTH secret-redis/i.test(t)) { authed = true; c.write('+OK\\r\\n'); return; }
        if (/PING/i.test(t)) c.write(authed ? '+PONG\\r\\n' : '-NOAUTH Authentication required.\\r\\n');
      }); }).on('error', (e) => { console.error(e.code); process.exit(1); }).listen(0, '127.0.0.1', function up() { console.log('up ' + this.address().port); });`;
    const child = spawn(process.execPath, ['-e', code], { stdio: ['ignore', 'pipe', 'inherit'] });
    const exited = (status) => reject(new Error(`the redis stub exited (${status}) before it listened`));
    child.once('exit', exited);
    child.stdout.once('data', (d) => {
      child.off('exit', exited);
      setEnvLine('REDISPORT', Number(/up (\d+)/.exec(String(d))[1]));
      resolve(child);
    });
    child.once('error', reject);
  });
  const dockerVerbs = () => docker().map((l) => l.split(' ')[0]);
  const mutating = () => dockerVerbs().filter((v) => ['run', 'start', 'stop', 'rm'].includes(v));

  const setup = (parent) => {
    const made = fs.mkdtempSync(path.join(parent, 'uls-'));
    for (const d of ['bin', 'state', 'tmp', 'website', path.join('project-utils', 'prisma'), 'record']) fs.mkdirSync(path.join(made, d), { recursive: true });
    for (const d of ['website', 'project-utils', 'record']) {
      execFileSync('git', ['init', '-q'], { cwd: path.join(made, d) });
      fs.writeFileSync(path.join(made, d, 'README'), 'fixture\n');
      execFileSync('git', ['-c', 'user.name=f', '-c', 'user.email=f@example.invalid', 'add', '-A'], { cwd: path.join(made, d) });
      execFileSync('git', ['-c', 'user.name=f', '-c', 'user.email=f@example.invalid', 'commit', '-q', '-m', 'fixture'], { cwd: path.join(made, d) });
    }
    fs.writeFileSync(path.join(made, 'project-utils', 'prisma', 'schema.prisma'), 'datasource db { provider = "postgresql" url = env("DATABASE_URL") }\n');
    fs.writeFileSync(path.join(made, 'seed.sql'), "insert into \"Users\" values ('synthetic');\n");
    sh(path.join(made, 'bin', 'docker'), DOCKER_STUB.replace('echo "$NAME_ARG"', `echo ${NAME}`));
    sh(path.join(made, 'bin', 'prisma'), PRISMA_STUB);
    sh(path.join(made, 'bin', 'pnpm'), PNPM_STUB);
    sh(path.join(made, 'bin', 'systemd-run'), SYSTEMD_RUN_WRAPPER);
    fs.writeFileSync(path.join(made, 'bin', 'next.js'), fakeNext(path.join(made, 'state', 'next.json'), path.join(made, 'next.mode')));
    return made;
  };

  before(async () => {
    root = setup(os.tmpdir());
    bin = path.join(root, 'bin');
    poison = fs.mkdtempSync('/tmp/uls-poison-');
    sh(path.join(poison, 'docker'), POISON);
    sh(path.join(poison, 'prisma'), POISON);
    outputs = [];
  });

  afterEach(() => {
    assert.strictEqual(fs.existsSync(marker()), false, 'a bare docker or prisma was run: the host binary would have been reached');
  });

  const units = () => {
    const dir = path.join(root, 'stack-state');
    return ['serve.unit', 'images.unit'].map((f) => { try { return fs.readFileSync(path.join(dir, f), 'utf8').trim(); } catch { return ''; } }).filter(Boolean);
  };
  const stopUnits = () => { for (const u of units()) spawnSync('systemctl', ['--user', 'stop', u], { timeout: 30000 }); };
  const killForeign = () => {
    const pid = Number(stateOf('foreign.pid'));
    if (pid > 0) { try { process.kill(pid); } catch { fs.rmSync(path.join(root, 'state', 'foreign.pid'), { force: true }); } }
    fs.rmSync(path.join(root, 'state', 'foreign.pid'), { force: true });
  };

  after(() => { stopUnits(); fs.rmSync(root, { recursive: true, force: true }); fs.rmSync(poison, { recursive: true, force: true }); });

  const fresh = async (databaseUrl) => {
    port = await free();
    for (const f of fs.readdirSync(path.join(root, 'state'))) fs.rmSync(path.join(root, 'state', f));
    envFile(databaseUrl === undefined ? url('127.0.0.1', port) : databaseUrl);
  };
  const freshAt = async (host) => { port = await free(); for (const f of fs.readdirSync(path.join(root, 'state'))) fs.rmSync(path.join(root, 'state', f)); envFile(url(host, port)); };

  describe('arguments', () => {
    for (const args of [[], ['bogus'], ['up', '--bogus'], ['down', '--seed'], ['status', 'extra'], ['up', 'up'], ['up', '--seed', '--seed']]) {
      it(`exits 2 for ${JSON.stringify(args)}, names the usage and touches nothing`, async () => {
        await fresh();
        const before = repoState();
        const r = run(args);
        assert.strictEqual(r.status, 2);
        assert.match(r.stderr, /uat-local-stack\.sh up \[--seed\] \| serve <sha> \| images \| status \| down/);
        assert.deepStrictEqual(docker(), []);
        assert.strictEqual(repoState(), before);
      });
    }

    for (const flag of ['-h', '--help']) {
      it(`${flag} prints the usage, exits 0 and touches nothing`, async () => {
        await fresh();
        const before = repoState();
        const r = run([flag]);
        assert.strictEqual(r.status, 0);
        assert.match(r.stdout, /uat-local-stack\.sh up \[--seed\] \| serve <sha> \| images \| status \| down/);
        assert.deepStrictEqual(docker(), []);
        assert.strictEqual(repoState(), before);
      });
    }
  });

  describe('AC-9.2 local only', () => {
    for (const host of ['0.0.0.0', '192.168.1.5', 'db.internal', '10.0.0.7', 'railway.app']) {
      it(`refuses ${host} with exit 2 before any docker, prisma or network act, and says "local only"`, async () => {
        await freshAt(host);
        for (const verb of [['up'], ['up', '--seed'], ['down'], ['status']]) {
          const r = run(verb);
          assert.strictEqual(r.status, 2, verb.join(' '));
          assert.match(r.stderr, /local only/);
          assert.strictEqual(r.out.includes(host), false, 'the host is not echoed');
        }
        assert.deepStrictEqual(docker(), []);
        assert.deepStrictEqual(prisma(), []);
      });
    }

    for (const host of ['localhost', '[::1]', '127.0.0.2', '127.0.0.1']) {
      it(`takes ${host} as local: the verb proceeds to the docker act`, async () => {
        await freshAt(host);
        const r = run(['status']);
        assert.strictEqual(r.status, 0, r.out);
        assert.ok(docker().length > 0);
      });
    }

    for (const [host, bind] of [['localhost', '127.0.0.1'], ['[::1]', '[::1]'], ['127.0.0.2', '127.0.0.2']]) {
      it(`takes ${host} as local through up: the container is published on ${bind}, and status then finds it there`, async () => {
        await freshAt(host);
        const r = run(['up']);
        assert.strictEqual(r.status, 0, r.out);
        assert.ok(docker().find((l) => l.startsWith('run ')).includes(`-p ${bind}:${port}:5432`), docker().join('\n'));
        assert.match(r.stdout, new RegExp(`container: ${NAME} ready at ${bind.replace(/[[\]]/g, '\\$&')}:${port}`));
        assert.match(run(['status']).stdout, /container: running \(the tool's\)/);
      });
    }

    it('a URL with no port takes 5432', async () => {
      await fresh(`postgresql://hooksuser:${PASSWORD_ENCODED}@127.0.0.1/railway`);
      const r = run(['status']);
      assert.strictEqual(r.status, 0, r.out);
      assert.match(r.stdout, /^listener: 127\.0\.0\.1:5432 /m);
    });

    it('refuses a DATABASE_URL that cannot be parsed without echoing any part of it', async () => {
      await fresh('not a url at all %%junk-fragment-4417');
      const r = run(['up']);
      assert.strictEqual(r.status, 2);
      assert.strictEqual((r.out.match(/junk-fragment-4417/g) || []).length, 0);
      assert.deepStrictEqual(docker(), []);
    });

    it('refuses a URL that is not a postgres URL, or has no user, password or database', async () => {
      for (const bad of [`mysql://hooksuser:${PASSWORD_ENCODED}@127.0.0.1:3306/railway`, 'postgresql://hooksuser@127.0.0.1:1/railway', 'postgresql://:pw@127.0.0.1:1/railway', 'postgresql://hooksuser:pw@127.0.0.1:1/']) {
        await fresh(bad);
        const r = run(['status']);
        assert.strictEqual(r.status, 2, bad.replace(/:[^:@/]*@/, ':…@'));
        assert.deepStrictEqual(docker(), []);
      }
    });

    it('takes the last DATABASE_URL line, with an export prefix and single quotes read off', async () => {
      await fresh();
      fs.writeFileSync(path.join(root, 'website', '.env.local'), [
        `DATABASE_URL=${url('prod.db.example')}`, `export DATABASE_URL='${url('127.0.0.1', port)}'`, ''].join('\n'));
      const r = run(['up']);
      assert.strictEqual(r.status, 0, r.out);
      assert.ok(docker().find((l) => l.startsWith('run ')).includes(`-p 127.0.0.1:${port}:5432`));
    });

    it('refuses a file with no DATABASE_URL line', async () => {
      await fresh();
      fs.writeFileSync(path.join(root, 'website', '.env.local'), '# production\n# DATABASE_URL=postgresql://a:b@127.0.0.1:1/c\n');
      const r = run(['status']);
      assert.strictEqual(r.status, 2);
      assert.match(r.stderr, /DATABASE_URL/);
      assert.deepStrictEqual(docker(), []);
    });

    it('reads the "# production"-labelled line of the real file shape: a loopback host there is taken, a remote host there is refused', async () => {
      await freshAt('127.0.0.1');
      assert.match(fs.readFileSync(path.join(root, 'website', '.env.local'), 'utf8'), /# production\nDATABASE_URL=/);
      assert.strictEqual(run(['status']).status, 0);
      await freshAt('prod.db.example');
      assert.match(fs.readFileSync(path.join(root, 'website', '.env.local'), 'utf8'), /# production\nDATABASE_URL=/);
      assert.strictEqual(run(['status']).status, 2);
    });
  });

  describe('AC-9.1a up, by the state it finds', () => {
    it('no container, port free: creates it labelled, publishes the URL host and port, passes the password by name, waits ready, pushes with --skip-generate and prints the count', async () => {
      await fresh();
      const r = run(['up']);
      assert.strictEqual(r.status, 0, r.out);
      const runLine = docker().find((l) => l.startsWith('run '));
      assert.ok(runLine, docker().join('\n'));
      assert.match(runLine, new RegExp(`--name ${NAME}\\b`));
      assert.ok(runLine.includes(`--label ${LABEL}`));
      assert.ok(runLine.includes(`-p 127.0.0.1:${port}:5432`));
      assert.match(runLine, /-e POSTGRES_PASSWORD(?= |$)/);
      assert.ok(runLine.endsWith('postgres:16'), runLine);
      assert.ok(dockerVerbs().includes('exec'));
      assert.deepStrictEqual(prisma().length, 1);
      assert.strictEqual(prisma()[0], `db push --schema ${path.join(root, 'project-utils', 'prisma', 'schema.prisma')} --skip-generate`);
      assert.match(r.stdout, /tables: 7/);
      assert.strictEqual(stateOf('prisma.env').trim(), 'DATABASE_URL set: yes');
    });

    it('never passes --accept-data-loss, and carries the password in no argv', async () => {
      await fresh();
      run(['up']);
      assert.strictEqual(prisma().join('\n').includes('accept-data-loss'), false);
      for (const line of [...docker(), ...prisma()]) {
        assert.strictEqual(line.includes(PASSWORD), false);
        assert.strictEqual(line.includes(PASSWORD_ENCODED), false);
      }
      assert.ok(stateOf('docker.pwenv').split('\n').filter(Boolean).some((n) => n === '1'), 'the docker client was given the password in its environment');
    });

    it('up --seed on an empty container this call created applies seed.sql after the push', async () => {
      await fresh();
      const r = run(['up', '--seed']);
      assert.strictEqual(r.status, 0, r.out);
      assert.strictEqual(stateOf('seed.stdin'), fs.readFileSync(path.join(root, 'seed.sql'), 'utf8'));
      assert.ok(docker().findIndex((l) => l.includes('ON_ERROR_STOP')) > docker().findIndex((l) => l.startsWith('run ')));
    });

    const sequenceCases = [
      ['up on a container it creates', ['up'], null, ['push', 'low-ids', 'sequence']],
      ['up --seed', ['up', '--seed'], null, ['push', 'seed', 'low-ids', 'sequence']],
      ['up reusing the tool\'s running container', ['up'], 'running', ['push', 'low-ids', 'sequence']],
      ['up starting the tool\'s stopped container', ['up'], 'exited', ['push', 'low-ids', 'sequence']],
    ];
    for (const [label, args, prior, order] of sequenceCases) {
      it(`${label}: moves the message-id sequence out of production's range after the push and any seed, and prints the next id`, async () => {
        await fresh();
        if (prior) container(prior);
        const r = run(args);
        assert.strictEqual(r.status, 0, r.out);
        const line = docker().find((l) => l.startsWith('exec ') && l.includes('Messages_id_seq'));
        assert.ok(line, docker().join('\n'));
        assert.match(line, /setval\('"Messages_id_seq"'/);
        assert.match(line, /\b900000000000000\b/);
        assert.deepStrictEqual(stateOf('order').split('\n').filter(Boolean), order);
        assert.match(r.stdout, /^message ids: next 900000000000001$/m);
        assert.ok(r.stdout.indexOf('message ids:') < r.stdout.indexOf('tables:'), r.stdout);
      });
    }

    it('a reused database whose ids are already past the floor keeps counting from its own next id', async () => {
      await fresh();
      container('running');
      const r = run(['up'], { STUB_SEQ_VALUE: '900000000000041' });
      assert.strictEqual(r.status, 0, r.out);
      assert.match(r.stdout, /^message ids: next 900000000000042$/m);
    });

    it('the tool\'s container running: up reuses it (no run, no start), pushes and counts', async () => {
      await fresh();
      container('running');
      const r = run(['up']);
      assert.strictEqual(r.status, 0, r.out);
      assert.deepStrictEqual(mutating(), []);
      assert.strictEqual(prisma().length, 1);
      assert.match(r.stdout, /tables: 7/);
    });

    it('the tool\'s container running: up --seed exits 2 before any act (no push, no seed, no mutation)', async () => {
      await fresh();
      container('running');
      const r = run(['up', '--seed']);
      assert.strictEqual(r.status, 2);
      assert.deepStrictEqual(mutating(), []);
      assert.deepStrictEqual(prisma(), []);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'seed.stdin')), false);
      assert.strictEqual(docker().some((l) => l.includes('ON_ERROR_STOP')), false);
    });

    it('the tool\'s container stopped: up starts it, pushes and counts', async () => {
      await fresh();
      container('exited');
      const r = run(['up']);
      assert.strictEqual(r.status, 0, r.out);
      assert.deepStrictEqual(mutating(), ['start']);
      assert.strictEqual(prisma().length, 1);
    });

    it('the tool\'s container stopped: up --seed exits 2 without starting it', async () => {
      await fresh();
      container('exited');
      const r = run(['up', '--seed']);
      assert.strictEqual(r.status, 2);
      assert.deepStrictEqual(mutating(), []);
      assert.deepStrictEqual(prisma(), []);
    });

    for (const seed of [false, true]) {
      it(`a container of that name without the tool's label: up${seed ? ' --seed' : ''} exits 2 before any act and removes nothing`, async () => {
        await fresh();
        container('running', 'someone-else=1');
        const r = run(seed ? ['up', '--seed'] : ['up']);
        assert.strictEqual(r.status, 2);
        assert.deepStrictEqual(mutating(), []);
        assert.deepStrictEqual(prisma(), []);
        assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true);
      });
    }

    it('the URL\'s port held by a stub listener, no container: up exits 2 and the prisma argv log is empty', async () => {
      await fresh();
      const server = await holdPort();
      try {
        for (const args of [['up'], ['up', '--seed']]) {
          const r = run(args);
          assert.strictEqual(r.status, 2, r.out);
          assert.match(r.stderr, /another listener|not this tool's container/);
        }
        assert.deepStrictEqual(prisma(), []);
        assert.deepStrictEqual(mutating(), []);
      } finally { server.close(); }
    });

    it('the tool\'s container running but not publishing the URL\'s host and port: up exits 2 and the prisma argv log is empty', async () => {
      await fresh();
      container('running', LABEL, `127.0.0.1:${port + 7}`);
      const r = run(['up']);
      assert.strictEqual(r.status, 2, r.out);
      assert.deepStrictEqual(prisma(), []);
    });

    it('the tool\'s container stopped while a stub holds the port: up exits 2 without starting it', async () => {
      await fresh();
      const server = await holdPort();
      container('exited');
      try {
        const r = run(['up']);
        assert.strictEqual(r.status, 2, r.out);
        assert.deepStrictEqual(mutating(), []);
        assert.deepStrictEqual(prisma(), []);
      } finally { server.close(); }
    });
  });

  describe('AC-9.5 a failed up leaves nothing it started', () => {
    it('a container this call created is removed when the schema push fails, and the call reports it', async () => {
      await fresh();
      const r = run(['up'], { STUB_PRISMA_EXIT: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false);
      assert.deepStrictEqual(mutating(), ['run', 'rm']);
      assert.match(r.out, /removed the container this call created/);
    });

    it('a container this call created is removed when it never becomes ready', async () => {
      await fresh();
      const r = run(['up'], { STUB_NOT_READY: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['run', 'rm']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false);
      assert.deepStrictEqual(prisma(), []);
      assert.match(r.out, /not ready/);
    });

    it('a container this call created is removed when the seed fails', async () => {
      await fresh();
      const r = run(['up', '--seed'], { STUB_SEED_FAILS: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['run', 'rm']);
      assert.strictEqual(prisma().length, 1);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false);
    });

    it('a refused docker run leaves no container and reports the failure', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_FAILS: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['run']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false);
    });

    it('a container the call only reused is left in place when the push fails', async () => {
      await fresh();
      container('running');
      const r = run(['up'], { STUB_PRISMA_EXIT: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.strictEqual(prisma().length, 1);
      assert.deepStrictEqual(mutating(), []);
      assert.strictEqual(stateOf('state').trim(), 'running');
    });

    it('a container the call started is stopped again when the push fails', async () => {
      await fresh();
      container('exited');
      const r = run(['up'], { STUB_PRISMA_EXIT: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['start', 'stop']);
      assert.strictEqual(stateOf('state').trim(), 'exited');
      assert.deepStrictEqual(docker().filter((l) => l.startsWith('stop ')), ['stop stubinspectedid']);
    });

    it('cleanup removes only a container carrying this call\'s label: one relabelled after run is left, and the call says so', async () => {
      await fresh();
      const r = run(['up'], { STUB_PRISMA_EXIT: '1', STUB_RELABEL_AFTER_RUN: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['run']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true);
      assert.match(r.out, /not removed: it does not carry this call's label/);
    });

    it('the tool\'s stopped container that starts but does not publish the URL\'s host and port: up fails, stops it again and pushes nothing', async () => {
      await fresh();
      container('exited', LABEL, `127.0.0.1:${port + 7}`);
      const r = run(['up']);
      assert.strictEqual(r.status, 1, r.out);
      assert.match(r.out, /the started container is not publishing/);
      assert.deepStrictEqual(mutating(), ['start', 'stop']);
      assert.deepStrictEqual(prisma(), []);
      assert.strictEqual(stateOf('state').trim(), 'exited');
    });

    it('an empty table count after the push fails the call, and the container it created is removed', async () => {
      await fresh();
      const r = run(['up'], { STUB_TABLES_EMPTY: '1' });
      assert.strictEqual(r.status, 1, r.out);
      assert.match(r.out, /table count failed/);
      assert.doesNotMatch(r.stdout, /^tables:/m);
      assert.deepStrictEqual(mutating(), ['run', 'rm']);
    });

    for (const [label, extra] of [['a sequence move that fails', { STUB_SEQ_FAILS: '1' }], ['a sequence read back inside production\'s range', { STUB_SEQ_VALUE: '41' }], ['a sequence read back that is not a number', { STUB_SEQ_VALUE: 'x' }]]) {
      it(`${label} fails the call before any table count, and the container it created is removed`, async () => {
        await fresh();
        const r = run(['up'], extra);
        assert.strictEqual(r.status, 1, r.out);
        assert.match(r.out, /message-id sequence/);
        assert.doesNotMatch(r.stdout, /^(tables|message ids):/m);
        assert.deepStrictEqual(mutating(), ['run', 'rm']);
      });
    }

    for (const [label, lowIds] of [['a seed that leaves a message below the floor', '1'], ['a seed whose low-id count is not a number', 'x']]) {
      it(`${label} fails up --seed before the sequence move, and the container it created is removed`, async () => {
        await fresh();
        const r = run(['up', '--seed'], { STUB_LOW_IDS: lowIds });
        assert.strictEqual(r.status, 1, r.out);
        assert.match(r.out, /below 900000000000001/);
        assert.doesNotMatch(r.stdout, /^(tables|message ids):/m);
        assert.deepStrictEqual(stateOf('order').split('\n').filter(Boolean), ['push', 'seed', 'low-ids']);
        assert.deepStrictEqual(mutating(), ['run', 'rm']);
      });
    }

    for (const [label, prior, left, state] of [['reusing the tool\'s running container', 'running', [], 'running'], ['starting the tool\'s stopped container', 'exited', ['start', 'stop'], 'exited']]) {
      it(`up ${label} that holds a message below the floor fails before the sequence move and leaves the container as found`, async () => {
        await fresh();
        container(prior);
        const r = run(['up'], { STUB_LOW_IDS: '1' });
        assert.strictEqual(r.status, 1, r.out);
        assert.match(r.out, /below 900000000000001/);
        assert.doesNotMatch(r.stdout, /^(tables|message ids):/m);
        assert.deepStrictEqual(stateOf('order').split('\n').filter(Boolean), ['push', 'low-ids']);
        assert.deepStrictEqual(mutating(), left);
        assert.strictEqual(stateOf('state').trim(), state);
      });
    }

    it('a sequence move that fails on a container the call started stops it again', async () => {
      await fresh();
      container('exited');
      const r = run(['up'], { STUB_SEQ_FAILS: '1' });
      assert.strictEqual(r.status, 1, r.out);
      assert.deepStrictEqual(mutating(), ['start', 'stop']);
    });

    it('a docker start that fails is named as that, exits 1, and has nothing to stop', async () => {
      await fresh();
      container('exited');
      const r = run(['up'], { STUB_START_FAILS: '1' });
      assert.strictEqual(r.status, 1, r.out);
      assert.match(r.out, /docker start failed/);
      assert.doesNotMatch(r.out, /not publishing/);
      assert.deepStrictEqual(mutating(), ['start']);
      assert.deepStrictEqual(prisma(), []);
    });

    it('cleanup stops a container it started only while it carries the label: one relabelled after start is left, and the call says so', async () => {
      await fresh();
      container('exited');
      const r = run(['up'], { STUB_PRISMA_EXIT: '1', STUB_RELABEL_AFTER_START: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(mutating(), ['start']);
      assert.strictEqual(stateOf('state').trim(), 'running');
      assert.match(r.out, /not stopped: it no longer carries the tool's label/);
    });

    it('every verb writes nothing in website, project-utils, the record or TMPDIR', async () => {
      await fresh();
      const before = repoState();
      for (const args of [['up'], ['status'], ['down'], ['up', '--seed'], ['down']]) run(args);
      run(['up'], { STUB_PRISMA_EXIT: '1' });
      run(['status']);
      assert.ok(prisma().length >= 2 && dockerVerbs().includes('run') && dockerVerbs().includes('rm'), 'the verbs ran');
      assert.strictEqual(repoState(), before);
    });
  });

  describe('AC-9.3 status', () => {
    const lines = (r) => r.stdout.split('\n').filter(Boolean);

    it('no container: seven lines, each naming the missing piece, none reporting ready', async () => {
      await fresh();
      const r = run(['status']);
      assert.strictEqual(r.status, 0, r.out);
      const l = lines(r);
      assert.strictEqual(l.length, 7, r.stdout);
      assert.match(l[0], /^container: no container named hooks-postgres-local$/);
      assert.match(l[1], new RegExp(`^listener: 127\\.0\\.0\\.1:${port} free$`));
      assert.match(l[2], /^ready: no\b/);
      assert.match(l[3], /^tables: unknown\b/);
      assert.match(l[4], /^redis: /);
      assert.strictEqual(l[5], 'serve: not running');
      assert.strictEqual(l[6], 'images: not running');
      assert.strictEqual(/accepting connections|ready: yes/.test(r.stdout), false);
      assert.deepStrictEqual(mutating(), []);
      assert.deepStrictEqual(prisma(), []);
    });

    it('a running, ready container with a redis that answers PING: the five stack lines read ready, the readiness taken by pg_isready inside the container', async () => {
      await fresh();
      const pg = await holdPort();
      container('running');
      const redis = await pongServer();
      try {
        const r = run(['status']);
        assert.strictEqual(r.status, 0, r.out);
        const l = lines(r);
        assert.strictEqual(l.length, 7, r.stdout);
        assert.match(l[0], /^container: running \(the tool's\)$/);
        assert.match(l[1], new RegExp(`^listener: 127\\.0\\.0\\.1:${port} the tool's container$`));
        assert.match(l[2], new RegExp(`^ready: yes \\(pg_isready in the container, 127\\.0\\.0\\.1:${port}\\)$`));
        assert.match(l[3], /^tables: 7$/);
        assert.match(l[4], /^redis: 127\.0\.0\.1:\d+ answered PING$/);
        assert.ok(docker().some((x) => /^exec hooks-postgres-local pg_isready -h 127\.0\.0\.1 -p 5432 -U hooksuser -d railway$/.test(x)), docker().join('\n'));
        assert.deepStrictEqual(mutating(), []);
        assert.deepStrictEqual(prisma(), []);
      } finally { redis.kill(); pg.close(); }
    });

    it('a running container that is not accepting connections: ready names it, tables are unknown', async () => {
      await fresh();
      container('running');
      const r = run(['status'], { STUB_NOT_READY: '1' });
      const l = lines(r);
      assert.match(l[2], /^ready: no\b/);
      assert.match(l[3], /^tables: unknown\b/);
    });

    it('a stopped container is named stopped and not reported ready', async () => {
      await fresh();
      container('exited');
      const l = lines(run(['status']));
      assert.match(l[0], /^container: exited \(the tool's\)$/);
      assert.match(l[2], /^ready: no\b/);
    });

    it('a container without the tool\'s label is named as not the tool\'s', async () => {
      await fresh();
      const pg = await holdPort();
      container('running', 'x=1');
      try {
        const l = lines(run(['status']));
        assert.match(l[0], /^container: running, not the tool's \(no label\)$/);
        assert.match(l[2], /^ready: no\b/);
        assert.match(l[1], /held by another listener$/);
      } finally { pg.close(); }
    });

    it('a running container of the tool\'s that does not publish the URL\'s host and port, with a stub holding the port, reads as another listener', async () => {
      await fresh();
      const pg = await holdPort();
      container('running', LABEL, `127.0.0.1:${port + 7}`);
      try {
        const l = lines(run(['status']));
        assert.match(l[0], /^container: running \(the tool's\)$/);
        assert.match(l[1], new RegExp(`^listener: 127\\.0\\.0\\.1:${port} held by another listener$`));
      } finally { pg.close(); }
    });

    it('a stub holding the port with no container reads as another listener', async () => {
      await fresh();
      const server = await holdPort();
      try {
        const l = lines(run(['status']));
        assert.match(l[1], new RegExp(`^listener: 127\\.0\\.0\\.1:${port} held by another listener$`));
      } finally { server.close(); }
    });

    it('a redis that needs AUTH is answered with REDISPASSWORD sent, not by a bare PING', async () => {
      await fresh();
      container('running');
      fs.appendFileSync(path.join(root, 'website', '.env.local'), 'REDISPASSWORD=secret-redis\n');
      const redis = await pongServer('auth');
      try {
        assert.match(lines(run(['status']))[4], /^redis: 127\.0\.0\.1:\d+ answered PING$/);
      } finally { redis.kill(); }
    });

    it('a redis that replies with an error is named as an error, not as no answer and not as ready', async () => {
      await fresh();
      const redis = await pongServer('error');
      try {
        assert.match(lines(run(['status']))[4], /^redis: 127\.0\.0\.1:\d+ replied with an error to PING$/);
      } finally { redis.kill(); }
    });

    it('a REDISHOST that is not loopback is not contacted and is named', async () => {
      await fresh();
      fs.appendFileSync(path.join(root, 'website', '.env.local'), 'REDISHOST=10.9.9.9\nREDISPASSWORD=secret-redis\n');
      const r = run(['status']);
      assert.match(lines(r)[4], /^redis: 10\.9\.9\.9:\d+ not checked \(REDISHOST is not loopback\)$/);
    });

    it('missing REDISHOST or REDISPORT is named, not reported ready', async () => {
      await fresh();
      fs.writeFileSync(path.join(root, 'website', '.env.local'), `DATABASE_URL="${url('127.0.0.1', port)}"\n`);
      assert.match(lines(run(['status']))[4], /^redis: not configured/);
    });

    it('a redis that does not answer is named, not reported ready', async () => {
      await fresh();
      const l = lines(run(['status']));
      assert.match(l[4], /^redis: 127\.0\.0\.1:\d+ no answer to PING$/);
    });
  });

  describe('AC-9.4 down', () => {
    it('stops and removes the tool\'s container with its anonymous volumes, keeps the image, and status then reports no container and a free port', async () => {
      await fresh();
      container('running');
      const r = run(['down']);
      assert.strictEqual(r.status, 0, r.out);
      assert.deepStrictEqual(mutating(), ['rm']);
      assert.deepStrictEqual(docker().filter((l) => l.startsWith('rm ')), ['rm -fv stubinspectedid']);
      assert.strictEqual(docker().some((l) => /^rmi\b|image rm/.test(l)), false);
      const s = run(['status']).stdout.split('\n');
      assert.match(s[0], /^container: no container/);
      assert.match(s[1], /free$/);
    });

    it('refuses to remove a same-named container it did not label, with exit 2', async () => {
      await fresh();
      container('running', 'x=1');
      const r = run(['down']);
      assert.strictEqual(r.status, 2);
      assert.deepStrictEqual(mutating(), []);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true);
    });

    it('with no container, reports that and exits 0 without a removal', async () => {
      await fresh();
      const r = run(['down']);
      assert.strictEqual(r.status, 0);
      assert.match(r.stdout, /no container named hooks-postgres-local/);
      assert.deepStrictEqual(mutating(), []);
    });
  });

  describe('AC-9.5 / CR-6, CR-7', () => {
    it('a docker run that creates the container and then fails leaves none behind and says so', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1' });
      assert.strictEqual(r.status, 1);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false, 'the stub still lists the container');
      assert.match(r.out, /removed the container this call created/);
    });

    it('a docker run that creates the container and then fails removes it by the label value unique to the call, never by the name', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1' });
      assert.strictEqual(r.status, 1);
      const value = (lines) => lines.map((l) => (l.match(/hooks\.uat-local-stack\.call=(\S+)/) || [])[1]).filter(Boolean);
      const given = value(docker().filter((l) => l.startsWith('run ')));
      assert.strictEqual(given.length, 1, 'run carries one per-call label');
      const looked = value(docker().filter((l) => l.startsWith('ps ')));
      assert.ok(looked.length >= 1 && looked.every((v) => v === given[0]), 'every lookup filters on the value run was given');
      assert.deepStrictEqual(docker().filter((l) => l.startsWith('rm ')), ['rm -fv stubcontainerid']);
      assert.doesNotMatch(r.out, /not created by this call/);
      await fresh();
      run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1' });
      assert.notStrictEqual(given[0], value(docker().filter((l) => l.startsWith('run ')))[0], 'two calls share a per-call value');
    });

    it('a same-named, tool-labelled container another session created in the gap is left as found, and the call fails naming it', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CLASH: '1' });
      assert.strictEqual(r.status, 1, r.out);
      assert.deepStrictEqual(mutating(), ['run']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true, 'the other session\'s container was removed');
      assert.match(r.out, new RegExp(`${NAME}.*not created by this call`));
      assert.doesNotMatch(r.out, /removed the container/);
      assert.strictEqual(r.out.split('\n').filter((l) => l.includes(NAME)).length, 1, 'the container is named once');
    });

    it('a docker run that succeeds and prints no id is found by the call\'s label, and removed when the push fails', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_PRINTS_NOTHING: '1', STUB_PRISMA_EXIT: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.deepStrictEqual(docker().filter((l) => l.startsWith('rm ')), ['rm -fv stubcontainerid']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false);
    });

    it('text on the failed docker run\'s stdout that is not an id identifies nothing: another session\'s container is left as found', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CLASH: '1', STUB_RUN_JUNK_STDOUT: '1' });
      assert.strictEqual(r.status, 1, r.out);
      assert.deepStrictEqual(mutating(), ['run']);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true);
    });

    it('a removal docker refuses is not reported as done, is reported as left behind by id, and the container is still there', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1', STUB_RM_FAILS: '1' });
      assert.strictEqual(r.status, 1);
      assert.doesNotMatch(r.out, /removed the container|not removed|left as found/);
      assert.match(r.out, /container stubcontainerid could not be removed \(docker rm failed\); it is left behind/);
      assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), true);
    });

    it('when one of two containers carrying the call\'s label is removed and the other refused, the refused one is named', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1', STUB_PS_TWO: '1', STUB_RM_FAILS_ID: 'stubsecondid' });
      assert.strictEqual(r.status, 1);
      assert.match(r.out, /removed the container this call created/);
      assert.match(r.out, /container stubsecondid could not be removed/);
      assert.doesNotMatch(r.out, /container stubcontainerid could not be removed/);
    });

    it('a stop docker refuses is reported as left running, with the container named, and the call still fails', async () => {
      await fresh();
      container('exited');
      const r = run(['up'], { STUB_PRISMA_EXIT: '1', STUB_STOP_FAILS: '1' });
      assert.notStrictEqual(r.status, 0);
      assert.doesNotMatch(r.out, /stopped the container this call started/);
      assert.match(r.out, new RegExp(`container ${NAME} could not be stopped \\(docker stop failed\\); it is left running`));
      assert.strictEqual(stateOf('state').trim(), 'running');
    });

    it('a lookup line that is not a container id is never handed to docker rm', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_CREATES_THEN_FAILS: '1', STUB_PS_JUNK: '1' });
      assert.strictEqual(r.status, 1);
      assert.deepStrictEqual(docker().filter((l) => l.startsWith('rm ')), ['rm -fv stubcontainerid']);
    });

    it('a docker run that fails before creating anything reports no removal and removes nothing', async () => {
      await fresh();
      const r = run(['up'], { STUB_RUN_FAILS: '1' });
      assert.strictEqual(r.status, 1);
      assert.match(r.out, /docker run failed/);
      assert.doesNotMatch(r.out, /removed the container|not removed|left as found|not created by this call/);
      assert.deepStrictEqual(mutating().filter((v) => v === 'rm'), []);
    });

    for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) {
      it(`a ${signal} while docker run is in flight removes the container that call created, and says so`, async () => {
        await fresh();
        const r = await interrupted(['up'], { STUB_RUN_HOLDS: '1' }, signal, 'run.created', 'run.go');
        assert.strictEqual(r.status, code, r.out);
        assert.strictEqual(fs.existsSync(path.join(root, 'state', 'exists')), false, 'the container the call created is left behind');
        assert.match(r.out, /removed the container this call created/);
        assert.deepStrictEqual(docker().filter((l) => l.startsWith('rm ')), ['rm -fv stubcontainerid']);
      });

      it(`a ${signal} while docker start is in flight stops the container that call started, and says so`, async () => {
        await fresh();
        container('exited');
        const r = await interrupted(['up'], { STUB_START_HOLDS: '1' }, signal, 'start.began', 'start.go');
        assert.strictEqual(r.status, code, r.out);
        assert.strictEqual(stateOf('state').trim(), 'exited', 'the container the call started is left running');
        assert.match(r.out, /stopped the container this call started/);
        assert.deepStrictEqual(mutating(), ['start', 'stop']);
      });
    }

    it('the poison docker on the children\'s PATH fires when the override is ignored, so the guard is observed to work', async () => {
      await fresh();
      run(['status'], { ULS_DOCKER: '' });
      assert.strictEqual(fs.existsSync(marker()), true, 'a bare docker did not reach the poison stub');
      fs.rmSync(marker());
    });
  });

  describe('AC-9.1 prints no credential', () => {
    it('across every verb, success and failure path, no output carries the password (either form) or the URL, and the fixture file does', async () => {
      await fresh();
      const file = fs.readFileSync(path.join(root, 'website', '.env.local'), 'utf8');
      const fileHits = (file.match(new RegExp(PASSWORD_ENCODED.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
      assert.ok(fileHits >= 1, 'positive control: the fixture holds the password');
      outputs.length = 0;
      const urlWhole = url('127.0.0.1', port);
      for (const args of [['up'], ['up', '--seed'], ['status'], ['down'], ['up'], ['status'], ['down']]) run(args);
      run(['up'], { STUB_PRISMA_EXIT: '1' });
      run(['up'], { STUB_NOT_READY: '1' });
      run(['down']);
      container('running', 'x=1');
      run(['up']);
      run(['down']);
      const all = outputs.join('\n');
      const count = (needle) => all.split(needle).length - 1;
      assert.strictEqual(count(PASSWORD), 0);
      assert.strictEqual(count(PASSWORD_ENCODED), 0);
      assert.strictEqual(count(urlWhole), 0);
      assert.strictEqual(count('postgresql://'), 0);
      assert.ok(docker().some((l) => l.startsWith('run ')) && prisma().length >= 1, 'the verbs ran');
      assert.match(all, /tables: 7/);
    });
  });

  describe('AC-9.1 prints no credential: each failure path of up', () => {
    const paths = [
      ['a non-loopback host', () => url('db.example.com', 5432), ['up'], {}, 2],
      ['a LAN host', () => url('10.0.0.5', 5432), ['up'], {}, 2],
      ['an unparsable URL', () => `postgresql://hooksuser:${PASSWORD_ENCODED}@[::1:${port}/railway`, ['up'], {}, 2],
      ['a URL with no scheme', () => `hooksuser:${PASSWORD_ENCODED}@127.0.0.1:${port}/railway`, ['status'], {}, 2],
      ['a docker run that fails', () => url('127.0.0.1', port), ['up'], { STUB_RUN_FAILS: '1' }, 1],
      ['a docker run that creates and then fails', () => url('127.0.0.1', port), ['up'], { STUB_RUN_CREATES_THEN_FAILS: '1' }, 1],
      ['a docker run that meets another session\'s container', () => url('127.0.0.1', port), ['up'], { STUB_RUN_CLASH: '1' }, 1],
      ['a schema push that fails', () => url('127.0.0.1', port), ['up'], { STUB_PRISMA_EXIT: '1' }, 1],
      ['a seed that fails', () => url('127.0.0.1', port), ['up', '--seed'], { STUB_SEED_FAILS: '1' }, 1],
      ['a container that never becomes ready', () => url('127.0.0.1', port), ['up'], { STUB_NOT_READY: '1' }, 1],
      ['an empty table count', () => url('127.0.0.1', port), ['up'], { STUB_TABLES_EMPTY: '1' }, 1],
      ['a sequence move that fails', () => url('127.0.0.1', port), ['up'], { STUB_SEQ_FAILS: '1' }, 1],
      ['a seed that leaves a message below the floor', () => url('127.0.0.1', port), ['up', '--seed'], { STUB_LOW_IDS: '1' }, 1],
    ];
    for (const [label, makeUrl, args, extra, code] of paths) {
      it(`${label}: exit ${code} and no output carries the password (either form), the URL's userinfo or a postgresql:// URL`, async () => {
        await fresh();
        envFile(makeUrl());
        const fixture = fs.readFileSync(path.join(root, 'website', '.env.local'), 'utf8');
        assert.ok(fixture.includes(PASSWORD_ENCODED), 'positive control: the fixture holds the password');
        const r = run(args, extra);
        assert.strictEqual(r.status, code, r.out);
        for (const needle of [PASSWORD, PASSWORD_ENCODED, 'hooksuser:', 'postgresql://']) assert.strictEqual(r.out.split(needle).length - 1, 0, `output carries ${needle.slice(0, 6)}…`);
      });
    }
  });

  describe('listen helpers', () => {
    it('a listen on a port another listener holds rejects with EADDRINUSE instead of hanging the file', { timeout: 5000 }, async () => {
      const first = await listenOn(net.createServer(), 0);
      try {
        await assert.rejects(listenOn(net.createServer(), first.address().port), { code: 'EADDRINUSE' });
      } finally { first.close(); }
    });
  });

  describe('serve', () => {
    let servePort;
    const sha = () => execFileSync('git', ['rev-parse', 'HEAD'], { cwd: path.join(root, 'website'), encoding: 'utf8' }).trim();
    const exportDir = () => path.join(root, 'stack-state', 'serve-export');
    const next = () => { try { return JSON.parse(stateOf('next.json')); } catch { return null; } };
    const serveEnv = (extra = {}) => ({
      ULS_PNPM: path.join(bin, 'pnpm'),
      ULS_NODE: process.execPath,
      ULS_NEXT: path.join(bin, 'next.js'),
      ULS_WEBSITE: path.join(root, 'website'),
      ULS_SERVE_PORT: String(servePort),
      ULS_SERVE_TRIES: '30',
      ...extra,
    });
    const PLANTED = {
      NEXT_PUBLIC_DISCORD_CLIENT_ID: 'planted-client-id', DISCORD_CLIENT_SECRET: 'planted-discord-secret', NEXTAUTH_SECRET: 'planted-nextauth-secret',
      DISCORD_URL: 'https://discord.planted.example/api', DISCORD_BOT_TOKEN: 'planted-bot-token',
      REDISUSER: 'planted-redis-user', REDISPASSWORD: 'planted-redis-pass',
      PUSHER_APP_ID: 'planted-pusher-app', PUSHER_SECRET: 'planted-pusher-secret', NEXT_PUBLIC_PUSHER_KEY: 'planted-pusher-key',
      NEXT_PUBLIC_PUSHER_CLUSTER: 'planted-cluster', CDN_KEY: 'planted-cdn-key', CDN_SECRET: 'planted-cdn-secret', CDN_BUCKET: 'planted-bucket',
      CDN_ENDPOINT: 'https://cdn.planted.example', NEXT_PUBLIC_CDN_HOST: 'cdn.planted.example', PREVIEW_IMAGE_URL: 'http://127.0.0.1:3002',
      PREVIEW_IMAGE_API_KEY: 'planted-preview-key', ENCRYPTION_KEY: 'planted-enc-key', ENCRYPTION_IV: 'planted-enc-iv',
      HOOKS_API_TOKEN: 'planted-hooks-token', DISCORD_PUBLIC_KEY: 'planted-public-key',
    };
    const PASSED = ['NEXT_PUBLIC_DISCORD_CLIENT_ID', 'DISCORD_CLIENT_SECRET', 'NEXTAUTH_SECRET', 'DISCORD_URL', 'DISCORD_BOT_TOKEN'];
    const REDIS = ['REDISUSER', 'REDISPASSWORD'];
    const ready = async () => {
      await fresh();
      servePort = await free();
      fs.appendFileSync(envPath(), Object.entries(PLANTED).map(([k, v]) => `${k}=${v}\n`).join(''));
      container('running');
      fs.rmSync(path.join(root, 'next.mode'), { force: true });
    };
    const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
    const active = (u) => spawnSync('systemctl', ['--user', 'is-active', u], { encoding: 'utf8' }).stdout.trim();

    afterEach(() => { run(['down'], serveEnv()); stopUnits(); });

    it('serves the commit from an export with its own frozen offline install, on 127.0.0.1 at the served port, under the memory and time caps, and prints the URL last', async () => {
      await ready();
      const before = repoState();
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 0, r.out);
      const last = r.stdout.trim().split('\n').pop();
      assert.match(last, new RegExp(`^serve: ${sha().slice(0, 12)} at http://127\\.0\\.0\\.1:${servePort}/ \\(unit uls-serve-\\S+, memory cap 3G, log `));
      assert.strictEqual(await (await fetch(`http://127.0.0.1:${servePort}/`)).text(), 'fake next\n');
      const n = next();
      assert.deepStrictEqual(n.argv, ['dev', '-H', '127.0.0.1', '-p', String(servePort)]);
      assert.strictEqual(n.cwd, exportDir());
      assert.strictEqual(fs.readFileSync(path.join(exportDir(), 'README'), 'utf8'), 'fixture\n');
      assert.deepStrictEqual(stateOf('pnpm.argv').trim().split('\n'), ['install --frozen-lockfile --offline --ignore-scripts']);
      assert.strictEqual(stateOf('pnpm.cwd').trim(), exportDir());
      const [u] = units();
      const show = spawnSync('systemctl', ['--user', 'show', u, '-p', 'MemoryMax', '-p', 'RuntimeMaxUSec'], { encoding: 'utf8' }).stdout;
      assert.match(show, new RegExp(`^MemoryMax=${3 * 1024 ** 3}$`, 'm'));
      assert.match(show, /^RuntimeMaxUSec=4h$/m);
      assert.strictEqual(repoState(), before);
    });

    it('the served build reads the tool\'s database, the served URL, the sign-in keys and loopback redis from the env file, and a dummy for Pusher, the CDN and the preview service', async () => {
      await ready();
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 0, r.out);
      const { env } = next();
      assert.strictEqual(env.DATABASE_URL, url('127.0.0.1', port));
      assert.strictEqual(env.NEXTAUTH_URL, `http://127.0.0.1:${servePort}`);
      assert.strictEqual(env.NODE_ENV, 'development');
      assert.strictEqual(env.REDISHOST, '127.0.0.1');
      for (const k of [...PASSED, ...REDIS]) assert.strictEqual(env[k], PLANTED[k], k);
      for (const [k, v] of Object.entries(PLANTED)) {
        if (PASSED.includes(k) || REDIS.includes(k)) continue;
        assert.ok(env[k] !== undefined, `${k} is set`);
        assert.notStrictEqual(env[k], v, `${k} carries the env file's value`);
      }
      assert.match(env.NEXT_PUBLIC_PUSHER_CLUSTER, /dummy/);
      assert.match(env.CDN_ENDPOINT, /\.invalid$/);
      assert.match(env.PREVIEW_IMAGE_URL, /\.invalid$/);
      const mode = fs.statSync(path.join(root, 'stack-state', 'serve.env')).mode & 0o777;
      assert.strictEqual(mode, 0o600);
      for (const v of [...Object.values(PLANTED), PASSWORD, PASSWORD_ENCODED]) assert.strictEqual(r.out.includes(v), false, `output carries ${v.slice(0, 8)}…`);
    });

    it('a REDISHOST that is not loopback is not passed: the served build gets the dummy redis', async () => {
      await ready();
      setEnvLine('REDISHOST', '10.9.9.9');
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 0, r.out);
      const { env } = next();
      assert.strictEqual(env.REDISHOST, '127.0.0.1');
      assert.notStrictEqual(env.REDISPASSWORD, PLANTED.REDISPASSWORD);
    });

    it('status names the served commit and URL, and down stops the unit, ends the server and removes the export', async () => {
      await ready();
      assert.strictEqual(run(['serve', sha()], serveEnv()).status, 0);
      const [u] = units();
      const { pid } = next();
      const l = run(['status'], serveEnv()).stdout.split('\n').filter(Boolean);
      assert.strictEqual(l[5], `serve: ${sha().slice(0, 12)} at http://127.0.0.1:${servePort}/ (unit ${u})`);
      const d = run(['down'], serveEnv());
      assert.strictEqual(d.status, 0, d.out);
      assert.match(d.stdout, new RegExp(`^down: stopped serve \\(unit ${u}\\) and removed its export$`, 'm'));
      assert.notStrictEqual(active(u), 'active');
      assert.strictEqual(alive(pid), false, 'the served process is still running');
      assert.strictEqual(fs.existsSync(exportDir()), false);
      assert.strictEqual(fs.existsSync(path.join(root, 'stack-state', 'serve.env')), false);
      assert.strictEqual(run(['status'], serveEnv()).stdout.split('\n')[5], 'serve: not running');
    });

    const refusals = [
      ['no container of the tool\'s', () => fs.rmSync(path.join(root, 'state', 'exists')), {}, /not running; run up first/],
      ['a same-named container without the tool\'s label', () => container('running', 'x=1'), {}, /not running; run up first/],
      ['the tool\'s container stopped', () => container('exited'), {}, /not running; run up first/],
      ['the tool\'s container not publishing the URL\'s port', () => container('running', LABEL, `127.0.0.1:${port + 7}`), {}, /not publishing/],
      ['the tool\'s container not accepting connections', () => {}, { STUB_NOT_READY: '1' }, /not accepting connections/],
      ['a stored message id below the floor', () => {}, { STUB_LOW_IDS: '1' }, /below 900000000000001/],
      ['a next message id inside production\'s range', () => {}, { STUB_NEXT_ID: '41' }, /next message id is 41/],
      ['a next message id that cannot be read', () => {}, { STUB_NEXT_ID: 'x' }, /could not be read/],
    ];
    for (const [label, arrange, extra, message] of refusals) {
      it(`refuses with exit 2 and starts nothing: ${label}`, async () => {
        await ready();
        arrange();
        const r = run(['serve', sha()], serveEnv(extra));
        assert.strictEqual(r.status, 2, r.out);
        assert.match(r.stderr, message);
        assert.deepStrictEqual(units(), []);
        assert.strictEqual(fs.existsSync(exportDir()), false);
        assert.strictEqual(stateOf('pnpm.argv'), '');
        assert.strictEqual(next(), null);
      });
    }

    it('refuses with exit 2 a served port another listener holds, and a sha that is not a commit of the website repo', async () => {
      await ready();
      const held = await listenOn(net.createServer((c) => c.end()), 0);
      try {
        const r = run(['serve', sha()], serveEnv({ ULS_SERVE_PORT: String(held.address().port) }));
        assert.strictEqual(r.status, 2, r.out);
        assert.match(r.stderr, /held by another listener/);
      } finally { held.close(); }
      const bad = run(['serve', 'deadbeef'], serveEnv());
      assert.strictEqual(bad.status, 2, bad.out);
      assert.match(bad.stderr, /not a commit/);
      assert.deepStrictEqual(units(), []);
      assert.strictEqual(stateOf('pnpm.argv'), '');
    });

    it('refuses a second serve while one runs, naming it, and leaves the first serving', async () => {
      await ready();
      assert.strictEqual(run(['serve', sha()], serveEnv()).status, 0);
      const [u] = units();
      const r = run(['serve', sha()], serveEnv({ ULS_SERVE_PORT: String(await free()) }));
      assert.strictEqual(r.status, 2, r.out);
      assert.match(r.stderr, new RegExp(`already running \\(unit ${u}`));
      assert.strictEqual(active(u), 'active');
      assert.ok(fs.existsSync(exportDir()));
    });

    it('a listener that takes the served port after the check, during the install, fails the call naming it, and leaves no unit and no export', async () => {
      await ready();
      try {
        const r = run(['serve', sha()], serveEnv({ STUB_FOREIGN_PORT: String(servePort), STUB_NODE: process.execPath }));
        assert.ok(Number(stateOf('foreign.pid')) > 0, 'positive control: the foreign listener was started');
        assert.strictEqual(r.status, 1, r.out);
        assert.match(r.out, new RegExp(`another listener holds 127\\.0\\.0\\.1:${servePort}, not the serve unit`));
        assert.doesNotMatch(r.stdout, /^serve: \S+ at http/m);
        assert.deepStrictEqual(units(), []);
        assert.strictEqual(fs.existsSync(exportDir()), false);
        const answer = await new Promise((resolve, reject) => {
          let got = '';
          const c = net.connect(servePort, '127.0.0.1');
          c.on('data', (d) => { got += d; });
          c.on('end', () => resolve(got));
          c.on('error', reject);
        });
        assert.strictEqual(answer, 'FOREIGN', 'the foreign listener was disturbed');
      } finally { killForeign(); }
    });

    it('an export folder no unit owns is left as found by serve, which refuses naming it, and down removes it', async () => {
      await ready();
      fs.mkdirSync(exportDir(), { recursive: true });
      fs.writeFileSync(path.join(exportDir(), 'marker'), 'another call\n');
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 2, r.out);
      assert.match(r.stderr, /already exists with no unit/);
      assert.strictEqual(fs.readFileSync(path.join(exportDir(), 'marker'), 'utf8'), 'another call\n');
      assert.strictEqual(stateOf('pnpm.argv'), '');
      assert.deepStrictEqual(units(), []);
      const d = run(['down'], serveEnv());
      assert.strictEqual(d.status, 0, d.out);
      assert.match(d.stdout, /^down: removed a serve export that no unit owned$/m);
      assert.strictEqual(fs.existsSync(exportDir()), false);
    });

    it('a failed install leaves no export and no unit, and exits 1', async () => {
      await ready();
      const r = run(['serve', sha()], serveEnv({ STUB_PNPM_EXIT: '1' }));
      assert.strictEqual(r.status, 1, r.out);
      assert.match(r.out, /pnpm install in the export failed/);
      assert.match(r.out, /removed the export this call made/);
      assert.strictEqual(fs.existsSync(exportDir()), false);
      assert.deepStrictEqual(units(), []);
      assert.strictEqual(next(), null);
    });

    it('a server that ends before it listens fails the call, and the unit and export are gone', async () => {
      await ready();
      fs.writeFileSync(path.join(root, 'next.mode'), 'exit');
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 1, r.out);
      assert.match(r.out, /ended before it listened/);
      assert.strictEqual(fs.existsSync(exportDir()), false);
      assert.deepStrictEqual(units(), []);
    });

    for (const [signal, code] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) {
      it(`a ${signal} during the install removes the export that call made`, async () => {
        await ready();
        const r = await interrupted(['serve', sha()], serveEnv({ STUB_PNPM_HOLDS: '1' }), signal, 'pnpm.began', 'pnpm.go');
        assert.strictEqual(r.status, code, r.out);
        assert.strictEqual(fs.existsSync(exportDir()), false);
        assert.deepStrictEqual(units(), []);
      });
    }

    it('a unit that ended on its own is reported as ended, and the next serve clears what it left and serves', async () => {
      await ready();
      assert.strictEqual(run(['serve', sha()], serveEnv()).status, 0);
      const [u] = units();
      spawnSync('systemctl', ['--user', 'stop', u], { timeout: 30000 });
      assert.strictEqual(run(['status'], serveEnv()).stdout.split('\n')[5], `serve: unit ${u} has ended; down clears what it left`);
      const r = run(['serve', sha()], serveEnv());
      assert.strictEqual(r.status, 0, r.out);
      assert.match(r.stdout, new RegExp(`^serve: cleared what the ended unit ${u} left$`, 'm'));
      assert.notStrictEqual(units()[0], u);
    });
  });

  describe('images', () => {
    let imagesPort;
    const imagesEnv = () => ({ ULS_NODE: process.execPath, ULS_IMAGES_PORT: String(imagesPort), ULS_SERVE_TRIES: '30' });
    const get = (p) => fetch(`http://127.0.0.1:${imagesPort}${p}`);
    afterEach(() => { run(['down'], imagesEnv()); stopUnits(); });

    it('serves good, missing and delayed paths on 127.0.0.1 with no-store, and prints the URL last', async () => {
      await fresh();
      imagesPort = await free();
      const r = run(['images'], imagesEnv());
      assert.strictEqual(r.status, 0, r.out);
      assert.match(r.stdout.trim().split('\n').pop(), new RegExp(`^images: http://127\\.0\\.0\\.1:${imagesPort}/ `));
      const good = await get('/good/a.png');
      assert.strictEqual(good.status, 200);
      assert.strictEqual(good.headers.get('content-type'), 'image/png');
      assert.strictEqual(good.headers.get('cache-control'), 'no-store');
      const body = Buffer.from(await good.arrayBuffer());
      assert.deepStrictEqual([...body.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
      assert.deepStrictEqual([body.readUInt32BE(16), body.readUInt32BE(20)], [96, 96]);
      const other = Buffer.from(await (await get('/good/b.png')).arrayBuffer());
      assert.notDeepStrictEqual(other, body);
      for (const p of ['/missing/a.png', '/nothing', '/slow/60001/a.png', '/good/a.jpg']) {
        const miss = await get(p);
        assert.strictEqual(miss.status, 404, p);
        assert.strictEqual(miss.headers.get('cache-control'), 'no-store', p);
      }
      const slow = await get('/slow/1/a.png');
      assert.strictEqual(slow.status, 200);
      assert.strictEqual(slow.headers.get('cache-control'), 'no-store');
      assert.deepStrictEqual(Buffer.from(await slow.arrayBuffer()), body);
    });

    it('status names it, and down stops it and frees the port', async () => {
      await fresh();
      imagesPort = await free();
      assert.strictEqual(run(['images'], imagesEnv()).status, 0);
      const [u] = units();
      assert.strictEqual(run(['status'], imagesEnv()).stdout.split('\n')[6], `images: http://127.0.0.1:${imagesPort}/ (unit ${u})`);
      const d = run(['down'], imagesEnv());
      assert.strictEqual(d.status, 0, d.out);
      assert.match(d.stdout, new RegExp(`^down: stopped images \\(unit ${u}\\)$`, 'm'));
      await assert.rejects(get('/good/a.png'));
      assert.strictEqual(run(['status'], imagesEnv()).stdout.split('\n')[6], 'images: not running');
    });

    it('a listener that takes the port after the check, while the unit starts, fails the call naming it, and leaves no unit', async () => {
      await fresh();
      imagesPort = await free();
      try {
        const r = run(['images'], { ...imagesEnv(), ULS_SYSTEMD_RUN: path.join(bin, 'systemd-run'), STUB_FOREIGN_PORT: String(imagesPort), STUB_NODE: process.execPath });
        assert.ok(Number(stateOf('foreign.pid')) > 0, 'positive control: the foreign listener was started');
        assert.strictEqual(r.status, 1, r.out);
        assert.match(r.out, new RegExp(`another listener holds 127\\.0\\.0\\.1:${imagesPort}, not the images unit`));
        assert.doesNotMatch(r.stdout, /^images: http/m);
        assert.deepStrictEqual(units(), []);
      } finally { killForeign(); }
    });

    it('refuses with exit 2 a port another listener holds, and a second start while one runs', async () => {
      await fresh();
      const held = await listenOn(net.createServer((c) => c.end()), 0);
      try {
        imagesPort = held.address().port;
        const r = run(['images'], imagesEnv());
        assert.strictEqual(r.status, 2, r.out);
        assert.match(r.stderr, /held by another listener/);
        assert.deepStrictEqual(units(), []);
      } finally { held.close(); }
      imagesPort = await free();
      assert.strictEqual(run(['images'], imagesEnv()).status, 0);
      const r = run(['images'], imagesEnv());
      assert.strictEqual(r.status, 2, r.out);
      assert.match(r.stderr, /already running/);
    });
  });

  describe('image server', () => {
    const IMAGE_SERVER = path.join(__dirname, 'uat-local-stack', 'image-server.js');
    const zlib = require('node:zlib');
    const start = async (args) => {
      const child = spawn(process.execPath, [IMAGE_SERVER, ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
      let out = '';
      let err = '';
      child.stdout.on('data', (d) => { out += d; });
      child.stderr.on('data', (d) => { err += d; });
      const closed = new Promise((resolve) => child.on('close', (code, signal) => resolve({ code, signal })));
      const port = await new Promise((resolve, reject) => {
        const t = setInterval(() => { const m = /^listening (\d+)$/m.exec(out); if (m) { clearInterval(t); resolve(Number(m[1])); } }, 10);
        closed.then(() => { clearInterval(t); reject(new Error(`exited before it listened: ${err}`)); });
      });
      return { child, port, closed, err: () => err };
    };
    const cli = (args) => spawnSync(process.execPath, [IMAGE_SERVER, ...args], { encoding: 'utf8', timeout: 10000 });
    const chunks = (buf) => {
      const out = [];
      let at = 8;
      while (at < buf.length) {
        const len = buf.readUInt32BE(at);
        const type = buf.toString('ascii', at + 4, at + 8);
        const data = buf.subarray(at + 8, at + 8 + len);
        const crc = buf.readUInt32BE(at + 8 + len);
        out.push({ type, data, crcOk: crc === (zlib.crc32(buf.subarray(at + 4, at + 8 + len)) >>> 0) });
        at += 12 + len;
      }
      return out;
    };

    it('every PNG decodes: each chunk\'s length and CRC hold, IHDR is 96x96 8-bit RGB, and IDAT inflates to 96 unfiltered rows of one colour', async () => {
      const s = await start(['--port', '0']);
      try {
        for (const name of ['a', 'b', 'longer-name.1']) {
          const buf = Buffer.from(await (await fetch(`http://127.0.0.1:${s.port}/good/${name}.png`)).arrayBuffer());
          const c = chunks(buf);
          assert.deepStrictEqual(c.map((x) => x.type), ['IHDR', 'IDAT', 'IEND'], name);
          assert.ok(c.every((x) => x.crcOk), `${name}: a chunk's CRC does not hold`);
          const ihdr = c[0].data;
          assert.strictEqual(ihdr.length, 13);
          assert.deepStrictEqual([ihdr.readUInt32BE(0), ihdr.readUInt32BE(4), ...ihdr.subarray(8)], [96, 96, 8, 2, 0, 0, 0]);
          assert.strictEqual(c[2].data.length, 0);
          const raw = zlib.inflateSync(c[1].data);
          assert.strictEqual(raw.length, 96 * (1 + 96 * 3));
          const px = raw.subarray(1, 4);
          for (let y = 0; y < 96; y += 1) {
            const row = raw.subarray(y * 289, (y + 1) * 289);
            assert.strictEqual(row[0], 0, `${name}: row ${y} filter`);
            for (let x = 0; x < 96; x += 1) assert.ok(row.subarray(1 + x * 3, 4 + x * 3).equals(px), `${name}: pixel ${x},${y}`);
          }
        }
      } finally { s.child.kill(); await s.closed; }
    });

    it('routes: a good path answers at once, a slow path waits up to 60000 ms, and every other path or method is a 404', () => {
      const { route } = require(IMAGE_SERVER);
      assert.deepStrictEqual(route('/good/a.png'), { status: 200, name: 'a', delay: 0 });
      assert.deepStrictEqual(route('/slow/60000/a.png'), { status: 200, name: 'a', delay: 60000 });
      assert.deepStrictEqual(route('/slow/0/b.png'), { status: 200, name: 'b', delay: 0 });
      for (const p of ['/slow/60001/a.png', '/slow/123456/a.png', '/missing/a.png', '/good/a.jpg', '/good/../a.png', '/', '/good/a.png/x']) {
        assert.deepStrictEqual(route(p), { status: 404 }, p);
      }
    });

    it('a slow path answers when its delay has passed on the clock and not a millisecond before, and a good or zero-delay path answers at once', async (t) => {
      const http = require('node:http');
      const { once } = require('node:events');
      const { serve, png } = require(IMAGE_SERVER);
      t.mock.timers.enable({ apis: ['setTimeout'] });
      const server = await serve(0);
      const ask = (p) => new Promise((resolve, reject) => {
        http.get({ host: '127.0.0.1', port: server.address().port, path: p, agent: false }, (res) => {
          const parts = [];
          res.on('data', (d) => parts.push(d));
          res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(parts) }));
        }).on('error', reject);
      });
      try {
        const slowAnswer = ask('/slow/700/a.png');
        const [, slowRes] = await once(server, 'request');
        assert.strictEqual(slowRes.writableEnded, false, 'answered before the clock moved');
        t.mock.timers.tick(699);
        assert.strictEqual(slowRes.writableEnded, false, 'answered at 699 ms of a 700 ms delay');
        t.mock.timers.tick(1);
        assert.strictEqual(slowRes.writableEnded, true, 'not answered at 700 ms');
        const slow = await slowAnswer;
        assert.strictEqual(slow.status, 200);
        assert.deepStrictEqual(slow.body, png('a'));
        for (const p of ['/slow/0/b.png', '/good/b.png']) {
          const answer = ask(p);
          const [, res] = await once(server, 'request');
          assert.strictEqual(res.writableEnded, true, `${p} waited on the clock`);
          const got = await answer;
          assert.strictEqual(got.status, 200, p);
          assert.deepStrictEqual(got.body, png('b'), p);
        }
      } finally {
        server.closeAllConnections();
        await new Promise((resolve) => server.close(resolve));
      }
    });

    it('HEAD answers like GET with no body, and a method other than GET or HEAD is a 404 with no-store', async () => {
      const s = await start(['--port', '0']);
      try {
        const head = await fetch(`http://127.0.0.1:${s.port}/good/a.png`, { method: 'HEAD' });
        assert.strictEqual(head.status, 200);
        assert.strictEqual(head.headers.get('content-type'), 'image/png');
        assert.ok(Number(head.headers.get('content-length')) > 0);
        assert.strictEqual((await head.arrayBuffer()).byteLength, 0);
        const missHead = await fetch(`http://127.0.0.1:${s.port}/missing/a.png`, { method: 'HEAD' });
        assert.strictEqual(missHead.status, 404);
        assert.strictEqual((await missHead.arrayBuffer()).byteLength, 0);
        const miss = await fetch(`http://127.0.0.1:${s.port}/missing/a.png`);
        assert.strictEqual(await miss.text(), 'not found\n');
        for (const method of ['POST', 'PUT', 'DELETE']) {
          const r = await fetch(`http://127.0.0.1:${s.port}/good/a.png`, { method });
          assert.strictEqual(r.status, 404, method);
          assert.strictEqual(r.headers.get('cache-control'), 'no-store', method);
        }
      } finally { s.child.kill(); await s.closed; }
    });

    it('listens on 127.0.0.1 alone, prints its port, and exits 0 on SIGTERM, SIGINT or SIGHUP even with a delayed reply open', async () => {
      for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) {
        const s = await start(['--port', '0']);
        const pending = fetch(`http://127.0.0.1:${s.port}/slow/60000/a.png`).catch(() => 'closed');
        await new Promise((resolve) => setTimeout(resolve, 100));
        s.child.kill(sig);
        const end = await s.closed;
        assert.deepStrictEqual(end, { code: 0, signal: null }, sig);
        assert.strictEqual(await pending, 'closed', sig);
      }
      const s = await start(['--port', '0']);
      try {
        const lan = Object.values(os.networkInterfaces()).flat().find((i) => i && i.family === 'IPv4' && !i.internal);
        if (lan) await assert.rejects(fetch(`http://${lan.address}:${s.port}/good/a.png`));
      } finally { s.child.kill(); await s.closed; }
    });

    it('its command line: --help exits 0 with the usage, a malformed one exits 2, and a held port exits 1 naming it', async () => {
      for (const flag of ['-h', '--help']) {
        const r = cli([flag]);
        assert.strictEqual(r.status, 0, flag);
        assert.match(r.stdout, /^usage: node image-server\.js --port <n>/);
        assert.match(r.stdout, /Review state: /);
      }
      for (const args of [[], ['--port'], ['--port', 'x'], ['--port', '65536'], ['--port', '123456'], ['--pork', '1'], ['--port', '1', 'extra'], ['-h', 'extra']]) {
        const r = cli(args);
        assert.strictEqual(r.status, 2, JSON.stringify(args));
        assert.match(r.stderr, /^image-server: usage:/, JSON.stringify(args));
        assert.strictEqual(r.stdout, '', JSON.stringify(args));
      }
      const top = await new Promise((resolve) => {
        const child = spawn(process.execPath, [IMAGE_SERVER, '--port', '65535'], { stdio: ['ignore', 'pipe', 'pipe'] });
        let out = '';
        child.stdout.on('data', (d) => { out += d; if (/^listening 65535$/m.test(out)) child.kill(); });
        child.on('close', (code) => resolve({ code, out }));
      });
      assert.notStrictEqual(top.code, 2, 'port 65535 is refused as malformed');
      const held = await listenOn(net.createServer(), 0);
      try {
        const p = held.address().port;
        const r = await new Promise((resolve) => {
          const child = spawn(process.execPath, [IMAGE_SERVER, '--port', String(p)], { stdio: ['ignore', 'pipe', 'pipe'] });
          let err = '';
          child.stderr.on('data', (d) => { err += d; });
          child.on('close', (code) => resolve({ code, err }));
        });
        assert.strictEqual(r.code, 1);
        assert.strictEqual(r.err, `image-server: cannot listen on 127.0.0.1:${p} (EADDRINUSE)\n`);
      } finally { held.close(); }
    });
  });

  describe('AC-8.8 / D-16 stubs are found whatever the temp path holds', () => {
    it('with the fixture under a folder named with a colon, every docker and prisma the verbs run is the fixture stub', async () => {
      const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'uls-colon-'));
      const saved = { root, bin };
      try {
        const colon = path.join(parent, 'a:b');
        fs.mkdirSync(colon);
        root = setup(colon);
        bin = path.join(root, 'bin');
        assert.ok(root.includes(':'), 'positive control: the fixture path holds a colon');
        await fresh();
        const status = run(['status']);
        const up = run(['up']);
        assert.ok(docker().length > 0, 'the stub docker was called');
        assert.strictEqual(status.status, 0, status.out);
        assert.strictEqual(up.status, 0, up.out);
        assert.ok(dockerVerbs().includes('inspect') && dockerVerbs().includes('run'), `stub docker saw ${dockerVerbs().join(',')}`);
        assert.ok(prisma().some((l) => l.startsWith('db push')), 'the stub prisma was called');
      } finally {
        ({ root, bin } = saved);
        fs.rmSync(parent, { recursive: true, force: true });
      }
    });
  });
});

const REAL_DOCKER = process.env.ULS_REAL_DOCKER === '1'
  && spawnSync('docker', ['info'], { stdio: 'ignore', timeout: 30000 }).status === 0;

describe('uat-local-stack.sh against real docker', { skip: REAL_DOCKER ? false : 'opt in with ULS_REAL_DOCKER=1 where docker is present' }, () => {
  const prefix = 'uls-realtest-';
  const name = `${prefix}${process.pid}-${Math.random().toString(16).slice(2, 10)}`;
  let dir;
  let cid = '';
  const docker = (args, opts = {}) => spawnSync('docker', args, { encoding: 'utf8', timeout: 60000, ...opts });
  const idOf = (n) => { const r = docker(['inspect', '--type', 'container', '--format', '{{.Id}}', n]); return r.status === 0 ? r.stdout.trim() : ''; };
  const watched = () => { const r = docker(['inspect', '--type', 'container', '--format', '{{.Id}} {{.State.Status}} {{.State.StartedAt}}', NAME]); return r.status === 0 ? r.stdout.trim() : 'absent'; };
  const removeMine = () => {
    const id = cid || idOf(name);
    if (id) docker(['rm', '-fv', id]);
    if (dir) fs.rmSync(dir, { recursive: true, force: true });
  };
  const onSignal = (sig) => { removeMine(); process.kill(process.pid, sig); };
  const handlers = Object.fromEntries(['SIGTERM', 'SIGINT', 'SIGHUP'].map((sig) => [sig, () => { for (const [k, h] of Object.entries(handlers)) process.off(k, h); onSignal(sig); }]));
  let before0;
  let port;
  const run = (args) => {
    const r = spawnSync('bash', [SCRIPT, ...args], {
      encoding: 'utf8',
      timeout: 240000,
      env: {
        PATH: '/usr/local/bin:/usr/bin:/bin',
        HOME: process.env.HOME,
        ULS_NAME: name,
        ULS_ENV_FILE: path.join(dir, '.env.local'),
        ULS_STATE: path.join(dir, 'state'),
      },
    });
    return { status: r.status, out: `${r.stdout}${r.stderr}`, stdout: r.stdout };
  };
  const psql = (sql) => docker(['exec', '-e', 'PGPASSWORD=realtest-pw', name, 'psql', '-v', 'ON_ERROR_STOP=1', '-U', 'hooksuser', '-d', 'railway', '-tAc', sql]);

  before(async () => {
    for (const [k, h] of Object.entries(handlers)) process.on(k, h);
    process.on('exit', removeMine);
    const stale = docker(['ps', '-a', '--filter', `name=^${prefix}`, '--format', '{{.ID}} {{.Names}}']).stdout.split('\n').filter(Boolean);
    for (const line of stale) {
      const [id, n] = line.split(' ');
      const pid = Number(n.slice(prefix.length).split('-')[0]);
      let living = true;
      try { process.kill(pid, 0); } catch { living = false; }
      if (!living) docker(['rm', '-fv', id]);
    }
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'uls-real-'));
    port = await free();
    fs.writeFileSync(path.join(dir, '.env.local'), `DATABASE_URL="postgresql://hooksuser:realtest-pw@127.0.0.1:${port}/railway?schema=public"\nREDISHOST=127.0.0.1\nREDISPORT=1\n`);
    before0 = watched();
  });

  after(() => {
    removeMine();
    for (const [k, h] of Object.entries(handlers)) process.off(k, h);
    process.off('exit', removeMine);
  });

  it('a fresh up --seed on a real postgres:16 prints next id 900000000000002, and a reuse holding an id-1 message exits 1 and leaves the container as found', async () => {
    assert.notStrictEqual(name, NAME);
    const up = run(['up', '--seed']);
    assert.strictEqual(up.status, 0, up.out);
    cid = idOf(name);
    assert.ok(cid, 'the container was not created under its own name');
    assert.match(up.stdout, /^message ids: next 900000000000002$/m);
    assert.match(up.stdout, new RegExp(`^container: ${name} ready at 127\\.0\\.0\\.1:${port}$`, 'm'));
    const low = psql(`insert into "Messages"(id,fk_users_id,"createdAt","updatedAt",name,data,position) values (1,1,now(),now(),'low','{}'::jsonb,0)`);
    assert.strictEqual(low.status, 0, low.stderr);
    const reuse = run(['up']);
    assert.strictEqual(reuse.status, 1, reuse.out);
    assert.match(reuse.out, /below 900000000000001 \(count: 1\)/);
    assert.strictEqual(idOf(name), cid, 'the reused container was replaced or removed');
    const down = run(['down']);
    assert.strictEqual(down.status, 0, down.out);
    assert.strictEqual(idOf(name), '', 'down left the container');
    cid = '';
    assert.strictEqual(watched(), before0, `${NAME} changed during the case`);
  });
});
