// Admin: technical health check (spec 24).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function GET() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") return err("forbidden", 403);

  let dbOk = false;
  try {
    await db.adminConfig.count();
    dbOk = true;
  } catch {
    dbOk = false;
  }

  return json({
    status: dbOk ? "ok" : "degraded",
    database: dbOk ? "connected" : "error",
    time: new Date().toISOString(),
  });
}
