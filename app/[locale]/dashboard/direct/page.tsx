import { dashCtx } from "@/lib/dash";
import CompanyLive from "@/components/live/CompanyLive";

export default async function DirectPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, d, company } = await dashCtx(params, "dispatch");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{d.live.cTitle}</h1>
      <CompanyLive d={d} locale={locale} companyId={company.id} />
    </div>
  );
}
