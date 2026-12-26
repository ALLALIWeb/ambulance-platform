import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { getCompanyFormCities, cityName } from "@/lib/cities";
import { Empty, Field } from "@/components/ui/form";
import { ConfirmButton, SubmitButton } from "@/components/ui/client";
import { createDemoCompany, deleteDemoCompany, setPublicList, startDemo } from "./actions";

export default async function DemoPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ err?: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const { err } = await searchParams;
  const d = getDict(locale);
  const t = d.demo;
  const { supabase } = await getSession();
  const [{ data }, cities] = await Promise.all([
    supabase.from("companies").select("id, name, slug, status, city_slug, phone").eq("is_demo", true).order("created_at"),
    getCompanyFormCities(),
  ]);
  const list = (data ?? []).filter((c) => c.slug.startsWith("demo-liste-"));
  const shown = list.filter((c) => c.status === "approved").length;
  const names = new Map(cities.map((c) => [c.slug, cityName(c, locale)]));
  const hidden = (id?: string) => <><input type="hidden" name="locale" value={locale} />{id && <input type="hidden" name="id" value={id} />}</>;
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">{t.title}</h1><p className="mt-1 max-w-3xl text-sm text-slate-600">{t.intro}</p></div>
      {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{t.error}</p>}
      {list.length > 0 && (
        <section className="card flex flex-wrap items-center justify-between gap-3 p-6">
          <div><h2 className="font-bold">{t.publicSwitch}</h2><p className="mt-1 max-w-2xl text-sm text-slate-600">{shown ? t.publicOn : t.publicOff} ({shown}/{list.length})</p></div>
          <form action={setPublicList}>{hidden()}<input type="hidden" name="show" value={shown ? "0" : "1"} /><SubmitButton>{shown ? t.publicHide : t.publicShow}</SubmitButton></form>
        </section>
      )}
      <section className="card p-6">
        <h2 className="font-bold">{t.companies}</h2>
        {!data?.length ? <Empty text={d.dash.empty} /> : (
          <ul className="mt-3 divide-y divide-slate-100">
            {data.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <div><div className="font-semibold">{c.name}</div><div className="text-xs text-slate-500">{names.get(c.city_slug) ?? c.city_slug} · <span dir="ltr">{c.phone}</span></div></div>
                <div className="flex flex-wrap items-center gap-2">
                  {([["", t.directory], ["dashboard", t.companySpace], ["chauffeur", t.driverSpace]] as const).map(([to, label]) => (
                    <form key={label} action={startDemo}>{hidden(c.id)}<input type="hidden" name="to" value={to} /><button className="btn-outline btn-sm">{label}</button></form>
                  ))}
                  <form action={deleteDemoCompany}>{hidden(c.id)}<ConfirmButton message={d.dash.confirmDelete}>{d.dash.delete}</ConfirmButton></form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <form action={createDemoCompany} className="card grid gap-4 p-6 sm:grid-cols-2">
        {hidden()}
        <div className="sm:col-span-2"><h2 className="font-bold">{t.add}</h2><p className="mt-1 text-sm text-slate-600">{t.addHelp}</p></div>
        <Field label={d.fields.name} name="name" required />
        <div>
          <label className="label" htmlFor="city_slug">{d.fields.city} <span className="text-brand-600">*</span></label>
          <select id="city_slug" name="city_slug" required defaultValue="" className="input"><option value="" disabled>—</option>{cities.map((c) => <option key={c.slug} value={c.slug}>{cityName(c, locale)}</option>)}</select>
        </div>
        <Field label={d.fields.address} name="address" />
        <Field label={t.phone} name="phone" dir="ltr" placeholder="06 00 00 00 01" />
        <Field label={t.fleet} name="fleet" type="number" min="1" dir="ltr" placeholder="3 – 20" />
        <Field label={d.fields.ice} name="ice" dir="ltr" />
        <Field label={d.fields.rc} name="rc" dir="ltr" />
        <Field label={d.fields.if_number} name="if_number" dir="ltr" />
        <Field label={d.fields.patente} name="patente" dir="ltr" />
        <div className="sm:col-span-2"><SubmitButton>{t.create}</SubmitButton></div>
      </form>
    </div>
  );
}
