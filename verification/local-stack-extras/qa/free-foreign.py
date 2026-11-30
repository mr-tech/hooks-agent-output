# QA instrument: the free-port race handoff's falsity signature. Rewrites `free` in an export of
# tools/uatLocalStack.test.js so that every port it returns is held by a foreign listener from pick
# onward (bound right after free's own close, kept open, unref'd). Exact-once replacement.
import sys
p = sys.argv[1]
src = open(p, encoding="utf-8").read()
old = """  await new Promise((resolve) => s.close(resolve));
  return port;
};"""
new = """  await new Promise((resolve) => s.close(resolve));
  const foreign = net.createServer((c) => c.end('FOREIGN'));
  await new Promise((resolve, reject) => { foreign.once('error', reject); foreign.listen(port, '127.0.0.1', resolve); });
  foreign.unref();
  return port;
};"""
assert src.count(old) == 1, src.count(old)
open(p, "w", encoding="utf-8").write(src.replace(old, new))
print("applied")
