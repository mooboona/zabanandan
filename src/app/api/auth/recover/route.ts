// Cross-device recovery: username + recovery code → session (spec 22).
// A disabled (temporarily deactivated) account is reactivated on successful recovery.
import { db } from "@/lib/db";
import { createSession, publicUser, verifyRecoveryCode } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { username, code } = (body ?? {}) as { username?: string; code?: string };
  if (typeof username !== "string" || typeof code !== "string") {
    return err("username and code required");
  }

  const user = await db.user.findUnique({
    where: { username: username.trim().toLowerCase() },
  });
  if (!user || user.status === "DELETED" || !verifyRecoveryCode(code, user.recoveryHash)) {
    // Uniform error: do not reveal whether the username exists.
    return err("نام کاربری یا کد بازیابی درست نیست.", 401);
  }

  if (user.status === "DISABLED") {
    const reactivated = await db.user.update({
      where: { id: user.id },
      data: { status: "ACTIVE" },
    });
    const token = await createSession(user.id, req.headers.get("user-agent") ?? "recovery");
    return json({ user: publicUser(reactivated), token });
  }

  const token = await createSession(user.id, req.headers.get("user-agent") ?? "recovery");
  return json({ user: publicUser(user), token });
}
