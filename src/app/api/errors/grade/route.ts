// Grade an error-note practice: correct → resolved; wrong → rescheduled (spec 7, 11).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, errorId, correct } = (body ?? {}) as {
    langCode?: string;
    errorId?: string;
    correct?: boolean;
  };
  if (!langCode || !errorId || typeof correct !== "boolean") {
    return err("langCode, errorId, correct required");
  }

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const note = await db.errorNote.findFirst({
    where: { id: errorId, userLanguageId: ul.id },
  });
  if (!note) return err("error note not found", 404);

  if (correct) {
    await db.errorNote.update({ where: { id: note.id }, data: { resolved: true, nextReviewAt: null } });
    return json({ resolved: true });
  }

  // wrong again: push review further out based on misses
  const days = Math.min(7, Math.max(2, note.timesMissed));
  await db.errorNote.update({
    where: { id: note.id },
    data: {
      timesMissed: note.timesMissed + 1,
      nextReviewAt: new Date(Date.now() + days * 24 * 3600 * 1000),
      lastMissedAt: new Date(),
    },
  });
  return json({ resolved: false, nextReviewDays: days });
}
