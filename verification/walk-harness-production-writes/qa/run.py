import os, signal, subprocess, sys, tempfile, shutil
# QA Phase 2 driver (walk-harness-production-writes). Copy of kill-round/run.py with two changes: the run is network-isolated
# (unshare -rn, loopback up, then every capability dropped by setpriv so the namespace's root has no permission override)
# and gets a private short TMPDIR, removed at the end, so its sweep and logs touch no other run's /tmp.
# usage: run.py <export dir> <out prefix> [test-name-pattern]   env passes through (WALK_HARNESS_TIMED=1 for the timed set)
# output to <out>.stdout/.stderr/.exit; the run's process group is killed at 600 s (counts as killed-by-timeout).
d, out = sys.argv[1], sys.argv[2]
pat = ['--test-name-pattern', sys.argv[3]] if len(sys.argv) > 3 else []
tmp = tempfile.mkdtemp(prefix='qa-wh-', dir='/tmp')
inner = 'ip link set lo up && exec setpriv --bounding-set=-all --inh-caps=-all node --test ' + ' '.join("'" + a.replace("'", "'\\''") + "'" for a in pat) + ' tools/walkHarness.test.js'
env = dict(os.environ, TMPDIR=tmp)
with open(out + '.stdout', 'wb') as o, open(out + '.stderr', 'wb') as e:
    p = subprocess.Popen(['unshare', '-rn', 'sh', '-c', inner], cwd=d, stdout=o, stderr=e, start_new_session=True, env=env)
    try: code = p.wait(timeout=600)
    except subprocess.TimeoutExpired: os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed-by-timeout'
left = sorted(os.listdir(tmp))
shutil.rmtree(tmp, ignore_errors=True)
open(out + '.exit', 'w').write(f'{code}\n')
open(out + '.tmpdir-left', 'w').write('\n'.join(left) + '\n')
print(code)
