"use client";

// Error notebook practice (spec 7, 9): targeted exercises from the learner's
// own recorded mistakes, rescheduled based on performance.
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { api, ApiError } from "@/lib/client-api";
import { loadContent } from "@/lib/offline";
import { findExercise } from "@/content";
import { recordAttempt, recordErrorGrade } from "@/lib/learn";
import type { LanguageContent, Exercise } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ArrowLeft, NotebookPen, CheckCircle2 } from "lucide-react";
import ExerciseCard, { type AnswerResult } from "@/views/ExerciseCard";

type Note = {
  id: string;
  exerciseId: string | null;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanationFa: string | null;
  skill: string | null;
  timesMissed: number;
  resolved: boolean;
  due: boolean;
};

export default function ErrorPractice({ lang }: { lang: string }) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const [content, setContent] = useState<LanguageContent | null>(null);
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [queue, setQueue] = useState<{ note: Note; exercise: Exercise }[]>([]);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<{ noteId: string; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    (async () => {
      const c = await loadContent(lang);
      setContent(c);
      try {
        const { notes: list } = await api.errorNotes(lang);
        const due = list.filter((n) => !n.resolved && n.due && n.exerciseId);
        const paired = due
          .map((n) => ({ note: n, exercise: findExercise(lang, n.exerciseId!) }))
          .filter((p): p is { note: Note; exercise: Exercise } => !!p.exercise)
          .slice(0, 15);
        setNotes(list);
        setQueue(paired);
      } catch (e) {
        if (e instanceof ApiError) setNotes([]);
        else setNotes([]);
      }
    })();
  }, [lang]);

  if (!content || !notes) {
    return (
      <div className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-10 rounded-lg" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  const dir = uiLang;
  void dir;
  const current = queue[index];

  const onAnswered = async (r: AnswerResult) => {
    if (!current) return;
    setResults((prev) => [...prev, { noteId: current.note.id, correct: r.correct }]);
    await recordErrorGrade(lang, current.note.id, r.correct);
    if (r.correct) {
      await recordAttempt(lang, current.exercise, true, r.answer, null, "PRACTICE");
    }
  };

  if (finished || queue.length === 0) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-4 py-10 text-center space-y-4 zbd-fade">
        <NotebookPen className="h-12 w-12 mx-auto text-primary" aria-hidden />
        <h1 className="text-xl font-bold">{t.practiceErrors}</h1>
        {queue.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t.errorNotebookEmpty}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            {results.filter((r) => r.correct).length} از {results.length} درست بود. کارت‌های اشتباه برای مرور بعدی برنامه‌ریزی شدند.
          </p>
        )}
        <Button variant="outline" className="min-h-12" onClick={() => navigate({ name: "language", lang, tab: "errors" })}>
          {t.backToCurriculum}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={t.backToWelcome} onClick={() => navigate({ name: "language", lang, tab: "errors" })}>
            {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </Button>
          <p className="font-bold text-sm flex-1">{t.practiceErrors}</p>
          <Badge variant="secondary">{queue.length - index}</Badge>
        </div>
      </header>

      <div className="flex-1 w-full max-w-2xl mx-auto px-3 sm:px-4 py-5 space-y-4">
        {current && (
          <ExerciseCard
            key={current.note.id + current.exercise.id}
            exercise={current.exercise}
            lang={lang}
            source="PRACTICE"
            onAnswered={(r) => void onAnswered(r)}
          />
        )}
        <Button
          className="w-full min-h-12"
          onClick={() => {
            if (index < queue.length - 1) setIndex((i) => i + 1);
            else setFinished(true);
          }}
        >
          {index < queue.length - 1 ? t.continueBtn : t.finishLesson}
        </Button>
      </div>
    </div>
  );
}

void CheckCircle2;
