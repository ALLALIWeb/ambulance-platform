"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { DRIVER_PHOTOS, type DriverPhoto } from "@/lib/driver-photos";
import { saveDriverPhoto } from "@/app/[locale]/driver-photo-actions";

/** Réduit la photo dans le téléphone (1600 px, JPEG) : envoi rapide et sous la limite du serveur. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, ko) => c.toBlob((b) => (b ? ok(b) : ko(new Error("toBlob"))), "image/jpeg", 0.85));
}

export default function DriverPhotos({ driverId, urls, d, locale }: { driverId: string; urls: Partial<Record<DriverPhoto, string>>; d: Dict; locale: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState<DriverPhoto | null>(null);
  const [error, setError] = useState(false);
  const t = d.photos;

  const send = async (kind: DriverPhoto, file?: File) => {
    setBusy(kind);
    setError(false);
    try {
      const f = new FormData();
      f.set("locale", locale);
      f.set("driver", driverId);
      f.set("kind", kind);
      if (file) f.set("file", await shrink(file), "photo.jpg");
      else f.set("remove", "1");
      if (!(await saveDriverPhoto(f)).ok) throw new Error("save");
      router.refresh();
    } catch {
      setError(true);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <p className="mb-3 text-xs text-slate-500">{t.help}</p>
      {error && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.error}</p>}
      <div className="grid grid-cols-2 gap-3">
        {DRIVER_PHOTOS.map((k) => (
          <div key={k} className="rounded-xl border border-slate-200 p-2 text-center">
            <div className="mb-2 text-xs font-medium text-slate-700">{t[k]}</div>
            {urls[k] ? (
              <a href={urls[k]} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={urls[k]} alt={t[k]} className="mx-auto h-24 w-full rounded-lg bg-slate-100 object-contain" />
              </a>
            ) : (
              <div className="grid h-24 place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 text-xs text-slate-400">{t.missing}</div>
            )}
            <div className="mt-2 flex flex-wrap justify-center gap-1">
              <label className={`btn-outline btn-sm cursor-pointer focus-within:ring-2 focus-within:ring-slate-400 ${busy ? "pointer-events-none opacity-50" : ""}`}>
                {busy === k ? "…" : urls[k] ? t.replace : t.add}
                <input type="file" accept="image/*" className="sr-only" disabled={!!busy} aria-label={`${t.add} : ${t[k]}`}
                  onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ""; if (file) send(k, file); }} />
              </label>
              {urls[k] && <button type="button" disabled={!!busy} onClick={() => { if (confirm(d.dash.confirmDelete)) send(k); }} className="btn-danger btn-sm">{d.dash.delete}</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
