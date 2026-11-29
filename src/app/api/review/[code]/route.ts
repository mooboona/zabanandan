// Due flashcards for review (spec 11). Vocab content is joined client-side.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";

export async function GET(_req: Request, ctx: { params: Promise<{ code: string }> }) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);
  const { code } = await ctx.params;

  const guard = await requireActiveUserLang(user, code);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const now = new Date();
  const cards = await db.vocabCard.findMany({
    where: { userLanguageId: ul.id, inReview: true, dueAt: { lte: now } },
    orderBy: { dueAt: "asc" },
    take: 50,
  });

  return json({
    cards: cards.map((c) => ({
      id: c.id,
      vocabId: c.vocabId,
      reps: c.reps,
      lapses: c.lapses,
      easiness: c.easiness,
      intervalDays: c.intervalDays,
      dueAt: c.dueAt,
    })),
  });
}
