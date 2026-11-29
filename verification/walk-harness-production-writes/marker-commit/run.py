import os, signal, subprocess, sys
# usage: run.py <export dir> <out prefix> [test-name-pattern]; node --test in the export, output to files, process group killed at 400 s
d, out = sys.argv[1], sys.argv[2]
cmd = ['node', '--test'] + (['--test-name-pattern', sys.argv[3]] if len(sys.argv) > 3 else []) + ['tools/walkHarness.test.js']
with open(out + '.stdout', 'wb') as o, open(out + '.stderr', 'wb') as e:
    p = subprocess.Popen(cmd, cwd=d, stdout=o, stderr=e, start_new_session=True)
    try: code = p.wait(timeout=400)
    except subprocess.TimeoutExpired: os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed-by-timeout'
open(out + '.exit', 'w').write(f'{code}\n'); print(code)
