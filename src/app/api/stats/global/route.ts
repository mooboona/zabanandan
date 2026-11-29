// Global dashboard stats across all enrolled languages (spec 16).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  const langs = await db.userLanguage.findMany({
    where: { userId: user.id, status: "ACTIVE" },
    orderBy: { updatedAt: "desc" },
  });

  const now = new Date();
  const since7 = new Date(now.getTime() - 7 * 24 * 3600 * 1000);
  const since60 = new Date(now.getTime() - 60 * 24 * 3600 * 1000);

  // client timezone offset in minutes (Date#getTimezoneOffset convention:
  // UTC+3:30 → -210). Used to bucket activity into the USER's local days so the
  // streak is honest for their calendar, not the server's UTC day.
  let tz = 0;
  try {
    const raw = Number(new URL(req.url).searchParams.get("tz"));
    if (Number.isFinite(raw)) tz = Math.max(-840, Math.min(840, Math.round(raw)));
  } catch {
    tz = 0;
  }
  const localDayKey = (t: Date) => new Date(t.getTime() - tz * 60000).toISOString().slice(0, 10);

  // honest streak (spec 16/17): consecutive LOCAL calendar days with any recorded
  // activity, anchored on today (or yesterday if today's session not yet logged).
  const allEvents = await db.activityEvent.findMany({
    where: { userLanguage: { userId: user.id }, createdAt: { gte: since60 } },
    select: { createdAt: true },
  });
  const dayKeys = new Set(allEvents.map((e) => localDayKey(e.createdAt)));
  let streak = 0;
  const dayMs = 24 * 3600 * 1000;
  let cursor = new Date(now);
  if (!dayKeys.has(localDayKey(cursor))) {
    cursor = new Date(cursor.getTime() - dayMs); // grace: streak survives if today's session not yet logged
  }
  while (dayKeys.has(localDayKey(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - dayMs);
  }
  const cards = await Promise.all(
    langs.map(async (ul) => {
      const [lessonProgress, vocab, events, cards] = await Promise.all([
        db.lessonProgress.findMany({ where: { userLanguageId: ul.id } }),
        db.vocabCard.findMany({ where: { userLanguageId: ul.id } }),
        db.activityEvent.findMany({
          where: { userLanguageId: ul.id, createdAt: { gte: since7 } },
        }),
        db.vocabCard.findMany({ where: { userLanguageId: ul.id, inReview: true, dueAt: { lte: now } } }),
      ]);
      const minutes = events.reduce((s, e) => s + (e.minutes ?? 0), 0);
      const lastActivity = events.length ? new Date(Math.max(...events.map((e) => e.createdAt.getTime()))) : ul.updatedAt;
      return {
        langCode: ul.langCode,
        status: ul.status,
        lessonsCompleted: lessonProgress.filter((p) => p.status === "COMPLETED").length,
        vocabCount: vocab.length,
        dueCount: cards.length,
        minutesThisWeek: minutes,
        lastActivity,
      };
    }),
  );

  return json({ languages: cards, streakDays: streak });
}
