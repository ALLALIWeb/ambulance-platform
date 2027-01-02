import { langAlternates } from "@/lib/seo";
import type { Metadata } from "next";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { LoginForm } from "@/components/public/AuthForms";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return {
    title: getDict(locale).auth.loginTitle,
    alternates: { canonical: `/${locale}/connexion`, languages: langAlternates("/connexion") },
  };
}

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ next?: string; inactive?: string }> }) {
  const { locale: l } = await params;
  const { next, inactive } = await searchParams;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">{d.auth.loginTitle}</h1>
      <LoginForm d={d} locale={locale} next={next} inactive={inactive === "1"} />
    </>
  );
}
