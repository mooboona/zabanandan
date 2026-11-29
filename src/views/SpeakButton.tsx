"use client";

// Speaker button for target-language pronunciation (owner request, 2026-11-29;
// accent fix after owner feedback that server voices sounded foreign —
// English with a Japanese accent). Playback strategy:
//   1. NATIVE device voice via Web Speech API (real native accent; strict
//      same-language voice matching in src/lib/speech.ts);
//   2. Fallback: /api/tts server synthesis, only when the device has no voice
//      for that language — with an honest one-line notice (rate-limited).
// Identical (lang, text) blobs are cached session-wide for the fallback path.

import { useEffect, useState } from "react";
import { api } from "@/lib/client-api";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { preloadVoices, speakNative, stopNative } from "@/lib/speech";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, Volume2 } from "lucide-react";
import { toast } from "sonner";

const audioUrls = new Map<string, string>();
const players = new Map<string, HTMLAudioElement>();
let lastFailToastAt = 0; // avoid toast spam while the TTS API is rate-limited
let lastNoticeToastAt = 0;
let stopCurrentPlayback: (() => void) | null = null;

// Some lesson examples mix the target word with a Persian gloss in one line
// ("know → «ناو»"). Only the target-language part before the arrow is spoken.
function speakableText(text: string): string {
  const idx = text.indexOf("→");
  return (idx >= 0 ? text.slice(0, idx) : text).trim();
}

export default function SpeakButton({
  lang,
  text,
  className,
  stop = true,
}: {
  lang: string;
  text: string;
  className?: string;
  /** stop click propagation (used inside clickable cards/rows) */
  stop?: boolean;
}) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);
  const [busy, setBusy] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Preload the device voice list on mount so the first click can speak
  // synchronously (keeps the iOS user-gesture chain intact).
  useEffect(() => {
    preloadVoices();
  }, []);

  const speakable = speakableText(text);
  const key = `${lang}|${speakable}`;

  const onClick = async (e: React.MouseEvent) => {
    if (stop) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (busy || playing || !speakable) return;

    // Stop whatever is currently playing (old button state resets cleanly).
    stopCurrentPlayback?.();

    // 1) Native device voice — real native accent, instant, offline.
    setBusy(true);
    const native = await speakNative(lang, speakable, {
      onEnd: () => setPlaying(false),
    });
    if (native.started) {
      setBusy(false);
      setPlaying(true);
      if (typeof window !== "undefined") {
        (window as unknown as { __zbdSpeech?: { lang: string; text: string; voice: string } }).__zbdSpeech = {
          lang,
          text: speakable,
          voice: native.voiceName ?? "",
        }; // exposed for automated playback verification
      }
      stopCurrentPlayback = () => {
        stopNative();
        setPlaying(false);
        if (typeof window !== "undefined") {
          delete (window as unknown as { __zbdSpeech?: unknown }).__zbdSpeech;
        }
      };
      return;
    }

    // 2) Fallback: server synthesis (device lacks a native voice for this language).
    try {
      let url = audioUrls.get(key);
      if (!url) {
        const blob = await api.tts(lang, speakable);
        url = URL.createObjectURL(blob);
        audioUrls.set(key, url);
      }
      let audio = players.get(key);
      if (!audio) {
        audio = new Audio(url);
        audio.onended = () => setPlaying(false);
        audio.onerror = () => setPlaying(false);
        players.set(key, audio);
      }
      audio.currentTime = 0;
      await audio.play();
      if (typeof window !== "undefined") {
        (window as unknown as { __zbdAudio?: HTMLAudioElement }).__zbdAudio = audio; // exposed for automated playback verification
      }
      setPlaying(true);
      setBusy(false);
      const now = Date.now();
      if (now - lastNoticeToastAt > 30000) {
        lastNoticeToastAt = now;
        toast.info(t.ttsNonNative);
      }
      stopCurrentPlayback = () => {
        try {
          audio.pause();
        } catch {
          /* ignore */
        }
        setPlaying(false);
      };
    } catch {
      setBusy(false);
      setPlaying(false);
      const now = Date.now();
      if (now - lastFailToastAt > 5000) {
        lastFailToastAt = now;
        toast.error(t.ttsFailed);
      }
    }
  };

  return (
    <Button
      type="button"
      size="icon"
      variant="ghost"
      aria-label={t.listenPronunciation}
      title={t.listenPronunciation}
      disabled={busy || playing}
      onClick={onClick}
      className={cn("h-7 w-7 shrink-0 text-primary hover:text-primary", playing && "text-primary/70", className)}
    >
      {busy ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
      ) : (
        <Volume2 className={cn("h-4 w-4", playing && "animate-pulse")} aria-hidden />
      )}
    </Button>
  );
}
