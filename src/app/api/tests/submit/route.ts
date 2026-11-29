// Submit a test/assessment result (spec 10). Passing a level exam issues an
// internal certificate (clearly labelled internal — not an official qualification).
import { randomBytes } from "node:crypto";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getContent } from "@/content";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, kind, level, total, correct, detail } = (body ?? {}) as {
    langCode?: string;
    kind?: string;
    level?: string;
    total?: number;
    correct?: number;
    detail?: unknown;
  };
  if (!langCode || !kind || typeof total !== "number" || typeof correct !== "number" || total <= 0) {
    return err("langCode, kind, total, correct required");
  }
  if (!["PLACEMENT", "LEVEL", "CHAPTER", "SKILL"].includes(kind)) return err("invalid kind");

  const guard = await requireActiveUserLang(user, langCode);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const content = getContent(langCode)!;
  const scorePercent = Math.round((correct / total) * 100);

  let passPercent = 0;
  if (kind === "LEVEL" && level) {
    const exam = content.tests.levelExams.find((e) => e.level === level);
    if (!exam) return err("unknown level exam", 404);
    passPercent = exam.passPercent;
  }

  const passed = kind === "PLACEMENT" ? true : scorePercent >= passPercent;

  const attempt = await db.testAttempt.create({
    data: {
      userLanguageId: ul.id,
      kind,
      level: level ?? null,
      total,
      correct,
      scorePercent,
      passed,
      detail: detail ? JSON.stringify(detail).slice(0, 4000) : null,
    },
  });

  await db.activityEvent.create({
    data: {
      userLanguageId: ul.id,
      kind: "TEST_DONE",
      meta: JSON.stringify({ kind, level: level ?? null, scorePercent }),
    },
  });

  let certificate: { level: string; serial: string; issuedAt: Date } | null = null;
  if (kind === "PLACEMENT") {
    await db.userLanguage.update({ where: { id: ul.id }, data: { placementDone: true } });
  }

  if (kind === "LEVEL" && passed && level) {
    const already = await db.certificate.findFirst({
      where: { userLanguageId: ul.id, level },
    });
    if (!already) {
      const serial = `ZBD-${langCode.toUpperCase()}-${level}-${randomBytes(3).toString("hex").toUpperCase()}`;
      const created = await db.certificate.create({
        data: {
          userLanguageId: ul.id,
          userId: user.id,
          level,
          learnerName: user.displayName ?? user.username,
          serial,
        },
      });
      certificate = { level: created.level, serial: created.serial, issuedAt: created.issuedAt };
    }
  }

  return json({
    attempt: {
      id: attempt.id,
      scorePercent: attempt.scorePercent,
      passed: attempt.passed,
    },
    certificate,
  });
}
