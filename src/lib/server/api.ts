// Shared API helpers for route handlers.
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { getContent } from "@/content";
import type { User, UserLanguage } from "@prisma/client";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function err(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function requireUser(): Promise<User | null> {
  return getSessionUser();
}

export async function getUserLang(
  user: User,
  langCode: string,
): Promise<UserLanguage | null> {
  return db.userLanguage.findUnique({
    where: { userId_langCode: { userId: user.id, langCode } },
  });
}

export async function requireActiveUserLang(
  user: User,
  langCode: string,
): Promise<{ ul: UserLanguage } | { error: NextResponse }> {
  if (!getContent(langCode)) return { error: err("unknown language", 404) };
  const ul = await getUserLang(user, langCode);
  if (!ul || ul.status !== "ACTIVE") {
    return { error: err("language not active for this user", 403) };
  }
  return { ul };
}

// ensure default admin config rows exist (idempotent)
export async function ensureAdminDefaults() {
  const defaults: Record<string, string> = {
    userCap: "10",
    registrationEnabled: "true",
    brandName: "زبان‌دان",
  };
  for (const [key, value] of Object.entries(defaults)) {
    await db.adminConfig.upsert({ where: { key }, update: {}, create: { key, value } });
  }
}
