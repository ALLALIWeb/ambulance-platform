import { langAlternates } from "@/lib/seo";
import type { Metadata } from "next";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { RegisterForm } from "@/components/public/AuthForms";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return {
    title: getDict(locale).auth.registerTitle,
    alternates: { canonical: `/${locale}/inscription`, languages: langAlternates("/inscription") },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  return (
    <>
      <h1 className="text-2xl font-bold">{d.auth.registerTitle}</h1>
      <p className="mb-6 mt-1 text-sm text-slate-600">{d.auth.registerSubtitle}</p>
      <RegisterForm d={d} locale={locale} />
    </>
  );
}
