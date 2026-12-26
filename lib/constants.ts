export const LOCALES = ["fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const CIVIL_PROTECTION_NUMBER = "15";

export const VEHICLE_CATEGORIES = ["transport", "medicalisee", "reanimation"] as const;
export const VEHICLE_STATUSES = ["available", "busy", "maintenance"] as const;

export const DOCUMENT_KINDS = [
  "assurance",
  "visite_technique",
  "vignette",
  "carte_grise",
  "autorisation_transport",
  "permis",
  "carte_professionnelle",
  "autre",
] as const;
export const VEHICLE_DOC_KINDS = ["assurance", "visite_technique", "vignette", "carte_grise", "autorisation_transport", "autre"] as const;
export const DRIVER_DOC_KINDS = ["permis", "carte_professionnelle", "autre"] as const;

export const SERVICES = [
  "urgence",
  "transport_sanitaire",
  "inter_villes",
  "rapatriement",
  "evenements",
  "dialyse",
  "medicalisee",
] as const;

export const TRIP_STATUSES = ["planned", "in_progress", "done", "cancelled"] as const;
export const INVOICE_STATUSES = ["draft", "sent", "paid", "accepted", "cancelled"] as const;

/** Seuil d'alerte (jours) avant expiration d'un document */
export const ALERT_DAYS = 15;
/** Alerte vidange : quand il reste moins de ce nombre de km */
export const OIL_ALERT_KM = 1000;
/** Alerte paiement : quand la date limite est dans moins de ce nombre de jours */
export const PAYMENT_ALERT_DAYS = 7;
export const PAYMENT_REPEATS = ["none", "monthly", "yearly"] as const;

/** Formules d'abonnement selon la taille de la flotte (MAD / mois, HT) — à ajuster */
export const PLANS = [
  { id: "small", min: 0, max: 3, price: 300 },
  { id: "medium", min: 4, max: 8, price: 600 },
  { id: "large", min: 9, max: Infinity, price: 1000 },
] as const;
export const FEATURED_PRICE = 500;

export function planForFleet(count: number) {
  return PLANS.find((p) => count >= p.min && count <= p.max) ?? PLANS[PLANS.length - 1];
}
