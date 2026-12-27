import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { t } from "@/lib/i18n";
import { formatDate, formatMAD, invoiceTotals } from "@/lib/utils";
import { PAYMENT_ALERT_DAYS, planForFleet, REQUIRED_VEHICLE_DOCS } from "@/lib/constants";
import { redirect } from "next/navigation";
import { markNotificationsRead, resolveProblem } from "./actions";
import { SubmitButton } from "@/components/ui/client";
import type { Notification, Problem } from "@/lib/types";
import { daysUntil } from "@/lib/utils";
import { oilState } from "@/lib/fleet";
import { docState } from "@/components/dash/DocStatus";
import { AlertIcon, CheckIcon } from "@/components/icons";

export default async function Overview({ params }: { params: Promise<{ locale: string }> }) {
  const { locale, d, supabase, company, profile, access } = await dashCtx(params);
  // Dispatcher seul : il commence par les courses.
  if (!access.admin && !access.account) redirect(`/${locale}/dashboard/courses`);
  const v1 = d.v1;
  const now = new Date();
  const since30 = new Date(now.getTime() - 30 * 86_400_000).toISOString();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const in30 = new Date(now.getTime() + 30 * 86_400_000).toISOString().slice(0, 10);

  const payLimit = new Date(now.getTime() + PAYMENT_ALERT_DAYS * 86_400_000).toISOString().slice(0, 10);
  const [events, trips, fleet, docs, unpaid, payments, notifs, problems, reqDocs] = await Promise.all([
    supabase.from("contact_events").select("kind").eq("company_id", company.id).gte("created_at", since30),
    supabase.from("trips").select("amount").eq("company_id", company.id).eq("status", "done").gte("trip_date", monthStart),
    supabase.from("vehicles").select("id, plate, status, odometer_km, oil_every_km, oil_last_km").eq("company_id", company.id).order("plate"),
    supabase.from("documents").select("id, kind, expires_on, vehicles(plate), drivers(full_name)").eq("company_id", company.id).not("expires_on", "is", null).lte("expires_on", in30).order("expires_on"),
    supabase.from("invoices").select("tva_rate, invoice_items(quantity, unit_price)").eq("company_id", company.id).eq("kind", "invoice").eq("status", "sent"),
    supabase.from("payments").select("id, label, payee, amount, due_on").eq("company_id", company.id).is("paid_on", null).lte("due_on", payLimit).order("due_on"),
    supabase.from("notifications").select("*").eq("company_id", company.id).order("created_at", { ascending: false }).limit(8),
    supabase.from("driver_problems").select("*, drivers(full_name), vehicles(plate)").eq("company_id", company.id).is("resolved_at", null).order("created_at", { ascending: false }),
    supabase.from("vehicles").select("id, plate, docs_required, documents(kind, expires_on)").eq("company_id", company.id),
  ]);
  const notifications = (notifs.data ?? []) as Notification[];
  const unread = notifications.filter((n) => !n.read_at).length;
  type ProblemRow = Problem & { drivers: { full_name: string } | null; vehicles: { plate: string } | null };
  const openProblems = (problems.data ?? []) as ProblemRow[];
  const photoPaths = openProblems.map((p) => p.photo_path).filter(Boolean) as string[];
  const signed = photoPaths.length ? (await supabase.storage.from("documents").createSignedUrls(photoPaths, 3600)).data ?? [] : [];
  const photoUrl = (p: string | null) => signed.find((x) => x.path === p)?.signedUrl ?? undefined;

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
  // Une seule liste d'alertes, la plus urgente d'abord : documents, vidanges, paiements.
  type Alert = { key: string; title: string; sub: string; badge: string; late: boolean; href: string; rank: number };
  const alerts: Alert[] = [
    ...((docs.data as unknown as DocRow[]) ?? []).map((a) => {
      const { n } = docState(a.expires_on);
      return {
        key: `d${a.id}`, title: d.doc[`k_${a.kind}` as keyof typeof d.doc], sub: `${a.vehicles?.plate ?? a.drivers?.full_name ?? ""} · ${formatDate(a.expires_on, locale)}`,
        badge: n! < 0 ? t(d.dash.expiredSince, { n: -n! }) : n === 0 ? d.dash.expiresToday : t(d.dash.expiresIn, { n: n! }),
        late: n! < 0, href: `/${locale}/dashboard/documents?edit=${a.id}`, rank: n!,
      };
    }),
    ...(fleet.data ?? []).flatMap((v) => {
      const o = oilState(v);
      if (o.state !== "due" && o.state !== "soon") return [];
      return [{
        key: `o${v.id}`, title: d.vehicle.oil, sub: v.plate,
        badge: o.left! <= 0 ? t(d.dash.oilLate, { n: (-o.left!).toLocaleString("fr-FR") }) : t(d.dash.oilLeft, { n: o.left!.toLocaleString("fr-FR") }),
        late: o.left! <= 0, href: `/${locale}/dashboard/vehicules`, rank: Math.floor(o.left! / 100),
      }];
    }),
    // Ambulances bloquées : il manque un document obligatoire (ou il est expiré).
    ...((reqDocs.data ?? []) as { id: string; plate: string; docs_required: boolean; documents: { kind: string; expires_on: string | null }[] }[]).flatMap((v) => {
      const missing = REQUIRED_VEHICLE_DOCS.filter((k) => !v.documents.some((x) => x.kind === k && (!x.expires_on || x.expires_on >= today)));
      if (!missing.length) return [];
      return [{
        key: `m${v.id}`, title: v.docs_required ? v1.blocked : v1.missingDocs, sub: `${v.plate} · ${missing.map((k) => d.doc[`k_${k}`]).join(", ")}`,
        badge: v.docs_required ? v1.blockedShort : v1.missingShort, late: v.docs_required, href: `/${locale}/dashboard/documents?vehicle=${v.id}&new=1`, rank: v.docs_required ? -1000 : 0,
      }];
    }),
    ...(payments.data ?? []).map((p) => {
      const n = daysUntil(p.due_on) ?? 0;
      return {
        key: `p${p.id}`, title: p.label, sub: [p.payee, p.amount != null ? formatMAD(p.amount, locale) : null, formatDate(p.due_on, locale)].filter(Boolean).join(" · "),
        badge: n < 0 ? t(d.dash.payLate, { n: -n }) : n === 0 ? d.dash.payToday : t(d.dash.payIn, { n }),
        late: n < 0, href: `/${locale}/dashboard/paiements`, rank: n,
      };
    }),
  ].sort((a, b) => a.rank - b.rank);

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

      {(openProblems.length > 0 || notifications.length > 0) && (
        <div className="grid gap-6 lg:grid-cols-2">
          {openProblems.length > 0 && (
            <section className="card border-2 border-red-200 p-6">
              <h2 className="font-bold text-red-700">⚠️ {v1.openProblems} · {openProblems.length}</h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {openProblems.map((p) => (
                  <li key={p.id} className="flex items-start justify-between gap-3 py-3 text-sm">
                    <div>
                      <div className="font-semibold">{v1[`pb_${p.kind}` as keyof typeof v1] as string} · {p.drivers?.full_name ?? "—"}{p.vehicles ? ` · ${p.vehicles.plate}` : ""}</div>
                      {p.note && <div className="text-slate-600" dir="auto">{p.note}</div>}
                      <div className="text-xs text-slate-400">{formatDate(p.created_at, locale)}{photoUrl(p.photo_path) && <> · <a href={photoUrl(p.photo_path)} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">{v1.seePhoto}</a></>}</div>
                    </div>
                    <form action={resolveProblem}><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={p.id} /><SubmitButton className="btn-outline btn-sm">{v1.resolved}</SubmitButton></form>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {notifications.length > 0 && (
            <section className="card p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold">🔔 {v1.notifications}{unread ? ` · ${unread}` : ""}</h2>
                {unread > 0 && access.admin && <form action={markNotificationsRead}><input type="hidden" name="locale" value={locale} /><SubmitButton className="btn-ghost btn-sm">{v1.markRead}</SubmitButton></form>}
              </div>
              <ul className="mt-3 divide-y divide-slate-100">
                {notifications.map((n) => (
                  <li key={n.id} className={`py-2 text-sm ${n.read_at ? "text-slate-500" : ""}`}>
                    <Link href={n.link ? `/${locale}${n.link}` : "#"} className={`block ${n.read_at ? "" : "font-semibold"}`}>{n.title}</Link>
                    {n.body && <div className="text-xs text-slate-500" dir="auto">{n.body}</div>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6 lg:col-span-2">
          <h2 className="flex items-center gap-2 font-bold"><AlertIcon className="h-5 w-5 text-amber-500" />{d.dash.alertsTitle}</h2>
          {alerts.length === 0 ? (
            <p className="mt-4 flex items-center gap-2 text-sm text-emerald-700"><CheckIcon className="h-4 w-4" />{d.dash.noAlerts}</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {alerts.map((a) => (
                <li key={a.key} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <div className="font-medium">{a.title}</div>
                    <div className="text-slate-500" dir="auto">{a.sub}</div>
                  </div>
                  <Link href={a.href} className={`badge shrink-0 ${a.late ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}>{a.badge}</Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card space-y-3 p-6 text-sm">
          <h2 className="font-bold">{d.dash.listing}</h2>
          <span className={`badge ${visible ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{visible ? d.dash.visible : d.dash.hidden}</span>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.subscriptionUntil}</span><span className="font-medium">{formatDate(company.subscription_until, locale)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.featuredUntil}</span><span className="font-medium">{formatDate(company.featured_until, locale)}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">{d.dash.plan}</span><span className="font-medium">{d.admin.plans[plan.id]} · {plan.paid ? formatMAD(plan.price, locale) : v1.free}</span></div>
          {!plan.paid && <p className="text-xs text-slate-500">{v1.freePlanHelp}</p>}
          {visible && <Link href={`/${locale}/societe/${company.slug}`} className="btn-outline btn-sm w-full">{d.company.viewProfile}</Link>}
        </section>
      </div>
    </div>
  );
}
