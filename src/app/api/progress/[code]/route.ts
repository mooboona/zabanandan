// Full learning state for one language environment (dashboard/language home payload).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getContent } from "@/content";

export async function GET(_req: Request, ctx: { params: Promise<{ code: string }> }) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);
  const { code } = await ctx.params;

  const guard = await requireActiveUserLang(user, code);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const [lessonProgress, vocabCards, errorNotes, certificates] = await Promise.all([
    db.lessonProgress.findMany({ where: { userLanguageId: ul.id } }),
    db.vocabCard.findMany({ where: { userLanguageId: ul.id } }),
    db.errorNote.findMany({ where: { userLanguageId: ul.id, resolved: false } }),
    db.certificate.findMany({ where: { userLanguageId: ul.id }, orderBy: { issuedAt: "desc" } }),
  ]);

  const content = getContent(code)!;
  const now = new Date();
  const dueCards = vocabCards.filter((c) => c.inReview && c.dueAt <= now).length;
  const dueErrors = errorNotes.filter((e) => !e.nextReviewAt || e.nextReviewAt <= now).length;

  const lessonMap = new Map(lessonProgress.map((p) => [p.lessonId, p]));
  const lessons = content.lessons.map((l) => {
    const p = lessonMap.get(l.id);
    return {
      id: l.id,
      module: l.module,
      level: l.level,
      titleFa: l.title.fa,
      status: p ? p.status : "NOT_STARTED",
      attempts: p?.attempts ?? 0,
      lastScore: p?.lastScore ?? null,
    };
  });

  // suggested next lesson: first incomplete in content order
  const nextLesson = lessons.find((l) => l.status !== "COMPLETED")?.id ?? null;

  // last opened lesson (most recent progress update) for continue-learning
  const recent = lessonProgress
    .filter((p) => p.status !== "COMPLETED")
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())[0];

  return json({
    placementDone: ul.placementDone,
    status: ul.status,
    lessons,
    nextLesson,
    continueLesson: recent?.lessonId ?? nextLesson,
    vocabCount: vocabCards.length,
    favoriteCount: vocabCards.filter((c) => c.favorite).length,
    errorCount: errorNotes.length,
    dueCards,
    dueErrors,
    certificates: certificates.map((c) => ({
      id: c.id,
      level: c.level,
      serial: c.serial,
      issuedAt: c.issuedAt,
    })),
    // full card states for offline SRS review (spec 25)
    cards: vocabCards.map((c) => ({
      vocabId: c.vocabId,
      favorite: c.favorite,
      inReview: c.inReview,
      reps: c.reps,
      lapses: c.lapses,
      easiness: c.easiness,
      intervalDays: c.intervalDays,
      dueAt: c.dueAt,
    })),
  });
}
