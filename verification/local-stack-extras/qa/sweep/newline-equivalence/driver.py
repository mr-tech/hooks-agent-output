# Drives write_serve_env's python (extracted from tools/uat-local-stack.sh at 65a3a181) and its newline-guard-removed
# mutant over an env file whose lines carry \r, \v, \f, \x1c, \x85 and U+2028 inside values. Equivalent iff both exit
# alike and write identical files. Usage: driver.py <orig.py> <mut.py> <workdir>
import subprocess, sys, os
o, m, w = sys.argv[1:4]
os.makedirs(w, exist_ok=True)
src = os.path.join(w, "env.local")
with open(src, "w", encoding="utf-8", newline="") as fh:
    fh.write('DATABASE_URL="postgresql://u:p@127.0.0.1:5432/d"\n')
    fh.write("DISCORD_BOT_TOKEN=tok\rPUSHER_SECRET=injected-cr\n")
    fh.write("NEXTAUTH_SECRET=a\x0bb\x0cc\x1cd\n")
    fh.write("DISCORD_CLIENT_SECRET=x\x85CDN_SECRET=injected-nel\n")
    fh.write("DISCORD_URL=https://d.example/ CDN_KEY=injected-ls\n")
res = {}
for tag, script in (("orig", o), ("mut", m)):
    dest = os.path.join(w, f"serve-{tag}.env")
    r = subprocess.run([sys.executable, "-I", script, src, dest, "postgresql://u:p@127.0.0.1:5432/d", "http://127.0.0.1:3000"], capture_output=True)
    body = open(dest, "rb").read() if os.path.exists(dest) else None
    res[tag] = (r.returncode, body)
    injected = [k for k in (b"injected-cr", b"injected-nel", b"injected-ls") if body and k in body]
    lines = body.count(b"\n") if body else None
    print(f"{tag}: rc={r.returncode} lines={lines} injected_values_present={[k.decode() for k in injected]}")
print("identical:", res["orig"] == res["mut"])
