import type { City } from "@/lib/types";

/**
 * Même liste que supabase/migrations/0001_schema.sql.
 * Liste de secours si la table `cities` est vide ou injoignable : la page d'accueil,
 * les pages ville et le sitemap ne doivent jamais se retrouver sans villes.
 */
export const DEFAULT_CITIES: City[] = [
  { slug: "agadir", name_fr: "Agadir", name_ar: "أكادير", lat: 30.4278, lng: -9.5981 },
  { slug: "beni-mellal", name_fr: "Béni Mellal", name_ar: "بني ملال", lat: 32.3373, lng: -6.3498 },
  { slug: "casablanca", name_fr: "Casablanca", name_ar: "الدار البيضاء", lat: 33.5731, lng: -7.5898 },
  { slug: "el-jadida", name_fr: "El Jadida", name_ar: "الجديدة", lat: 33.2316, lng: -8.5007 },
  { slug: "fes", name_fr: "Fès", name_ar: "فاس", lat: 34.0181, lng: -5.0078 },
  { slug: "kenitra", name_fr: "Kénitra", name_ar: "القنيطرة", lat: 34.261, lng: -6.5802 },
  { slug: "laayoune", name_fr: "Laâyoune", name_ar: "العيون", lat: 27.1253, lng: -13.1625 },
  { slug: "marrakech", name_fr: "Marrakech", name_ar: "مراكش", lat: 31.6295, lng: -7.9811 },
  { slug: "meknes", name_fr: "Meknès", name_ar: "مكناس", lat: 33.8935, lng: -5.5473 },
  { slug: "mohammedia", name_fr: "Mohammedia", name_ar: "المحمدية", lat: 33.6866, lng: -7.383 },
  { slug: "nador", name_fr: "Nador", name_ar: "الناظور", lat: 35.1681, lng: -2.9335 },
  { slug: "oujda", name_fr: "Oujda", name_ar: "وجدة", lat: 34.6814, lng: -1.9086 },
  { slug: "rabat", name_fr: "Rabat", name_ar: "الرباط", lat: 34.0209, lng: -6.8416 },
  { slug: "safi", name_fr: "Safi", name_ar: "آسفي", lat: 32.2994, lng: -9.2372 },
  { slug: "sale", name_fr: "Salé", name_ar: "سلا", lat: 34.0331, lng: -6.7985 },
  { slug: "tanger", name_fr: "Tanger", name_ar: "طنجة", lat: 35.7595, lng: -5.834 },
  { slug: "tetouan", name_fr: "Tétouan", name_ar: "تطوان", lat: 35.5785, lng: -5.3684 },
];
