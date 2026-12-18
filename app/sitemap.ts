import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const [{ data: cities }, { data: companies }] = await Promise.all([
    supabase.from("cities").select("slug"),
    supabase.from("public_companies").select("slug"),
  ]);
  const paths = ["", ...(cities ?? []).map((c) => `/ville/${c.slug}`), ...(companies ?? []).map((c) => `/societe/${c.slug}`)];
  return paths.flatMap((p) => (["fr", "ar"] as const).map((l) => ({
    url: `${site}/${l}${p}`,
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : p.startsWith("/ville") ? 0.8 : 0.6,
  })));
}
