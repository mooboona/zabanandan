// Native pronunciation engine (client-side) — owner feedback 2026-11-29:
// server-synthesized voices (z-ai SDK) speak non-Chinese languages with heavy
// foreign accents (e.g. English sounded Japanese). The browser's own speech
// engine uses REAL native system voices (Siri/Google/Microsoft per device),
// so it is now the primary source. Server /api/tts stays as an honest
// fallback for devices that lack a voice for the target language.
//
// Hard rule of this module: NEVER return a voice whose language does not
// match the target language — cross-language voices are exactly the accent
// bug being fixed here.

// ---- BCP-47 mapping per course language ------------------------------------

const LANG_PREFIX: Record<string, string> = {
  en: "en",
  fr: "fr",
  es: "es",
  tr: "tr",
  ja: "ja",
  ar: "ar",
  zh: "zh",
  ru: "ru",
};

/** Preferred exact locales (highest score first). */
const PREFERRED_LOCALE: Record<string, string[]> = {
  en: ["en-us", "en-gb", "en-au"],
  fr: ["fr-fr", "fr-ca"],
  es: ["es-es", "es-mx", "es-us"],
  tr: ["tr-tr"],
  ja: ["ja-jp"],
  ar: ["ar-sa", "ar-eg", "ar-ae"],
  zh: ["zh-cn", "zh-hans"],
  ru: ["ru-ru"],
};

const PREMIUM_HINTS = [
  "google",
  "microsoft",
  "natural",
  "siri",
  "premium",
  "enhanced",
  "neural",
  "novelty",
];
const ROBOTIC_HINTS = ["espeak", "compact", "festival", "flite", "pico"];

/** Full BCP-47 tag used for utterance.lang when the voice has no useful tag. */
export function targetLangLocale(lang: string): string {
  switch (lang) {
    case "en":
      return "en-US";
    case "fr":
      return "fr-FR";
    case "es":
      return "es-ES";
    case "tr":
      return "tr-TR";
    case "ja":
      return "ja-JP";
    case "ar":
      return "ar-SA";
    case "zh":
      return "zh-CN";
    case "ru":
      return "ru-RU";
    default:
      return lang;
  }
}

function normTag(tag: string): string {
  return (tag || "").replace(/_/g, "-").trim().toLowerCase();
}

function getSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  try {
    return window.speechSynthesis ?? null;
  } catch {
    return null;
  }
}

// ---- Voice loading ----------------------------------------------------------
// Chrome loads voices asynchronously (voiceschanged event) and sometimes never
// fires it; Safari/Android expose them immediately. We cache the list so that
// a click can speak SYNCHRONOUSLY (keeps the iOS user-gesture chain intact).

type VoiceLike = SpeechSynthesisVoice & { name: string; lang: string };

let voicesCache: VoiceLike[] | null = null;
let loadingPromise: Promise<VoiceLike[]> | null = null;

function readVoices(): VoiceLike[] {
  const synth = getSynth();
  if (!synth) return [];
  try {
    const list = synth.getVoices();
    return (Array.isArray(list) ? list : []) as VoiceLike[];
  } catch {
    return [];
  }
}

/** Async load; resolves with the current (possibly empty) voice list. */
export function loadVoices(): Promise<VoiceLike[]> {
  const cached = readVoices();
  if (cached.length > 0) {
    voicesCache = cached;
    return Promise.resolve(cached);
  }
  if (!loadingPromise) {
    loadingPromise = new Promise<VoiceLike[]>((resolve) => {
      const synth = getSynth();
      if (!synth) {
        resolve([]);
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        const list = readVoices();
        if (list.length > 0) {
          voicesCache = list;
        } else {
          loadingPromise = null; // retry on the next click (voice may appear later)
        }
        resolve(list);
      };
      try {
        synth.addEventListener?.("voiceschanged", done, { once: true });
      } catch {
        /* older engines */
      }
      setTimeout(done, 2500);
    });
  }
  return loadingPromise;
}

/** Voices already loaded (no waiting). Empty array if not loaded yet. */
export function voicesSync(): VoiceLike[] {
  return voicesCache ?? readVoices();
}

/** Preload voice list (call from component mount so clicks can stay sync). */
export function preloadVoices(): void {
  void loadVoices();
}

// ---- Voice picking (strict same-language matching) ---------------------------

/**
 * Pick the best system voice for a course language.
 * Returns null when the device has NO same-language voice (caller should use
 * the server fallback) — it never returns a foreign-language voice.
 */
export function pickVoice(lang: string, voices: VoiceLike[]): VoiceLike | null {
  const prefix = LANG_PREFIX[lang];
  if (!prefix) return null;
  const preferred = PREFERRED_LOCALE[lang] ?? [];
  let best: { v: VoiceLike; score: number } | null = null;
  for (const v of voices) {
    const tag = normTag(v.lang);
    if (!tag.startsWith(prefix)) continue; // STRICT: same language only
    const name = (v.name || "").toLowerCase();
    // Robotic-class engines (eSpeak etc.) would teach wrong-sounding
    // pronunciation → disqualified outright; if only those exist we fall
    // back to the server source instead.
    if (ROBOTIC_HINTS.some((h) => name.includes(h))) continue;
    let score = 0;
    if (preferred.some((p) => tag === p)) score += 100;
    if (PREMIUM_HINTS.some((h) => name.includes(h))) score += 30;
    if (v.localService) score += 8;
    if ((v as { default?: boolean }).default) score += 5;
    if (!best || score > best.score) best = { v, score };
  }
  return best ? best.v : null;
}

export function hasNativeVoice(lang: string): Promise<boolean> {
  return loadVoices().then((voices) => pickVoice(lang, voices) !== null);
}

// ---- Speaking ----------------------------------------------------------------

export type SpeakHandlers = {
  onStart?: () => void;
  onEnd?: () => void;
  rate?: number;
};

export type SpeakResult = {
  started: boolean;
  voiceName?: string;
};

/**
 * Speak `text` with a NATIVE system voice for `lang`.
 * Returns { started: true } when speech actually started; false means "no
 * native voice on this device" (caller falls back to /api/tts).
 */
export function speakNative(lang: string, text: string, handlers: SpeakHandlers = {}): Promise<SpeakResult> {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return Promise.resolve({ started: false });

  const synth = getSynth();
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
    return Promise.resolve({ started: false });
  }

  const cached = voicesCache;
  if (cached) {
    return Promise.resolve(speakWithVoice(synth, lang, clean, cached, handlers));
  }
  return loadVoices().then((voices) => speakWithVoice(synth, lang, clean, voices, handlers));
}

function speakWithVoice(
  synth: SpeechSynthesis,
  lang: string,
  clean: string,
  voices: VoiceLike[],
  handlers: SpeakHandlers,
): SpeakResult {
  const voice = pickVoice(lang, voices);
  if (!voice) return { started: false };
  try {
    try {
      synth.cancel(); // cut any previous utterance
    } catch {
      /* ignore */
    }
    const u = new SpeechSynthesisUtterance(clean);
    u.voice = voice;
    u.lang = voice.lang || targetLangLocale(lang);
    u.rate = handlers.rate ?? 0.9; // slightly slow = learner-friendly
    u.onstart = () => handlers.onStart?.();
    u.onend = () => handlers.onEnd?.();
    u.onerror = () => handlers.onEnd?.();
    synth.speak(u);
    return { started: true, voiceName: voice.name };
  } catch {
    return { started: false };
  }
}

/** Stop any native speech currently playing. */
export function stopNative(): void {
  const synth = getSynth();
  if (!synth) return;
  try {
    synth.cancel();
  } catch {
    /* ignore */
  }
}
