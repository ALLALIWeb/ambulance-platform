import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/fr/dashboard", "/ar/dashboard", "/fr/admin", "/ar/admin", "/api/"] }],
    sitemap: `${site}/sitemap.xml`,
  };
}
