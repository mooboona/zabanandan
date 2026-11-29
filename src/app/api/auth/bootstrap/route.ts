// Admin bootstrap (spec 24): one-time admin creation via protected env var.
// The setup key lives only in the server environment — never in code or repo.
import { db } from "@/lib/db";
import {
  createSession,
  generateRecoveryCode,
  hashRecoveryCode,
  publicUser,
  validateUsername,
} from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function POST(req: Request) {
  const setupKey = process.env.ADMIN_SETUP_KEY;
  if (!setupKey) return err("admin bootstrap is not configured", 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { setupKey: providedKey, username } = (body ?? {}) as {
    setupKey?: string;
    username?: string;
  };
  if (providedKey !== setupKey) return err("invalid setup key", 403);
  if (typeof username !== "string") return err("username required");

  const validation = validateUsername(username);
  if (!validation.ok) return err(validation.errorFa);

  const existing = await db.user.findUnique({ where: { username: validation.value } });
  if (existing) return err("این نام کاربری قبلاً گرفته شده است.", 409);

  const recoveryCode = generateRecoveryCode();
  const user = await db.user.create({
    data: {
      username: validation.value,
      recoveryHash: hashRecoveryCode(recoveryCode),
      role: "ADMIN",
    },
  });

  const token = await createSession(user.id, req.headers.get("user-agent") ?? "bootstrap");
  return json({ user: publicUser(user), recoveryCode, token });
}
