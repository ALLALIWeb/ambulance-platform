import { dashCtx } from "@/lib/dash";
import { getCompanyFormCities } from "@/lib/cities";
import CompanyForm from "@/components/dash/CompanyForm";
import { PageHeader } from "@/components/ui/form";
import { TENANT_MODE } from "@/lib/tenant";
import { addTenantDemo, removeTenantDemo, viewAsDemoDriver } from "../demo-actions";

const DEMO_TXT = {
  fr: {
    title: "Démonstration", add: "Ajouter la démonstration", remove: "Supprimer la démonstration",
    intro: "3 ambulances « DÉMO », 3 chauffeurs « (démo) » qui bougent sur la carte En direct, des courses, paiements et factures fictifs. À supprimer avant de travailler avec les vrais chauffeurs.",
    added: "Données de démonstration ajoutées : 3 ambulances DÉMO et 3 chauffeurs « (démo) ».", removed: "Données de démonstration supprimées.",
    exists: "Les données de démonstration sont déjà là.", err: "Impossible d'ajouter la démonstration. Réessayez.",
    driver: "Voir l'application chauffeur (démo)", none: "Ajoutez d'abord la démonstration.", linked: "Votre compte est déjà relié à un vrai chauffeur.",
  },
  ar: {
    title: "العرض التجريبي", add: "إضافة العرض التجريبي", remove: "حذف العرض التجريبي",
    intro: "3 سيارات إسعاف «DÉMO» و3 سائقين «(démo)» يتحركون على خريطة «مباشر»، مع رحلات ومدفوعات وفواتير تجريبية. احذفها قبل العمل مع السائقين الحقيقيين.",
    added: "تمت إضافة العرض التجريبي: 3 سيارات إسعاف و3 سائقين «(démo)».", removed: "تم حذف العرض التجريبي.",
    exists: "العرض التجريبي موجود بالفعل.", err: "تعذرت إضافة العرض التجريبي. حاول مرة أخرى.",
    driver: "شوف تطبيق السائق (démo)", none: "زيد العرض التجريبي الأول.", linked: "الحساب ديالك مربوط بسائق حقيقي.",
  },
};
const DEMO_TONE: Record<string, string> = { added: "bg-emerald-50 text-emerald-800", removed: "bg-emerald-50 text-emerald-800", exists: "bg-amber-50 text-amber-900", err: "bg-red-50 text-red-700", none: "bg-amber-50 text-amber-900", linked: "bg-amber-50 text-amber-900" };

export default async function Settings({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ saved?: string; demo?: string }> }) {
  const { locale, d, company } = await dashCtx(params, "owner");
  const { saved, demo } = await searchParams;
  const tx = DEMO_TXT[locale === "ar" ? "ar" : "fr"];
  return (
    <>
      <PageHeader title={d.dash.settings} />
      {saved && <p className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{d.dash.saved}</p>}
      <CompanyForm d={d} locale={locale} cities={await getCompanyFormCities()} company={company} />
      {TENANT_MODE && (
        <section className="card mt-6 space-y-3 p-5">
          <h2 className="font-bold">{tx.title}</h2>
          <p className="text-sm text-slate-600">{tx.intro}</p>
          {demo && DEMO_TONE[demo] && <p className={`rounded-xl p-3 text-sm ${DEMO_TONE[demo]}`}>{tx[demo as "added"]}</p>}
          <div className="flex flex-wrap gap-2">
            <form action={addTenantDemo}><input type="hidden" name="locale" value={locale} /><button className="btn-primary">{tx.add}</button></form>
            <form action={viewAsDemoDriver}><input type="hidden" name="locale" value={locale} /><button className="btn-outline">{tx.driver}</button></form>
            <form action={removeTenantDemo}><input type="hidden" name="locale" value={locale} /><button className="btn-ghost text-red-700">{tx.remove}</button></form>
          </div>
        </section>
      )}
    </>
  );
}
