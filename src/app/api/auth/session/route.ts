import { getSessionUser, publicUser } from "@/lib/server/auth";
import { err, json } from "@/lib/server/api";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);
  return json({ user: publicUser(user) });
}
