import { isLocale } from "@/lib/constants";
import { getSiteSettings } from "@/lib/site-settings";
import { langAlternates } from "@/lib/seo";
import { getDict } from "@/lib/i18n";
import type { Metadata } from "next";
import { TERMS, withContact } from "@/lib/legal";
import LegalPage from "@/components/public/LegalPage";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return {
    title: getDict(locale).legal.termsTitle,
    alternates: { canonical: `/${locale}/conditions`, languages: langAlternates("/conditions") },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return <LegalPage title={getDict(locale).legal.termsTitle} sections={withContact(TERMS[locale], (await getSiteSettings()).contact_email)} />;
}
