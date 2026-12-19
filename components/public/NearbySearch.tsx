"use client";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import type { PublicCompany } from "@/lib/types";
import CompanyCard from "./CompanyCard";
import { LocateIcon } from "../icons";

type State = "idle" | "locating" | "loading" | "done" | "denied" | "unavailable" | "error";

export default function NearbySearch({ d, locale, auto = true }: { d: Dict; locale: Locale; auto?: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [results, setResults] = useState<PublicCompany[]>([]);

  const locate = useCallback(() => {
    if (!("geolocation" in navigator)) return setState("unavailable");
    setState("locating");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setState("loading");
        try {
          const { latitude, longitude } = pos.coords;
          const r = await fetch(`/api/nearby?lat=${latitude.toFixed(5)}&lng=${longitude.toFixed(5)}`);
          if (!r.ok) throw new Error();
          setResults(await r.json());
          setState("done");
        } catch {
          setState("error");
        }
      },
      (err) => setState(err.code === err.PERMISSION_DENIED ? "denied" : "unavailable"),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }, []);

  useEffect(() => {
    if (auto) locate();
  }, [auto, locate]);

  const busy = state === "locating" || state === "loading";

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{d.home.nearbyTitle}</h2>
        <button onClick={locate} disabled={busy} className="btn-outline">
          <LocateIcon className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} />
          {busy ? d.home.locating : d.home.locate}
        </button>
      </div>

      {(state === "denied" || state === "unavailable" || state === "error") && (
        <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          {state === "denied" ? d.home.locateDenied : d.home.locateUnavailable}{" "}
          <a href="#villes" className="font-semibold underline">{d.home.chooseCity}</a>
        </p>
      )}

      {busy && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card h-56 animate-pulse bg-slate-100" />
          ))}
        </div>
      )}

      {state === "done" && results.length === 0 && (
        <p className="mt-6 rounded-xl bg-slate-100 p-6 text-center text-slate-600">{d.home.noResults}</p>
      )}

      {state === "done" && results.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <CompanyCard key={c.id} c={c} d={d} locale={locale} />
          ))}
        </div>
      )}
    </section>
  );
}
