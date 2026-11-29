// Pronunciation audio (owner request, 2026-11-29): on-demand TTS for lesson
// words/phrases. Authenticated, strictly validated, content-addressed cache —
// identical (lang, text) pairs are synthesized once and served immutably.
import { getSessionUser } from "@/lib/server/auth";
import { err } from "@/lib/server/api";
import { synthesize } from "@/lib/server/tts";

export async function GET(req: Request) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);

  const url = new URL(req.url);
  const lang = url.searchParams.get("lang") ?? "";
  const text = url.searchParams.get("text") ?? "";
  if (!lang || !text) return err("lang and text required");

  try {
    const { buffer } = await synthesize(lang, text);
    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/wav",
        "Content-Length": String(buffer.length),
        // content-addressed: same key always means the same audio
        "Cache-Control": "private, max-age=31536000, immutable",
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "synthesis failed";
    const bad = msg.includes("unsupported") || msg.includes("length");
    return err(bad ? msg : "synthesis failed", bad ? 400 : 503);
  }
}
