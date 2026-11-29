import { db } from "@/lib/db";
import { getSessionUser, publicUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

const AVATAR_KEYS = ["book", "compass", "star", "leaf", "bird", "moon", "sun", "wave"];

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const b = (body ?? {}) as {
    displayName?: string;
    avatarKey?: string;
    uiLang?: string;
    theme?: string;
    textSize?: string;
  };

  const data: Record<string, string> = {};
  if (typeof b.displayName === "string") {
    const name = b.displayName.trim();
    if (name.length > 40) return err("نام نمایشی طولانی است.");
    data.displayName = name || null as unknown as string;
  }
  if (typeof b.avatarKey === "string") {
    if (!AVATAR_KEYS.includes(b.avatarKey)) return err("avatar not allowed");
    data.avatarKey = b.avatarKey;
  }
  if (typeof b.uiLang === "string" && ["fa", "en"].includes(b.uiLang)) data.uiLang = b.uiLang;
  if (typeof b.theme === "string" && ["light", "dark", "system"].includes(b.theme)) data.theme = b.theme;
  if (typeof b.textSize === "string" && ["small", "medium", "large"].includes(b.textSize)) data.textSize = b.textSize;

  const updated = await db.user.update({ where: { id: user.id }, data });
  return json({ user: publicUser(updated) });
}
