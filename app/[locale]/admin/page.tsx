import Link from "next/link";
import { isLocale, planForFleet, FEATURED_PRICE } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { getCities, cityName } from "@/lib/cities";
import { getDemoCompanyId } from "@/lib/demo";
import { fetchAll, fetchAllParallel } from "@/lib/fetch-all";
import { formatDate, formatMAD } from "@/lib/utils";
import { Empty } from "@/components/ui/form";
import DailyBars from "@/components/dash/DailyBars";

type Company = { id: string; name: string; city_slug: string; phone: string; status: string; subscription_until: string | null; featured_until: string | null; created_at: string; vehicles: { count: number }[] };
type Event = { company_id: string; kind: "call" | "whatsapp" | "view"; created_at: string };

const DAY = 86_400_000;
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Casablanca", year: "numeric", month: "2-digit", day: "2-digit" });

export default async function AdminDashboard({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const a = d.admin;
  const { supabase } = await getSession();
  const demo = Boolean(await getDemoCompanyId()); // en mode démo : uniquement les données de démo, sinon jamais
  const now = Date.now();
  const days = Array.from({ length: 30 }, (_, i) => dayKey.format(new Date(now - (29 - i) * DAY)));
  const today = days[29];
  const in15 = dayKey.format(new Date(now + 15 * DAY));
  const since30 = new Date(now - 30 * DAY).toISOString();

  const [companies, events, drivers, trips, accounts, cities] = await Promise.all([
    fetchAll<Company>((from, to) => supabase.from("companies").select("id, name, city_slug, phone, status, subscription_until, featured_until, created_at, vehicles(count)").eq("is_demo", demo).order("created_at", { ascending: false }).order("id").range(from, to)),
    fetchAllParallel<Event>(
      () => supabase.from("contact_events").select("id, companies!inner(is_demo)", { count: "exact", head: true }).eq("companies.is_demo", demo).gte("created_at", since30),
      (from, to) => supabase.from("contact_events").select("company_id, kind, created_at, companies!inner(is_demo)").eq("companies.is_demo", demo).gte("created_at", since30).order("id").range(from, to),
    ),
    supabase.from("drivers").select("id, companies!inner(is_demo)", { count: "exact", head: true }).eq("active", true).eq("companies.is_demo", demo),
    supabase.from("trips").select("id, companies!inner(is_demo)", { count: "exact", head: true }).eq("status", "done").eq("companies.is_demo", demo).gte("trip_date", since30),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "company"),
    getCities(),
  ]);

  const fleetOf = (c: Company) => c.vehicles[0]?.count ?? 0;
  const visible = companies.filter((c) => c.status === "approved" && c.subscription_until && c.subscription_until >= today);
  const expired = companies.filter((c) => c.status === "approved" && (!c.subscription_until || c.subscription_until < today));
  const expiring = visible.filter((c) => c.subscription_until! <= in15).sort((x, y) => x.subscription_until!.localeCompare(y.subscription_until!));
  const pending = companies.filter((c) => c.status === "pending");
  const suspended = companies.filter((c) => c.status === "suspended");
  const mrr = visible.reduce((s, c) => s + planForFleet(fleetOf(c)).price + (c.featured_until && c.featured_until >= today ? FEATURED_PRICE : 0), 0);
  const kinds = { call: 0, whatsapp: 0, view: 0 };
  const perDay = new Map(days.map((k) => [k, 0]));
  const perCompany = new Map<string, number>();
  for (const e of events) {
    kinds[e.kind] += 1;
    if (e.kind === "view") continue; // une vue n'est pas un contact
    const k = dayKey.format(new Date(e.created_at));
    if (perDay.has(k)) perDay.set(k, perDay.get(k)! + 1);
    perCompany.set(e.company_id, (perCompany.get(e.company_id) ?? 0) + 1);
  }
  const top = companies.filter((c) => perCompany.has(c.id)).sort((x, y) => perCompany.get(y.id)! - perCompany.get(x.id)!).slice(0, 5);
  const cityNames = new Map(cities.map((c) => [c.slug, cityName(c, locale)]));
  const byCity = [...companies.reduce((m, c) => m.set(c.city_slug, (m.get(c.city_slug) ?? 0) + 1), new Map<string, number>())].sort((x, y) => y[1] - x[1]).slice(0, 5);

  const list = `/${locale}/admin/societes`;
  const stats: { label: string; value: string | number; href?: string }[] = [
    { label: a.totalCompanies, value: companies.length, href: list },
    { label: a.pending, value: pending.length, href: `${list}?status=pending` },
    { label: a.visibleCompanies, value: visible.length, href: `${list}?status=approved` },
    { label: a.expiredSubs, value: expired.length, href: `${list}?status=approved` },
    { label: a.suspended, value: suspended.length, href: `${list}?status=suspended` },
    { label: a.accounts, value: accounts.count ?? 0 },
    { label: a.ambulances, value: companies.reduce((s, c) => s + fleetOf(c), 0) },
    { label: a.activeDrivers, value: drivers.count ?? 0 },
    { label: a.calls30, value: kinds.call },
    { label: a.whatsapp30, value: kinds.whatsapp },
    { label: a.views30, value: kinds.view },
    { label: a.trips30, value: trips.count ?? 0 },
  ];

  const companyList = (rows: Company[], right: (c: Company) => React.ReactNode) =>
    rows.length === 0 ? <Empty text={d.dash.empty} /> : (
      <ul className="mt-3 divide-y divide-slate-100">
        {rows.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
            <div className="min-w-0">
              <Link href={`${list}/${c.id}`} className="font-semibold text-brand-700 hover:underline">{c.name}</Link>
              <div className="text-xs text-slate-500">{cityNames.get(c.city_slug) ?? c.city_slug} · <span dir="ltr">{c.phone}</span></div>
            </div>
            <div className="shrink-0 font-medium">{right(c)}</div>
          </li>
        ))}
      </ul>
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{d.nav.dashboard}</h1>
        <div className="text-sm text-slate-500">{a.mrr} : <strong className="text-slate-900">{formatMAD(mrr, locale)}</strong></div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {stats.map((s) => {
          const body = <><div className="text-xs text-slate-500">{s.label}</div><div className="mt-1 text-2xl font-extrabold">{s.value}</div></>;
          return s.href
            ? <Link key={s.label} href={s.href} className="card p-4 hover:border-slate-400">{body}</Link>
            : <div key={s.label} className="card p-4">{body}</div>;
        })}
      </div>

      <section className="card p-6">
        <h2 className="font-bold">{a.contactsPerDay}</h2>
        <DailyBars data={days.map((k) => ({ label: formatDate(k, locale), value: perDay.get(k)! }))} dateLabel={a.date} valueLabel={a.contacts} tableLabel={a.showTable} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="font-bold">{a.toValidate}</h2>
          {companyList(pending.slice(0, 5), (c) => formatDate(c.created_at, locale))}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{a.expiringSoon}</h2>
          {companyList(expiring.slice(0, 5), (c) => formatDate(c.subscription_until, locale))}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{a.topCompanies}</h2>
          {companyList(top, (c) => perCompany.get(c.id))}
        </section>
        <section className="card p-6">
          <h2 className="font-bold">{a.byCity}</h2>
          {byCity.length === 0 ? <Empty text={d.dash.empty} /> : (
            <ul className="mt-3 divide-y divide-slate-100">
              {byCity.map(([slug, n]) => <li key={slug} className="flex justify-between py-2.5 text-sm"><span>{cityNames.get(slug) ?? slug}</span><span className="font-medium">{n}</span></li>)}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
