import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAdminSupabase } from "@/lib/supabase/admin";
import { AVATAR_MAX_BYTES, sniffImage } from "@/lib/avatar/check";

type SetAvatarResult = { status: "ok" | "no_profile" | "banned" | "invalid" | "rate_limited"; old?: string | null };

const MESSAGES: Record<string, string> = {
  banned: "Tu cuenta está bloqueada.",
  rate_limited: "Has cambiado la foto muchas veces hoy. Inténtalo mañana.",
  no_profile: "Primero termina de crear tu cuenta.",
  invalid: "No hemos podido guardar la foto.",
};

async function currentUser() {
  const supabase = await getServerSupabase();
  const { data } = await supabase.auth.getClaims();
  return data?.claims?.sub ?? null;
}

/** POST /api/avatar (cuerpo = la imagen ya recortada y reducida en el navegador). */
export async function POST(request: Request) {
  const userId = await currentUser();
  if (!userId) return NextResponse.json({ error: "Tienes que entrar con tu cuenta." }, { status: 401 });

  const buf = new Uint8Array(await request.arrayBuffer());
  if (buf.length === 0 || buf.length > AVATAR_MAX_BYTES) {
    return NextResponse.json({ error: "La foto es demasiado grande." }, { status: 413 });
  }
  const kind = sniffImage(buf);
  if (!kind) return NextResponse.json({ error: "Ese archivo no es una foto válida." }, { status: 415 });

  const admin = getAdminSupabase();
  const path = `${userId}/${randomBytes(12).toString("base64url")}.${kind}`;
  const up = await admin.storage.from("avatars").upload(path, buf, {
    contentType: kind === "webp" ? "image/webp" : "image/jpeg",
    cacheControl: "31536000",
    upsert: false,
  });
  if (up.error) {
    console.error("avatar upload", up.error);
    return NextResponse.json({ error: "No hemos podido subir la foto. Inténtalo otra vez." }, { status: 500 });
  }
  const { data, error } = await admin.rpc("set_avatar", { p_user_id: userId, p_path: path });
  const result = data as SetAvatarResult | null;
  if (error || !result || result.status !== "ok") {
    await admin.storage.from("avatars").remove([path]);
    if (error) console.error("set_avatar", error);
    const status = result?.status ?? "invalid";
    return NextResponse.json({ error: MESSAGES[status] ?? MESSAGES.invalid }, { status: status === "rate_limited" ? 429 : 400 });
  }
  if (result.old) await admin.storage.from("avatars").remove([result.old]);
  return NextResponse.json({ path });
}

/** DELETE /api/avatar: quitar mi foto. */
export async function DELETE() {
  const userId = await currentUser();
  if (!userId) return NextResponse.json({ error: "Tienes que entrar con tu cuenta." }, { status: 401 });
  const admin = getAdminSupabase();
  const { data, error } = await admin.rpc("set_avatar", { p_user_id: userId, p_path: null });
  const result = data as SetAvatarResult | null;
  if (error || result?.status !== "ok") return NextResponse.json({ error: "No hemos podido quitar la foto." }, { status: 400 });
  if (result.old) await admin.storage.from("avatars").remove([result.old]);
  return NextResponse.json({ ok: true });
}
