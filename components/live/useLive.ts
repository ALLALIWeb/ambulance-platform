"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { LatLng } from "./LiveMap";

export type Live = {
  vehicle_id: string; company_id: string; company_name: string; company_slug: string; category: string;
  lat: number; lng: number; distance_km: number; rating: number | null; review_count: number;
};
export const ERRORS = ["taken", "already_active", "too_many", "too_far", "phone"] as const;
export type ErrorKey = (typeof ERRORS)[number] | "failed";

/** Ambulances libres autour d'un point : toutes les 6 s s'il y en a, 20 s sinon, rien quand l'onglet est caché. */
export function useLive(at: LatLng | null, demo: boolean) {
  const [list, setList] = useState<Live[] | null>(null);
  const supabase = useMemo(() => createClient(), []);
  const lat = at?.lat, lng = at?.lng;

  const load = useCallback(async () => {
    if (lat === undefined || lng === undefined) return 0;
    const { data, error } = await supabase.rpc("live_ambulances", { p_lat: lat, p_lng: lng, p_demo: demo });
    if (!error) setList((data ?? []) as Live[]);
    return (data as Live[] | null)?.length ?? 0;
  }, [supabase, lat, lng, demo]);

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

  return { list, reload: load };
}
