import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, planForFleet, FEATURED_PRICE } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import type { Company } from "@/lib/types";
import { formatDate, formatMAD } from "@/lib/utils";
import AuditLog from "@/components/admin/AuditLog";
import { setCompanyStatus, extendSubscription, setDates, resetOwnerPassword } from "../../actions";
import { SubmitButton } from "@/components/ui/client";

export default async function AdminCompany({ params, searchParams }: { params: Promise<{ locale: string; id: string }>; searchParams: Promise<{ mdp?: string }> }) {
  const { mdp } = await searchParams;
  const { locale: l, id } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const a = d.admin;
  const { supabase } = await getSession();
  const { data } = await supabase.from("companies").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const c = data as Company;
  const since30 = new Date(Date.now() - 30 * 86_400_000).toISOString();
  const [{ data: owner }, { count: fleet }, { data: events }, { count: docs }] = await Promise.all([
    c.owner_id ? supabase.from("profiles").select("full_name, phone").eq("id", c.owner_id).maybeSingle() : { data: null },
    supabase.from("vehicles").select("id", { count: "exact", head: true }).eq("company_id", id),
    supabase.from("contact_events").select("kind").eq("company_id", id).gte("created_at", since30),
    supabase.from("documents").select("id", { count: "exact", head: true }).eq("company_id", id),
  ]);
  const plan = planForFleet(fleet ?? 0);
  const count = (k: string) => events?.filter((e) => e.kind === k).length ?? 0;
  const hidden = (name: string, value: string) => <input type="hidden" name={name} value={value} />;
  const base = [hidden("locale", locale), hidden("id", id)];

  const info: [string, React.ReactNode][] = [
    [a.owner, `${owner?.full_name ?? "—"} · ${owner?.phone ?? ""}`],
    [d.fields.phone, <span key="p" dir="ltr">{c.phone}</span>],
    [d.fields.whatsapp, <span key="w" dir="ltr">{c.whatsapp ?? "—"}</span>],
    [d.fields.email, c.email ?? "—"],
    [d.fields.city, c.city_slug],
    [d.fields.address, c.address ?? "—"],
    [d.fields.license_number, c.license_number ?? "—"],
    [d.fields.ice, c.ice ?? "—"],
    [d.fields.rc, c.rc ?? "—"],
    [a.created, formatDate(c.created_at, locale)],
    [a.fleet, fleet ?? 0],
    [d.dash.documents, docs ?? 0],
    [a.contacts30, `${count("call")} ${d.company.call} · ${count("whatsapp")} WhatsApp · ${count("view")} vues`],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href={`/${locale}/admin/societes`} className="btn-ghost btn-sm">←</Link>
          <h1 className="text-2xl font-bold">{c.name}</h1>
          {c.is_demo && <span className="badge bg-slate-900 text-white">{d.demo.badge}</span>}
        </div>
        <form action={setCompanyStatus} className="flex gap-2">
          {base}
          {c.status !== "approved" && <button name="status" value="approved" className="btn-green">{c.status === "suspended" ? a.reactivate : a.approve}</button>}
          {c.status !== "suspended" && <button name="status" value="suspended" className="btn-outline text-red-700">{a.suspend}</button>}
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {info.map(([k, v]) => (
              <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className="card space-y-5 p-6">
          <div className="rounded-xl bg-slate-50 p-4 text-sm">
            <div className="text-slate-500">{a.suggestedPlan}</div>
            <div className="text-lg font-bold">{a.plans[plan.id]} · {formatMAD(plan.price, locale)}</div>
            <div className="text-slate-500">+ {a.feature}: {formatMAD(FEATURED_PRICE, locale)}</div>
          </div>
          {([["subscription_until", a.extend, c.subscription_until], ["featured_until", a.feature, c.featured_until]] as const).map(([field, label, value]) => (
            <form key={field} action={extendSubscription} className="space-y-2">
              {base}{hidden("field", field)}
              <div className="flex justify-between text-sm"><span className="font-semibold">{label}</span><span className="text-slate-500">{formatDate(value, locale)}</span></div>
              <div className="flex gap-1">
                {[1, 3, 6, 12].map((m) => <button key={m} name="months" value={m} className="btn-outline btn-sm flex-1">+{m}</button>)}
              </div>
            </form>
          ))}
          <form action={setDates} className="space-y-3 border-t border-slate-100 pt-4">
            {base}
            <div><label className="label">{d.dash.subscriptionUntil}</label><input type="date" name="subscription_until" defaultValue={c.subscription_until ?? ""} className="input" /></div>
            <div><label className="label">{d.dash.featuredUntil}</label><input type="date" name="featured_until" defaultValue={c.featured_until ?? ""} className="input" /></div>
            <div><label className="label">{a.notes}</label><textarea name="admin_notes" rows={3} defaultValue={c.admin_notes ?? ""} className="input" /></div>
            <SubmitButton className="btn-dark w-full">{d.dash.save}</SubmitButton>
          </form>
          {c.owner_id && <form action={resetOwnerPassword} className="space-y-3 border-t border-slate-100 pt-4">
            {base}
            <div><label className="label" htmlFor="owner-password">{a.resetPassword}</label><input id="owner-password" name="password" type="text" required minLength={8} autoComplete="off" className="input" dir="ltr" /></div>
            <p className="text-xs text-slate-500">{a.resetPasswordHelp}</p>
            {mdp && <p className={`rounded-lg p-3 text-sm ${mdp === "ok" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{mdp === "ok" ? a.resetPasswordOk : a.resetPasswordError}</p>}
            <SubmitButton className="btn-outline w-full">{d.dash.save}</SubmitButton>
          </form>}
        </section>
      </div>
      {!c.is_demo && <AuditLog companyId={id} d={d} locale={locale} />}
    </div>
  );
}
