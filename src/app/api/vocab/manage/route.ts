// Vocabulary card management: favorites / review-queue toggles / bulk add (spec 11, 12).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getVocabEntry } from "@/content";

async function upsertCard(userLanguageId: string, vocabId: string, langCode: string) {
  const entry = getVocabEntry(langCode, vocabId);
  if (!entry) return null;
  const existing = await db.vocabCard.findUnique({
    where: { userLanguageId_vocabId: { userLanguageId, vocabId } },
  });
  if (existing) return existing;
  return db.vocabCard.create({ data: { userLanguageId, vocabId } });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, vocabId, action, favorite, inReview, vocabIds } = (body ?? {}) as {
    langCode?: string;
    vocabId?: string;
    action?: "favorite" | "toggle-review" | "add";
    favorite?: boolean;
    inReview?: boolean;
    vocabIds?: string[];
  };
  if (!langCode || !action) return err("langCode and action required");

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  if (action === "add") {
    if (!Array.isArray(vocabIds) || vocabIds.length === 0 || vocabIds.length > 50) {
      return err("vocabIds required");
    }
    let added = 0;
    for (const vid of vocabIds) {
      const entry = getVocabEntry(langCode, vid);
      if (!entry) continue;
      const existing = await db.vocabCard.findUnique({
        where: { userLanguageId_vocabId: { userLanguageId: ul.id, vocabId: vid } },
      });
      if (!existing) {
        await db.vocabCard.create({ data: { userLanguageId: ul.id, vocabId: vid, inReview: true } });
        added++;
      } else if (!existing.inReview) {
        await db.vocabCard.update({ where: { id: existing.id }, data: { inReview: true } });
        added++;
      }
    }
    return json({ added });
  }

  if (!vocabId) return err("vocabId required");
  const card = await upsertCard(ul.id, vocabId, langCode);
  if (!card) return err("unknown vocab", 404);

  if (action === "favorite") {
    const updated = await db.vocabCard.update({
      where: { id: card.id },
      data: { favorite: favorite === true ? true : !card.favorite },
    });
    return json({ favorite: updated.favorite });
  }

  // toggle-review
  const updated = await db.vocabCard.update({
    where: { id: card.id },
    data: { inReview: typeof inReview === "boolean" ? inReview : !card.inReview },
  });
  return json({ inReview: updated.inReview });
}
