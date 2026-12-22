import { redirect } from "next/navigation";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getMyCompany, requireUser } from "@/lib/auth";
import { getCompanyFormCities } from "@/lib/cities";
import CompanyForm from "@/components/dash/CompanyForm";

export default async function Onboarding({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const { profile } = await requireUser(locale);
  if (profile?.role === "driver") redirect(`/${locale}/chauffeur`);
  if (profile?.role === "admin") redirect(`/${locale}/admin`);
  if (await getMyCompany()) redirect(`/${locale}/dashboard`);
  const d = getDict(locale);
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-2xl font-bold">{d.onboarding.title}</h1>
      <p className="mb-6 mt-1 text-slate-600">{d.onboarding.subtitle}</p>
      <CompanyForm d={d} locale={locale} cities={await getCompanyFormCities()} />
    </div>
  );
}
