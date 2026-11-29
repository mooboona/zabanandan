import { destroyCurrentSession } from "@/lib/server/auth";
import { json } from "@/lib/server/api";

export async function POST() {
  await destroyCurrentSession();
  return json({ ok: true });
}
