import { dashCtx } from "@/lib/dash";
import { getCompanyFormCities } from "@/lib/cities";
import CompanyForm from "@/components/dash/CompanyForm";
import { PageHeader } from "@/components/ui/form";

export default async function Settings({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { locale, d, company } = await dashCtx(params, "owner");
  const { saved } = await searchParams;
  return (
    <>
      <PageHeader title={d.dash.settings} />
      {saved && <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{d.dash.saved}</p>}
      <CompanyForm d={d} locale={locale} cities={await getCompanyFormCities()} company={company} />
    </>
  );
}
