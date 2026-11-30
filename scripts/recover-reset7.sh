#!/bin/bash
# Sandbox reset #7 recovery: start server, bootstrap owner accounts, run checkup.
set -u
cd /home/z/my-project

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

# 4. DB state
python3 - <<'PY'
import sqlite3
c = sqlite3.connect('db/custom.db')
print('users:', [r[0] for r in c.execute('SELECT username FROM User').fetchall()])
print('sessions:', c.execute('SELECT COUNT(*) FROM Session').fetchone()[0])
PY

kill $DEVPID 2>/dev/null
echo RECOVERY_DONE
