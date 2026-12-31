import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { t } from "@/lib/i18n";
import { formatDate, formatMAD } from "@/lib/utils";
import { PAYMENT_ALERT_DAYS, planForFleet, REQUIRED_VEHICLE_DOCS } from "@/lib/constants";
import { TENANT_MODE } from "@/lib/tenant";
import { redirect } from "next/navigation";
import { markNotificationsRead, resolveProblem } from "./actions";
import { SubmitButton } from "@/components/ui/client";
import type { Notification, Problem, Vehicle } from "@/lib/types";
import { daysUntil } from "@/lib/utils";
import { oilState } from "@/lib/fleet";
import { docState } from "@/components/dash/DocStatus";
import { CheckIcon } from "@/components/icons";

/** Nombre d'alertes montrées d'office ; le reste derrière « Tout voir ». */
const SHOWN = 6;

/**
 * Accueil de la société : seulement ce qui sert chaque jour.
 * Trois chiffres du jour, puis une seule liste « À traiter » (problèmes des chauffeurs d'abord).
 * Les statistiques (appels, recettes, impayés…) sont regroupées dans la page Statistiques.
 */
export default async function Overview({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ all?: string }> }) {
  const { locale, d, supabase, company, profile, access } = await dashCtx(params);
  // Dispatcher seul : il commence par les courses.
  if (!access.admin && !access.account) redirect(`/${locale}/dashboard/courses`);
  const showAll = (await searchParams).all === "1";
  const v1 = d.v1;
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const endOfDay = new Date(`${today}T23:59:59.999Z`).toISOString();
  const in30 = new Date(now.getTime() + 30 * 86_400_000).toISOString().slice(0, 10);
  const payLimit = new Date(now.getTime() + PAYMENT_ALERT_DAYS * 86_400_000).toISOString().slice(0, 10);

  const [open, fleet, docs, payments, notifs, problems] = await Promise.all([
    // Courses en cours, et planifiées jusqu'à ce soir (une course en retard reste « à faire »).
    supabase.from("trips").select("status").eq("company_id", company.id).in("status", ["planned", "in_progress"]).lte("trip_date", endOfDay),
    supabase.from("vehicles").select("id, plate, status, docs_required, odometer_km, oil_every_km, oil_last_km, documents(kind, expires_on)").eq("company_id", company.id).order("plate"),
    supabase.from("documents").select("id, kind, expires_on, vehicles(plate), drivers(full_name)").eq("company_id", company.id).not("expires_on", "is", null).lte("expires_on", in30).order("expires_on"),
    supabase.from("payments").select("id, label, payee, amount, due_on").eq("company_id", company.id).is("paid_on", null).lte("due_on", payLimit).order("due_on"),
    access.admin
      ? supabase.from("notifications").select("*").eq("company_id", company.id).is("read_at", null).order("created_at", { ascending: false }).limit(5)
      : Promise.resolve({ data: [] }),
    supabase.from("driver_problems").select("*, drivers(full_name), vehicles(plate)").eq("company_id", company.id).is("resolved_at", null).order("created_at", { ascending: false }),
  ]);
  const notifications = (notifs.data ?? []) as Notification[];
  type ProblemRow = Problem & { drivers: { full_name: string } | null; vehicles: { plate: string } | null };
  const openProblems = (problems.data ?? []) as ProblemRow[];
  const photoPaths = openProblems.map((p) => p.photo_path).filter(Boolean) as string[];
  const signed = photoPaths.length ? (await supabase.storage.from("documents").createSignedUrls(photoPaths, 3600)).data ?? [] : [];
  const photoUrl = (p: string | null) => signed.find((x) => x.path === p)?.signedUrl ?? undefined;

  type VehicleRow = Pick<Vehicle, "id" | "plate" | "status" | "odometer_km" | "oil_every_km" | "oil_last_km"> & { docs_required: boolean; documents: { kind: string; expires_on: string | null }[] };
  const vehicles = (fleet.data ?? []) as unknown as VehicleRow[];
  const inProgress = (open.data ?? []).filter((x) => x.status === "in_progress").length;
  const toDo = (open.data ?? []).filter((x) => x.status === "planned").length;
  const available = vehicles.filter((v) => v.status === "available").length;
  const visible = company.status === "approved" && !!company.subscription_until && company.subscription_until >= today;
  const plan = planForFleet(vehicles.length);
  const base = `/${locale}/dashboard`;

  type DocRow = { id: string; kind: string; expires_on: string; vehicles: { plate: string } | null; drivers: { full_name: string } | null };
  // Une seule liste, la plus urgente d'abord : ambulances bloquées, documents, vidanges, paiements.
  type Alert = { key: string; title: string; sub: string; badge: string; late: boolean; href: string; rank: number };
  const alerts: Alert[] = [
    ...((docs.data as unknown as DocRow[]) ?? []).map((a) => {
      const { n } = docState(a.expires_on);
      return {
        key: `d${a.id}`, title: d.doc[`k_${a.kind}` as keyof typeof d.doc], sub: `${a.vehicles?.plate ?? a.drivers?.full_name ?? ""} · ${formatDate(a.expires_on, locale)}`,
        badge: n! < 0 ? t(d.dash.expiredSince, { n: -n! }) : n === 0 ? d.dash.expiresToday : t(d.dash.expiresIn, { n: n! }),
        late: n! < 0, href: `${base}/documents?edit=${a.id}`, rank: n!,
      };
    }),
    ...vehicles.flatMap((v) => {
      const o = oilState(v);
      if (o.state !== "due" && o.state !== "soon") return [];
      return [{
        key: `o${v.id}`, title: d.vehicle.oil, sub: v.plate,
        badge: o.left! <= 0 ? t(d.dash.oilLate, { n: (-o.left!).toLocaleString("fr-FR") }) : t(d.dash.oilLeft, { n: o.left!.toLocaleString("fr-FR") }),
        late: o.left! <= 0, href: `${base}/vehicules`, rank: Math.floor(o.left! / 100),
      }];
    }),
    // Ambulances bloquées : il manque un document obligatoire (ou il est expiré).
    ...vehicles.flatMap((v) => {
      const missing = REQUIRED_VEHICLE_DOCS.filter((k) => !v.documents.some((x) => x.kind === k && (!x.expires_on || x.expires_on >= today)));
      if (!missing.length) return [];
      return [{
        key: `m${v.id}`, title: v.docs_required ? v1.blocked : v1.missingDocs, sub: `${v.plate} · ${missing.map((k) => d.doc[`k_${k}`]).join(", ")}`,
        badge: v.docs_required ? v1.blockedShort : v1.missingShort, late: v.docs_required, href: `${base}/documents?vehicle=${v.id}&new=1`, rank: v.docs_required ? -1000 : 0,
      }];
    }),
    ...(payments.data ?? []).map((p) => {
      const n = daysUntil(p.due_on) ?? 0;
      return {
        key: `p${p.id}`, title: p.label, sub: [p.payee, p.amount != null ? formatMAD(p.amount, locale) : null, formatDate(p.due_on, locale)].filter(Boolean).join(" · "),
        badge: n < 0 ? t(d.dash.payLate, { n: -n }) : n === 0 ? d.dash.payToday : t(d.dash.payIn, { n }),
        late: n < 0, href: `${base}/paiements`, rank: n,
      };
    }),
  ].sort((a, b) => a.rank - b.rank);
  const shown = showAll ? alerts : alerts.slice(0, SHOWN);
  const toHandle = openProblems.length + alerts.length;

  const tiles = [
    { label: v1.inProgressNow, value: String(inProgress), href: `${base}/courses`, cls: inProgress ? "text-blue-700" : "", dot: "bg-blue-500", tint: "from-blue-50" },
    { label: v1.toDoToday, value: String(toDo), href: `${base}/courses`, cls: "", dot: "bg-amber-500", tint: "from-amber-50" },
    { label: v1.freeAmbulances, value: `${available} / ${vehicles.length}`, href: `${base}/vehicules`, cls: available ? "text-emerald-700" : "text-red-700", dot: available ? "bg-emerald-500" : "bg-red-500", tint: available ? "from-emerald-50" : "from-red-50" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{d.dash.welcome}{profile?.full_name ? `, ${profile.full_name}` : ""}</h1>
        <p className="text-sm text-slate-500">{v1.today} · {formatDate(today, locale)}</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {tiles.map((s) => (
          <Link key={s.label} href={s.href} className={`card bg-gradient-to-b ${s.tint} to-white p-4 transition hover:-translate-y-0.5 hover:shadow-lift sm:p-5`}>
            <div className="flex items-center gap-1.5 text-xs font-semibold leading-tight text-slate-500 sm:text-sm"><span className={`h-2 w-2 shrink-0 rounded-full ${s.dot}`} />{s.label}</div>
            <div className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${s.cls}`} dir="ltr">{s.value}</div>
          </Link>
        ))}
      </div>

      <section className="card p-5 sm:p-6">
        <h2 className="text-lg font-extrabold">{v1.toHandle}{toHandle ? ` · ${toHandle}` : ""}</h2>
        {toHandle === 0 ? (
          <p className="mt-3 flex items-center gap-2 text-emerald-700"><CheckIcon className="h-5 w-5" />{v1.nothingToHandle}</p>
        ) : (
          <ul className="mt-2 divide-y divide-slate-100">
            {openProblems.map((p) => (
              <li key={p.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="font-semibold text-red-700">⚠️ {v1[`pb_${p.kind}` as keyof typeof v1] as string} · {p.drivers?.full_name ?? "—"}{p.vehicles ? ` · ${p.vehicles.plate}` : ""}</div>
                  {p.note && <div className="text-sm text-slate-600" dir="auto">{p.note}</div>}
                  <div className="text-xs text-slate-400">{formatDate(p.created_at, locale)}{photoUrl(p.photo_path) && <> · <a href={photoUrl(p.photo_path)} target="_blank" rel="noopener noreferrer" className="text-brand-700 underline">{v1.seePhoto}</a></>}</div>
                </div>
                <form action={resolveProblem}><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={p.id} /><SubmitButton className="btn-outline btn-sm">{v1.resolved}</SubmitButton></form>
              </li>
            ))}
            {shown.map((a) => (
              <li key={a.key}>
                <Link href={a.href} className="-mx-2 flex items-center justify-between gap-3 rounded-2xl px-2 py-3 text-sm transition hover:bg-slate-50">
                  <div className="min-w-0">
                    <div className="font-medium">{a.title}</div>
                    <div className="truncate text-slate-500" dir="auto">{a.sub}</div>
                  </div>
                  <span className={`badge shrink-0 ${a.late ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800"}`}>{a.badge}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {!showAll && alerts.length > SHOWN && <Link href={`${base}?all=1`} className="btn-ghost btn-sm mt-2">{v1.seeAll} ({alerts.length})</Link>}
      </section>

      {notifications.length > 0 && (
        <section className="card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-bold">🔔 {v1.notifications} · {notifications.length}</h2>
            <form action={markNotificationsRead}><input type="hidden" name="locale" value={locale} /><SubmitButton className="btn-ghost btn-sm">{v1.markRead}</SubmitButton></form>
          </div>
          <ul className="mt-2 divide-y divide-slate-100">
            {notifications.map((n) => (
              <li key={n.id} className="py-2 text-sm">
                <Link href={n.link ? `/${locale}${n.link}` : "#"} className="block font-semibold">{n.title}</Link>
                {n.body && <div className="text-xs text-slate-500" dir="auto">{n.body}</div>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
        {!TENANT_MODE && <span className={`badge ${visible ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{visible ? d.dash.visible : d.dash.hidden}</span>}
        {!TENANT_MODE && <span>{d.dash.plan} : <b>{d.admin.plans[plan.id]}</b> · {plan.paid ? formatMAD(plan.price, locale) : v1.free}</span>}
        {!TENANT_MODE && company.subscription_until && <span>{d.dash.subscriptionUntil} : {formatDate(company.subscription_until, locale)}</span>}
        {access.account && <Link href={`${base}/statistiques`} className="font-semibold text-brand-700">{v1.stats} →</Link>}
        {!TENANT_MODE && visible && <Link href={`/${locale}/societe/${company.slug}`} className="font-semibold text-brand-700">{d.company.viewProfile} →</Link>}
      </div>
    </div>
  );
}
