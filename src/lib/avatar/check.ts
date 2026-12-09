/** Tamaño máximo de una foto de perfil ya reducida (256×256 suele ocupar 10-40 KB). */
export const AVATAR_MAX_BYTES = 200 * 1024;

/** ¿Los primeros bytes son de una imagen WebP o JPEG? (no nos fiamos del tipo que dice el navegador). */
export function sniffImage(bytes: Uint8Array): "webp" | "jpg" | null {
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "webp";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  return null;
}
