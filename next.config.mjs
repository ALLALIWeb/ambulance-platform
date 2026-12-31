// Domaine sans www : tout part vers www, sauf /sw.js.
// Un service worker ne peut pas être mis à jour à travers une redirection : si /sw.js redirigeait,
// les anciens visiteurs resteraient bloqués sur l'ancien site gardé en cache.
const APEX = [{ type: "host", value: "ambulances.ma" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  // Application privée : la route d'installation lit les fichiers SQL du dépôt.
  outputFileTracingIncludes: { "/api/tenant/install": ["./supabase/**/*.sql"] },
  async redirects() {
    return [
      { source: "/:path((?!sw\\.js$).*)", has: APEX, destination: "https://www.ambulances.ma/:path", permanent: true },
    ];
  },
  async rewrites() {
    return { beforeFiles: [{ source: "/sw.js", has: APEX, destination: "/sw-ancien-site.js" }] };
  },
};

export default nextConfig;
