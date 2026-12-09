import { SUPABASE_URL } from "@/lib/env";

/** Dirección pública de una foto de perfil guardada en el almacén «avatars». */
export function avatarUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  return `${SUPABASE_URL}/storage/v1/object/public/avatars/${path}`;
}
