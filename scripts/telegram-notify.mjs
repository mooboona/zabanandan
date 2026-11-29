#!/usr/bin/env node
// DEV-ONLY helper (spec section 30B): sends a progress report to the owner via Telegram.
// This is NOT part of the website. No UI, no runtime dependency of the app.
// Credentials are read at runtime from .env — never hardcoded, never logged.
//
// Usage:
//   node scripts/telegram-notify.mjs "message text"
//   echo "message text" | node scripts/telegram-notify.mjs   (reads stdin if no arg)

import { readFileSync } from 'node:fs';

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

try {
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text }),
  });
  const body = await res.json().catch(() => ({}));
  if (res.ok && body.ok === true) {
    console.log('TELEGRAM_SEND: OK');
  } else {
    // Print only status + ok flag + generic description; never print the token.
    console.error(`TELEGRAM_SEND: FAIL http=${res.status} ok=${body.ok} desc=${body.description || 'n/a'}`);
    process.exit(1);
  }
} catch (e) {
  console.error('TELEGRAM_SEND: FAIL network-error:', String(e && e.message ? e.message : e));
  process.exit(1);
}
