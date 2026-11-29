// Temporary deactivation (spec 23): account can be restored via recovery code.
import { db } from "@/lib/db";
import { destroyCurrentSession, getSessionUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function POST() {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);
  if (user.role === "ADMIN") return err("حساب مدیر قابل غیرفعال‌سازی نیست.", 403);

  await db.user.update({ where: { id: user.id }, data: { status: "DISABLED" } });
  await db.session.deleteMany({ where: { userId: user.id } });
  await destroyCurrentSession();
  return json({ ok: true });
}
