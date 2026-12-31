import { TENANT_MODE } from "./tenant";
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

/**
 * Formules d'abonnement selon le nombre d'ambulances (MAD / mois, HT).
 * Gratuit : 1 ambulance, l'essentiel (courses, chauffeur, documents, alertes).
 * Pro 2-5 : 399 DH. Flotte 6-10 : 690 DH. Grand : plus de 10, 79 DH par ambulance.
 * Factures automatiques et statistiques : seulement dans les formules payantes.
 */
export const PLANS = [
  { id: "free", min: 0, max: 1, price: 0, perVehicle: 0 },
  { id: "pro", min: 2, max: 5, price: 399, perVehicle: 0 },
  { id: "flotte", min: 6, max: 10, price: 690, perVehicle: 0 },
  { id: "grand", min: 11, max: Infinity, price: 0, perVehicle: 79 },
] as const;
export type PlanId = (typeof PLANS)[number]["id"];
/** Mise en avant dans l'annuaire : inchangée, pas encore décidée dans le nouveau modèle. */
export const FEATURED_PRICE = 500;

export function planForFleet(count: number) {
  const p = PLANS.find((x) => count >= x.min && count <= x.max) ?? PLANS[PLANS.length - 1];
  // Application privée d'une société : toutes les fonctions, pas de formule ni de prix.
  if (TENANT_MODE) return { id: p.id as PlanId, price: 0, paid: true };
  return { id: p.id as PlanId, price: p.perVehicle ? p.perVehicle * count : p.price, paid: p.id !== "free" };
}

// ---------------------------------------------------------------------------
// V1 pilote : types de transport, équipe, problèmes, documents obligatoires
// ---------------------------------------------------------------------------
/** location = contrat de location, direct = particulier payé cash, convention = hôpital / clinique, assistance = assurance */
export const AGREEMENTS = ["direct", "location", "convention", "assistance"] as const;
export const CONTRACT_KINDS = ["location", "convention", "assistance"] as const;
export const CLIENT_KINDS = ["particulier", "entreprise", "hopital", "assurance"] as const;
/** site = client venu par ambulances.ma, own = client de la société */
export const TRIP_SOURCES = ["site", "own"] as const;
export const PROBLEM_KINDS = ["panne", "accident", "manque", "autre"] as const;
export const MEMBER_ROLES = ["admin", "dispatcher", "accountant"] as const;
export type MemberRole = (typeof MEMBER_ROLES)[number];
export const PAYMENT_CATEGORIES = ["carburant", "entretien", "fournisseur", "loyer", "salaire", "cnss", "credit", "autre"] as const;
/** Sans ces documents (valides), une nouvelle ambulance ne peut ni partir en course ni passer en ligne. */
export const REQUIRED_VEHICLE_DOCS = ["carte_grise", "assurance", "autorisation_transport", "visite_technique"] as const;
/** Documents dont la date d'expiration est obligatoire (alerte avant la fin). */
export const EXPIRING_DOC_KINDS = ["assurance", "visite_technique", "vignette", "autorisation_transport", "permis", "carte_professionnelle"] as const;
