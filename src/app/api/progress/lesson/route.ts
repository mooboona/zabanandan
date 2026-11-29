// Record lesson progress. On first completion, lesson vocabulary joins the SRS queue.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getContent } from "@/content";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, lessonId, completed, scorePercent, minutes } = (body ?? {}) as {
    langCode?: string;
    lessonId?: string;
    completed?: boolean;
    scorePercent?: number;
    minutes?: number;
  };
  if (!langCode || !lessonId) return err("langCode and lessonId required");

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const content = getContent(langCode)!;
  const lesson = content.lessons.find((l) => l.id === lessonId);
  if (!lesson) return err("unknown lesson", 404);

  const existing = await db.lessonProgress.findUnique({
    where: { userLanguageId_lessonId: { userLanguageId: ul.id, lessonId } },
  });

  const now = new Date();
  let progress;
  if (existing) {
    progress = await db.lessonProgress.update({
      where: { id: existing.id },
      data: {
        attempts: existing.attempts + 1,
        status: completed ? "COMPLETED" : existing.status,
        completedAt: completed && !existing.completedAt ? now : existing.completedAt,
        lastScore:
          typeof scorePercent === "number"
            ? Math.max(existing.lastScore ?? 0, Math.round(scorePercent))
            : existing.lastScore,
      },
    });
  } else {
    progress = await db.lessonProgress.create({
      data: {
        userLanguageId: ul.id,
        lessonId,
        attempts: 1,
        status: completed ? "COMPLETED" : "IN_PROGRESS",
        completedAt: completed ? now : null,
        lastScore: typeof scorePercent === "number" ? Math.round(scorePercent) : null,
      },
    });
  }

  // vocabulary of a newly-completed lesson joins review queue (spec 11)
  let addedCards = 0;
  if (completed && !existing?.completedAt) {
    for (const vocabId of lesson.vocabIds) {
      const has = await db.vocabCard.findUnique({
        where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId } },
      });
      if (!has) {
        await db.vocabCard.create({ data: { userLanguageId: ul.id, vocabId, sourceLessonId: lessonId } });
        addedCards++;
      }
    }
  }

  await db.activityEvent.create({
    data: {
      userLanguageId: ul.id,
      kind: completed ? "LESSON_COMPLETED" : "LESSON_STARTED",
      minutes: typeof minutes === "number" && minutes > 0 && minutes < 180 ? Math.round(minutes) : null,
      meta: JSON.stringify({ lessonId, scorePercent: scorePercent ?? null }),
    },
  });

  // suggested next lesson
  const all = await db.lessonProgress.findMany({ where: { userLanguageId: ul.id } });
  const done = new Set(all.filter((p) => p.status === "COMPLETED").map((p) => p.lessonId));
  const next = content.lessons.find((l) => !done.has(l.id))?.id ?? null;

  return json({ progress: { lessonId, status: progress.status, attempts: progress.attempts }, addedCards, nextLesson: next });
}
