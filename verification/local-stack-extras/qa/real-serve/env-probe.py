# QA instrument: reads the environment of every process in a running serve unit's cgroup and checks it against the
# owner's selection (rulings 2026-11-29T23:26:31Z). Prints key names, booleans and the tool's own dummy literals only;
# never a value read from .env.local. Usage: env-probe.py <unit> <env.local path>
import subprocess, sys
from urllib.parse import urlsplit
unit, envlocal = sys.argv[1:3]
cg = subprocess.run(["systemctl", "--user", "show", "-p", "ControlGroup", "--value", unit], capture_output=True, text=True).stdout.strip()
pids = []
import os
for root, dirs, files in os.walk("/sys/fs/cgroup" + cg):
    if "cgroup.procs" in files:
        pids += [int(x) for x in open(os.path.join(root, "cgroup.procs")).read().split()]
def parse(path):
    out = {}
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if not line or line.startswith("#"): continue
        if line.startswith("export "): line = line[7:].lstrip()
        k, s, v = line.partition("=")
        if s:
            v = v.strip()
            if len(v) >= 2 and v[0] == v[-1] and v[0] in "'\"": v = v[1:-1]
            out[k.strip()] = v
    return out
local = parse(envlocal)
DUMMY_KEYS = ["CDN_KEY", "CDN_SECRET", "CDN_BUCKET", "CDN_ENDPOINT", "NEXT_PUBLIC_CDN_HOST", "PREVIEW_IMAGE_URL", "PREVIEW_IMAGE_API_KEY",
              "PUSHER_APP_ID", "PUSHER_SECRET", "NEXT_PUBLIC_PUSHER_KEY", "NEXT_PUBLIC_PUSHER_CLUSTER", "DISCORD_PUBLIC_KEY",
              "ENCRYPTION_KEY", "ENCRYPTION_IV", "HOOKS_API_TOKEN"]
PASSED = ["NEXT_PUBLIC_DISCORD_CLIENT_ID", "DISCORD_CLIENT_SECRET", "NEXTAUTH_SECRET", "DISCORD_URL", "DISCORD_BOT_TOKEN"]
REDIS = ["REDISHOST", "REDISPORT", "REDISUSER", "REDISPASSWORD"]
SAFE_LITERALS = {"dummy", "https://cdn.dummy.invalid", "cdn.dummy.invalid", "https://preview.dummy.invalid"}
print(f"unit {unit} cgroup {cg} pids {len(pids)}")
seen_node = 0
for pid in pids:
    try:
        cmd = open(f"/proc/{pid}/cmdline", "rb").read().split(b"\0")[0].decode()
        env = dict(x.split("=", 1) for x in open(f"/proc/{pid}/environ", "rb").read().decode(errors="replace").split("\0") if "=" in x)
    except OSError as e:
        print(f"pid {pid}: unreadable ({e.__class__.__name__})"); continue
    if not cmd.endswith("node"): continue
    seen_node += 1
    print(f"-- pid {pid} {cmd} keys={len(env)}")
    for k in PASSED + REDIS:
        print(f"  {k}: present={k in env} equals_env_local={k in env and k in local and env[k] == local[k]}")
    for k in DUMMY_KEYS:
        v = env.get(k)
        shown = v if v in SAFE_LITERALS else "<not a tool literal>"
        print(f"  {k}: value={shown if v is not None else '<absent>'} equals_env_local={v is not None and k in local and v == local[k]}")
    print(f"  NEXTAUTH_URL: {env.get('NEXTAUTH_URL')}")
    d = env.get("DATABASE_URL")
    if d:
        p = urlsplit(d)
        print(f"  DATABASE_URL: host={p.hostname} port={p.port} equals_env_local={d == local.get('DATABASE_URL')}")
    else:
        print("  DATABASE_URL: <absent>")
    secretish = [k for k in env if any(t in k for t in ("SECRET", "TOKEN", "KEY", "PASSWORD", "PUSHER", "CDN", "PREVIEW"))]
    extra = sorted(set(secretish) - set(PASSED + REDIS + DUMMY_KEYS))
    print(f"  other credential-shaped keys in env: {extra}")
    leaked = sorted(k for k in env if k in local and k not in PASSED + REDIS + ["DATABASE_URL", "NODE_ENV", "NEXTAUTH_URL"] and env[k] == local[k] and env[k] not in SAFE_LITERALS)
    print(f"  keys whose value equals .env.local outside the passed set: {leaked}")
print(f"node processes read: {seen_node}")
