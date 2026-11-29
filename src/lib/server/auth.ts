// Server-only authentication (spec 22, 23): passwordless username accounts with
// a cryptographically secure recovery code. Username alone NEVER grants access.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/db";
import type { User } from "@prisma/client";

const SESSION_COOKIE = "zbd_session";
const SESSION_TTL_DAYS = 60;
const SCRYPT_KEYLEN = 64;

// ---------------------------- code primitives -----------------------------

const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no I,L,O,0,1 (unambiguous)

export function generateRecoveryCode(): string {
  const bytes = randomBytes(12);
  const chars = Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]);
  return `${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
}

export function hashRecoveryCode(code: string): string {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(code.normalize("NFKC").toUpperCase(), salt, SCRYPT_KEYLEN).toString("hex");
  return `s1:${salt}:${key}`;
}

export function verifyRecoveryCode(code: string, stored: string): boolean {
  try {
    const [ver, salt, key] = stored.split(":");
    if (ver !== "s1" || !salt || !key) return false;
    const derived = scryptSync(code.normalize("NFKC").toUpperCase(), salt, SCRYPT_KEYLEN);
    const expected = Buffer.from(key, "hex");
    return derived.length === expected.length && timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

// ------------------------------- sessions ---------------------------------

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// Returns the raw session token so clients can carry it in an Authorization
// header. Cookie-only auth breaks inside cross-origin preview iframes where
// third-party cookies are blocked by the browser, so the client also stores
// the token in localStorage and sends `Authorization: Bearer <token>`.
export async function createSession(userId: string, device?: string): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 3600 * 1000);
  await db.session.create({
    data: { userId, tokenHash: hashToken(token), device: device?.slice(0, 120), expiresAt },
  });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_DAYS * 24 * 3600,
  });
  return token;
}

// Read the session token from either the cookie or the Authorization header.
async function readSessionToken(): Promise<string | null> {
  const store = await cookies();
  const cookieToken = store.get(SESSION_COOKIE)?.value;
  if (cookieToken) return cookieToken;
  const h = await headers();
  const auth = h.get("authorization");
  if (auth?.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim() || null;
  return null;
}

export async function getSessionUser(): Promise<User | null> {
  const token = await readSessionToken();
  if (!token) return null;
  const session = await db.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });
  if (!session || session.expiresAt < new Date()) return null;
  if (session.user.status !== "ACTIVE") return null;
  // lightweight liveness touch (no await dependency for caller correctness)
  void db.session
    .update({ where: { id: session.id }, data: { lastSeenAt: new Date() } })
    .catch(() => {});
  return session.user;
}

export async function destroyCurrentSession(): Promise<void> {
  const token = await readSessionToken();
  if (token) {
    await db.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

// ------------------------------ validation --------------------------------

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateUsername(raw: string): { ok: true; value: string } | { ok: false; errorFa: string } {
  const value = normalizeUsername(raw);
  if (value.length < 3 || value.length > 24) {
    return { ok: false, errorFa: "نام کاربری باید بین ۳ تا ۲۴ نویسه باشد." };
  }
  if (!/^[a-z0-9][a-z0-9_.-]*$/.test(value)) {
    return {
      ok: false,
      errorFa: "نام کاربری فقط می‌تواند شامل حروف انگلیسی، عدد، نقطه، خط تیره و زیرخط باشد و باید با حرف یا عدد شروع شود.",
    };
  }
  return { ok: true, value };
}

export function publicUser(u: User) {
  return {
    id: u.id,
    username: u.username,
    displayName: u.displayName,
    avatarKey: u.avatarKey,
    role: u.role,
    uiLang: u.uiLang,
    theme: u.theme,
    textSize: u.textSize,
    createdAt: u.createdAt,
  };
}

export type PublicUser = ReturnType<typeof publicUser>;

// --------------------------- registration cap -----------------------------

export async function isRegistrationOpen(): Promise<{ open: boolean; reasonFa?: string }> {
  const capConfig = await db.adminConfig.findUnique({ where: { key: "userCap" } });
  const cap = capConfig ? parseInt(capConfig.value, 10) : 10;
  const count = await db.user.count({ where: { status: { not: "DELETED" } } });
  if (count >= cap) {
    return { open: false, reasonFa: "ظرفیت ثبت‌نام در حال حاضر پر است. ثبت‌نام موقتاً بسته شده است." };
  }
  const regEnabled = await db.adminConfig.findUnique({ where: { key: "registrationEnabled" } });
  if (regEnabled && regEnabled.value === "false") {
    return { open: false, reasonFa: "ثبت‌نام در حال حاضر توسط مدیر غیرفعال شده است." };
  }
  return { open: true };
}
