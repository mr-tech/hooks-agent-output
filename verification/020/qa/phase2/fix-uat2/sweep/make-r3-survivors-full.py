import glob
import json

S = "/usr/local/bin/hooks/agent-output/verification/020/qa/phase2/fix-uat2/sweep"
inp = json.load(open(S + "/r3-c993b19.json"))
table = json.load(open(glob.glob(S + "/run-r3-narrowed/mutation-table-*.json")[0]))

assert len(inp) == len(table["mutants"]), "input and table differ in length"

out = []
for idx, row in enumerate(table["mutants"]):
    if row.get("outcome") != "KILLED" and row.get("controlPassed"):
        m = {k: v for k, v in inp[idx].items() if k != "tests"}
        out.append(m)
        print("survivor", row["run"], "->", m["id"], row.get("outcome"))

json.dump(out, open(S + "/r3-survivors-full-c993b19.json", "w"), indent=1)
print("wrote", len(out), "mutants")
