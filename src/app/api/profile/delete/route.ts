// Permanent account deletion (spec 23). Requires explicit confirm flag.
// All learning data is removed via cascade.
import { db } from "@/lib/db";
import { destroyCurrentSession, getSessionUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { confirm } = (body ?? {}) as { confirm?: boolean };
  if (confirm !== true) return err("explicit confirmation required");

  await db.user.delete({ where: { id: user.id } });
  await destroyCurrentSession();
  return json({ ok: true });
}
