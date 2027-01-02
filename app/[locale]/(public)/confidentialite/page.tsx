import { isLocale } from "@/lib/constants";
import { getSiteSettings } from "@/lib/site-settings";
import { langAlternates } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";
import { PRIVACY, withContact } from "@/lib/legal";
import LegalPage from "@/components/public/LegalPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return {
    title: getDict(locale).legal.privacyTitle,
    alternates: { canonical: `/${locale}/confidentialite`, languages: langAlternates("/confidentialite") },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return <LegalPage title={getDict(locale).legal.privacyTitle} sections={withContact(PRIVACY[locale], (await getSiteSettings()).contact_email)} />;
}
