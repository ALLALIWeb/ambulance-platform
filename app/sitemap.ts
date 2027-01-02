import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_CITIES } from "@/lib/cities-data";
import { SITE_URL } from "@/lib/site";
import { getCityArticle } from "@/lib/articles";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const [{ data: cities, error: citiesError }, { data: companies, error: companiesError }] = await Promise.all([
    supabase.from("cities").select("slug"),
    supabase.from("public_companies").select("slug"),
  ]);
  if (citiesError) console.error("[sitemap] cities :", citiesError.message);
  if (companiesError) console.error("[sitemap] public_companies :", companiesError.message);
  const citySlugs = [...new Set([...DEFAULT_CITIES.map((c) => c.slug), ...(cities ?? []).map((c) => c.slug)])];
  const paths = [
    "",
    ...citySlugs.map((s) => `/ville/${s}`),
    ...(companies ?? []).map((c) => `/societe/${c.slug}`),
    "/conditions",
    "/confidentialite",
  ];
  return paths.flatMap((p) => (["fr", "ar"] as const).map((l) => ({
    url: `${SITE_URL}/${l}${p}`,
    lastModified: getCityArticle(p.replace("/ville/", ""), l)?.updated,
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : p.startsWith("/ville") ? 0.8 : p.startsWith("/societe") ? 0.6 : 0.3,
    alternates: { languages: { fr: `${SITE_URL}/fr${p}`, ar: `${SITE_URL}/ar${p}`, "x-default": `${SITE_URL}/fr${p}` } },
  })));
}
