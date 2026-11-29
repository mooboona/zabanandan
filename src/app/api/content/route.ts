// Public language catalog for the welcome page (no auth needed).
import { json } from "@/lib/server/api";
import { CONTENT, LANG_ORDER } from "@/content";

export async function GET() {
  const catalog = LANG_ORDER.map((code) => ({
    code,
    originalName: CONTENT[code].meta.originalName,
    faName: CONTENT[code].meta.faName,
    icon: CONTENT[code].meta.icon,
    accent: CONTENT[code].meta.accent,
    direction: CONTENT[code].meta.direction,
    availableLevels: CONTENT[code].meta.levels.filter((l) => l.available).map((l) => l.id),
  }));
  return json({ catalog });
}
