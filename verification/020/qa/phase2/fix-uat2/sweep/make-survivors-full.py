import json

BASE = "/usr/local/bin/hooks/agent-output/verification/020/qa/phase2/fix-uat2/sweep"
NARROWED = BASE + "/narrowed-5b06c2e.json"
TABLE = BASE + "/run-narrowed/mutation-table-5b06c2eb684200433b757fdd8ee287df97fd4817-20261127T232626Z-p3256836.json"
OUT = BASE + "/survivors-full-5b06c2e.json"

table = json.load(open(TABLE))
survivor_ids = [
    m["id"] for m in table["mutants"]
    if m.get("outcome") != "KILLED" and m.get("controlPassed") is True
]

mutants = json.load(open(NARROWED))
picked = []
for m in mutants:
    if m["id"] in survivor_ids:
        obj = {k: v for k, v in m.items() if k != "tests"}
        picked.append(obj)

missing = set(survivor_ids) - {m["id"] for m in picked}
if missing:
    raise SystemExit("ids not found in narrowed file: %r" % sorted(missing))

with open(OUT, "w") as f:
    json.dump(picked, f, indent=2)
    f.write("\n")
print("wrote", OUT, "count", len(picked))
