"use client";

// Flashcard review with adaptive spacing (spec 11). Works offline: grades are
// applied locally and queued for sync; server remains the source of truth.
import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict, langDir } from "@/lib/i18n";
import { api } from "@/lib/client-api";
import { loadContent, loadCards, saveCards, queueOp, type LocalCard } from "@/lib/offline";
import { scheduleNext, isDue, type Grade } from "@/lib/srs";
import type { LanguageContent } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowLeft, Layers } from "lucide-react";
import { toast } from "sonner";
import SpeakButton from "@/views/SpeakButton";

export default function ReviewSession({ lang }: { lang: string }) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const [content, setContent] = useState<LanguageContent | null>(null);
  const [queue, setQueue] = useState<LocalCard[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const [loading, setLoading] = useState(true);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    (async () => {
      const c = await loadContent(lang);
      setContent(c);
      // cards: server truth, fall back to local mirror when offline.
      // NOTE: this must go through the api client (Bearer token) — a raw fetch
      // relied on cookies alone, which the preview iframe blocks, so the review
      // queue silently appeared empty there (same class of bug as the old
      // enroll-401).
      let cards: LocalCard[] | null = null;
      try {
        const body = await api.progress<{ cards?: LocalCard[] }>(lang);
        if (body.cards) {
          cards = body.cards;
          saveCards(lang, cards);
        }
      } catch {
        /* offline → local mirror */
      }
      if (!cards) cards = loadCards(lang) ?? [];
      const due = cards.filter((c) => isDue(c)).slice(0, 30);
      setQueue(due);
      setOnline(typeof navigator === "undefined" ? true : navigator.onLine);
      setLoading(false);
    })();
  }, [lang]);

  const current = queue[index];
  const entry = useMemo(
    () => (current && content ? content.vocab.find((v) => v.id === current.vocabId) ?? null : null),
    [current, content],
  );

  if (loading || !content) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-12 rounded-xl" />
        <Skeleton className="h-56 rounded-xl" />
      </div>
    );
  }

  const dir = langDir(lang);
  const targetFontClass = lang === "ja" ? "font-ja" : lang === "zh" ? "font-zh" : lang === "ar" ? "font-ar" : "";

  const grade = async (g: Grade) => {
    if (!current) return;
    const next = scheduleNext(current, g);
    // optimistic local update
    setQueue((prev) => prev.filter((_, i) => i !== index));
    setFlipped(false);
    setDone((d) => d + 1);

    const cards = loadCards(lang) ?? [];
    const updated = cards.map((c) =>
      c.vocabId === current.vocabId
        ? {
            ...c,
            reps: next.reps,
            lapses: next.lapses,
            easiness: next.easiness,
            intervalDays: next.intervalDays,
            dueAt: next.dueAt.toISOString(),
          }
        : c,
    );
    saveCards(lang, updated);

    try {
      const { recordReview } = await import("@/lib/learn");
      const ok = await recordReview(lang, [{ vocabId: current.vocabId, grade: g }]);
      if (!ok) throw new Error("offline");
      setOnline(true);
    } catch {
      setOnline(false);
      queueOp("review", { langCode: lang, vocabId: current.vocabId, grade: g });
    }
  };

  if (!current) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-4 py-10 text-center space-y-4 zbd-fade">
        <Layers className="h-12 w-12 mx-auto text-primary" aria-hidden />
        <h1 className="text-xl font-bold">{t.allCaughtUp}</h1>
        <p className="text-sm text-muted-foreground">
          {done > 0 ? `${done} کارت مرور شد.` : t.nothingDue}
        </p>
        {!online && (
          <p className="text-xs text-muted-foreground bg-muted rounded-lg p-3">
            {t.offlineIndicator}
          </p>
        )}
        <Button variant="outline" className="min-h-12" onClick={() => navigate({ name: "language", lang, tab: "review" })}>
          {t.backToCurriculum}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="w-full max-w-xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={t.exitLesson} onClick={() => navigate({ name: "language", lang, tab: "review" })}>
            {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </Button>
          <p className="font-bold text-sm flex-1">{t.reviewTitle}</p>
          <Badge variant="secondary">{queue.length}</Badge>
        </div>
      </header>

      <div className="flex-1 w-full max-w-xl mx-auto px-3 sm:px-4 py-6">
        <div
          className={cn("zbd-card-scene cursor-pointer select-none")}
          onClick={() => setFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
          aria-label={flipped ? entry?.meaningFa : entry?.term}
        >
          <div className={cn("zbd-card-inner relative h-72", flipped && "flipped")}>
            {/* front: term */}
            <div className="zbd-card-face absolute inset-0 rounded-2xl border bg-card shadow-sm flex flex-col items-center justify-center gap-3 p-6">
              <p className={`text-3xl font-bold text-center ${targetFontClass}`} dir={dir}>
                {entry?.term}
              </p>
              {entry && <SpeakButton lang={lang} text={entry.term} className="h-9 w-9" />}
              {entry?.pronunciation && (
                <p className="text-xs text-muted-foreground" dir="ltr">
                  {entry.pronunciation}
                </p>
              )}
              <p className="text-[11px] text-muted-foreground">{t.showMeaning}</p>
            </div>
            {/* back: meaning */}
            <div className="zbd-card-face zbd-card-face-back absolute inset-0 rounded-2xl border bg-card shadow-sm flex flex-col items-center justify-center gap-3 p-6">
              <p className="text-xl font-bold text-center">{entry?.meaningFa}</p>
              {entry?.example && (
                <div className="rounded-lg bg-muted/50 p-3 max-w-full">
                  <p className={`text-sm text-center ${targetFontClass}`} dir={dir}>
                    {entry.example.text}
                  </p>
                  <p className="text-xs text-muted-foreground text-center mt-1">{entry.example.fa}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-5">
          {!flipped ? (
            <Button className="w-full min-h-12" onClick={() => setFlipped(true)}>
              {t.showMeaning}
            </Button>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              <Button variant="destructive" className="min-h-12" onClick={() => grade(0)}>
                {t.again}
              </Button>
              <Button variant="outline" className="min-h-12" onClick={() => grade(1)}>
                {t.hard}
              </Button>
              <Button className="min-h-12" onClick={() => grade(2)}>
                {t.good}
              </Button>
              <Button variant="secondary" className="min-h-12" onClick={() => grade(3)}>
                {t.easy}
              </Button>
            </div>
          )}
        </div>

        {!online && (
          <p className="mt-3 text-[11px] text-muted-foreground text-center">{t.offlineIndicator}</p>
        )}
      </div>
    </div>
  );
}
