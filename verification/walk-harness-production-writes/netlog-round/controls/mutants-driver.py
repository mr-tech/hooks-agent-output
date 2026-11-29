import json, os, re, shlex, shutil, signal, subprocess, sys
# usage: mutants-driver.py <sha> <mutants.json> <shard k> <of n> <out dir>
R = '/usr/local/bin/hooks/agent-output'
sha, mfile, k, n, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
mutants = [m for i, m in enumerate(json.load(open(mfile))) if i % n == k]
os.makedirs(out, exist_ok=True)
def run(tag, patch):
    safe = re.sub(r'[^A-Za-z0-9._-]', '_', tag)
    d = os.path.join(out, 'x-' + safe); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(f"git -C {shlex.quote(R)} archive {shlex.quote(sha)} tools/walk-harness tools/walkHarness.test.js | tar -x -C {shlex.quote(d)}", shell=True, check=True)
    os.symlink(f'{R}/tools/walk-harness/node_modules', f'{d}/tools/walk-harness/node_modules')
    if patch:
        f = os.path.join(d, patch['file']); s = open(f).read()
        if s.count(patch['old']) != 1: shutil.rmtree(d, ignore_errors=True); return {'id': tag, 'outcome': 'BAD-PATCH'}
        open(f, 'w').write(s.replace(patch['old'], patch['new']))
    log = os.path.join(out, safe)
    with open(log + '.stdout', 'wb') as o, open(log + '.stderr', 'wb') as e:
        p = subprocess.Popen(['node', '--test', 'tools/walkHarness.test.js'], cwd=d, stdout=o, stderr=e, start_new_session=True)
        try: code = p.wait(timeout=400)
        except subprocess.TimeoutExpired: os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed-by-timeout'
    txt = open(log + '.stdout', encoding='utf8', errors='replace').read()
    cnt = {c: next((l.split()[-1] for l in txt.splitlines() if l.startswith('ℹ ' + c + ' ')), '?') for c in ('tests', 'pass', 'fail')}
    tail = txt.split('✖ failing tests:')[-1] if '✖ failing tests:' in txt else ''
    failing = [l[2:].rsplit(' (', 1)[0] for l in tail.splitlines() if l.startswith('✖ ')]
    shutil.rmtree(d, ignore_errors=True)
    return {'id': tag, 'exit': code, **cnt, 'outcome': ('CONTROL' if not patch else ('KILLED' if code != 0 else 'SURVIVED')), 'failing': failing}
done = set(sys.argv[6].split(',')) if len(sys.argv) > 6 and sys.argv[6] else set()
rows = [] if done else [run(f'control-{k}', None)]
if rows: print(json.dumps(rows[-1]), flush=True)
for m in mutants:
    if m['id'] in done: continue
    rows.append({**run(m['id'], m), 'op': m['op'], 'line': m['line'], 'text': m['text'][:160]}); print(json.dumps(rows[-1]), flush=True)
json.dump(rows, open(os.path.join(out, 'table.json'), 'w'), indent=1)
