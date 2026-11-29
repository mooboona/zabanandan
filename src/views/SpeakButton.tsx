"use client";

// Speaker button that plays the pronunciation of a target-language word/phrase
// via /api/tts (owner request, 2026-11-29). Session-wide blob cache: identical
// (lang, text) pairs are fetched once and replay instantly afterwards.
import { useState } from "react";
import { api } from "@/lib/client-api";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2, Volume2 } from "lucide-react";
import { toast } from "sonner";

const audioUrls = new Map<string, string>();
const players = new Map<string, HTMLAudioElement>();
let lastFailToastAt = 0; // avoid toast spam while the TTS API is rate-limited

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

  const speakable = speakableText(text);
  const key = `${lang}|${speakable}`;

  const onClick = async (e: React.MouseEvent) => {
    if (stop) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (busy || playing || !speakable) return;

    try {
      setBusy(true);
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
