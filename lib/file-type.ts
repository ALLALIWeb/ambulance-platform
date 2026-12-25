/** Type réel d'un fichier d'après ses premiers octets. null = refusé. */
export function sniffDocument(b: Uint8Array): { ext: string; mime: string } | null {
  const text = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (text(0, 5) === "%PDF-") return { ext: "pdf", mime: "application/pdf" };
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && text(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}
