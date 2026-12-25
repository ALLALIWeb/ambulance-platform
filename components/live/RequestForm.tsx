"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import LiveMap, { type LatLng } from "./LiveMap";
import { savedRide } from "./store";
import { ERRORS, type ErrorKey, type Live } from "./useLive";

export default function RequestForm({ d, locale, me, exact, ambulance, onClose, onError, error }: {
  d: Dict; locale: Locale; me: LatLng; exact: boolean; ambulance: Live; onClose: () => void; onError: (e: ErrorKey | null) => void; error: ErrorKey | null;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const moved = useRef(false);
  const [pos, setPos] = useState(me);
  // Depuis une page ville, « me » n'est que le centre de la ville : on refuse d'y envoyer une ambulance.
  const [placed, setPlaced] = useState(exact);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
    // La recherche accepte une position approximative ; ici il faut le point exact.
    navigator.geolocation?.getCurrentPosition(
      (p) => { if (!moved.current) { setPos({ lat: p.coords.latitude, lng: p.coords.longitude }); setPlaced(true); } },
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
        <LiveMap me={pos} meLabel={d.live.you} onMoveMe={(p) => { moved.current = true; setPos(p); setPlaced(true); }} className="h-52" />
        <p role="status" className={placed ? "text-xs text-slate-600" : "rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-900"}>{placed ? d.live.movePin : d.live.needPin}</p>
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
        <button disabled={busy || !placed} className="btn-green w-full py-3.5 text-base">{busy ? d.live.sending : d.live.send}</button>
        <a href="tel:15" className="block text-center text-sm font-semibold text-brand-700 underline">{d.live.emergency}</a>
      </form>
    </dialog>
  );
}
