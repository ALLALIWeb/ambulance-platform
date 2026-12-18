import Link from "next/link";
import { isLocale, planForFleet, FEATURED_PRICE } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { formatDate, formatMAD } from "@/lib/utils";
import { Empty } from "@/components/ui/form";

type Row = { id: string; name: string; city_slug: string; phone: string; status: string; subscription_until: string | null; featured_until: string | null; created_at: string; vehicles: { count: number }[] };

export default async function AdminHome({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ status?: string; q?: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { status = "", q = "" } = await searchParams;
  const { supabase } = await getSession();

  let query = supabase.from("companies").select("id, name, city_slug, phone, status, subscription_until, featured_until, created_at, vehicles(count)").order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  if (q) query = query.ilike("name", `%${q}%`);
  const { data } = await query;
  const rows = (data ?? []) as Row[];

  const { data: all } = await supabase.from("companies").select("status, subscription_until, featured_until, vehicles(count)");
  const today = new Date().toISOString().slice(0, 10);
  const active = (all ?? []).filter((c) => c.status === "approved" && c.subscription_until && c.subscription_until >= today);
  const mrr = active.reduce((s, c) => {
    const fleet = (c.vehicles as { count: number }[])[0]?.count ?? 0;
    return s + planForFleet(fleet).price + (c.featured_until && c.featured_until >= today ? FEATURED_PRICE : 0);
  }, 0);
  const pending = (all ?? []).filter((c) => c.status === "pending").length;
  const a = d.admin;
  const tabs = [["", d.dash.all], ["pending", a.pending], ["approved", a.approved], ["suspended", a.suspended]];
  const stCls: Record<string, string> = { pending: "bg-amber-100 text-amber-800", approved: "bg-emerald-100 text-emerald-700", suspended: "bg-red-100 text-red-700" };

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="card p-5"><div className="text-xs uppercase text-slate-500">{a.mrr}</div><div className="mt-2 text-2xl font-extrabold">{formatMAD(mrr, locale)}</div></div>
        <div className="card p-5"><div className="text-xs uppercase text-slate-500">{a.activeSubs}</div><div className="mt-2 text-2xl font-extrabold">{active.length}</div></div>
        <div className="card p-5"><div className="text-xs uppercase text-slate-500">{a.pending}</div><div className="mt-2 text-2xl font-extrabold">{pending}</div></div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map(([k, label]) => (
            <Link key={k} href={`/${locale}/admin${k ? `?status=${k}` : ""}`} className={`badge px-3 py-1.5 text-sm ${status === k ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}>{label}</Link>
          ))}
        </div>
        <form className="flex gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder={d.dash.search} className="input w-56" />
        </form>
      </div>

      <div className="card overflow-x-auto">
        {rows.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{d.fields.name}</th><th>{d.fields.city}</th><th>{a.fleet}</th><th>{a.suggestedPlan}</th><th>{d.dash.subscriptionUntil}</th><th>{d.dash.featuredUntil}</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const fleet = r.vehicles[0]?.count ?? 0;
                const plan = planForFleet(fleet);
                const expired = !r.subscription_until || r.subscription_until < today;
                return (
                  <tr key={r.id}>
                    <td><Link href={`/${locale}/admin/societes/${r.id}`} className="font-semibold text-brand-700 hover:underline">{r.name}</Link><div className="text-xs text-slate-500" dir="ltr">{r.phone}</div></td>
                    <td>{r.city_slug}</td>
                    <td>{fleet}</td>
                    <td>{a.plans[plan.id]} · {formatMAD(plan.price, locale)}</td>
                    <td className={expired ? "text-red-600" : ""}>{formatDate(r.subscription_until, locale)}</td>
                    <td>{formatDate(r.featured_until, locale)}</td>
                    <td><span className={`badge ${stCls[r.status]}`}>{a[r.status as "pending" | "approved" | "suspended"]}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
