// Manage a language environment: pause / resume / reactivate / remove (spec 20).
// Permanent deletion of one language's data is a separate DELETE with explicit confirm.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, getUserLang } from "@/lib/server/api";

const ACTIONS = new Set(["pause", "resume", "reactivate", "remove"]);

export async function PATCH(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return err("invalid body");
  }
  const { langCode, action } = (body ?? {}) as { langCode?: string; action?: string };
  if (!langCode) return err("langCode required");
  if (!action || !ACTIONS.has(action)) return err("invalid action");

  const ul = await getUserLang(user, langCode);
  if (!ul) return err("language not enrolled", 404);

  let status: string;
  switch (action) {
    case "pause":
      if (ul.status !== "ACTIVE") return err("only active languages can be paused");
      status = "PAUSED";
      break;
    case "resume":
    case "reactivate":
      status = "ACTIVE";
      break;
    case "remove":
      status = "REMOVED";
      break;
    default:
      return err("invalid action");
  }

  const updated = await db.userLanguage.update({ where: { id: ul.id }, data: { status } });
  return json({ status: updated.status });
}
