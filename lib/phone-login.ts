/**
 * Connexion par numéro de téléphone + mot de passe (sans SMS ni email).
 * Le compte Supabase porte une adresse technique dérivée du numéro ; aucun message n'y est jamais envoyé.
 * Le numéro n'est pas vérifié automatiquement : l'admin l'appelle avant de valider la société.
 */
const DOMAIN = "tel.ambulances.ma";

/** "06 12 34 56 78", "+212 6…", "00212 6…" → "2126…". null si le numéro n'est pas valide. */
export function normalizePhone(input: string): string | null {
  const latin = input
    .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 0x0660))
    .trim();
  if (!/^\+?[\d\s().-]+$/.test(latin)) return null;
  const international = /^(\+|00)/.test(latin);
  let p = latin.replace(/\D/g, "").replace(/^00/, "");
  if (!international && /^0[5-7]\d{8}$/.test(p)) p = `212${p.slice(1)}`;
  p = p.replace(/^2120(?=[5-7]\d{8}$)/, "212"); // +212 (0)6…
  if (p.startsWith("212")) return /^212[5-7]\d{8}$/.test(p) ? p : null;
  return international && /^[1-9]\d{7,14}$/.test(p) ? p : null;
}

export const phoneToLoginEmail = (phone: string) => `${phone}@${DOMAIN}`;
export const isPhoneLoginEmail = (email: string | null | undefined) => Boolean(email?.endsWith(`@${DOMAIN}`));

/** Identifiant saisi (téléphone ou email) → email du compte Supabase, ou null si invalide. */

export function identifierToEmail(input: string): string | null {
  const v = input.trim();
  if (v.includes("@")) return v.toLowerCase();
  const phone = normalizePhone(v);
  return phone ? phoneToLoginEmail(phone) : null;
}
