#!/bin/bash
# Sandbox-reset recovery (generic, first used for reset #7): restore .env, re-auth remote,
# start server, bootstrap owner accounts, run checkup — all in ONE call (background
# processes die between calls in cron sessions).
# Usage: bash scripts/recover-reset7.sh   (safe to re-run on every reset)
set -u
cd /home/z/my-project

# 0. Restore .env from /tmp snapshot if keys were stripped by a reset
KEYS=$(cut -d= -f1 .env | grep -v '^#' | grep -c . || true)
if [ "$KEYS" -lt 6 ] && [ -f /tmp/my-project/.env ]; then
  cp /tmp/my-project/.env .env && chmod 600 .env
  echo "env_restored keys=$(cut -d= -f1 .env | grep -v '^#' | grep -c .)"
fi
SETUP=$(grep '^ADMIN_SETUP_KEY=' .env | cut -d= -f2)
TOKEN=$(grep '^GITHUB_TOKEN=' .env | cut -d= -f2)
git remote set-url origin "https://mooboona:${TOKEN}@github.com/mooboona/zabanandan.git" 2>/dev/null

# Kill any stale boot-hook server running with old env
pkill -f 'next dev' 2>/dev/null; pkill -f 'next-server' 2>/dev/null; sleep 1
SETUP=$(grep '^ADMIN_SETUP_KEY=' .env | cut -d= -f2)

# 1. Start dev server (dies at call end by design; boot hook restarts it next recycle)
bun run dev > dev.log 2>&1 &
DEVPID=$!
for i in $(seq 1 30); do
  sleep 1
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 3 http://localhost:3000/ || true)
  [ "$code" = "200" ] && break
done
echo "server_ready code=$code"

# 2. Bootstrap owner accounts (single-account payload per playbook)
echo "--- bootstrap mobi:"
curl -s -X POST http://localhost:3000/api/auth/bootstrap \
  -H 'Content-Type: application/json' \
  -d "{\"setupKey\":\"$SETUP\",\"username\":\"mobi\"}"
echo
echo "--- bootstrap sara_test:"
curl -s -X POST http://localhost:3000/api/auth/bootstrap \
  -H 'Content-Type: application/json' \
  -d "{\"setupKey\":\"$SETUP\",\"username\":\"sara_test\"}"
echo

# 3. Full 47-point checkup
echo "--- checkup:"
bun scripts/api-checkup.ts 2>&1 | tail -8

# 4. DB state + fresh backup
python3 - <<'PY'
import sqlite3
c = sqlite3.connect('db/custom.db')
print('users:', [r[0] for r in c.execute('SELECT username FROM User').fetchall()])
print('sessions:', c.execute('SELECT COUNT(*) FROM Session').fetchone()[0])
PY

mkdir -p db/backups
cp db/custom.db "db/backups/custom-recovered-$(date +%Y%m%d-%H%M%S).db" 2>/dev/null && echo "backup_taken"

kill $DEVPID 2>/dev/null
echo RECOVERY_DONE
