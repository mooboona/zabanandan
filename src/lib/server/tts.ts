// Server-side text-to-speech for lesson pronunciation (owner request, 2026-11-29).
// Uses z-ai-web-dev-sdk (backend only) with a content-addressed disk cache so
// every word/phrase is synthesized once and served instantly afterwards.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const CACHE_DIR = path.join(process.cwd(), "db", "tts-cache");
const MAX_TEXT = 200; // lessons speak words & short phrases, not paragraphs
// NOTE: the live API rejects response_format:"mp3" (error 1214) despite docs —
// wav is the verified working format (24 kHz, 16-bit, mono).
const FORMAT = "wav" as const;

const LANG_CODES = new Set(["fr", "en", "es", "tr", "ja", "ar", "zh", "ru"]);

// Voice per language, chosen from the SDK's built-in voices:
//   tongtong (warm), chuichui (lively), xiaochen (calm professional),
//   jam (British), kazi (clear standard), douji (natural fluent), luodo (expressive)
const VOICE_BY_LANG: Record<string, string> = {
  en: "jam",
  fr: "kazi",
  es: "douji",
  tr: "douji",
  ja: "tongtong",
  zh: "tongtong",
  ar: "kazi",
  ru: "kazi",
};

type ZAI = Awaited<ReturnType<(typeof import("z-ai-web-dev-sdk"))["default"]["create"]>>;
let zaiPromise: Promise<ZAI> | null = null;

async function getZai(): Promise<ZAI> {
  if (!zaiPromise) {
    zaiPromise = (async () => {
      const mod = await import("z-ai-web-dev-sdk");
      return mod.default.create();
    })();
  }
  return zaiPromise;
}

export function isSpeakableLang(lang: string): boolean {
  return LANG_CODES.has(lang);
}

export function cacheKey(lang: string, text: string): string {
  return createHash("sha256").update(`${lang}|${VOICE_BY_LANG[lang] ?? "kazi"}|${text.trim()}`).digest("hex");
}

function cachePath(key: string): string {
  return path.join(CACHE_DIR, `${key}.${FORMAT}`);
}

/** Synthesize `text` in `lang`; returns wav bytes (24 kHz mono). Throws on failure. */
export async function synthesize(lang: string, text: string): Promise<{ buffer: Buffer; key: string }> {
  if (!isSpeakableLang(lang)) throw new Error("unsupported language");
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean || clean.length > MAX_TEXT) throw new Error("text length out of range");

  const key = cacheKey(lang, clean);
  const file = cachePath(key);
  if (existsSync(file)) {
    const cached = readFileSync(file);
    if (cached.length > 512) return { buffer: cached, key }; // non-trivial audio
  }

  const zai = await getZai();
  const response = await zai.audio.tts.create({
    input: clean,
    voice: VOICE_BY_LANG[lang] ?? "kazi",
    speed: 1.0,
    response_format: FORMAT,
    stream: false,
  });
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(new Uint8Array(arrayBuffer));
  if (buffer.length < 512) throw new Error("synthesis returned no usable audio");

  mkdirSync(CACHE_DIR, { recursive: true });
  writeFileSync(file, buffer);
  return { buffer, key };
}
