// Language catalog + the user's enrollment statuses (spec 4, 20).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { json } from "@/lib/server/api";
import { CONTENT, LANG_ORDER } from "@/content";

export async function GET() {
  const user = await getSessionUser();
  const catalog = LANG_ORDER.map((code) => {
    const c = CONTENT[code];
    return {
      code: c.meta.code,
      originalName: c.meta.originalName,
      faName: c.meta.faName,
      enName: c.meta.enName,
      icon: c.meta.icon,
      accent: c.meta.accent,
      direction: c.meta.direction,
      availableLevels: c.meta.levels.filter((l) => l.available).map((l) => l.id),
      levels: c.meta.levels,
      tutor: { name: c.meta.tutor.name, faIntro: c.meta.tutor.faIntro },
    };
  });

  if (!user) return json({ catalog, enrollments: [] });

  const enrollments = await db.userLanguage.findMany({ where: { userId: user.id } });
  return json({
    catalog,
    enrollments: enrollments.map((e) => ({
      langCode: e.langCode,
      status: e.status,
      placementDone: e.placementDone,
      createdAt: e.createdAt,
    })),
  });
}
