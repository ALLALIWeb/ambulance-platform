"use client";
import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import type { PublicCompany } from "@/lib/types";
import { mapsUrl, toWhatsAppNumber } from "@/lib/utils";
import { ClockIcon, PhoneIcon, PinIcon, StarIcon, WhatsAppIcon, AmbulanceIcon } from "../icons";

export function track(companyId: string, kind: "call" | "whatsapp" | "view") {
  try {
    const body = JSON.stringify({ companyId, kind });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
  } catch {}
}

export function ContactButtons({ c, d, size = "md" }: { c: Pick<PublicCompany, "id" | "phone" | "whatsapp" | "is_demo" | "unverified">; d: Dict; size?: "md" | "lg" }) {
  const cls = size === "lg" ? "py-3.5 text-base" : "";
  // Fiche de démo : numéro fictif, on n'appelle jamais.
  if (c.is_demo) {
    const stop = () => alert(d.demo.noCall);
    return (
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={stop} className={`btn-primary ${cls}`}><PhoneIcon className="h-4 w-4" /> {d.company.call}</button>
        <button type="button" onClick={stop} className={`btn-green ${cls}`}><WhatsAppIcon className="h-4 w-4" /> {d.company.whatsapp}</button>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-2">
      <a href={`tel:${c.phone.replace(/\s/g, "")}`} onClick={() => !c.unverified && track(c.id, "call")} className={`btn-primary ${cls}`}>
        <PhoneIcon className="h-4 w-4" /> {d.company.call}
      </a>
      {c.whatsapp ? (
        <a
          href={`https://wa.me/${toWhatsAppNumber(c.whatsapp)}?text=${encodeURIComponent(d.company.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => !c.unverified && track(c.id, "whatsapp")}
          className={`btn-green ${cls}`}
        >
          <WhatsAppIcon className="h-4 w-4" /> {d.company.whatsapp}
        </a>
      ) : (
        <span className={`btn-outline pointer-events-none opacity-40 ${cls}`}><WhatsAppIcon className="h-4 w-4" /> {d.company.whatsapp}</span>
      )}
    </div>
  );
}

export default function CompanyCard({ c, d, locale }: { c: PublicCompany; d: Dict; locale: Locale }) {
  return (
    <article className={`card flex min-w-0 flex-col gap-4 p-5 ${c.featured ? "ring-2 ring-amber-300" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-lg font-bold">{c.name}</h3>
            {c.is_demo && <span className="badge bg-slate-900 text-white">{d.demo.badge}</span>}
            {c.unverified && <span className="badge bg-amber-100 text-amber-900">{d.unverified.badge}</span>}
            {c.featured && (
              <span className="badge bg-amber-100 text-amber-800"><StarIcon className="h-3 w-3" /> {d.company.featured}</span>
            )}
          </div>
          {c.address && (
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
              <PinIcon className="h-4 w-4 shrink-0" /> <span className="truncate">{c.address}</span>
            </p>
          )}
        </div>
        {typeof c.distance_km === "number" && (
          <div className="shrink-0 rounded-xl bg-slate-100 px-3 py-2 text-center">
            <div className="text-lg font-extrabold leading-none">{c.distance_km.toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR")}</div>
            <div className="text-xs text-slate-500">{d.company.km}</div>
            {c.approx_position && <div className="text-xs text-amber-800">{d.unverified.approx}</div>}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        {c.is_24h && <span className="badge bg-emerald-50 text-emerald-700"><ClockIcon className="h-3.5 w-3.5" /> {d.company.open24}</span>}
        {c.vehicle_count > 0 && (
          <span className="badge bg-slate-100 text-slate-700"><AmbulanceIcon className="h-3.5 w-3.5" /> {c.vehicle_count} {d.company.vehicles}</span>
        )}
        {c.services.slice(0, 3).map((s) => (
          <span key={s} className="badge bg-brand-50 text-brand-700">{d.services[s as keyof Dict["services"]] ?? s}</span>
        ))}
      </div>
      <ContactButtons c={c} d={d} />
      {c.unverified && (
        <a href={mapsUrl(c)} target="_blank" rel="noopener noreferrer" className="btn-outline">
          <PinIcon className="h-4 w-4" /> Google Maps
        </a>
      )}
      <Link href={`/${locale}/societe/${c.slug}`} className="text-center text-sm font-medium text-slate-500 hover:text-slate-900">
        {d.company.viewProfile}
      </Link>
    </article>
  );
}
