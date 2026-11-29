// Apply SRS grades to reviewed cards (spec 11). Server is the source of truth.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { scheduleNext, type Grade } from "@/lib/server/srs";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, reviews } = (body ?? {}) as {
    langCode?: string;
    reviews?: { vocabId: string; grade: number }[];
  };
  if (!langCode || !Array.isArray(reviews) || reviews.length === 0) {
    return err("langCode and reviews required");
  }

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  let applied = 0;
  for (const r of reviews.slice(0, 100)) {
    if (typeof r?.vocabId !== "string") continue;
    const grade = (r.grade === 0 || r.grade === 1 || r.grade === 2 || r.grade === 3 ? r.grade : 2) as Grade;
    const card = await db.vocabCard.findUnique({
      where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId: r.vocabId } },
    });
    if (!card) continue;
    const next = scheduleNext(
      { reps: card.reps, lapses: card.lapses, easiness: card.easiness, intervalDays: card.intervalDays },
      grade,
    );
    await db.vocabCard.update({
      where: { id: card.id },
      data: {
        reps: next.reps,
        lapses: next.lapses,
        easiness: next.easiness,
        intervalDays: next.intervalDays,
        dueAt: next.dueAt,
        lastReviewedAt: new Date(),
        inReview: true,
      },
    });
    applied++;
  }

  if (applied > 0) {
    await db.activityEvent.create({
      data: { userLanguageId: ul.id, kind: "REVIEW_DONE", meta: JSON.stringify({ count: applied }) },
    });
  }

  return json({ applied });
}
