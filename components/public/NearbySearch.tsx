"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { City, PublicCompany } from "@/lib/types";
import { nearestCities, radiusFor, SEARCH_RADII_KM } from "@/lib/geo";
import ActiveRide from "../live/ActiveRide";
import LiveAmbulances from "../live/LiveAmbulances";
import CompanyCard from "./CompanyCard";
import UnverifiedNotice from "./UnverifiedNotice";
import { LocateIcon } from "../icons";

type State = "idle" | "locating" | "loading" | "done" | "denied" | "unavailable" | "error";

/** Position approximative d'abord (rapide, marche en intérieur), puis GPS précis si elle échoue. */
function getPosition(): Promise<GeolocationPosition> {
  const once = (opts: PositionOptions) =>
    new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, opts));
  return once({ enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 }).catch((err: GeolocationPositionError) => {
    if (err.code === err.PERMISSION_DENIED) throw err;
    return once({ enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  });
}

export default function NearbySearch({ d, locale, cities = [], auto = true, demo = false }: { d: Dict; locale: Locale; cities?: City[]; auto?: boolean; demo?: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [results, setResults] = useState<PublicCompany[]>([]);
  const [radius, setRadius] = useState<number | null>(SEARCH_RADII_KM[0]);
  const [me, setMe] = useState<{ lat: number; lng: number } | null>(null);
  const [nearCity, setNearCity] = useState<City | null>(null);

  const locate = useCallback(async () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator) || !window.isSecureContext) return setState("unavailable");
    setState("locating");
    let pos: GeolocationPosition;
    try {
      pos = await getPosition();
    } catch (err) {
      const e = err as GeolocationPositionError;
      return setState(e?.code === 1 ? "denied" : "unavailable");
    }
    const { latitude, longitude } = pos.coords;
    setMe({ lat: latitude, lng: longitude });
    const near = nearestCities(latitude, longitude, cities, 1)[0];
    setNearCity(near && near.km < 80 ? near.city : null);
    setState("loading");
    try {
      const r = await fetch(`/api/nearby?lat=${latitude.toFixed(5)}&lng=${longitude.toFixed(5)}`, { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      const found: PublicCompany[] = await r.json();
      setResults(found);
      // Rien à proximité : le rayon s'agrandit tout seul jusqu'à la première société.
      setRadius(radiusFor(found.map((c) => c.distance_km ?? 0)));
      setState("done");
    } catch {
      setState("error");
    }
  }, [cities]);

  useEffect(() => {
    if (!auto) return;
    // Si l'autorisation a déjà été refusée, on l'indique tout de suite au lieu d'attendre.
    const p = navigator.permissions?.query?.({ name: "geolocation" as PermissionName });
    if (p) p.then((s) => (s.state === "denied" ? setState("denied") : locate())).catch(() => locate());
    else locate();
  }, [auto, locate]);

  const busy = state === "locating" || state === "loading";
  const distances = results.map((c) => c.distance_km ?? 0);
  const shown = radius === null ? results : results.filter((c) => (c.distance_km ?? 0) <= radius);
  const widened = Math.min(...distances) > SEARCH_RADII_KM[0];
  const cityLink = nearCity && (
    <Link href={`/${locale}/ville/${nearCity.slug}`} className="btn-primary mt-3 inline-flex">
      {t(d.home.seeCity, { city: locale === "ar" ? nearCity.name_ar : nearCity.name_fr })}
    </Link>
  );

  return (
    <section>
      <ActiveRide d={d} locale={locale} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{d.home.nearbyTitle}</h2>
        <button onClick={locate} disabled={busy} className="btn-outline">
          <LocateIcon className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} />
          {busy ? d.home.locating : d.home.locate}
        </button>
      </div>

      {(state === "denied" || state === "unavailable" || state === "error") && (
        <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          <p>
            {state === "denied" ? d.home.locateDenied : state === "error" ? d.home.searchFailed : d.home.locateUnavailable}{" "}
            <a href="#villes" className="font-semibold underline">{d.home.chooseCity}</a>
          </p>
          {state === "error" && cityLink}
        </div>
      )}

      {me && <LiveAmbulances d={d} locale={locale} me={me} demo={demo} />}

      {busy && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card h-56 animate-pulse bg-slate-100" />
          ))}
        </div>
      )}

      {state === "done" && results.length === 0 && (
        <div className="mt-6 rounded-xl bg-slate-100 p-6 text-center text-slate-600">
          <p>{d.home.noneAnywhere}</p>
          {cityLink}
        </div>
      )}

      {state === "done" && results.length > 0 && (
        <>
          {results.some((c) => c.unverified) && <UnverifiedNotice d={d} />}
          {nearCity && <p className="mt-4 text-sm text-slate-600">{t(d.home.nearestCity, { city: locale === "ar" ? nearCity.name_ar : nearCity.name_fr })}</p>}
          {widened && (
            <p role="status" className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              {radius === null
                ? t(d.home.widenedAll, { min: SEARCH_RADII_KM[0] })
                : t(d.home.widened, { min: SEARCH_RADII_KM[0], km: radius })}
            </p>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => (
              <CompanyCard key={c.id} c={c} d={d} locale={locale} />
            ))}
          </div>
          {radius !== null && shown.length < results.length && (
            <div className="mt-4 text-center">
              <button type="button" onClick={() => setRadius(radiusFor(distances, radius))} className="btn-outline">
                {d.home.searchFurther}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
