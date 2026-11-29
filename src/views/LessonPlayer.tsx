"use client";

// Lesson player (spec 9, 18): calm, adaptive flow — no completion percentages or
// remaining-step counters during the lesson. Auto-saves; exit anytime.
import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict, langDir } from "@/lib/i18n";
import { loadContent } from "@/lib/offline";
import { recordLesson } from "@/lib/learn";
import type { LanguageContent, Lesson, LessonElement } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lightbulb, MessageCircle, Type, Volume2, BookOpenText } from "lucide-react";
import ExerciseCard, { type AnswerResult } from "@/views/ExerciseCard";
import SpeakButton from "@/views/SpeakButton";

export default function LessonPlayer({ lang, lessonId }: { lang: string; lessonId: string }) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const [content, setContent] = useState<LanguageContent | null>(null);
  const [step, setStep] = useState(0);
  const [startedAt] = useState(() => Date.now());
  const [results, setResults] = useState<{ id: string; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [nextLessonId, setNextLessonId] = useState<string | null>(null);
  const [textScale, setTextScale] = useState(100); // in-lesson text size (spec 18)
  const [saving, setSaving] = useState(false);
  const recordedRef = useRef(false);

  useEffect(() => {
    (async () => {
      const c = await loadContent(lang);
      setContent(c);
    })();
  }, [lang]);

  const lesson = useMemo(() => content?.lessons.find((l) => l.id === lessonId) ?? null, [content, lessonId]);

  const dir = lesson ? langDir(lang) : "ltr";
  const targetFontClass = lang === "ja" ? "font-ja" : lang === "zh" ? "font-zh" : lang === "ar" ? "font-ar" : "";

  const finishLesson = async (scorePercent: number | undefined) => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    setSaving(true);
    const minutes = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
    const res = await recordLesson(lang, lessonId, true, scorePercent, minutes);
    setNextLessonId(res?.nextLesson ?? null);
    setSaving(false);
    setFinished(true);
  };

  const onAnswered = (r: AnswerResult, exId: string) => {
    setResults((prev) => [...prev.filter((x) => x.id !== exId), { id: exId, correct: r.correct }]);
  };

  if (!content || !lesson) {
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-10 rounded-lg" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  const elements = lesson.elements;
  const current = elements[step];
  const mistakes = results.filter((r) => !r.correct);

  // ---- completion screen (shown only after learner finishes the last element) ----
  if (finished) {
    const suggested = nextLessonId
      ? content.lessons.find((l) => l.id === nextLessonId)
      : null;
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-5 zbd-fade">
        <div className="text-center">
          <BookOpenText className="h-10 w-10 mx-auto text-primary" aria-hidden />
          <h1 className="mt-3 text-xl font-bold">{t.lessonDone}</h1>
        </div>

        <Card className="shadow-sm border-border/70">
          <CardContent className="p-5 space-y-3">
            <h2 className="font-semibold text-sm">{t.lessonSummary}</h2>
            <ul className="list-disc ps-5 space-y-1.5 text-xs leading-6 text-muted-foreground">
              {lesson.objectivesFa.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/70">
          <CardContent className="p-5 space-y-2">
            <h2 className="font-semibold text-sm">{t.mistakesInLesson}</h2>
            {mistakes.length === 0 ? (
              <p className="text-xs text-muted-foreground">{t.noMistakes}</p>
            ) : (
              <p className="text-xs text-muted-foreground leading-6">
                {mistakes.length} مورد در دفتر خطاها ثبت شد؛ با تمرین هدفمند، این‌ها دوباره پیش روی شما می‌آیند.
              </p>
            )}
          </CardContent>
        </Card>

        {suggested && (
          <Card className="shadow-sm border-border/70">
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground mb-2">{t.suggestedNext}</p>
              <p className="font-semibold text-sm">{suggested.title.fa}</p>
              <Button
                className="mt-3"
                onClick={() => {
                  recordedRef.current = false;
                  setFinished(false);
                  setStep(0);
                  setResults([]);
                  navigate({ name: "lesson", lang, lessonId: suggested.id });
                }}
              >
                {t.startLesson}
                <ArrowUpRight className="h-4 w-4 ms-1.5" />
              </Button>
            </CardContent>
          </Card>
        )}

        <Button variant="outline" className="w-full min-h-12" onClick={() => navigate({ name: "language", lang, tab: "learn" })}>
          {t.backToCurriculum}
        </Button>
        {saving && <p className="text-center text-xs text-muted-foreground">{t.loading}</p>}
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t.exitLesson}>
                {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t.exitLesson}</AlertDialogTitle>
                <AlertDialogDescription>{t.exitLessonConfirm}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t.stay}</AlertDialogCancel>
                <AlertDialogAction onClick={() => navigate({ name: "language", lang, tab: "learn" })}>
                  {t.leave}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted-foreground leading-tight">{t.lesson}</p>
            <p className="font-bold text-sm leading-tight truncate">{lesson.title.fa}</p>
          </div>
          <div className="w-28 shrink-0 flex items-center gap-2" aria-label={t.textSizeLabel}>
            <Type className="h-3.5 w-3.5 text-muted-foreground/50" aria-hidden />
            <Slider value={[textScale]} min={85} max={130} step={5} onValueChange={(v) => setTextScale(v[0])} className="w-16" />
          </div>
        </div>
      </header>

      <div
        className="flex-1 w-full max-w-2xl mx-auto px-3 sm:px-4 py-5 space-y-4"
        style={{ fontSize: `${textScale}%` }}
      >
        <ElementRenderer element={current} lang={lang} dir={dir} targetFontClass={targetFontClass} onAnswered={onAnswered} lessonId={lessonId} />

        <div className="flex items-center justify-between gap-2 pt-2">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            {uiLang === "fa" ? <ArrowRight className="h-4 w-4 me-1.5" /> : <ArrowLeft className="h-4 w-4 me-1.5" />}
            قبلی
          </Button>

          {step < elements.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>{t.continueBtn}</Button>
          ) : (
            <Button
              onClick={() => {
                const correct = results.filter((r) => r.correct).length;
                const score = results.length ? Math.round((correct / results.length) * 100) : undefined;
                void finishLesson(score);
                toast.success(t.lessonDone);
              }}
            >
              {t.finishLesson}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ElementRenderer({
  element,
  lang,
  dir,
  targetFontClass,
  onAnswered,
  lessonId,
}: {
  element: LessonElement;
  lang: string;
  dir: "ltr" | "rtl";
  targetFontClass: string;
  onAnswered: (r: AnswerResult, exId: string) => void;
  lessonId: string;
}) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);

  switch (element.kind) {
    case "explain":
      return (
        <Card className="shadow-sm border-border/70 zbd-fade">
          <CardContent className="p-5 space-y-3">
            <h2 className="font-bold text-base flex items-center gap-2">
              <BookOpenText className="h-4 w-4 text-primary" />
              {element.titleFa}
            </h2>
            <p className="text-sm leading-8 text-foreground/90">{element.bodyFa}</p>
            {element.examples && element.examples.length > 0 && (
              <div className="space-y-2">
                {element.examples.map((ex, i) => (
                  <div key={i} className="rounded-lg bg-muted/50 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`font-semibold text-base ${targetFontClass}`} dir={dir}>
                        {ex.text}
                      </p>
                      <SpeakButton lang={lang} text={ex.text} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{ex.fa}</p>
                  </div>
                ))}
              </div>
            )}
            {element.notesFa && element.notesFa.length > 0 && (
              <ul className="list-disc ps-5 space-y-1 text-xs text-muted-foreground leading-6">
                {element.notesFa.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      );

    case "dialogue":
      return (
        <Card className="shadow-sm border-border/70 zbd-fade">
          <CardContent className="p-5 space-y-3">
            <h2 className="font-bold text-base flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-primary" />
              {element.titleFa}
            </h2>
            <p className="text-xs text-muted-foreground">{element.situationFa}</p>
            <div className="space-y-2.5">
              {element.lines.map((line, i) => (
                <div key={i} className="rounded-lg bg-muted/40 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-base leading-7 ${targetFontClass}`} dir={dir}>
                      <span className="font-bold me-2">{line.speaker}:</span>
                      {line.text}
                    </p>
                    <SpeakButton lang={lang} text={line.text} className="mt-0.5" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{line.fa}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      );

    case "pronunciation":
      return (
        <Card className="shadow-sm border-border/70 zbd-fade">
          <CardContent className="p-5 space-y-3">
            <h2 className="font-bold text-base flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-primary" aria-hidden />
              {element.titleFa}
            </h2>
            <p className="text-[11px] text-muted-foreground">
              روی آیکن بلندگو بزنید تا تلفظ هر مورد را بشنوید؛ راهنمای نوشتاری هم کنار آن هست.
            </p>
            <div className="space-y-2">
              {element.items.map((it, i) => (
                <div key={i} className="rounded-lg bg-muted/40 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`font-semibold ${targetFontClass}`} dir={dir}>
                      {it.term}
                      {it.ipa && <span className="ms-2 text-xs text-muted-foreground font-normal" dir="ltr">{it.ipa}</span>}
                    </p>
                    <SpeakButton lang={lang} text={it.term} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{it.guidanceFa}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      );

    case "tip":
      return (
        <div className="rounded-xl border border-amber-300/50 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800/50 p-4 flex gap-3 zbd-fade">
          <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden />
          <p className="text-sm leading-7">{element.textFa}</p>
        </div>
      );

    case "culture":
      return (
        <Card className="shadow-sm border-border/70 zbd-fade">
          <CardContent className="p-5 space-y-2">
            <Badge variant="secondary">{t.tabCulture}</Badge>
            <h2 className="font-bold text-base">{element.titleFa}</h2>
            <p className="text-sm leading-8 text-muted-foreground">{element.bodyFa}</p>
          </CardContent>
        </Card>
      );

    case "exercise":
      return (
        <ExerciseCard
          key={element.exercise.id}
          exercise={element.exercise}
          lang={lang}
          lessonId={lessonId}
          onAnswered={(r) => onAnswered(r, element.exercise.id)}
        />
      );

    default:
      return null;
  }
}
