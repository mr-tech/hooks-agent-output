#!/usr/bin/env bash
# controls.sh <repo> <sha> <mutants.json> <work dir> <out dir>
# Per mutant (and one unmutated control): a fresh `git archive` export of <sha>'s tools/, the mutant's one
# replacement applied, its "tests" run by `node --test` under `timeout` (which signals the run's whole process group),
# stdout and stderr to files. Writes <out>/table.tsv: id, exit, the reporter's tests/pass/fail counts, failing titles.
set -uo pipefail
REPO=$1 SHA=$2 MUTANTS=$3 WORK=$4 OUT=$5
mkdir -p "$WORK" "$OUT"
WORK=$(cd "$WORK" && pwd) OUT=$(cd "$OUT" && pwd) MUTANTS=$(realpath "$MUTANTS")
count=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")).length)' "$MUTANTS")
printf 'id\texit\ttests\tpass\tfail\tfailing\n' > "$OUT/table.tsv"
for i in $(seq 0 "$count"); do
  d="$WORK/run-$i"
  mkdir -p "$d"
  git -C "$REPO" archive --format=tar "$SHA" tools | tar -x -C "$d"
  if [ "$i" = 0 ]; then
    id=control
    tests=$(node -e 'const m=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));console.log([...new Set(m.flatMap(x=>x.tests))].join(" "))' "$MUTANTS")
  else
    id=$(node -e '
      const fs=require("fs"); const m=JSON.parse(fs.readFileSync(process.argv[1],"utf8"))[Number(process.argv[2])-1];
      const f=require("path").join(process.argv[3], m.file); const t=fs.readFileSync(f,"utf8");
      if (t.split(m.old).length !== 2) { console.error("NOT-APPLIED " + m.id); process.exit(3); }
      fs.writeFileSync(f, t.replace(m.old, () => m.new)); console.log(m.id);' "$MUTANTS" "$i" "$d") || { printf 'mutant-%s\tNOT-APPLIED\n' "$i" >> "$OUT/table.tsv"; continue; }
    tests=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))[Number(process.argv[2])-1].tests.join(" "))' "$MUTANTS" "$i")
  fi
  # shellcheck disable=SC2086
  (cd "$d" && TMPDIR="$d" timeout -k 10 300 node --test $tests > "$OUT/$id.stdout" 2> "$OUT/$id.stderr" < /dev/null)
  rc=$?
  t=$(grep -m1 -oP '^ℹ tests \K\d+' "$OUT/$id.stdout"); p=$(grep -m1 -oP '^ℹ pass \K\d+' "$OUT/$id.stdout"); f=$(grep -m1 -oP '^ℹ fail \K\d+' "$OUT/$id.stdout")
  failing=$(sed -n '/^✖ failing tests:/,$p' "$OUT/$id.stdout" | grep -oP '^✖ \K.*(?= \([0-9.]+ms\)$)' | paste -sd '|' -)
  printf '%s\t%s\t%s\t%s\t%s\t%s\n' "$id" "$rc" "$t" "$p" "$f" "$failing" >> "$OUT/table.tsv"
done
