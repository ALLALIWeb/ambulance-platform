import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { RegisterForm } from "@/components/public/AuthForms";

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
