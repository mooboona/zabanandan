#!/usr/bin/env node
// DEV-ONLY helper (spec section 30B): sends a progress report to the owner via Telegram.
// This is NOT part of the website. No UI, no runtime dependency of the app.
// Credentials are read at runtime from .env — never hardcoded, never logged.
//
// Usage:
//   node scripts/telegram-notify.mjs "message text"
//   echo "message text" | node scripts/telegram-notify.mjs   (reads stdin if no arg)

import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { setDefaultResultOrder } from 'node:dns';

// Sandbox DNS sometimes returns a broken IPv6 address first, making node fetch
// fail with `fetch failed`. Prefer IPv4 always (fix identified 2026-12-13, report 38).
try { setDefaultResultOrder('ipv4first'); } catch { /* older node: ignore */ }

function loadEnv(path = '.env') {
  const env = {};
  try {
    const raw = readFileSync(path, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m && !line.trim().startsWith('#')) env[m[1]] = m[2].trim();
    }
  } catch {
    /* .env missing: fall back to process.env only */
  }
  return env;
}

const fileEnv = loadEnv();
const TOKEN = process.env.TELEGRAM_BOT_TOKEN || fileEnv.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID || fileEnv.TELEGRAM_CHAT_ID;

if (!TOKEN || !CHAT_ID) {
  console.error('ERROR: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not found (checked env and .env).');
  process.exit(2);
}

let text = process.argv.slice(2).join(' ');
if (!text && !process.stdin.isTTY) {
  text = readFileSync(0, 'utf8');
}
if (!text) {
  console.error('ERROR: no message text given.');
  process.exit(2);
}

const MAX = 4000; // Telegram limit is 4096; keep margin
if (text.length > MAX) text = text.slice(0, MAX - 20) + '\n...';

async function sendViaFetch(text) {
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text }),
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok && body.ok === true, http: res.status, desc: body.description };
}

// Reliable fallback: node fetch intermittently ETIMEDOUTs in the sandbox while
// curl (IPv4) consistently works (verified 2026-12-13, report 38).
function sendViaCurl(text) {
  const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;
  const r = spawnSync('curl', ['-4', '-sS', '--max-time', '20', '-o', '-',
    '-H', 'Content-Type: application/json', '--data-binary', '@-', url], {
    input: JSON.stringify({ chat_id: CHAT_ID, text }),
    encoding: 'utf8',
  });
  if (r.error || r.status !== 0) {
    return { ok: false, http: null, desc: 'curl-error: ' + (r.error ? r.error.message : r.stderr?.trim()) };
  }
  let body = {};
  try { body = JSON.parse(r.stdout || '{}'); } catch { body = {}; }
  return { ok: body.ok === true, http: null, desc: body.description };
}

// Simpler, correct flow: try fetch twice (3s pause between), then curl twice.
async function run(text) {
  let last = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      last = await sendViaFetch(text);
    } catch (e) {
      last = { ok: false, http: null, desc: 'network-error: ' + String(e && e.message ? e.message : e) };
    }
    if (last.ok) return last;
    if (attempt < 2) await new Promise(r => setTimeout(r, 3000));
  }
  for (let attempt = 1; attempt <= 2; attempt++) {
    last = sendViaCurl(text);
    if (last.ok) return last;
    if (attempt < 2) await new Promise(r => setTimeout(r, 3000));
  }
  return last;
}

const out = await run(text);
if (out.ok) {
  console.log('TELEGRAM_SEND: OK');
} else {
  // Print only status + ok flag + generic description; never print the token.
  console.error(`TELEGRAM_SEND: FAIL http=${out.http} desc=${out.desc || 'n/a'}`);
  process.exit(1);
}
