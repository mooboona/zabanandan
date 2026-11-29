// Admin configuration (spec 24). Admin role only. NO private user data here.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { ensureAdminDefaults, err, json } from "@/lib/server/api";

const ALLOWED_KEYS = new Set(["brandName", "registrationEnabled", "userCap"]);

async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") return null;
  return user;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return err("forbidden", 403);
  await ensureAdminDefaults();

  const rows = await db.adminConfig.findMany();
  const config: Record<string, string> = {};
  for (const r of rows) config[r.key] = r.value;
  return json({ config });
}

export async function PUT(req: Request) {
  const admin = await requireAdmin();
  if (!admin) return err("forbidden", 403);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const b = (body ?? {}) as Record<string, unknown>;

  for (const [key, value] of Object.entries(b)) {
    if (!ALLOWED_KEYS.has(key)) return err(`key not allowed: ${key}`);
    if (key === "userCap") {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 1 || n > 50) return err("userCap must be 1..50");
    }
    if (key === "registrationEnabled" && typeof value !== "boolean" && value !== "true" && value !== "false") {
      return err("registrationEnabled must be boolean");
    }
    if (key === "brandName" && (typeof value !== "string" || value.trim().length === 0 || value.length > 40)) {
      return err("brandName invalid");
    }
    await db.adminConfig.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) },
    });
  }

  const rows = await db.adminConfig.findMany();
  const config: Record<string, string> = {};
  for (const r of rows) config[r.key] = r.value;
  return json({ config });
}
