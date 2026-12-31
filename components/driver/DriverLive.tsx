"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { t, type Dict } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { PhoneIcon, RouteIcon } from "../icons";
import type { LatLng } from "../live/LiveMap";
import { TENANT_MODE } from "@/lib/tenant";
import { DEMO_SIM } from "@/lib/demo-sim";

// Point de départ de la position simulée (essai sans GPS) : Tanger pour l'application privée, Rabat sinon.
const SIM_START = TENANT_MODE ? { lat: 35.7673, lng: -5.8039 } : { lat: 34.0209, lng: -6.8416 };

type Ride = { id: string; status: "pending" | "accepted" | "onboard"; customer_name: string | null; customer_phone: string; pickup_lat: number; pickup_lng: number; dropoff: string | null; expires_at: string };
const KEY = "chauffeur-en-ligne";
const PING_MS = 5000;

function ring() {
  navigator.vibrate?.([400, 200, 400, 200, 400]);
  try {
    const ctx = new AudioContext();
    [0, 0.35, 0.7].forEach((at) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; g.gain.value = 0.3;
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + 0.2);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch {}
}

/** Mise en ligne du chauffeur : envoi de la position et réception des demandes. */
export default function DriverLive({ d, vehicles, demoDriver, hasRide }: {
  d: Dict; vehicles: { id: string; plate: string; status: string }[]; demoDriver: string | null; hasRide: boolean;
}) {
  const a = d.live;
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [vehicle, setVehicle] = useState(vehicles.find((v) => v.status === "available")?.id ?? vehicles[0]?.id ?? "");
  const [online, setOnline] = useState(false);
  const [ride, setRide] = useState<Ride | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [gpsBad, setGpsBad] = useState(false);
  const [simulate, setSimulate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const pos = useRef<(LatLng & { at: number }) | null>(null);
  const rideRef = useRef<Ride | null>(null);
  const rang = useRef("");
  const angle = useRef(0);

  // Après un rechargement, le chauffeur reste en ligne.
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (saved && vehicles.some((v) => v.id === saved)) setVehicle(saved);
    if (hasRide || (saved && vehicles.some((v) => v.id === saved))) setOnline(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // GPS + écran allumé tant qu'on est en ligne
  useEffect(() => {
    if (!online) return;
    const watch = navigator.geolocation?.watchPosition(
      (p) => { setGpsBad(false); if (!simulate || !pos.current) pos.current = { lat: p.coords.latitude, lng: p.coords.longitude, at: Date.now() }; },
      () => setGpsBad(true), { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
    if (watch === undefined) setGpsBad(true);
    let lock: { release: () => Promise<void> } | null = null;
    let dead = false;
    const keep = () => {
      if (document.hidden) return;
      (navigator as Navigator & { wakeLock?: { request: (k: "screen") => Promise<{ release: () => Promise<void> }> } }).wakeLock
        ?.request("screen").then((x) => { if (dead) x.release(); else lock = x; }).catch(() => {});
    };
    keep();
    document.addEventListener("visibilitychange", keep);
    return () => {
      dead = true;
      if (watch !== undefined) navigator.geolocation.clearWatch(watch);
      document.removeEventListener("visibilitychange", keep);
      lock?.release().catch(() => {});
    };
  }, [online, simulate]);

  const ping = useCallback(async () => {
    if (simulate && pos.current) {
      const r = rideRef.current, p = pos.current;
      if (r?.status === "accepted") pos.current = { lat: p.lat + (r.pickup_lat - p.lat) * 0.15, lng: p.lng + (r.pickup_lng - p.lng) * 0.15, at: Date.now() };
      else { angle.current += 0.35; pos.current = { lat: p.lat + Math.cos(angle.current) * 0.0012, lng: p.lng + Math.sin(angle.current) * 0.0012, at: Date.now() }; }
    }
    // Immobile, le GPS n'envoie rien de neuf : la dernière position reste valable 5 minutes.
    const p = pos.current && Date.now() - pos.current.at < 300_000 ? pos.current : null;
    const { data, error } = await supabase.rpc("driver_ping", { p_vehicle: vehicle, p_lat: p?.lat ?? null, p_lng: p?.lng ?? null, p_demo_driver: demoDriver }).maybeSingle();
    if (error) {
      const docs = error.message.includes("vehicle_docs_missing");
      setMsg(error.message === "vehicle_in_use" ? a.inUse : docs ? d.v1.err_docs : a.offline);
      if (error.message === "vehicle_in_use" || docs) setOnline(false);
      return;
    }
    setMsg(null);
    const next = (data as Ride | null) ?? null;
    if (rideRef.current && !next) router.refresh();
    if (next?.status === "pending" && rang.current !== next.id) { rang.current = next.id; ring(); }
    rideRef.current = next;
    setRide(next);
  }, [supabase, vehicle, demoDriver, simulate, a, router]);

  useEffect(() => {
    if (!online || !vehicle) return;
    let dead = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = async () => { await ping().catch(() => setMsg(a.offline)); if (!dead) timer = setTimeout(tick, PING_MS); };
    // Laisse au GPS le temps de donner une première position.
    timer = setTimeout(tick, 1200);
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => { dead = true; clearTimeout(timer); clearInterval(clock); };
  }, [online, vehicle, ping, a]);

  const toggle = async () => {
    if (!online) {
      try { localStorage.setItem(KEY, vehicle); } catch {}
      setMsg(null);
      return setOnline(true);
    }
    setBusy(true);
    const { data, error } = await supabase.rpc("driver_offline", { p_demo_driver: demoDriver });
    setBusy(false);
    if (error) return setMsg(a.offline);
    if (!data) return setMsg(a.dBusy);
    try { localStorage.removeItem(KEY); } catch {}
    rideRef.current = null;
    setRide(null);
    setOnline(false);
  };

  const act = async (action: string) => {
    if (!ride || (action === "release" && !confirm(a.releaseAsk))) return;
    setBusy(true);
    const { data, error } = await supabase.rpc("driver_ride_action", { p_ride: ride.id, p_action: action, p_demo_driver: demoDriver });
    await ping().catch(() => {});
    setBusy(false);
    if (error) setMsg(a.offline);
    else if (!data) setMsg(a.gone);
    router.refresh();
  };

  if (!vehicles.length) return null;
  const inRide = ride?.status === "accepted" || ride?.status === "onboard";
  const chosen = vehicles.find((v) => v.id === vehicle);
  const left = ride ? Math.max(0, Math.ceil((new Date(ride.expires_at).getTime() - now) / 1000)) : 0;
  const big = "btn w-full py-4 text-base text-white";

  return (
    <section className={`card space-y-4 p-4 ${online ? "ring-2 ring-emerald-500" : ""}`}>
      <div className="flex items-center gap-2">
        <span className={`h-3 w-3 shrink-0 rounded-full ${online ? "bg-emerald-500" : "bg-slate-300"}`} />
        <h2 className="font-bold">{a.dTitle}</h2>
      </div>
      <p role="status" className="text-sm text-slate-700">{!online ? a.dOff : inRide ? a.dBusy : a.dOn}</p>

      {ride && (
        <div className={`space-y-3 rounded-xl p-4 ${ride.status === "pending" ? "bg-amber-50 ring-2 ring-amber-400" : "bg-slate-50"}`}>
          <div className="flex items-center justify-between gap-2">
            <strong className="text-lg">{ride.status === "pending" ? a.newRequest : a[`st_${ride.status}`]}</strong>
            {ride.status === "pending" && <span className="text-2xl font-extrabold tabular-nums">{left}</span>}
          </div>
          <div className="text-sm">
            {ride.customer_name && <div className="font-semibold">{ride.customer_name}</div>}
            <div dir="ltr" className="text-start">{ride.customer_phone}</div>
            {ride.dropoff && <div>→ {ride.dropoff}</div>}
          </div>
          {/* Position du patient, affichée sur le site ; l'itinéraire GPS reste un bouton à part. */}
          <iframe
            title="map"
            loading="lazy"
            className="h-48 w-full rounded-lg"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${ride.pickup_lng - 0.008},${ride.pickup_lat - 0.005},${ride.pickup_lng + 0.008},${ride.pickup_lat + 0.005}&layer=mapnik&marker=${ride.pickup_lat},${ride.pickup_lng}`}
          />
          <div className="grid grid-cols-2 gap-2">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${ride.pickup_lat},${ride.pickup_lng}&travelmode=driving`} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><RouteIcon className="h-4 w-4" />{a.navigate}</a>
            <a href={`tel:${ride.customer_phone}`} className="btn-outline btn-sm"><PhoneIcon className="h-4 w-4" />{a.callCustomer}</a>
          </div>
          {ride.status === "pending" && (
            <div className="grid grid-cols-2 gap-2">
              <button type="button" disabled={busy} onClick={() => act("decline")} className="btn-outline py-4 text-base">{a.decline}</button>
              <button type="button" disabled={busy} onClick={() => act("accept")} className={`${big} bg-emerald-600`}>{a.accept}</button>
            </div>
          )}
          {ride.status === "accepted" && (
            <>
              <button type="button" disabled={busy} onClick={() => act("onboard")} className={`${big} bg-brand-600`}>{a.onboard}</button>
              <button type="button" disabled={busy} onClick={() => act("release")} className="btn-danger w-full">{a.release}</button>
            </>
          )}
          {ride.status === "onboard" && <button type="button" disabled={busy} onClick={() => act("complete")} className={`${big} bg-emerald-600`}>{a.complete}</button>}
        </div>
      )}

      {msg && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{msg}</p>}
      {online && gpsBad && !simulate && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{a.gps}</p>}
      {online && !inRide && chosen?.status !== "available" && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{a.notFree}</p>}

      {!online && (
        <div>
          <label className="label" htmlFor="live-vehicle">{a.vehicle}</label>
          <select id="live-vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)} className="input !text-base">
            {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plate} · {d.vehicle[`st_${v.status}` as keyof Dict["vehicle"]]}</option>)}
          </select>
        </div>
      )}
      {(demoDriver || DEMO_SIM) && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={simulate} onChange={(e) => { if (e.target.checked && !pos.current) pos.current = { ...SIM_START, at: Date.now() }; setSimulate(e.target.checked); }} />
          {a.simulate}
        </label>
      )}
      {!inRide && <button type="button" onClick={toggle} disabled={busy} className={`${big} ${online ? "bg-slate-700" : "bg-emerald-600"}`}>{online ? a.goOffline : a.goOnline}</button>}
      {online && <p className="text-xs text-slate-600">{a.keepOpen}</p>}
      <span className="sr-only" aria-live="assertive">{ride?.status === "pending" ? t(a.seconds, { n: 90 }) : ""}</span>
    </section>
  );
}
