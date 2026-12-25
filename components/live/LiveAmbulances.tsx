"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { StarIcon } from "../icons";
import LiveMap, { type LatLng } from "./LiveMap";
import { savedRide } from "./store";

type Live = {
  vehicle_id: string; company_id: string; company_name: string; company_slug: string; category: string;
  lat: number; lng: number; distance_km: number; rating: number | null; review_count: number;
};
const ERRORS = ["taken", "already_active", "too_many", "too_far", "phone"] as const;
type ErrorKey = (typeof ERRORS)[number] | "failed";

export default function LiveAmbulances({ d, locale, me, demo }: { d: Dict; locale: Locale; me: LatLng; demo: boolean }) {
  const [list, setList] = useState<Live[]>([]);
  const [picked, setPicked] = useState<Live | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const supabase = useMemo(() => createClient(), []);

  const load = useCallback(async () => {
    const { data, error: e } = await supabase.rpc("live_ambulances", { p_lat: me.lat, p_lng: me.lng, p_demo: demo });
    if (!e) setList((data ?? []) as Live[]);
    return (data as Live[] | null)?.length ?? 0;
  }, [supabase, me, demo]);

  // Toutes les 6 s quand des ambulances sont en ligne, 20 s sinon ; rien quand l'onglet est caché.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let dead = false;
    const tick = async () => {
      const n = document.hidden ? 0 : await load().catch(() => 0);
      if (!dead) timer = setTimeout(tick, n ? 6000 : 20000);
    };
    tick();
    const wake = () => { if (!document.hidden) { clearTimeout(timer); tick(); } };
    document.addEventListener("visibilitychange", wake);
    return () => { dead = true; clearTimeout(timer); document.removeEventListener("visibilitychange", wake); };
  }, [load]);

  const markers = useMemo(() => list.map((a) => ({ id: a.vehicle_id, lat: a.lat, lng: a.lng, label: a.company_name })), [list]);
  const pick = (id: string) => { setError(null); setPicked(list.find((a) => a.vehicle_id === id) ?? null); };
  if (!list.length && !picked && !error) return null;

  return (
    <div className="mt-5 rounded-2xl border-2 border-emerald-500 p-4">
      <h3 className="flex items-center gap-2 text-lg font-bold"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500 motion-reduce:animate-none" />{d.live.title}</h3>
      <p className="text-sm text-slate-600">{d.live.subtitle}</p>
      {error && !picked && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">{d.live[`e_${error}`]}</p>}
      {list.length > 0 && <LiveMap me={me} meLabel={d.live.you} ambulances={markers} onPick={pick} className="mt-3 h-72" />}
      <ul className="mt-3 divide-y divide-slate-100">
        {list.slice(0, 8).map((a) => (
          <li key={a.vehicle_id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <div className="truncate font-semibold">{a.company_name}</div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                <span>{Number(a.distance_km).toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR")} {d.company.km}</span>
                <span>{d.vehicle[`cat_${a.category}` as keyof Dict["vehicle"]] ?? a.category}</span>
                {a.review_count > 0 && <span className="flex items-center gap-1 text-amber-800"><StarIcon className="h-3.5 w-3.5" />{a.rating} ({a.review_count})</span>}
              </div>
            </div>
            <button type="button" onClick={() => pick(a.vehicle_id)} className="btn-green">{d.live.request}</button>
          </li>
        ))}
      </ul>
      {picked && (
        <RequestForm d={d} locale={locale} me={me} ambulance={picked}
          onClose={() => setPicked(null)}
          onError={(e) => { setError(e); if (e === "taken" || e === "too_far") { setPicked(null); load(); } }}
          error={error} />
      )}
    </div>
  );
}

function RequestForm({ d, locale, me, ambulance, onClose, onError, error }: {
  d: Dict; locale: Locale; me: LatLng; ambulance: Live; onClose: () => void; onError: (e: ErrorKey | null) => void; error: ErrorKey | null;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const moved = useRef(false);
  const [pos, setPos] = useState(me);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
    // La recherche accepte une position approximative ; ici il faut le point exact.
    navigator.geolocation?.getCurrentPosition(
      (p) => { if (!moved.current) setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); },
      () => {}, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    onError(null);
    try {
      const r = await fetch("/api/rides", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ vehicle: ambulance.vehicle_id, ...pos, phone: f.get("phone"), name: f.get("name"), dropoff: f.get("dropoff") }),
      });
      const j = await r.json();
      if (r.ok && j.token) {
        savedRide.set(j.token);
        return router.push(`/${locale}/suivi/${j.token}`);
      }
      onError(ERRORS.includes(j.error) ? j.error : "failed");
    } catch {
      onError("failed");
    }
    setBusy(false);
  };

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="ride-title" className="m-auto w-[calc(100%-1.5rem)] max-w-lg rounded-2xl p-0 backdrop:bg-black/60">
      <form onSubmit={submit} className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 id="ride-title" className="text-lg font-bold">{d.live.formTitle}</h3>
            <p className="text-sm text-slate-600">{ambulance.company_name}</p>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className="btn-ghost btn-sm">{d.live.close}</button>
        </div>
        <LiveMap me={pos} meLabel={d.live.you} onMoveMe={(p) => { moved.current = true; setPos(p); }} className="h-52" />
        <p className="text-xs text-slate-600">{d.live.movePin}</p>
        <div>
          <label className="label" htmlFor="ride-phone">{d.live.phone} <span className="text-brand-600">*</span></label>
          <input id="ride-phone" name="phone" type="tel" required autoComplete="tel" dir="ltr" placeholder="06 12 34 56 78" className="input !text-base" />
        </div>
        <div>
          <label className="label" htmlFor="ride-name">{d.live.name}</label>
          <input id="ride-name" name="name" maxLength={80} autoComplete="name" className="input !text-base" />
        </div>
        <div>
          <label className="label" htmlFor="ride-dropoff">{d.live.dropoff}</label>
          <input id="ride-dropoff" name="dropoff" maxLength={200} placeholder={d.live.dropoffHint} className="input !text-base" />
        </div>
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{d.live[`e_${error}`]}</p>}
        <p className="text-xs text-slate-600">{d.live.share}</p>
        <button disabled={busy} className="btn-green w-full py-3.5 text-base">{busy ? d.live.sending : d.live.send}</button>
        <a href="tel:15" className="block text-center text-sm font-semibold text-brand-700 underline">{d.live.emergency}</a>
      </form>
    </dialog>
  );
}
