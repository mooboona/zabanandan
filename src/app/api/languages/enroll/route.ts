// Enroll in a language (creates an independent learning environment).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireUser } from "@/lib/server/api";
import { getContent, LANG_ORDER } from "@/content";

export async function POST(req: Request) {
  const user = await requireUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode } = (body ?? {}) as { langCode?: string };
  if (!langCode || !LANG_ORDER.includes(langCode as never)) return err("unknown language");

  const existing = await db.userLanguage.findUnique({
    where: { userId_langCode: { userId: user.id, langCode } },
  });
  if (existing) {
    // treat as reactivate
    const updated = await db.userLanguage.update({
      where: { id: existing.id },
      data: { status: "ACTIVE" },
    });
    return json({ enrollment: { langCode: updated.langCode, status: updated.status } });
  }

  const created = await db.userLanguage.create({
    data: { userId: user.id, langCode, status: "ACTIVE" },
  });
  return json({ enrollment: { langCode: created.langCode, status: created.status } });
}
