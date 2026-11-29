// The user's certificates (internal platform certificates, spec 10).
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  const certs = await db.certificate.findMany({
    where: { userId: user.id },
    include: { userLanguage: true },
    orderBy: { issuedAt: "desc" },
  });

  return json({
    certificates: certs.map((c) => ({
      id: c.id,
      langCode: c.userLanguage.langCode,
      level: c.level,
      learnerName: c.learnerName,
      serial: c.serial,
      issuedAt: c.issuedAt,
    })),
  });
}
