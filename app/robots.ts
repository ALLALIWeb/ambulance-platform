import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/fr/dashboard", "/ar/dashboard", "/fr/admin", "/ar/admin", "/fr/chauffeur", "/ar/chauffeur", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
