import { describe, expect, it } from "vitest";
import { sniffImage } from "@/lib/avatar/check";

describe("fotos de perfil: comprobación del archivo", () => {
  it("reconoce WebP y JPEG por sus primeros bytes", () => {
    const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50, 0]);
    expect(sniffImage(webp)).toBe("webp");
    expect(sniffImage(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe("jpg");
  });
  it("rechaza todo lo demás aunque se llame .jpg", () => {
    expect(sniffImage(new TextEncoder().encode("<svg onload=alert(1)>"))).toBeNull();
    expect(sniffImage(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBeNull(); // PNG sin reducir
    expect(sniffImage(new Uint8Array([]))).toBeNull();
  });
});
