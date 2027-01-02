import { DEFAULT_CITIES, MAJOR_CITY_SLUGS } from "@/lib/cities-data";
import { ARTICLE_SLUGS, getCityArticle } from "@/lib/articles";
import { CIVIL_PROTECTION_NUMBER, PLANS } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

/** Résumé du site pour les assistants IA (ChatGPT, Gemini, Perplexity…) : https://llmstxt.org */
export function GET() {
  const byslug = new Map(DEFAULT_CITIES.map((c) => [c.slug, c]));
  const articleCities = [...new Set([...MAJOR_CITY_SLUGS.filter((s) => ARTICLE_SLUGS.includes(s)), ...ARTICLE_SLUGS])]
    .map((s) => byslug.get(s))
    .filter((c): c is NonNullable<typeof c> => !!c);
  const plan = (id: string) => PLANS.find((p) => p.id === id)!;
  const lines = [
    "# Ambulance Proche (ambulances.ma)",
    "",
    "> Annuaire géolocalisé des sociétés d'ambulance privées au Maroc, en français et en arabe. Le visiteur voit les ambulances les plus proches de sa position et appelle ou écrit sur WhatsApp directement à la société, sans intermédiaire ni commission.",
    "",
    `- Urgence vitale au Maroc : appeler la Protection Civile au ${CIVIL_PROTECTION_NUMBER}. Ambulance Proche est un annuaire : le transport est assuré par les sociétés listées, qui en sont seules responsables.`,
    "- Gratuit pour le public. Les prix des transports sont fixés par chaque société : il faut les demander à la société.",
    "- 132 villes couvertes, chacune avec sa page : https://www.ambulances.ma/fr/ville/{ville} (français) et /ar/ville/{ville} (arabe).",
    "",
    "## Pages principales",
    `- [Accueil (français)](${SITE_URL}/fr): trouver l'ambulance la plus proche grâce à la localisation, carte des ambulances en direct.`,
    `- [Accueil (arabe)](${SITE_URL}/ar): نفس الخدمة بالعربية.`,
    `- [Espace sociétés](${SITE_URL}/fr/inscription): une société d'ambulance s'inscrit pour apparaître dans l'annuaire et gérer sa flotte.`,
    `- [Conditions d'utilisation](${SITE_URL}/fr/conditions)`,
    `- [Confidentialité](${SITE_URL}/fr/confidentialite)`,
    "",
    "## Ambulances par ville (guides complets)",
    ...articleCities.map((c) => {
      const a = getCityArticle(c.slug, "fr");
      return `- [Ambulance ${c.name_fr} (${c.name_ar})](${SITE_URL}/fr/ville/${c.slug})${a ? `: ${a.description}` : ""}`;
    }),
    "",
    "## Pour les sociétés d'ambulance",
    "Logiciel de gestion inclus : ambulances, chauffeurs, documents avec alertes d'expiration (assurance, visite technique, vignette, autorisation), vidange, courses, clients, devis et factures, application chauffeur, suivi GPS en direct.",
    `- Gratuit : 1 ambulance.`,
    `- Pro : 2 à 5 ambulances, ${plan("pro").price} DH par mois.`,
    `- Flotte : 6 à 10 ambulances, ${plan("flotte").price} DH par mois.`,
    `- Grand : plus de 10 ambulances, ${plan("grand").perVehicle} DH par ambulance et par mois.`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600, s-maxage=86400" },
  });
}
