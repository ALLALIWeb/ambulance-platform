"use client";
import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import type { PublicCompany } from "@/lib/types";
import { toWhatsAppNumber } from "@/lib/utils";
import { PhoneIcon, StarIcon, WhatsAppIcon } from "../icons";

export function track(companyId: string, kind: "call" | "whatsapp" | "view") {
  try {
    const body = JSON.stringify({ companyId, kind });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
  } catch {}
}

export function ContactButtons({ c, d, size = "md" }: { c: Pick<PublicCompany, "id" | "name" | "phone" | "whatsapp" | "is_demo" | "unverified">; d: Dict; size?: "sm" | "md" | "lg" }) {
  // sm : deux boutons ronds sans texte visible, pour les listes compactes
  const sm = size === "sm";
  const cls = size === "lg" ? "py-3.5 text-base" : sm ? "h-11 w-11 shrink-0 !rounded-full !p-0" : "";
  const box = sm ? "flex gap-2" : "grid grid-cols-2 gap-2";
  const label = (s: string) => (sm ? <span className="sr-only">{s} {c.name}</span> : s);
  // Fiche de démo : numéro fictif, on n'appelle jamais.
  if (c.is_demo) {
    const stop = () => alert(d.demo.noCall);
    return (
      <div className={box}>
        <button type="button" onClick={stop} className={`btn-primary ${cls}`}><PhoneIcon className={sm ? "h-5 w-5" : "h-4 w-4"} /> {label(d.company.call)}</button>
        <button type="button" onClick={stop} className={`btn-green ${cls}`}><WhatsAppIcon className={sm ? "h-5 w-5" : "h-4 w-4"} /> {label(d.company.whatsapp)}</button>
      </div>
    );
  }
  return (
    <div className={box}>
      <a href={`tel:${c.phone.replace(/\s/g, "")}`} onClick={() => !c.unverified && track(c.id, "call")} className={`btn-primary ${cls}`}>
        <PhoneIcon className={sm ? "h-5 w-5" : "h-4 w-4"} /> {label(d.company.call)}
      </a>
      {c.whatsapp ? (
        <a
          href={`https://wa.me/${toWhatsAppNumber(c.whatsapp)}?text=${encodeURIComponent(d.company.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => !c.unverified && track(c.id, "whatsapp")}
          className={`btn-green ${cls}`}
        >
          <WhatsAppIcon className={sm ? "h-5 w-5" : "h-4 w-4"} /> {label(d.company.whatsapp)}
        </a>
      ) : (
        !sm && <span className={`btn-outline pointer-events-none opacity-40 ${cls}`}><WhatsAppIcon className={sm ? "h-5 w-5" : "h-4 w-4"} /> {label(d.company.whatsapp)}</span>
      )}
    </div>
  );
}

/** Ligne compacte d'une société, pour le panneau sous la carte. */
export function CompanyRow({ c, d, locale, selected }: { c: PublicCompany; d: Dict; locale: Locale; selected?: boolean }) {
  const km = typeof c.distance_km === "number" ? `${c.approx_position ? "≈ " : ""}${c.distance_km.toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR")} ${d.company.km}` : null;
  return (
    <li data-chosen={selected || undefined} className={`flex scroll-mt-20 items-center gap-3 py-2 ${selected ? "-mx-2 rounded-xl bg-brand-50 px-2 ring-1 ring-brand-500" : ""}`}>
      <Link href={`/${locale}/societe/${c.slug}`} className="min-w-0 flex-1 rounded-lg py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-900">
        <span className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold">{c.name}</span>
          {c.featured && <StarIcon className="h-3.5 w-3.5 shrink-0 text-amber-500" />}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-slate-600">
          {km && <b className="shrink-0 font-semibold text-slate-900">{km}</b>}
          {c.city_label && <b className="shrink-0 font-semibold text-slate-900">{c.city_label}</b>}
          {(c.unverified || c.is_demo) && <span className="shrink-0 text-amber-800">{c.is_demo ? d.demo.badge : d.unverified.badge}</span>}
          {c.is_24h && <span className="shrink-0">{d.company.open24}</span>}
          {c.address && <span className="truncate">{c.address}</span>}
        </span>
      </Link>
      <ContactButtons c={c} d={d} size="sm" />
    </li>
  );
}
