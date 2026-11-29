// Admin: aggregate user list ONLY (spec 24 privacy boundary).
// No learning records, answers, error notebooks, or histories are exposed.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { ensureAdminDefaults, err, json } from "@/lib/server/api";

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") return err("forbidden", 403);
  await ensureAdminDefaults();

  const users = await db.user.findMany({
    select: {
      username: true,
      displayName: true,
      status: true,
      role: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const activeEnrollments = await db.userLanguage.aggregate({ _count: { _all: true } });

  return json({
    total: users.length,
    active: users.filter((u) => u.status === "ACTIVE").length,
    totalEnrollments: activeEnrollments._count._all,
    users,
  });
}
