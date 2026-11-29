// Rotate recovery code: requires the CURRENT valid code (spec 22).
import { db } from "@/lib/db";
import {
  generateRecoveryCode,
  getSessionUser,
  hashRecoveryCode,
  verifyRecoveryCode,
} from "@/lib/server/auth";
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
  const { currentCode } = (body ?? {}) as { currentCode?: string };
  if (typeof currentCode !== "string" || !verifyRecoveryCode(currentCode, user.recoveryHash)) {
    return err("کد بازیابی فعلی درست نیست.", 403);
  }

  const newCode = generateRecoveryCode();
  await db.user.update({ where: { id: user.id }, data: { recoveryHash: hashRecoveryCode(newCode) } });
  return json({ newCode });
}
