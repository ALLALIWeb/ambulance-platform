"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/constants";
import { t, type Dict } from "@/lib/i18n";
import type { City, PublicCompany } from "@/lib/types";
import { MAJOR_CITY_SLUGS } from "@/lib/cities-data";
import { nearestCities } from "@/lib/geo";
import { CompanyRow } from "../public/CompanyCard";
import { UnverifiedLine } from "../public/UnverifiedNotice";
import { LocateIcon, StarIcon } from "../icons";
import ActiveRide from "./ActiveRide";
import LiveMap, { type LatLng } from "./LiveMap";
import RequestForm from "./RequestForm";
import { useLive, type ErrorKey, type Live } from "./useLive";

type State = "idle" | "busy" | "done" | "denied" | "unavailable" | "error";
const FIRST_ROWS = 6;

/** Position approximative d'abord (rapide, marche en intérieur), puis GPS précis si elle échoue. */
function getPosition(): Promise<GeolocationPosition> {
  const once = (opts: PositionOptions) =>
    new Promise<GeolocationPosition>((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, opts));
  return once({ enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 }).catch((err: GeolocationPositionError) => {
    if (err.code === err.PERMISSION_DENIED) throw err;
    return once({ enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
  });
}

/**
 * Écran principal : la carte occupe l'écran, un panneau glisse par-dessus en faisant défiler la page.
 * Accueil : autour de la personne. Page ville (city) : autour du centre, sans demander la position.
 */
export default function MapExplorer({ d, locale, title, intro, cities = [], city, companies, demo }: {
  d: Dict; locale: Locale; title: string; intro?: string; cities?: City[]; city?: City; companies: PublicCompany[]; demo: boolean;
}) {
  const [state, setState] = useState<State>("idle");
  const [me, setMe] = useState<LatLng | null>(null);
  const [near, setNear] = useState<PublicCompany[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const [picked, setPicked] = useState<Live | null>(null);
  const [error, setError] = useState<ErrorKey | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const center = useMemo(() => (city ? { lat: city.lat, lng: city.lng } : null), [city?.lat, city?.lng]); // eslint-disable-line react-hooks/exhaustive-deps
  const { list: live, reload } = useLive(me ?? center, demo);

  const locate = useCallback(async () => {
    if (!("geolocation" in navigator) || !window.isSecureContext) return setState("unavailable");
    setState("busy");
    let pos: GeolocationPosition;
    try {
      pos = await getPosition();
    } catch (err) {
      return setState((err as GeolocationPositionError)?.code === 1 ? "denied" : "unavailable");
    }
    const { latitude: lat, longitude: lng } = pos.coords;
    setMe({ lat, lng });
    try {
      const r = await fetch(`/api/nearby?lat=${lat.toFixed(5)}&lng=${lng.toFixed(5)}`, { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      setNear(await r.json());
      setSelected(null);
      setState("done");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    if (city) return;
    // Autorisation déjà refusée : on l'indique tout de suite au lieu d'attendre.
    const p = navigator.permissions?.query?.({ name: "geolocation" as PermissionName });
    if (p) p.then((s) => (s.state === "denied" ? setState("denied") : locate())).catch(() => locate());
    else locate();
  }, [city, locate]);

  const rows = near ?? (city ? companies : []);
  const chosen = selected ? rows.find((c) => c.id === selected) ?? companies.find((c) => c.id === selected) : undefined;
  const others = rows.filter((c) => c.id !== chosen?.id);
  const shown = all ? others : others.slice(0, FIRST_ROWS);
  const dots = useMemo(() => companies.map((c) => ({ id: c.id, lat: c.lat, lng: c.lng, label: c.name, selected: c.id === selected })), [companies, selected]);
  const markers = useMemo(() => (live ?? []).map((a) => ({ id: a.vehicle_id, lat: a.lat, lng: a.lng, label: a.company_name })), [live]);
  const nearCity = me && !city ? nearestCities(me.lat, me.lng, cities, 1)[0] : undefined;
  const majors = MAJOR_CITY_SLUGS.map((s) => cities.find((c) => c.slug === s)).filter((c): c is City => !!c);
  const cityLabel = (c: City) => (locale === "ar" ? c.name_ar : c.name_fr);

  const pickLive = (id: string) => { setError(null); setPicked(live?.find((a) => a.vehicle_id === id) ?? null); };
  const pickCompany = (id: string) => {
    setSelected(id);
    // Sur téléphone, la fiche choisie est en haut du panneau : on la rend visible si elle ne l'est pas.
    requestAnimationFrame(() => panel.current?.querySelector("[data-chosen]")?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  return (
    <section className="relative lg:grid lg:grid-cols-[26rem_1fr]">
      <div aria-label={d.live.map} role="region" className="sticky top-16 h-[calc(100dvh-22rem)] min-h-72 lg:order-2 lg:h-[calc(100dvh-4rem)]">
        <LiveMap full me={me} meLabel={d.live.you} center={center} ambulances={markers} companies={dots} onPick={pickLive} onPickCompany={pickCompany} className="h-full" />
        <button type="button" onClick={locate} disabled={state === "busy"} aria-label={state === "busy" ? d.home.locating : d.home.locate}
          className="absolute bottom-10 end-4 z-[5] grid h-14 w-14 place-items-center rounded-full bg-white text-brand-600 shadow-lg ring-1 ring-slate-200 hover:bg-slate-50 lg:bottom-8">
          <LocateIcon className={`h-6 w-6 ${state === "busy" ? "animate-spin motion-reduce:animate-none" : ""}`} />
        </button>
        <p role="status" className="absolute start-4 top-4 z-[5] flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold shadow-md">
          <span className={`h-2.5 w-2.5 rounded-full ${live?.length ? "bg-emerald-500" : "bg-slate-300"}`} />
          {d.live.title}{live ? ` · ${live.length}` : ""}
        </p>
      </div>

      <div ref={panel} className="relative z-10 -mt-6 min-h-72 rounded-t-3xl bg-white px-4 pb-6 pt-2.5 shadow-[0_-8px_24px_rgba(15,23,42,0.12)] lg:order-1 lg:mt-0 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto lg:rounded-none lg:px-6 lg:pt-6">
        <div aria-hidden className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-slate-300 lg:hidden" />
        <ActiveRide d={d} locale={locale} />
        <h1 className="text-lg font-extrabold leading-snug lg:text-2xl">{title}</h1>
        {intro && <p className="mt-0.5 text-xs text-slate-600">{intro}</p>}
        {state === "busy" && !near && <p role="status" className="mt-1 text-sm text-slate-600">{d.home.locating}</p>}
        {nearCity && nearCity.km < 80 && (
          <p className="mt-0.5 text-xs text-slate-600">
            {t(d.home.nearestCity, { city: cityLabel(nearCity.city) })}{" "}
            <Link href={`/${locale}/ville/${nearCity.city.slug}`} className="underline">{t(d.home.seeCity, { city: cityLabel(nearCity.city) })}</Link>
          </p>
        )}
        {(state === "denied" || state === "unavailable" || state === "error") && (
          <p role="alert" className="mt-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            {state === "denied" ? d.home.locateDenied : state === "error" ? d.home.searchFailed : d.home.locateUnavailable}
          </p>
        )}
        {!city && !near && state !== "busy" && (
          <nav aria-label={d.home.majorCities} className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
            {majors.map((c) => <Link key={c.slug} href={`/${locale}/ville/${c.slug}`} className="shrink-0 rounded-full bg-slate-100 px-4 py-2.5 text-sm font-semibold hover:bg-slate-200">{cityLabel(c)}</Link>)}
          </nav>
        )}

        {error && !picked && <p role="alert" className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">{d.live[`e_${error}`]}</p>}
        {live && live.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {live.slice(0, 5).map((a) => (
              <li key={a.vehicle_id} className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{a.company_name}</div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-700">
                    <b className="text-emerald-800">{d.live.free}</b>
                    {me && <span>{Number(a.distance_km).toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR")} {d.company.km}</span>}
                    <span>{d.vehicle[`cat_${a.category}` as keyof Dict["vehicle"]] ?? a.category}</span>
                    {a.review_count > 0 && <span className="flex items-center gap-0.5 text-amber-800"><StarIcon className="h-3 w-3" />{a.rating} ({a.review_count})</span>}
                  </div>
                </div>
                <button type="button" onClick={() => pickLive(a.vehicle_id)} className="btn-green min-h-11 shrink-0">{d.live.ask}<span className="sr-only"> {a.company_name}</span></button>
              </li>
            ))}
          </ul>
        ) : live && <p className="mt-2 text-xs text-slate-600">{d.live.none}</p>}

        {(rows.length > 0 || chosen) && (
          <>
            <h2 className="mb-1 mt-4 text-sm font-bold">{d.live.listTitle}</h2>
            {[...rows, ...(chosen ? [chosen] : [])].some((c) => c.unverified) && <UnverifiedLine d={d} />}
            <ul className="mt-1 divide-y divide-slate-100">
              {chosen && <CompanyRow c={chosen} d={d} locale={locale} selected />}
              {shown.map((c) => <CompanyRow key={c.id} c={c} d={d} locale={locale} />)}
            </ul>
            {!all && others.length > FIRST_ROWS && <button type="button" onClick={() => setAll(true)} className="btn-outline mt-3 w-full">{t(d.live.showAll, { n: others.length })}</button>}
          </>
        )}
        {(state === "done" || city) && rows.length === 0 && !live?.length && <p className="mt-3 rounded-xl bg-slate-100 p-4 text-center text-sm text-slate-700">{city ? d.home.noResults : d.home.noneAnywhere}</p>}
      </div>

      {picked && (me ?? center) && (
        <RequestForm d={d} locale={locale} me={(me ?? center)!} exact={!!me} ambulance={picked} error={error}
          onClose={() => setPicked(null)}
          onError={(e) => { setError(e); if (e === "taken" || e === "too_far") { setPicked(null); reload(); } }} />
      )}
    </section>
  );
}
