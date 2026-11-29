# usage: exitprobe.py <harness tools dir> <out file> ; runs the CLI on a loopback page, signals it mid-step, reports leftover log dirs
import http.server, json, os, re, signal, subprocess, sys, tempfile, threading, time
tools, report = sys.argv[1], sys.argv[2]
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = b'{}' if self.path.startswith('/api/auth/session') else b'<p>x</p>'
        self.send_response(200); self.send_header('content-type', 'application/json' if body == b'{}' else 'text/html'); self.end_headers(); self.wfile.write(body)
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]
work = tempfile.mkdtemp(prefix='exitprobe-')
steps = os.path.join(work, 'steps.js')
open(steps, 'w').write("module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [{ id: 'wait', run: async (c) => { await c.page.goto(c.url('/')); await new Promise((r) => setTimeout(r, 60000)); return { pass: true }; } }] };")
def own_log_dir(root):
    parent = {}
    for pid in os.listdir('/proc'):
        if not pid.isdigit(): continue
        try: parent[int(pid)] = int(open(f'/proc/{pid}/stat').read().rsplit(')', 1)[1].split()[1])
        except (OSError, IndexError, ValueError): pass
    def under(pid):
        while pid in parent and pid > 1:
            if pid == root: return True
            pid = parent[pid]
        return False
    for pid in parent:
        if pid == root or not under(pid): continue
        try: text = open(f'/proc/{pid}/cmdline', 'rb').read().replace(b'\0', b' ').decode(errors='replace')
        except OSError: continue
        m = re.search(r'--log-net-log=(\S+)', text)
        if m: return os.path.dirname(m.group(1))
    return None
rows = []
tmp = tempfile.gettempdir()
for sig in (signal.SIGTERM, signal.SIGHUP, signal.SIGINT):
    out = os.path.join(work, f'out-{sig.name}')
    p = subprocess.Popen(['node', os.path.join(tools, 'walk-harness', 'walk-harness.js'), '--steps', steps, '--base', f'http://127.0.0.1:{port}', '--mode', 'signed-out', '--out', out, '--step-timeout', '90'], stdout=subprocess.PIPE, stderr=subprocess.PIPE, start_new_session=True)
    own = None
    for _ in range(300):
        own = own_log_dir(p.pid)
        if own and os.path.exists(os.path.join(own, 'netlog.json')): break
        time.sleep(0.1)
    time.sleep(2)
    os.kill(p.pid, sig)
    try: code = p.wait(timeout=150)
    except subprocess.TimeoutExpired: os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed'
    left = bool(own) and os.path.exists(own)
    rows.append({'signal': sig.name, 'exit': code, 'ownLogDirFound': bool(own), 'ownLogDirLeft': left})
    if left: subprocess.run(['rm', '-rf', '--', own])
json.dump(rows, open(report, 'w'), indent=1)
subprocess.run(['rm', '-rf', '--', work])
print(json.dumps(rows))
