import json, os, shutil, signal, subprocess, sys
R = '/usr/local/bin/hooks/agent-output'; SHA = sys.argv[1]; OUT = sys.argv[2]; only = sys.argv[3:] 
H = 'tools/walk-harness/walk-harness.js'
C = json.load(open(os.path.join(os.path.dirname(__file__), 'controls.json')))
os.makedirs(OUT, exist_ok=True)
rows = []
for c in C:
    if only and c['id'] not in only: continue
    d = os.path.join(OUT, 'x-' + c['id'])
    shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(f"git -C {R} archive {SHA} tools/walk-harness tools/walkHarness.test.js | tar -x -C {d}", shell=True, check=True)
    os.symlink(f'{R}/tools/walk-harness/node_modules', f'{d}/tools/walk-harness/node_modules')
    f = os.path.join(d, H); s = open(f).read()
    n = s.count(c['old'])
    if n != 1: rows.append([c['id'], 'BAD-PATCH', n]); continue
    open(f, 'w').write(s.replace(c['old'], c['new']))
    log = os.path.join(OUT, c['id'])
    with open(log + '.stdout', 'wb') as o, open(log + '.stderr', 'wb') as e:
        p = subprocess.Popen(['node', '--test', f"--test-name-pattern={c['pattern']}", 'tools/walkHarness.test.js'], cwd=d, stdout=o, stderr=e, start_new_session=True)
        try: code = p.wait(timeout=300)
        except subprocess.TimeoutExpired: os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed'
    txt = open(log + '.stdout', encoding='utf8', errors='replace').read()
    cnt = {k: next((l.split()[-1] for l in txt.splitlines() if l.startswith('ℹ ' + k + ' ')), '?') for k in ('tests', 'pass', 'fail')}
    rows.append([c['id'], code, cnt['tests'], cnt['pass'], cnt['fail']])
    shutil.rmtree(d, ignore_errors=True)
    print(json.dumps(rows[-1]), flush=True)
json.dump(rows, open(os.path.join(OUT, 'summary.json'), 'w'), indent=1)
