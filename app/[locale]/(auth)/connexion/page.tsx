import type { Metadata } from "next";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/public/AuthForms";
import { TENANT_MODE } from "@/lib/tenant";
import { getSession } from "@/lib/auth";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return {
    title: getDict(locale).auth.loginTitle,
    alternates: { canonical: `/${locale}/connexion`, languages: { fr: "/fr/connexion", ar: "/ar/connexion" } },
  };
}

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ next?: string; inactive?: string }> }) {
  const { locale: l } = await params;
  const { next, inactive } = await searchParams;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  // Application privée : la connexion est l'accueil ; déjà connecté, on va droit à son espace.
  if (TENANT_MODE) {
    const { user, profile } = await getSession();
    if (user && profile) redirect(`/${locale}/${profile.role === "driver" ? "chauffeur" : profile.role === "admin" ? "admin" : "dashboard"}`);
  }
  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">{d.auth.loginTitle}</h1>
      <LoginForm d={d} locale={locale} next={next} inactive={inactive === "1"} />
    </>
  );
}
