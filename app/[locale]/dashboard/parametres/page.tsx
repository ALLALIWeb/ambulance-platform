import { dashCtx } from "@/lib/dash";
import { getCompanyFormCities } from "@/lib/cities";
import CompanyForm from "@/components/dash/CompanyForm";
import { PageHeader } from "@/components/ui/form";
import { TENANT_MODE } from "@/lib/tenant";
import { addTenantDemo, removeTenantDemo } from "../demo-actions";

const DEMO_MSG: Record<string, [string, string]> = {
  added: ["Données de démonstration ajoutées : 3 ambulances DÉMO et 3 chauffeurs « (démo) ».", "bg-emerald-50 text-emerald-800"],
  removed: ["Données de démonstration supprimées.", "bg-emerald-50 text-emerald-800"],
  exists: ["Les données de démonstration sont déjà là.", "bg-amber-50 text-amber-900"],
  err: ["Impossible d'ajouter la démonstration. Réessayez.", "bg-red-50 text-red-700"],
};

export default async function Settings({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ saved?: string; demo?: string }> }) {
  const { locale, d, company } = await dashCtx(params, "owner");
  const { saved, demo } = await searchParams;
  return (
    <>
      <PageHeader title={d.dash.settings} />
      {saved && <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{d.dash.saved}</p>}
      <CompanyForm d={d} locale={locale} cities={await getCompanyFormCities()} company={company} />
      {TENANT_MODE && (
        <section className="card mt-6 space-y-3 p-5">
          <h2 className="font-bold">Démonstration</h2>
          <p className="text-sm text-slate-600">3 ambulances « DÉMO », 3 chauffeurs « (démo) » qui bougent sur la carte En direct, des courses, paiements et factures fictifs. À supprimer avant de travailler avec les vrais chauffeurs.</p>
          {demo && DEMO_MSG[demo] && <p className={`rounded-xl p-3 text-sm ${DEMO_MSG[demo][1]}`}>{DEMO_MSG[demo][0]}</p>}
          <div className="flex flex-wrap gap-2">
            <form action={addTenantDemo}><input type="hidden" name="locale" value={locale} /><button className="btn-primary">Ajouter la démonstration</button></form>
            <form action={removeTenantDemo}><input type="hidden" name="locale" value={locale} /><button className="btn-ghost text-red-700">Supprimer la démonstration</button></form>
          </div>
        </section>
      )}
    </>
  );
}
