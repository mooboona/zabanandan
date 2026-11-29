#!/usr/bin/env bun
// DEV-ONLY helper (spec section 30B): sends a progress report to the owner via Telegram.
// Not part of the website. Credentials read at runtime from .env — never hardcoded, never logged.
// Usage: bun scripts/telegram-send.mjs "message"
import { readFileSync } from "node:fs";

function loadEnv(path = ".env") {
  const env = {};
  try {
    const raw = readFileSync(path, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m && !line.trim().startsWith("#")) env[m[1]] = m[2].trim();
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
  console.error("ERROR: TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not found (checked env and .env).");
  process.exit(2);
}

const text = process.argv.slice(2).join(" ");
if (!text) {
  console.error("Usage: bun scripts/telegram-send.mjs \"message\"");
  process.exit(2);
}

const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ chat_id: CHAT_ID, text }),
});
const data = await res.json();
if (res.ok && data.ok) {
  console.log("OK: delivered");
} else {
  console.error(`FAILED: HTTP ${res.status} ${data.description ?? ""}`);
  process.exit(1);
}
