import "server-only";
import { createHash } from "node:crypto";

/** 06…, +212 6…, 00212 6… → 06XXXXXXXX ; numéro étranger accepté seulement avec +. */
export function cleanPhone(raw: string) {
  const p = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const local = p.replace(/^\+?212(?=0?[5-8]\d{8}$)/, "").replace(/^(?=[5-8]\d{8}$)/, "0");
  if (/^0[5-8]\d{8}$/.test(local)) return local;
  return /^\+(?!212)\d{8,15}$/.test(p) ? p : null;
}

/** Empreinte de l'adresse IP, pour limiter les envois sans garder l'adresse. */
export function ipHash(h: { get(name: string): string | null }) {
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  return createHash("sha256").update(`${process.env.SUPABASE_SERVICE_ROLE_KEY}|${ip}`).digest("hex").slice(0, 32);
}
