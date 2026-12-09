/**
 * Prepara una foto de la galería para subirla: recorte cuadrado centrado, 256×256, WebP (o JPEG si el
 * navegador no sabe hacer WebP). Al dibujarla de nuevo se pierden los datos ocultos (lugar, móvil, fecha…).
 */
export async function prepareAvatar(file: File, size = 256): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new Error("Elige una foto.");
  if (file.size > 25 * 1024 * 1024) throw new Error("Esa foto es demasiado grande.");
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) throw new Error("No hemos podido abrir esa foto. Prueba con otra.");
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Tu navegador no puede preparar la foto.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
  bitmap.close();
  const toBlob = (type: string, q: number) => new Promise<Blob | null>((res) => canvas.toBlob(res, type, q));
  const webp = await toBlob("image/webp", 0.85);
  if (webp && webp.type === "image/webp") return webp;
  const jpg = await toBlob("image/jpeg", 0.85);
  if (!jpg) throw new Error("No hemos podido preparar la foto.");
  return jpg;
}
