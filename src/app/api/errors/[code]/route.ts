// Error notebook for a language (spec 7): list + grade endpoint is separate.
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

  const notes = await db.errorNote.findMany({
    where: { userLanguageId: ul.id },
    orderBy: [{ resolved: "asc" }, { lastMissedAt: "desc" }],
    take: 100,
  });

  const now = new Date();
  return json({
    notes: notes.map((n) => ({
      id: n.id,
      exerciseId: n.exerciseId,
      prompt: n.prompt,
      userAnswer: n.userAnswer,
      correctAnswer: n.correctAnswer,
      explanationFa: n.explanation,
      skill: n.skill,
      timesMissed: n.timesMissed,
      resolved: n.resolved,
      due: !n.nextReviewAt || n.nextReviewAt <= now,
    })),
  });
}
