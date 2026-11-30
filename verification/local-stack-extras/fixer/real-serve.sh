#!/usr/bin/env bash
# real-serve.sh <record-sha> <website-sha> <work-dir> <out-dir>
set -u
REC_SHA=$1; WEB_SHA=$2; WORK=$3; OUT=$4
REC=/usr/local/bin/hooks/agent-output
mkdir -p "$WORK" "$OUT"
TOOLDIR="$WORK/tool"
mkdir -p "$TOOLDIR"
git -C "$REC" archive "$REC_SHA" tools/uat-local-stack.sh tools/uat-local-stack | tar -x -C "$TOOLDIR"
NAME="uls-realserve-$$"
pick() { python3 -I -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()'; }
DBP=$(pick); SP=$(pick); IP=$(pick)
printf 'DATABASE_URL="postgresql://hooksuser:realserve-pw@127.0.0.1:%s/railway?schema=public"\nREDISHOST=127.0.0.1\nREDISPORT=1\n' "$DBP" >"$WORK/env"
export ULS_NAME=$NAME ULS_ENV_FILE=$WORK/env ULS_STATE=$WORK/state ULS_SERVE_PORT=$SP ULS_IMAGES_PORT=$IP
T="$TOOLDIR/tools/uat-local-stack.sh"
{
  echo "record=$REC_SHA website=$(git -C /usr/local/bin/hooks/website rev-parse "$WEB_SHA") name=$NAME db=$DBP serve=$SP images=$IP start=$(date -u +%FT%TZ)"
  echo "## up --seed"; bash "$T" up --seed; echo "exit=$?"
  echo "## serve"; START=$(date +%s); bash "$T" serve "$WEB_SHA"; echo "exit=$? seconds=$(( $(date +%s) - START ))"
  U=$(cat "$WORK/state/serve.unit" 2>/dev/null)
  echo "## listeners on the served port"; ss -ltnH "sport = :$SP"
  echo "## unit caps"; systemctl --user show "$U" -p MemoryMax -p TasksMax -p RuntimeMaxUSec -p ActiveState
  echo "## first page (http code, seconds)"; curl -s -o "$OUT/page.html" -w '%{http_code} %{time_total}\n' --max-time 300 "http://127.0.0.1:$SP/"
  echo "## memory after first page"; systemctl --user show "$U" -p MemoryCurrent -p MemoryPeak 2>/dev/null
  echo "## images"; bash "$T" images; echo "exit=$?"
  curl -s -o /dev/null -w 'good %{http_code} %{content_type}\n' "http://127.0.0.1:$IP/good/a.png"
  curl -s -o /dev/null -w 'missing %{http_code}\n' "http://127.0.0.1:$IP/missing/a.png"
  curl -s -o /dev/null -w 'slow %{http_code} %{time_total}\n' "http://127.0.0.1:$IP/slow/1500/a.png"
  echo "## status"; bash "$T" status
  echo "## down"; bash "$T" down; echo "exit=$?"
  echo "## after down"; systemctl --user is-active "$U"; ss -ltnH "sport = :$SP"; docker ps -a --filter "name=^$NAME\$" --format '{{.Names}}'
  ls -d "$WORK/state/serve-export" 2>&1
  echo "end=$(date -u +%FT%TZ)"
} >"$OUT/real-serve.txt" 2>&1
cp "$WORK/state/serve-install.log" "$OUT/serve-install.log" 2>/dev/null
cp "$WORK/state/serve.log" "$OUT/serve.log" 2>/dev/null
docker rm -fv "$NAME" >/dev/null 2>&1
rm -rf "${WORK:?}/tool" "${WORK:?}/state" "${WORK:?}/env"
