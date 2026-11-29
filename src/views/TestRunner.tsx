"use client";

// Test runner (spec 10): placement (optional) and end-of-level exams.
// Objective items are auto-corrected; the writing task is self-assessed
// against explicit criteria. Certificates are internal and labelled as such.
import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict, langDir } from "@/lib/i18n";
import { loadContent } from "@/lib/offline";
import { recordTestResult } from "@/lib/learn";
import type { LanguageContent, Exercise } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowRight, ArrowLeft, Award, CheckCircle2, XCircle } from "lucide-react";
import ExerciseCard, { type AnswerResult } from "@/views/ExerciseCard";

type Flattened = { exercise: Exercise; sectionSkill: string };

export default function TestRunner({
  lang,
  kind,
  level,
}: {
  lang: string;
  kind: "PLACEMENT" | "LEVEL";
  level?: string;
}) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const [content, setContent] = useState<LanguageContent | null>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<{
    scorePercent: number;
    passed: boolean;
    certificate: { level: string; serial: string } | null;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const c = await loadContent(lang);
      setContent(c);
    })();
  }, [lang]);

  const items: Flattened[] = useMemo(() => {
    if (!content) return [];
    if (kind === "PLACEMENT") {
      return content.tests.placement.items.map((e) => ({ exercise: e, sectionSkill: e.skill }));
    }
    const exam = content.tests.levelExams.find((e) => e.level === level);
    if (!exam) return [];
    return exam.sections.flatMap((s) => s.exercises.map((e) => ({ exercise: e, sectionSkill: s.skill })));
  }, [content, kind, level]);

  if (!content) {
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-10 rounded-lg" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  const dir = langDir(lang);
  const targetFontClass = lang === "ja" ? "font-ja" : lang === "zh" ? "font-zh" : lang === "ar" ? "font-ar" : "";
  const current = items[step];

  const submit = async () => {
    setBusy(true);
    const total = items.length;
    const correct = Object.values(answers).filter(Boolean).length;
    const perSkill: Record<string, { correct: number; total: number }> = {};
    for (const it of items) {
      const key = it.sectionSkill;
      perSkill[key] ??= { correct: 0, total: 0 };
      perSkill[key].total++;
      if (answers[it.exercise.id]) perSkill[key].correct++;
    }
    const res = await recordTestResult(lang, kind, total, correct, level, { perSkill });
    setSubmitted({
      scorePercent: Math.round((correct / total) * 100),
      passed: res ? res.attempt.passed : correct / total >= 0.7,
      certificate: res?.certificate ? { level: res.certificate.level, serial: res.certificate.serial } : null,
    });
    setBusy(false);
  };

  const onAnswered = (r: AnswerResult, exId: string) => {
    setAnswers((prev) => ({ ...prev, [exId]: r.correct }));
  };

  // ---------- result screen ----------
  if (submitted) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-4 py-10 space-y-5 zbd-fade">
        <div className="text-center">
          {submitted.passed ? (
            <CheckCircle2 className="h-12 w-12 mx-auto text-emerald-500" aria-hidden />
          ) : (
            <XCircle className="h-12 w-12 mx-auto text-muted-foreground" aria-hidden />
          )}
          <h1 className="mt-3 text-xl font-bold">{t.testResult}</h1>
          <p className="mt-1 text-3xl font-bold" dir="ltr">
            {submitted.scorePercent}%
          </p>
          <Badge variant={submitted.passed ? "secondary" : "outline"} className="mt-2">
            {submitted.passed ? t.passed : t.failed}
          </Badge>
        </div>

        {submitted.certificate && (
          <Card className="shadow-md border-primary/40">
            <CardContent className="p-6 text-center space-y-2">
              <Award className="h-8 w-8 mx-auto text-primary" aria-hidden />
              <p className="font-bold">{t.certificateEarned}</p>
              <p className="text-sm">
                {content.meta.faName} — {t.level} {submitted.certificate.level}
              </p>
              <p className="text-xs text-muted-foreground">
                {t.certSerial}: <span dir="ltr">{submitted.certificate.serial}</span>
              </p>
              <p className="text-[11px] text-muted-foreground">{t.certificateNote}</p>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={() => navigate({ name: "language", lang, tab: "tests" })}>
            {t.backToCurriculum}
          </Button>
          <Button onClick={() => navigate({ name: "dashboard" })}>{t.navHome}</Button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <p className="text-sm text-muted-foreground">{t.comingSoon}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={t.backToWelcome} onClick={() => navigate({ name: "language", lang, tab: "tests" })}>
            {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </Button>
          <div className="flex-1">
            <p className="font-bold text-sm leading-tight">
              {kind === "PLACEMENT" ? t.placementTest : `${t.levelExam} — ${level}`}
            </p>
            <p className="text-[11px] text-muted-foreground">{content.tests.placement.noteFa}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 w-full max-w-2xl mx-auto px-3 sm:px-4 py-5 space-y-4">
        {current && (
          <ExerciseCard
            key={current.exercise.id}
            exercise={current.exercise}
            lang={lang}
            source="TEST"
            onAnswered={(r) => onAnswered(r, current.exercise.id)}
          />
        )}

        <div className="flex items-center justify-between gap-2">
          <Button variant="outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            {uiLang === "fa" ? <ArrowRight className="h-4 w-4 me-1.5" /> : <ArrowLeft className="h-4 w-4 me-1.5" />}
            قبلی
          </Button>
          {step < items.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>{t.continueBtn}</Button>
          ) : (
            <Button onClick={submit} disabled={busy || Object.keys(answers).length < items.length}>
              {busy ? t.loading : t.finishLesson}
            </Button>
          )}
        </div>
        {Object.keys(answers).length < items.length && (
          <p className="text-[11px] text-muted-foreground text-center">
            {items.length - Object.keys(answers).length} پرسش باقی مانده
          </p>
        )}
      </div>

      <Dialog open={false} onOpenChange={() => {}}>
        <DialogContent className="hidden" aria-hidden>
          <DialogHeader>
            <DialogTitle>{dir}</DialogTitle>
            <DialogDescription>{targetFontClass}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
