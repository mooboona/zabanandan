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

# 0b. Repair node_modules if a reset gutted it (reset #79/#81: next/prisma/client/typescript missing)
NEED_INSTALL=0
if [ ! -x node_modules/.bin/next ] || [ ! -f node_modules/@prisma/client/index.js ] || [ ! -f node_modules/typescript/package.json ]; then
  NEED_INSTALL=1
fi
if [ "$NEED_INSTALL" = "1" ]; then
  echo "node_modules_incomplete -> bun install (pass 1)"
  bun install >> dev.log 2>&1
  if [ ! -f node_modules/typescript/package.json ] || [ ! -x node_modules/.bin/next ]; then
    echo "node_modules_still_incomplete -> bun install (pass 2)"
    bun install >> dev.log 2>&1
  fi
  rm -f package-lock.json
  echo "bun_install_done bin_next=$([ -x node_modules/.bin/next ] && echo ok || echo missing) prisma_client=$([ -f node_modules/@prisma/client/index.js ] && echo ok || echo missing) typescript=$([ -f node_modules/typescript/package.json ] && echo ok || echo missing)"
fi

# 1. Start dev server (dies at call end by design; boot hook restarts it next recycle)
bun run dev > dev.log 2>&1 &
DEVPID=$!
for i in $(seq 1 30); do
  sleep 1
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 3 http://localhost:3000/ || true)
  [ "$code" = "200" ] && break
done
echo "server_ready code=$code"

# 1b. Ensure DB schema exists (some resets delete db/custom.db entirely; Prisma
# connect then recreates a 0-byte file with no tables -> P2021 on bootstrap).
if ! python3 -c "import sqlite3,sys; c=sqlite3.connect('db/custom.db'); sys.exit(0 if [r[0] for r in c.execute(\"SELECT name FROM sqlite_master WHERE type='table'\")].count('User') else 1)" 2>/dev/null; then
  echo "schema_missing -> running db:push"
  bun run db:push >/dev/null 2>&1 && echo "schema_pushed"
fi

# 2. Bootstrap owner accounts (single-account payload per playbook)
echo "--- bootstrap mobi:"
curl -s -X POST http://localhost:3000/api/auth/bootstrap \
  -H 'Content-Type: application/json' \
  -d "{\"setupKey\":\"$SETUP\",\"username\":\"mobi\"}" > /tmp/boot-mobi.json
cat /tmp/boot-mobi.json
echo
echo "--- bootstrap sara_test:"
curl -s -X POST http://localhost:3000/api/auth/bootstrap \
  -H 'Content-Type: application/json' \
  -d "{\"setupKey\":\"$SETUP\",\"username\":\"sara_test\"}" > /tmp/boot-sara_test.json
cat /tmp/boot-sara_test.json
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

# 5. Loss-proof re-echo of codes (survives output truncation by callers)
python3 - <<'PY'
import json
for name in ('mobi', 'sara_test'):
    try:
        d = json.load(open(f'/tmp/boot-{name}.json'))
        code = d.get('recoveryCode') or f'BOOTSTRAP_ISSUE: {json.dumps(d)[:120]}'
    except Exception as e:
        code = f'MISSING ({e})'
    print(f'CODE {name}={code}')
PY
echo RECOVERY_DONE
