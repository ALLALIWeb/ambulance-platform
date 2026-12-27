import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { AGREEMENTS, planForFleet } from "@/lib/constants";
import { formatMAD } from "@/lib/utils";
import { PageHeader } from "@/components/ui/form";

type T = { amount: number; trip_date: string; vehicle_id: string | null; driver_id: string | null; source: string | null; agreement: string };
type P = { amount: number | null; category: string | null; vehicle_id: string | null };

/** Ligne avec une barre proportionnelle (lisible d'un coup d'œil). */
function Bar({ label, value, max, sub, locale, cls = "bg-brand-600" }: { label: string; value: number; max: number; sub?: string; locale: "fr" | "ar"; cls?: string }) {
  return (
    <li className="py-2">
      <div className="flex items-center justify-between gap-3 text-sm"><span className="font-medium" dir="auto">{label}</span><span className="font-bold">{formatMAD(value, locale)}</span></div>
      <div className="mt-1 h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${cls}`} style={{ width: `${max > 0 ? Math.max(2, Math.round((Math.max(value, 0) / max) * 100)) : 0}%` }} /></div>
      {sub && <div className="mt-0.5 text-xs text-slate-500">{sub}</div>}
    </li>
  );
}

export default async function Stats({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ month?: string }> }) {
  const { locale, d, supabase, company } = await dashCtx(params, "account");
  const sp = await searchParams;
  const v1 = d.v1;
  const month = /^\d{4}-\d{2}$/.test(sp.month ?? "") ? sp.month! : new Date().toISOString().slice(0, 7);
  const [y, m] = month.split("-").map(Number);
  const from = new Date(y, m - 1, 1);
  const to = new Date(y, m, 1);
  const shift = (delta: number) => { const x = new Date(y, m - 1 + delta, 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`; };
  const base = `/${locale}/dashboard/statistiques`;

  const [vRes, drRes, tRes, pRes, eRes] = await Promise.all([
    supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate"),
    supabase.from("drivers").select("id, full_name").eq("company_id", company.id).order("full_name"),
    supabase.from("trips").select("amount, trip_date, vehicle_id, driver_id, source, agreement").eq("company_id", company.id).eq("status", "done")
      .gte("trip_date", from.toISOString()).lt("trip_date", to.toISOString()).limit(5000),
    supabase.from("payments").select("amount, category, vehicle_id").eq("company_id", company.id)
      .gte("paid_on", from.toISOString().slice(0, 10)).lt("paid_on", to.toISOString().slice(0, 10)),
    supabase.from("contact_events").select("kind").eq("company_id", company.id).gte("created_at", from.toISOString()).lt("created_at", to.toISOString()),
  ]);
  const vehicles = (vRes.data ?? []) as { id: string; plate: string }[];
  const plan = planForFleet(vehicles.length);

  if (!plan.paid) {
    // Formule gratuite : les chiffres de base du mois (ceux qui étaient sur l'accueil), le détail reste payant.
    const done = (tRes.data ?? []) as { amount: number }[];
    const ev = eRes.data ?? [];
    const basic = [
      { label: d.dash.statCalls.replace(/\s*\(.*\)/, ""), value: ev.filter((e) => e.kind === "call").length },
      { label: d.dash.statWhatsapp.replace(/\s*\(.*\)/, ""), value: ev.filter((e) => e.kind === "whatsapp").length },
      { label: v1.tripsDone, value: done.length },
      { label: v1.revenue, value: formatMAD(done.reduce((s, x) => s + Number(x.amount ?? 0), 0), locale) },
    ];
    return (
      <div className="space-y-6">
        <PageHeader title={v1.stats}>
          <Link href={`${base}?month=${shift(-1)}`} className="btn-outline btn-sm">‹</Link>
          <span className="min-w-24 self-center text-center font-semibold" dir="ltr">{month}</span>
          <Link href={`${base}?month=${shift(1)}`} className="btn-outline btn-sm">›</Link>
        </PageHeader>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {basic.map((c) => (
            <div key={c.label} className="card p-5"><div className="text-xs font-medium uppercase tracking-wide text-slate-500">{c.label}</div><div className="mt-2 text-2xl font-extrabold">{c.value}</div></div>
          ))}
        </div>
        <div className="card p-8 text-center"><p className="font-semibold">{v1.paidOnly}</p><p className="mt-2 text-sm text-slate-500">{v1.statsTeaser}</p></div>
      </div>
    );
  }

  const drivers = (drRes.data ?? []) as { id: string; full_name: string }[];
  const trips = (tRes.data ?? []) as T[];
  const pays = (pRes.data ?? []) as P[];
  const sum = (xs: { amount: number | null }[]) => xs.reduce((s, x) => s + Number(x.amount ?? 0), 0);
  const revenue = sum(trips);
  const fuel = sum(pays.filter((p) => p.category === "carburant"));
  const upkeep = sum(pays.filter((p) => p.category === "entretien"));
  const otherCosts = sum(pays.filter((p) => p.category !== "carburant" && p.category !== "entretien"));

  // Par jour du mois
  const days = new Date(y, m, 0).getDate();
  const perDay = Array.from({ length: days }, (_, i) => {
    const list = trips.filter((t) => new Date(t.trip_date).getDate() === i + 1);
    return { day: i + 1, n: list.length, total: sum(list) };
  });
  const maxDay = Math.max(1, ...perDay.map((x) => x.total));

  // Par ambulance : recette − carburant − entretien de cette ambulance
  const perVehicle = vehicles.map((v) => {
    const list = trips.filter((t) => t.vehicle_id === v.id);
    const costs = sum(pays.filter((p) => p.vehicle_id === v.id && (p.category === "carburant" || p.category === "entretien")));
    return { label: v.plate, n: list.length, total: sum(list), costs, net: sum(list) - costs };
  }).sort((a, b) => b.net - a.net);
  const perDriver = drivers.map((dr) => {
    const list = trips.filter((t) => t.driver_id === dr.id);
    return { label: dr.full_name, n: list.length, total: sum(list) };
  }).filter((x) => x.n > 0).sort((a, b) => b.total - a.total);
  const bySource = (["site", "own", null] as const).map((s) => {
    const list = trips.filter((t) => (t.source ?? null) === s);
    return { label: s ? v1[`src_${s}`] : v1.srcUnknown, n: list.length, total: sum(list) };
  });
  const byAgreement = AGREEMENTS.map((a) => { const list = trips.filter((t) => t.agreement === a); return { label: v1[`ag_${a}`], n: list.length, total: sum(list) }; });
  const calls = (eRes.data ?? []).filter((e) => e.kind === "call" || e.kind === "whatsapp").length;
  const maxV = Math.max(1, ...perVehicle.map((x) => x.total));
  const maxD = Math.max(1, ...perDriver.map((x) => x.total));
  const maxS = Math.max(1, ...bySource.map((x) => x.total), ...byAgreement.map((x) => x.total));

  const cards = [
    { label: v1.revenue, value: formatMAD(revenue, locale) },
    { label: v1.tripsDone, value: trips.length },
    { label: v1.fuel, value: formatMAD(fuel, locale) },
    { label: v1.upkeep, value: formatMAD(upkeep, locale) },
    { label: v1.net, value: formatMAD(revenue - fuel - upkeep, locale) },
    { label: v1.siteContacts, value: calls },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={v1.stats}>
        <Link href={`${base}?month=${shift(-1)}`} className="btn-outline btn-sm">‹</Link>
        <span className="min-w-24 self-center text-center font-semibold" dir="ltr">{month}</span>
        <Link href={`${base}?month=${shift(1)}`} className="btn-outline btn-sm">›</Link>
      </PageHeader>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="card p-5"><div className="text-xs font-medium uppercase tracking-wide text-slate-500">{c.label}</div><div className="mt-2 text-2xl font-extrabold">{c.value}</div></div>
        ))}
      </div>
      {otherCosts > 0 && <p className="text-sm text-slate-500">{v1.otherCosts} : {formatMAD(otherCosts, locale)}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-bold">{v1.perVehicle}</h2>
          <ul className="mt-2 divide-y divide-slate-100">
            {perVehicle.map((x) => <Bar key={x.label} label={x.label} value={x.total} max={maxV} locale={locale} sub={`${x.n} · ${v1.costs} ${formatMAD(x.costs, locale)} · ${v1.net} ${formatMAD(x.net, locale)}`} />)}
          </ul>
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{v1.perDriver}</h2>
          {perDriver.length === 0 ? <p className="mt-2 text-sm text-slate-500">{d.dash.empty}</p> : (
            <ul className="mt-2 divide-y divide-slate-100">{perDriver.map((x) => <Bar key={x.label} label={x.label} value={x.total} max={maxD} locale={locale} sub={`${x.n}`} cls="bg-emerald-600" />)}</ul>
          )}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{v1.bySource}</h2>
          <ul className="mt-2 divide-y divide-slate-100">{bySource.map((x) => <Bar key={x.label} label={x.label} value={x.total} max={maxS} locale={locale} sub={`${x.n}`} cls="bg-violet-600" />)}</ul>
          <h2 className="mt-6 font-bold">{v1.byAgreement}</h2>
          <ul className="mt-2 divide-y divide-slate-100">{byAgreement.map((x) => <Bar key={x.label} label={x.label} value={x.total} max={maxS} locale={locale} sub={`${x.n}`} cls="bg-amber-500" />)}</ul>
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{v1.perDay}</h2>
          <div className="mt-4 flex h-40 items-end gap-[2px]" dir="ltr">
            {perDay.map((x) => (
              <div key={x.day} title={`${x.day} : ${x.n} · ${formatMAD(x.total, locale)}`} className="flex-1 rounded-t bg-brand-600/80" style={{ height: `${Math.round((x.total / maxDay) * 100)}%`, minHeight: x.total ? 3 : 0 }} />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-xs text-slate-400" dir="ltr"><span>1</span><span>{Math.ceil(days / 2)}</span><span>{days}</span></div>
        </section>
      </div>
    </div>
  );
}
