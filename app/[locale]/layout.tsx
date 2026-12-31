import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/noto-sans-arabic";
import "../globals.css";
import { LOCALES, isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { shareMetadata } from "@/lib/seo";
import { getTenantBrand } from "@/lib/tenant-brand";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const base = getDict(isLocale(locale) ? locale : "fr");
  const brand = await getTenantBrand();
  const d = brand?.name ? { ...base, meta: { ...base.meta, siteName: brand.name } } : base;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${d.meta.siteName} — ${d.meta.tagline}`, template: `%s · ${d.meta.siteName}` },
    description: d.meta.description,
    alternates: { languages: { fr: "/fr", ar: "/ar" } },
    ...shareMetadata(isLocale(locale) ? locale : "fr", `${d.meta.siteName} — ${d.meta.tagline}`, d.meta.description),
    manifest: "/manifest.webmanifest",
    icons: { icon: "/favicon.png", apple: "/icons/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: d.meta.siteName, statusBarStyle: "default" },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
