/**
 * URL publique du site (SEO, sitemap, robots, liens dans les emails).
 * Ordre : NEXT_PUBLIC_SITE_URL, puis le domaine de production Vercel,
 * puis localhost seulement en développement.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  (process.env.NODE_ENV === "production" ? "https://www.ambulances.ma" : "http://localhost:3000")
).replace(/\/+$/, "");

/** Email de contact affiché dans les pages légales (NEXT_PUBLIC_CONTACT_EMAIL). Vide = ligne contact masquée. */
export const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();
