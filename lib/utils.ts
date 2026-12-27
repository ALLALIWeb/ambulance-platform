import type { Locale } from "./constants";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function formatMAD(n: number | string | null | undefined, locale: Locale = "fr") {
  const v = Number(n ?? 0);
  return new Intl.NumberFormat(locale === "ar" ? "ar-MA" : "fr-MA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(v) + (locale === "ar" ? " درهم" : " DH");
}

export function formatDate(d: string | Date | null | undefined, locale: Locale = "fr") {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : "fr-FR", { dateStyle: "medium" }).format(date);
}

export function formatDateTime(d: string | Date | null | undefined, locale: Locale = "fr") {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-MA" : "fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

/** Jours restants avant une date (négatif = expiré) */
export function daysUntil(d: string | null | undefined) {
  if (!d) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d + "T00:00:00");
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Normalise un numéro marocain vers le format international sans "+" (pour wa.me) */
export function toWhatsAppNumber(phone: string) {
  let p = phone.replace(/[^\d+]/g, "");
  if (p.startsWith("+")) p = p.slice(1);
  if (p.startsWith("00")) p = p.slice(2);
  if (p.startsWith("0")) p = "212" + p.slice(1);
  return p;
}

/** WhatsApp ne marche qu'avec un mobile (06 / 07, ou un numéro étranger). */
export function isWhatsAppable(phone: string | null | undefined) {
  if (!phone) return false;
  const n = toWhatsAppNumber(phone);
  return /^212[67]\d{8}$/.test(n) || (!n.startsWith("212") && /^\d{8,15}$/.test(n));
}

/** Numéro WhatsApp à utiliser : celui de la fiche, sinon le téléphone s'il s'agit d'un mobile. */
export function whatsAppFor(c: { whatsapp?: string | null; phone: string }) {
  if (isWhatsAppable(c.whatsapp)) return toWhatsAppNumber(c.whatsapp!);
  if (isWhatsAppable(c.phone)) return toWhatsAppNumber(c.phone);
  return null;
}

/** Numéro marocain lisible : 06 12 34 56 78. */
export function formatPhoneMa(phone: string) {
  const d = phone.replace(/\D/g, "");
  return /^0\d{9}$/.test(d) ? d.replace(/(\d{2})(?=\d)/g, "$1 ").trim() : phone;
}

export function invoiceTotals(items: { quantity: number | string; unit_price: number | string }[], tvaRate: number | string) {
  const ht = items.reduce((s, i) => s + Number(i.quantity) * Number(i.unit_price), 0);
  const tva = Math.round(ht * Number(tvaRate)) / 100;
  return { ht, tva, ttc: ht + tva };
}

/** Montant en lettres (français) — mention usuelle sur les factures marocaines */
export function amountInFrenchWords(amount: number) {
  const units = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
  const tens = ["", "dix", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
  const below100 = (n: number): string => {
    if (n <= 16) return units[n];
    if (n < 20) return "dix-" + units[n - 10];
    const t = Math.floor(n / 10), u = n % 10;
    if (t === 7 || t === 9) return tens[t] + (t === 7 && u === 1 ? "-et-" : "-") + below100(10 + u);
    if (u === 0) return tens[t] + (t === 8 ? "s" : "");
    if (u === 1 && t !== 8) return tens[t] + "-et-un";
    return tens[t] + "-" + units[u];
  };
  const below1000 = (n: number): string => {
    const h = Math.floor(n / 100), r = n % 100;
    let s = "";
    if (h > 0) s = (h > 1 ? units[h] + " " : "") + "cent" + (h > 1 && r === 0 ? "s" : "");
    if (r > 0) s += (s ? " " : "") + below100(r);
    return s || "zéro";
  };
  const words = (n: number): string => {
    if (n === 0) return "zéro";
    const millions = Math.floor(n / 1_000_000), thousands = Math.floor((n % 1_000_000) / 1000), rest = n % 1000;
    const parts: string[] = [];
    if (millions) parts.push(below1000(millions) + " million" + (millions > 1 ? "s" : ""));
    if (thousands) parts.push(thousands === 1 ? "mille" : below1000(thousands).replace(/cents$/, "cent") + " mille");
    if (rest) parts.push(below1000(rest));
    return parts.join(" ");
  };
  const dh = Math.floor(amount);
  const cts = Math.round((amount - dh) * 100);
  let s = words(dh) + " dirham" + (dh > 1 ? "s" : "");
  if (cts) s += " et " + words(cts) + " centime" + (cts > 1 ? "s" : "");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Recherche Google Maps qui ouvre la fiche de la société (nom + ville). */
export const mapsUrl = (c: { name: string; city_slug: string }) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name} ${c.city_slug.replace(/-/g, " ")}`)}`;
