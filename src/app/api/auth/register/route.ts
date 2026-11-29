// Passwordless registration: username only → account + one-time recovery code (spec 22).
import { db } from "@/lib/db";
import {
  createSession,
  generateRecoveryCode,
  hashRecoveryCode,
  isRegistrationOpen,
  publicUser,
  validateUsername,
} from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { username } = (body ?? {}) as { username?: string };
  if (typeof username !== "string") return err("username required");

  const validation = validateUsername(username);
  if (!validation.ok) return err(validation.errorFa);

  const reg = await isRegistrationOpen();
  if (!reg.open) return err(reg.reasonFa ?? "registration closed", 403);

  const existing = await db.user.findUnique({ where: { username: validation.value } });
  if (existing) return err("این نام کاربری قبلاً گرفته شده است.", 409);

  const recoveryCode = generateRecoveryCode();
  const user = await db.user.create({
    data: {
      username: validation.value,
      recoveryHash: hashRecoveryCode(recoveryCode),
      role: "USER",
    },
  });

  const device = req.headers.get("user-agent") ?? undefined;
  const token = await createSession(user.id, device ?? "unknown");

  // token: also returned so the client can keep it in localStorage — the
  // preview environment runs inside a cross-origin iframe where the browser
  // blocks cookies, so header-based auth is required there (spec 22 note).
  return json({ user: publicUser(user), recoveryCode, token });
}
