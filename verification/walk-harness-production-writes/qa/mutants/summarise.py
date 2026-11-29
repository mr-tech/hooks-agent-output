#!/usr/bin/env python3
"""Merge the four mutation-shard tables into out-07781013/summary.json and print per-shard counts."""
import json
import os
from collections import Counter

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "out-07781013")
FIELDS = ["id", "outcome", "exit", "tests", "pass", "fail", "failing", "line", "op", "text"]
CLASSES = ["KILLED", "SURVIVED", "STILLBORN", "ABORTED", "NOT-APPLIED"]

rows_all = []
shards = {}
for n in range(1, 5):
    path = os.path.join(OUT, f"shard-{n}", "table.json")
    with open(path, encoding="utf-8") as fh:
        table = json.load(fh)
    rows = table["rows"]
    control = [r for r in rows if r.get("id") == "control"]
    mutants = [r for r in rows if r.get("id") != "control"]
    shards[n] = {"control": {k: control[0].get(k) for k in FIELDS} if control else None,
                 "mutant_rows": len(mutants), "rows": len(rows)}
    for r in rows:
        rec = {k: r.get(k) for k in FIELDS}
        rec["shard"] = n
        rows_all.append(rec)

summary = {"rows": rows_all, "per_shard_control": {str(n): shards[n]["control"] for n in shards}}
with open(os.path.join(OUT, "summary.json"), "w", encoding="utf-8") as fh:
    json.dump(summary, fh, indent=2)

for n in range(1, 5):
    log = os.path.join(OUT, f"shard-{n}.log")
    with open(log, encoding="utf-8", errors="replace") as fh:
        traceback = sum(1 for line in fh if "Traceback (most recent call last)" in line)
    rows = [r for r in rows_all if r["shard"] == n and r["id"] != "control"]
    counts = Counter(r["outcome"] for r in rows)
    ctrl = shards[n]["control"]
    print(f"shard-{n}: control={ctrl['outcome']} (exit {ctrl['exit']}, pass {ctrl['pass']}/{ctrl['tests']}, fail {ctrl['fail']})")
    print("  " + " ".join(f"{c}={counts.get(c, 0)}" for c in CLASSES) + f" (mutant rows={len(rows)})")
    non_killed = [r["id"] for r in rows if r["outcome"] != "KILLED"]
    print("  non-KILLED ids: " + (", ".join(non_killed) if non_killed else "none"))
    print(f"  traceback lines in log: {traceback}")
print(f"wrote {os.path.join(OUT, 'summary.json')} with {len(rows_all)} rows")
