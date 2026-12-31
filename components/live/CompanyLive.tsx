"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/constants";
import { t, type Dict } from "@/lib/i18n";
import { formatDateTime } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { StarIcon } from "../icons";
import LiveMap from "./LiveMap";
import { DEMO_SIM, demoPosition, isDemoDriver, type DemoTrip } from "@/lib/demo-sim";

type Pos = { vehicle_id: string; lat: number; lng: number; updated_at: string; vehicles: { plate: string } | null; drivers: { full_name: string } | null };
type Req = { id: string; status: string; created_at: string; expires_at: string; customer_name: string | null; customer_phone: string; dropoff: string | null; vehicles: { plate: string } | null };
type Rev = { request_id: string; rating: number; comment: string | null; created_at: string };
type DemoDrv = { id: string; full_name: string; plate: string; trip: DemoTrip | null };
const TONE: Record<string, string> = { pending: "bg-amber-100 text-amber-900", accepted: "bg-blue-100 text-blue-800", onboard: "bg-blue-100 text-blue-800", completed: "bg-emerald-100 text-emerald-800" };

/** Vue de la société : ses ambulances en ligne, ses demandes et ses avis (lecture limitée par la RLS). */
export default function CompanyLive({ d, locale, companyId }: { d: Dict; locale: Locale; companyId: string }) {
  const a = d.live;
  const supabase = useMemo(() => createClient(), []);
  const [pos, setPos] = useState<Pos[]>([]);
  const [reqs, setReqs] = useState<Req[]>([]);
  const [revs, setRevs] = useState<Rev[]>([]);
  const [failed, setFailed] = useState(false);
  // Démonstration : chauffeurs « (démo) » animés dans le navigateur (voir lib/demo-sim.ts).
  const [demo, setDemo] = useState<DemoDrv[]>([]);
  const [tick, setTick] = useState(0);

  const loadDemo = useCallback(async () => {
    if (!DEMO_SIM) return;
    const [dr, ve, tr] = await Promise.all([
      supabase.from("drivers").select("id, full_name, default_vehicle_id, active").eq("company_id", companyId),
      supabase.from("vehicles").select("id, plate").eq("company_id", companyId),
      supabase.from("trips").select("driver_id, vehicle_id, pickup, dropoff, started_at").eq("company_id", companyId).eq("status", "in_progress"),
    ]);
    const plates = new Map((ve.data ?? []).map((v) => [v.id as string, v.plate as string]));
    const rows = (dr.data ?? []).filter((x) => x.active && isDemoDriver(x.full_name)).sort((a, b) => String(a.full_name).localeCompare(String(b.full_name)));
    setDemo(rows.map((x) => {
      const t = (tr.data ?? []).find((y) => y.driver_id === x.id);
      return { id: x.id as string, full_name: x.full_name as string, plate: plates.get((t?.vehicle_id ?? x.default_vehicle_id) as string) ?? "", trip: t ? { pickup: t.pickup, dropoff: t.dropoff, started_at: t.started_at } : null };
    }));
  }, [supabase, companyId]);

  useEffect(() => {
    if (!DEMO_SIM) return;
    loadDemo();
    const slow = setInterval(() => { if (!document.hidden) loadDemo(); }, 8000);
    const fast = setInterval(() => setTick((n) => n + 1), 1000);
    return () => { clearInterval(slow); clearInterval(fast); };
  }, [loadDemo]);

  const load = useCallback(async () => {
    const [p, r, v] = await Promise.all([
      supabase.from("vehicle_live").select("vehicle_id, lat, lng, updated_at, vehicles(plate), drivers(full_name)").eq("company_id", companyId).gt("updated_at", new Date(Date.now() - 10 * 60_000).toISOString()),
      supabase.from("ride_requests").select("id, status, created_at, expires_at, customer_name, customer_phone, dropoff, vehicles(plate)").eq("company_id", companyId).order("created_at", { ascending: false }).limit(20),
      supabase.from("reviews").select("request_id, rating, comment, created_at").eq("company_id", companyId).order("created_at", { ascending: false }).limit(20),
    ]);
    setFailed(!!(p.error || r.error || v.error));
    if (p.data) setPos(p.data as unknown as Pos[]);
    if (r.data) setReqs(r.data as unknown as Req[]);
    if (v.data) setRevs(v.data as Rev[]);
  }, [supabase, companyId]);

  useEffect(() => {
    load();
    const timer = setInterval(() => { if (!document.hidden) load(); }, 8000);
    return () => clearInterval(timer);
  }, [load]);

  const demoPos = useMemo<Pos[]>(() => {
    void tick;
    const now = new Date().toISOString();
    return demo.map((x, i) => {
      const p = demoPosition(i, x.trip, Date.now(), locale === "ar" ? "ar" : "fr");
      const name = x.full_name + (p.route ? ` · ${p.route}` : "");
      return { vehicle_id: `demo-${x.id}`, lat: p.lat, lng: p.lng, updated_at: now, vehicles: { plate: x.plate }, drivers: { full_name: name } };
    });
  }, [demo, tick, locale]);
  const all = useMemo(() => [...pos, ...demoPos], [pos, demoPos]);
  const markers = useMemo(() => all.map((p) => ({ id: p.vehicle_id, lat: p.lat, lng: p.lng, label: `${p.vehicles?.plate ?? ""} · ${p.drivers?.full_name ?? ""}` })), [all]);
  const shown = (r: Req) => (r.status === "pending" && new Date(r.expires_at) <= new Date() ? "expired" : r.status);

  return (
    <div className="space-y-6">
      {failed && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{a.offline}</p>}
      <section className="card p-4">
        {all.length === 0 ? <p className="p-6 text-center text-sm text-slate-600">{a.cNone}</p> : (
          <>
            <LiveMap ambulances={markers} className="h-96" />
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {all.map((p) => (
                <li key={p.vehicle_id} className="flex justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
                  <span><b dir="ltr">{p.vehicles?.plate}</b> · {p.drivers?.full_name}</span>
                  <span className="text-slate-600">{t(a.lastSeen, { time: new Date(p.updated_at).toLocaleTimeString(locale === "ar" ? "ar-MA" : "fr-FR", { hour: "2-digit", minute: "2-digit" }) })}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="font-bold">{a.cRequests}</h2>
          {reqs.length === 0 ? <p className="mt-3 text-sm text-slate-600">{a.cNoRequests}</p> : (
            <ul className="mt-2 divide-y divide-slate-100 text-sm">
              {reqs.map((r) => (
                <li key={r.id} className="flex items-start justify-between gap-3 py-3">
                  <div>
                    <div className="font-medium">{r.customer_name ?? "—"} {r.customer_phone && <a href={`tel:${r.customer_phone}`} dir="ltr" className="text-brand-700 underline">{r.customer_phone}</a>}</div>
                    <div className="text-slate-600">{formatDateTime(r.created_at, locale)} · <span dir="ltr">{r.vehicles?.plate ?? "—"}</span>{r.dropoff ? ` · ${r.dropoff}` : ""}</div>
                  </div>
                  <span className={`badge shrink-0 ${TONE[shown(r)] ?? "bg-slate-100 text-slate-700"}`}>{a[`st_${shown(r)}` as "st_pending"]}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card p-5">
          <h2 className="font-bold">{a.cReviews}</h2>
          {revs.length === 0 ? <p className="mt-3 text-sm text-slate-600">{a.cNoReviews}</p> : (
            <ul className="mt-2 divide-y divide-slate-100 text-sm">
              {revs.map((r) => (
                <li key={r.request_id} className="py-3">
                  <div className="flex items-center gap-1 font-semibold text-amber-800"><StarIcon className="h-4 w-4" />{t(a.stars, { n: r.rating })}</div>
                  {r.comment && <p className="mt-1 whitespace-pre-line break-words text-slate-700">{r.comment}</p>}
                  <div className="mt-1 text-xs text-slate-500">{formatDateTime(r.created_at, locale)}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
