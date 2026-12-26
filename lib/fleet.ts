import type { Vehicle } from "@/lib/types";
import { OIL_ALERT_KM } from "@/lib/constants";

/** Kilomètres restants avant la prochaine vidange (négatif : dépassée). null si le kilométrage est inconnu. */
export function oilState(v: Pick<Vehicle, "odometer_km" | "oil_every_km" | "oil_last_km">) {
  if (v.odometer_km == null) return { state: "unknown" as const, left: null };
  const every = v.oil_every_km ?? 10000;
  const left = Math.round(Number(v.oil_last_km ?? 0) + every - Number(v.odometer_km));
  if (left <= 0) return { state: "due" as const, left };
  if (left <= OIL_ALERT_KM) return { state: "soon" as const, left };
  return { state: "ok" as const, left };
}

export const formatKm = (n: number | string | null | undefined, locale = "fr") =>
  n == null ? "—" : `${Math.round(Number(n)).toLocaleString(locale === "ar" ? "fr-MA" : "fr-FR")} km`;

/** Échéance suivante d'un paiement qui se répète. */
export function nextDue(due: string, repeat: "none" | "monthly" | "yearly") {
  if (repeat === "none") return null;
  const [y, m, d] = due.split("-").map(Number);
  const next = repeat === "monthly" ? new Date(Date.UTC(y, m, 1)) : new Date(Date.UTC(y + 1, m - 1, 1));
  // Même jour du mois, ramené au dernier jour si le mois est plus court (31 → 30, 29 février…).
  const last = new Date(Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0)).getUTCDate();
  next.setUTCDate(Math.min(d, last));
  return next.toISOString().slice(0, 10);
}
