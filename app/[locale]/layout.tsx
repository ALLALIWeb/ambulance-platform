import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { LOCALES, isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(isLocale(locale) ? locale : "fr");
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: `${d.meta.siteName} — ${d.meta.tagline}`, template: `%s · ${d.meta.siteName}` },
    description: d.meta.description,
    alternates: { languages: { fr: "/fr", ar: "/ar" } },
    manifest: "/manifest.webmanifest",
    icons: { icon: "/favicon.png", apple: "/icons/apple-touch-icon.png" },
    appleWebApp: { capable: true, title: d.meta.siteName, statusBarStyle: "default" },
  };
}

export const viewport: Viewport = { themeColor: "#dc2626", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
