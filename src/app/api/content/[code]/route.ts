// Full curated content for one language. Cacheable + offline-cacheable.
import { err, json } from "@/lib/server/api";
import { getContent } from "@/content";

export async function GET(_req: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  const content = getContent(code);
  if (!content) return err("unknown language", 404);
  return json({ content }, 200);
}
