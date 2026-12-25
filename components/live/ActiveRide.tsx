"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/client";
import { savedRide, type RideStatus } from "./store";

/** Rappel sur l'accueil : le client qui a quitté la page de suivi retrouve sa demande. */
export default function ActiveRide({ d, locale }: { d: Dict; locale: string }) {
  const [ride, setRide] = useState<{ token: string; done: boolean } | null>(null);
  useEffect(() => {
    const token = savedRide.get();
    if (!token) return;
    createClient().rpc("ride_status", { p_token: token }).maybeSingle().then(({ data, error }) => {
      const r = data as RideStatus | null;
      if (r && ["pending", "accepted", "onboard"].includes(r.status)) setRide({ token, done: false });
      else if (r?.status === "completed" && !r.reviewed) setRide({ token, done: true });
      else if (!error) savedRide.clear();
    });
  }, []);
  if (!ride) return null;
  return (
    <div role="status" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
      <strong>{ride.done ? d.live.rateTitle : d.live.current}</strong>
      <Link href={`/${locale}/suivi/${ride.token}`} className="btn-green">{ride.done ? d.live.rateSend : d.live.follow}</Link>
    </div>
  );
}
