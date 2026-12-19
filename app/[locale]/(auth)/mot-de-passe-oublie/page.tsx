import type { Metadata } from "next";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { ForgotPasswordForm } from "@/components/public/AuthForms";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l } = await params;
  return { title: getDict(isLocale(l) ? l : "fr").auth.forgotTitle, robots: { index: false } };
}

export default async function Page({ params }: P) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  return (
    <>
      <h1 className="text-2xl font-bold">{d.auth.forgotTitle}</h1>
      <p className="mb-6 mt-1 text-sm text-slate-600">{d.auth.forgotSubtitle}</p>
      <ForgotPasswordForm d={d} locale={locale} />
    </>
  );
}
