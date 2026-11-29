// Permanently delete ONE language's learning data (spec 20).
// Other languages are untouched. Requires typed confirmation (language Persian name).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, getUserLang } from "@/lib/server/api";
import { getContent } from "@/content";

export async function DELETE(req: Request, ctx: { params: Promise<{ code: string }> }) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  const { code } = await ctx.params;
  const content = getContent(code);
  if (!content) return err("unknown language", 404);
  const ul = await getUserLang(user, code);
  if (!ul) return err("language not enrolled", 404);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { confirm } = (body ?? {}) as { confirm?: string };
  if (confirm !== content.meta.faName) {
    return err("تأیید با نام زبان مطابقت ندارد.", 400);
  }

  await db.userLanguage.delete({ where: { id: ul.id } }); // cascades all language data
  return json({ ok: true });
}
