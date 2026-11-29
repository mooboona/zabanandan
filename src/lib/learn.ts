// Client-side learning helpers: record attempts/progress with graceful offline queueing.
"use client";

import { api } from "@/lib/client-api";
import { queueOp } from "@/lib/offline";
import { checkAnswer } from "@/content";
import type { Exercise } from "@/lib/content/types";

export async function recordAttempt(
  lang: string,
  exercise: Exercise,
  correct: boolean,
  answer: unknown,
  lessonId?: string | null,
  source: "LESSON" | "REVIEW" | "TEST" | "PRACTICE" = "LESSON",
): Promise<boolean> {
  try {
    await api.exerciseAttempt(lang, exercise.id, correct, answer, lessonId ?? null, source);
    return true;
  } catch {
    queueOp("exercise", { langCode: lang, exerciseId: exercise.id, lessonId: lessonId ?? null, correct, answer, source });
    return false;
  }
}

export function gradeAnswer(exercise: Exercise, answer: unknown): boolean {
  // open_writing is self-assessed by the learner against criteria (spec 9)
  return checkAnswer("", exercise, answer);
}

export async function recordLesson(
  lang: string,
  lessonId: string,
  completed: boolean,
  scorePercent?: number,
  minutes?: number,
): Promise<{ addedCards: number; nextLesson: string | null } | null> {
  try {
    return await api.lessonProgress(lang, lessonId, completed, scorePercent, minutes);
  } catch {
    queueOp("lesson", { langCode: lang, lessonId, completed, scorePercent, minutes });
    return null;
  }
}

export async function recordReview(
  lang: string,
  reviews: { vocabId: string; grade: number }[],
): Promise<boolean> {
  try {
    await api.gradeCards(lang, reviews);
    return true;
  } catch {
    for (const r of reviews) queueOp("review", { langCode: lang, vocabId: r.vocabId, grade: r.grade });
    return false;
  }
}

export async function recordVocabToggle(
  lang: string,
  action: "favorite" | "toggle-review",
  vocabId: string,
  value: boolean,
): Promise<boolean> {
  try {
    await api.vocabManage(lang, { action, vocabId, ...(action === "favorite" ? { favorite: value } : { inReview: value }) });
    return true;
  } catch {
    queueOp(action === "favorite" ? "favorite" : "reviewToggle", {
      langCode: lang,
      vocabId,
      ...(action === "favorite" ? { favorite: value } : { inReview: value }),
    });
    return false;
  }
}

export async function recordErrorGrade(lang: string, errorId: string, correct: boolean): Promise<void> {
  try {
    await api.gradeError(lang, errorId, correct);
  } catch {
    // error-note grading is minor; retry next sync
    queueOp("errorGrade", { langCode: lang, errorId, correct });
  }
}

export async function recordTestResult(
  lang: string,
  kind: "PLACEMENT" | "LEVEL",
  total: number,
  correct: number,
  level?: string,
  detail?: unknown,
) {
  try {
    return await api.submitTest(lang, kind, total, correct, level, detail);
  } catch {
    queueOp("test", { langCode: lang, kind, total, correct, level, detail });
    return null;
  }
}
