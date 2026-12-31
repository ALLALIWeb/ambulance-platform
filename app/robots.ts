import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { TENANT_MODE } from "@/lib/tenant";

export default function robots(): MetadataRoute.Robots {
  // Application privée : rien à indexer.
  if (TENANT_MODE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/fr/dashboard", "/ar/dashboard", "/fr/admin", "/ar/admin", "/fr/chauffeur", "/ar/chauffeur", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
