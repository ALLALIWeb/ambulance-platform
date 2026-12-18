import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { t } from "@/lib/i18n";
import { formatDate, formatMAD, invoiceTotals } from "@/lib/utils";
import { planForFleet } from "@/lib/constants";
import { docState } from "@/components/dash/DocStatus";
import { AlertIcon, CheckIcon } from "@/components/icons";

export default async function Overview({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, d, supabase, company, profile } = await dashCtx(params);
  const now = new Date();
  const since30 = new Date(now.getTime() - 30 * 86_400_000).toISOString();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const in30 = new Date(now.getTime() + 30 * 86_400_000).toISOString().slice(0, 10);

  const [events, trips, fleet, docs, unpaid] = await Promise.all([
    supabase.from("contact_events").select("kind").eq("company_id", company.id).gte("created_at", since30),
    supabase.from("trips").select("amount").eq("company_id", company.id).eq("status", "done").gte("trip_date", monthStart),
    supabase.from("vehicles").select("id, status").eq("company_id", company.id),
    supabase.from("documents").select("id, kind, expires_on, vehicles(plate), drivers(full_name)").eq("company_id", company.id).not("expires_on", "is", null).lte("expires_on", in30).order("expires_on"),
    supabase.from("invoices").select("tva_rate, invoice_items(quantity, unit_price)").eq("company_id", company.id).eq("kind", "invoice").eq("status", "sent"),
  ]);

  const calls = events.data?.filter((e) => e.kind === "call").length ?? 0;
  const wa = events.data?.filter((e) => e.kind === "whatsapp").length ?? 0;
  const revenue = trips.data?.reduce((s, x) => s + Number(x.amount), 0) ?? 0;
  const fleetCount = fleet.data?.length ?? 0;
  const available = fleet.data?.filter((v) => v.status === "available").length ?? 0;
  const unpaidTotal = (unpaid.data ?? []).reduce((s, i) => s + invoiceTotals(i.invoice_items ?? [], i.tva_rate).ttc, 0);
  const today = now.toISOString().slice(0, 10);
  const visible = company.status === "approved" && !!company.subscription_until && company.subscription_until >= today;
  const plan = planForFleet(fleetCount);

  const stats = [
    { label: d.dash.statCalls, value: calls },
    { label: d.dash.statWhatsapp, value: wa },
    { label: d.dash.statTrips, value: trips.data?.length ?? 0 },
    { label: d.dash.statRevenue, value: formatMAD(revenue, locale) },
    { label: d.dash.statFleet, value: `${available} / ${fleetCount}` },
    { label: d.dash.statUnpaid, value: `${unpaid.data?.length ?? 0} · ${formatMAD(unpaidTotal, locale)}` },
  ];

  type DocRow = { id: string; kind: string; expires_on: string; vehicles: { plate: string } | null; drivers: { full_name: string } | null };
  const alerts = (docs.data as unknown as DocRow[]) ?? [];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">{d.dash.welcome}{profile?.full_name ? `, ${profile.full_name}` : ""}</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</div>
            <div className="mt-2 text-2xl font-extrabold">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <h2 className="flex items-center gap-2 font-bold"><AlertIcon className="h-5 w-5 text-amber-500" />{d.dash.alertsTitle}</h2>
          {alerts.length === 0 ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-emerald-700"><CheckIcon className="h-4 w-4" />{d.dash.noAlerts}</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {alerts.map((a) => {
                const { n } = docState(a.expires_on);
                const label = n! < 0 ? t(d.dash.expiredSince, { n: -n! }) : n === 0 ? d.dash.expiresToday : t(d.dash.expiresIn, { n: n! });
                return (
                  <li key={a.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div>
                      <div className="font-medium">{d.doc[`k_${a.kind}` as keyof typeof d.doc]}</div>
                      <div className="text-slate-500">{a.vehicles?.plate ?? a.drivers?.full_name} · {formatDate(a.expires_on, locale)}</div>
                    </div>
                    <Link href={`/${locale}/dashboard/documents?edit=${a.id}`} className={`badge ${n! < 0 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}>{label}</Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="card space-y-3 p-6 text-sm">
          <h2 className="font-bold">{d.dash.listing}</h2>
          <span className={`badge ${visible ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{visible ? d.dash.visible : d.dash.hidden}</span>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.subscriptionUntil}</span><span className="font-medium">{formatDate(company.subscription_until, locale)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.featuredUntil}</span><span className="font-medium">{formatDate(company.featured_until, locale)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.plan}</span><span className="font-medium">{d.admin.plans[plan.id]} · {formatMAD(plan.price, locale)}</span></div>
          {visible && <Link href={`/${locale}/societe/${company.slug}`} className="btn-outline btn-sm w-full">{d.company.viewProfile}</Link>}
        </section>
      </div>
    </div>
  );
}
