// Offline sync endpoint (spec 25): replays queued client ops. Server is truth.
// Ops are best-effort and idempotent where possible; a full conflict-resolution
// log is intentionally simple: newer local ops are applied, never deleting valid progress.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getContent, findExercise, getVocabEntry } from "@/content";
import { scheduleNext } from "@/lib/srs";
import type { Grade } from "@/lib/srs";

type Op =
  | { type: "lesson"; ts: number; data: { langCode: string; lessonId: string; completed?: boolean; scorePercent?: number; minutes?: number } }
  | { type: "exercise"; ts: number; data: { langCode: string; exerciseId: string; lessonId?: string | null; correct: boolean; answer?: unknown; source?: string } }
  | { type: "review"; ts: number; data: { langCode: string; vocabId: string; grade: number } }
  | { type: "favorite"; ts: number; data: { langCode: string; vocabId: string; favorite: boolean } }
  | { type: "reviewToggle"; ts: number; data: { langCode: string; vocabId: string; inReview: boolean } };

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { ops } = (body ?? {}) as { ops?: unknown[] };
  if (!Array.isArray(ops)) return err("ops required");

  let applied = 0;
  const errors: string[] = [];

  for (const raw of ops.slice(0, 200)) {
    const op = raw as Op;
    if (!op || typeof op !== "object" || typeof op.type !== "string" || !op.data) continue;
    const d = op.data as { langCode?: string };
    if (!d?.langCode) continue;
    const guard = await requireActiveUserLang(user, d.langCode);
    if ("error" in guard) continue;
    const { ul } = guard;

    switch (op.type) {
      case "lesson": {
        const data = op.data;
        const content = getContent(data.langCode)!;
        const lesson = content.lessons.find((l) => l.id === data.lessonId);
        if (!lesson) continue;
        const existing = await db.lessonProgress.findUnique({
          where: { userLanguageId_lessonId: { userLanguageId: ul.id, lessonId: data.lessonId } },
        });
        if (existing) {
          await db.lessonProgress.update({
            where: { id: existing.id },
            data: {
              attempts: existing.attempts + 1,
              status: data.completed ? "COMPLETED" : existing.status,
              completedAt: data.completed && !existing.completedAt ? new Date(op.ts) : existing.completedAt,
              lastScore:
                typeof data.scorePercent === "number"
                  ? Math.max(existing.lastScore ?? 0, Math.round(data.scorePercent))
                  : existing.lastScore,
            },
          });
        } else {
          await db.lessonProgress.create({
            data: {
              userLanguageId: ul.id,
              lessonId: data.lessonId,
              attempts: 1,
              status: data.completed ? "COMPLETED" : "IN_PROGRESS",
              completedAt: data.completed ? new Date(op.ts) : null,
              lastScore: typeof data.scorePercent === "number" ? Math.round(data.scorePercent) : null,
            },
          });
        }
        if (data.completed) {
          for (const vocabId of lesson.vocabIds) {
            const has = await db.vocabCard.findUnique({
              where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId } },
            });
            if (!has) {
              await db.vocabCard.create({ data: { userLanguageId: ul.id, vocabId, sourceLessonId: data.lessonId } });
            }
          }
        }
        await db.activityEvent.create({
          data: {
            userLanguageId: ul.id,
            kind: data.completed ? "LESSON_COMPLETED" : "LESSON_STARTED",
            minutes: data.minutes && data.minutes > 0 && data.minutes < 180 ? Math.round(data.minutes) : null,
            meta: JSON.stringify({ lessonId: data.lessonId, offline: true }),
          },
        });
        applied++;
        break;
      }

      case "exercise": {
        const data = op.data;
        const ex = findExercise(data.langCode, data.exerciseId);
        if (!ex) continue;
        await db.exerciseAttempt.create({
          data: {
            userLanguageId: ul.id,
            exerciseId: data.exerciseId,
            lessonId: data.lessonId ?? null,
            correct: !!data.correct,
            answer: data.answer === undefined || data.answer === null ? null : JSON.stringify(data.answer).slice(0, 500),
            source: ["LESSON", "REVIEW", "TEST", "PRACTICE"].includes(data.source ?? "") ? data.source! : "LESSON",
          },
        });
        applied++;
        break;
      }

      case "review": {
        const data = op.data;
        const entry = getVocabEntry(data.langCode, data.vocabId);
        if (!entry) continue;
        let card = await db.vocabCard.findUnique({
          where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId: data.vocabId } },
        });
        if (!card) {
          card = await db.vocabCard.create({ data: { userLanguageId: ul.id, vocabId: data.vocabId } });
        }
        const grade = (data.grade === 0 || data.grade === 1 || data.grade === 2 || data.grade === 3 ? data.grade : 2) as Grade;
        const next = scheduleNext(
          { reps: card.reps, lapses: card.lapses, easiness: card.easiness, intervalDays: card.intervalDays },
          grade,
          new Date(op.ts),
        );
        await db.vocabCard.update({
          where: { id: card.id },
          data: {
            reps: next.reps,
            lapses: next.lapses,
            easiness: next.easiness,
            intervalDays: next.intervalDays,
            dueAt: next.dueAt,
            lastReviewedAt: new Date(op.ts),
            inReview: true,
          },
        });
        applied++;
        break;
      }

      case "favorite":
      case "reviewToggle": {
        const data = op.data;
        const entry = getVocabEntry(data.langCode, data.vocabId);
        if (!entry) continue;
        const card = await db.vocabCard.findUnique({
          where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId: data.vocabId } },
        });
        if (card) {
          await db.vocabCard.update({
            where: { id: card.id },
            data:
              op.type === "favorite"
                ? { favorite: !!("favorite" in data && data.favorite) }
                : { inReview: !!("inReview" in data && data.inReview) },
          });
        }
        applied++;
        break;
      }

      default:
        errors.push(`unknown op type: ${String((op as { type: unknown }).type)}`);
    }
  }

  return json({ applied, failed: errors.length });
}
