"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/constants";
import { t, type Dict } from "@/lib/i18n";
import { distanceKm } from "@/lib/geo";
import { createClient } from "@/lib/supabase/client";
import { PhoneIcon, StarIcon } from "../icons";
import LiveMap from "./LiveMap";
import { savedRide, type RideStatus } from "./store";

const ACTIVE = ["pending", "accepted", "onboard"];

export default function RideTracker({ token, d, locale }: { token: string; d: Dict; locale: Locale }) {
  const a = d.live;
  const supabase = useMemo(() => createClient(), []);
  const [ride, setRide] = useState<RideStatus | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "offline" | "missing">("loading");
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("ride_status", { p_token: token }).maybeSingle();
    // 22P02 : l'adresse ne contient pas un jeton valide
    if (error) { setState(error.code === "22P02" ? "missing" : "offline"); return error.code !== "22P02"; }
    setState(data ? "ok" : "missing");
    if (data) setRide(data as RideStatus);
    return !!data && ACTIVE.includes((data as RideStatus).status);
  }, [supabase, token]);

  useEffect(() => {
    let dead = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = async () => {
      const again = await load().catch(() => true);
      if (!dead && again) timer = setTimeout(tick, 4000);
    };
    tick();
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => { dead = true; clearTimeout(timer); clearInterval(clock); };
  }, [load]);

  const pickup = useMemo(() => (ride ? { lat: ride.pickup_lat, lng: ride.pickup_lng } : null), [ride?.pickup_lat, ride?.pickup_lng]); // eslint-disable-line react-hooks/exhaustive-deps
  const amb = useMemo(() => (ride?.lat != null && ride.lng != null ? [{ id: "amb", lat: ride.lat, lng: ride.lng, label: a.ambulance }] : []), [ride?.lat, ride?.lng, a.ambulance]);

  if (state === "missing") return <Ended title={a.s_notfound} d={d} locale={locale} />;
  if (!ride) return <p role="status" className="card p-8 text-center text-slate-600">{state === "offline" ? a.offline : "…"}</p>;

  const active = ACTIVE.includes(ride.status);
  const left = Math.max(0, Math.ceil((new Date(ride.expires_at).getTime() - now) / 1000));
  const stale = ride.status === "accepted" && (!ride.position_at || now - new Date(ride.position_at).getTime() > 60_000);
  const km = ride.status === "accepted" && amb[0] ? distanceKm(ride.pickup_lat, ride.pickup_lng, amb[0].lat, amb[0].lng) : null;
  const call = ride.is_demo ? null : (
    <a href={`tel:${ride.company_phone.replace(/\s/g, "")}`} className="btn-primary w-full py-3.5 text-base"><PhoneIcon className="h-4 w-4" />{a.callCompany}</a>
  );
  const cancel = async () => {
    if (!confirm(a.cancelAsk)) return;
    await supabase.rpc("cancel_ride", { p_token: token });
    await load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{a.trackTitle}</h1>
      {state === "offline" && <p role="alert" className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{a.offline}</p>}
      <section className="card space-y-4 p-5">
        <div role="status" aria-live="polite">
          <p className="text-lg font-bold">{a[`s_${ride.status}`]}</p>
          <p className="text-slate-600">{ride.company_name}</p>
        </div>
        {ride.status === "pending" && left > 0 && <p className="font-semibold text-amber-800">{t(a.seconds, { n: left })}</p>}
        {active && <LiveMap me={pickup} meLabel={a.you} ambulances={amb} className="h-80" />}
        {km !== null && <p className="font-semibold">{t(a.distance, { km: km.toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR", { maximumFractionDigits: 1 }) })}</p>}
        {stale && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">{a.stale}</p>}
        {ride.driver_name && (
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-slate-500">{a.driver}</dt><dd className="font-semibold">{ride.driver_name}</dd></div>
            <div><dt className="text-slate-500">{a.plate}</dt><dd className="font-semibold" dir="ltr">{ride.plate ?? "—"}</dd></div>
          </dl>
        )}
        {ride.status !== "completed" && call}
        {(ride.status === "pending" || ride.status === "accepted") && <button type="button" onClick={cancel} className="btn-danger w-full">{a.cancel}</button>}
        {!active && ride.status !== "completed" && <Link href={`/${locale}`} onClick={() => savedRide.clear()} className="btn-green w-full py-3.5 text-base">{a.another}</Link>}
      </section>
      {ride.status === "completed" && <Review d={d} done={ride.reviewed} send={async (rating, comment) => {
        const { data, error } = await supabase.rpc("submit_review", { p_token: token, p_rating: rating, p_comment: comment });
        if (error || !data) return false;
        savedRide.clear();
        return true;
      }} />}
      {ride.status !== "completed" && <a href="tel:15" className="block rounded-xl bg-red-50 p-4 text-center font-bold text-red-800">{a.emergency}</a>}
    </div>
  );
}

function Ended({ title, d, locale }: { title: string; d: Dict; locale: Locale }) {
  return (
    <div className="card space-y-4 p-8 text-center">
      <p className="text-lg font-bold">{title}</p>
      <Link href={`/${locale}`} className="btn-green">{d.live.another}</Link>
    </div>
  );
}

function Review({ d, done, send }: { d: Dict; done: boolean; send: (rating: number, comment: string) => Promise<boolean> }) {
  const a = d.live;
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">(done ? "done" : "idle");
  if (state === "done") return <p role="status" className="card p-6 text-center text-lg font-bold text-emerald-800">{a.rateThanks}</p>;
  return (
    <form className="card space-y-4 p-5" onSubmit={async (e) => { e.preventDefault(); setState("busy"); setState((await send(rating, comment).catch(() => false)) ? "done" : "error"); }}>
      <fieldset>
        <legend className="text-lg font-bold">{a.rateTitle}</legend>
        <div className="mt-3 flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer rounded-lg p-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-slate-900">
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
              <span className="sr-only">{t(a.stars, { n })}</span>
              <StarIcon className={`h-10 w-10 ${n <= rating ? "text-amber-500" : "text-slate-300"}`} />
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="review" className="label">{a.rateComment}</label>
        <textarea id="review" rows={3} maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} className="input !text-base" />
      </div>
      {state === "error" && <p role="alert" className="text-sm text-red-700">{d.demo.error}</p>}
      <button disabled={!rating || state === "busy"} className="btn-green w-full py-3.5 text-base">{a.rateSend}</button>
    </form>
  );
}
