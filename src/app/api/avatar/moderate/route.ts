import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAdminSupabase } from "@/lib/supabase/admin";

const Body = z.object({ username: z.string().min(1).max(40), keep: z.boolean() });

/** POST /api/avatar/moderate { username, keep } — solo admins (lo comprueba Postgres con assert_admin). */
export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Petición no válida" }, { status: 400 });
  const supabase = await getServerSupabase();
  const { data, error } = await supabase.rpc("admin_moderate_avatar", { p_username: parsed.data.username, p_keep: parsed.data.keep });
  if (error) return NextResponse.json({ error: "Solo un admin puede hacer esto." }, { status: 403 });
  if (typeof data === "string" && data) await getAdminSupabase().storage.from("avatars").remove([data]);
  return NextResponse.json({ ok: true });
}
