// Record an exercise attempt; wrong lesson answers enter the error notebook (spec 7, 9).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { findExercise } from "@/content";
import type { Exercise } from "@/lib/content/types";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, exerciseId, lessonId, correct, answer, source } = (body ?? {}) as {
    langCode?: string;
    exerciseId?: string;
    lessonId?: string | null;
    correct?: boolean;
    answer?: unknown;
    source?: string;
  };
  if (!langCode || !exerciseId || typeof correct !== "boolean") {
    return err("langCode, exerciseId, correct required");
  }

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const exercise = findExercise(langCode, exerciseId);
  if (!exercise) return err("unknown exercise", 404);
  const src = ["LESSON", "REVIEW", "TEST", "PRACTICE"].includes(source ?? "") ? source! : "LESSON";

  await db.exerciseAttempt.create({
    data: {
      userLanguageId: ul.id,
      exerciseId,
      lessonId: lessonId ?? null,
      correct,
      answer: answer === undefined || answer === null ? null : JSON.stringify(answer).slice(0, 500),
      source: src,
    },
  });

  let errorNoteId: string | null = null;
  if (!correct && src === "LESSON") {
    const existing = await db.errorNote.findUnique({
      where: { userLanguageId_exerciseId: { userLanguageId: ul.id, exerciseId } },
    });
    const correctAnswer = extractCorrectAnswer(exercise);
    // fix 16: a fresh miss must be due IMMEDIATELY (the learner just got it wrong;
    // +24h made the error-practice queue empty exactly when it mattered). Forward
    // scheduling stays with /api/errors/grade after practice.
    const nextReview = new Date();
    if (existing && !existing.resolved) {
      const updated = await db.errorNote.update({
        where: { id: existing.id },
        data: {
          timesMissed: existing.timesMissed + 1,
          nextReviewAt: nextReview,
          lastMissedAt: new Date(),
        },
      });
      errorNoteId = updated.id;
    } else {
      const created = await db.errorNote.create({
        data: {
          userLanguageId: ul.id,
          exerciseId,
          prompt: exercise.promptFa,
          userAnswer: answer === undefined || answer === null ? "—" : JSON.stringify(answer).slice(0, 300),
          correctAnswer,
          explanation: exercise.explanationFa ?? null,
          skill: exercise.skill,
          nextReviewAt: nextReview,
        },
      });
      errorNoteId = created.id;
    }
  }

  return json({ ok: true, errorNoteId });
}

// human-readable correct answer from the exercise shape (type-narrowed)
function extractCorrectAnswer(exercise: Exercise): string {
  switch (exercise.kind) {
    case "multiple_choice":
    case "dialogue_complete":
      return exercise.options[exercise.answerIndex] ?? "—";
    case "fill_blank":
    case "translation":
    case "dictation":
      return exercise.accepted[0] ?? "—";
    case "word_order":
      return exercise.answer;
    case "error_detection":
      return String(exercise.correction ?? "—");
    case "matching":
      return "همه‌ی جفت‌های درست";
    case "open_writing":
      return exercise.sampleAnswer;
    default:
      return "—";
  }
}
