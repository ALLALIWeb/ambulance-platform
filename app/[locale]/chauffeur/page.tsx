import { isLocale, VEHICLE_STATUSES } from "@/lib/constants";
import { getDict, type Dict } from "@/lib/i18n";
import { requireDriver } from "@/lib/auth";
import type { Trip, Vehicle } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { cashReceived, createTrip, reportProblem, savePec, setOdometer, setTripStatus, setVehicleStatus } from "./actions";
import { AGREEMENTS, PROBLEM_KINDS } from "@/lib/constants";
import type { Contract } from "@/lib/types";
import Link from "next/link";
import { formatKm } from "@/lib/fleet";
import { t } from "@/lib/i18n";
import { SubmitButton } from "@/components/ui/client";
import DriverPhotos from "@/components/dash/DriverPhotos";
import { driverPhotoUrls } from "@/lib/driver-photos-server";
import DriverLive from "@/components/driver/DriverLive";
import DocStatus from "@/components/dash/DocStatus";
import { PhoneIcon, PinIcon, RouteIcon, ClockIcon } from "@/components/icons";

const maps = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=driving`;

function TripCard({ trip, vehicle, vehicles, d, locale, emphasis }: { trip: Trip; vehicle?: Vehicle; vehicles: Vehicle[]; d: Dict; locale: string; emphasis?: boolean }) {
  const a = d.driverApp;
  const v1 = d.v1;
  const next = trip.status === "planned" ? "in_progress" : trip.status === "in_progress" ? "done" : null;
  const hidden = (<><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={trip.id} /></>);
  const needCash = trip.agreement === "direct" && !trip.cash_received_at && trip.status !== "planned";
  const needPec = trip.agreement === "assistance" && (!trip.pec_number || !trip.pec_photo_path);
  return (
    <article className={`card overflow-hidden ${emphasis ? "ring-2 ring-amber-400" : ""}`}>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-1.5 font-semibold"><ClockIcon className="h-4 w-4" />{formatDateTime(trip.trip_date, locale as "fr" | "ar")}</span>
          <span className="flex items-center gap-1">
            {trip.agreement && <span className="badge bg-violet-100 text-violet-700">{v1[`ag_${trip.agreement}` as keyof typeof v1] as string}</span>}
            {vehicle && <span className="badge bg-slate-100 text-slate-700" dir="ltr">{vehicle.plate}</span>}
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex gap-2"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" /><span className="font-medium">{trip.pickup}</span></div>
          <div className="flex gap-2"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-600" /><span className="font-medium">{trip.dropoff}</span></div>
        </div>
        {Number(trip.amount) > 0 && <div className="text-lg font-extrabold">{Number(trip.amount).toLocaleString("fr-FR")} DH</div>}
        {(trip.contact_name || trip.notes) && (
          <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
            {trip.contact_name && <div className="font-semibold">{trip.contact_name}</div>}
            {trip.notes && <div className="whitespace-pre-line">{trip.notes}</div>}
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <a href={maps(trip.pickup)} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><PinIcon className="h-4 w-4" />{a.navigatePickup}</a>
          <a href={maps(trip.dropoff)} target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><RouteIcon className="h-4 w-4" />{a.navigateDropoff}</a>
          {trip.contact_phone && (
            <a href={`tel:${trip.contact_phone.replace(/\s/g, "")}`} className="btn-outline btn-sm col-span-2"><PhoneIcon className="h-4 w-4" />{a.callContact}</a>
          )}
        </div>
        {needPec && (
          <form action={savePec} encType="multipart/form-data" className="space-y-2 rounded-xl bg-amber-50 p-3">
            {hidden}
            <div className="font-bold text-amber-900">📄 {v1.pecTitle}</div>
            <input name="pec_number" defaultValue={trip.pec_number ?? ""} placeholder={v1.pecNumber} className="input text-lg" dir="ltr" />
            <label className="btn-outline w-full cursor-pointer py-3">📷 {trip.pec_photo_path ? v1.pecPhotoDone : v1.pecPhoto}
              <input name="photo" type="file" accept="image/*,application/pdf" capture="environment" className="sr-only" />
            </label>
            <SubmitButton className="btn w-full bg-amber-600 py-3 text-base text-white hover:bg-amber-700">{d.dash.save}</SubmitButton>
          </form>
        )}
        {needCash && (
          <form action={cashReceived} className="flex gap-2 rounded-xl bg-emerald-50 p-3">
            {hidden}
            <input name="amount" type="number" inputMode="decimal" min="0" step="1" required defaultValue={Number(trip.amount) || ""} placeholder="DH" dir="ltr" className="input w-28 text-center text-xl font-bold" aria-label={d.trip.amount} />
            <SubmitButton className="btn flex-1 bg-emerald-600 py-3 text-base text-white hover:bg-emerald-700">💵 {v1.cashReceived}</SubmitButton>
          </form>
        )}
        {trip.cash_received_at && <div className="text-sm font-semibold text-emerald-700">✓ {v1.cashDone} · {Number(trip.cash_amount ?? trip.amount).toLocaleString("fr-FR")} DH</div>}
      </div>
      {next && (
        <form action={setTripStatus}>
          {hidden}<input type="hidden" name="status" value={next} />
          {next === "in_progress" && vehicles.length > 1 && (
            <div className="px-4 pb-3">
              <label className="label" htmlFor={`veh-${trip.id}`}>{v1.vehicleUsed}</label>
              <select id={`veh-${trip.id}`} name="vehicle_id" defaultValue={trip.vehicle_id ?? ""} className="input text-lg">
                {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plate}</option>)}
              </select>
            </div>
          )}
          <SubmitButton className={`btn w-full rounded-none py-5 text-lg text-white ${next === "done" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-brand-600 hover:bg-brand-700"}`}>
            {next === "done" ? `✅ ${a.finish}` : `▶️ ${a.start}`}
          </SubmitButton>
        </form>
      )}
    </article>
  );
}

/** Choix en grosses tuiles (radio), lisible sans lire beaucoup. */
function Tiles({ name, options, defaultValue, cols = 2 }: { name: string; options: { value: string; label: string; icon?: string; id?: string }[]; defaultValue?: string; cols?: number }) {
  return (
    <div className={`grid gap-2 ${cols === 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2"}`}>
      {options.map((o) => (
        <label key={o.value} className="cursor-pointer">
          <input type="radio" name={name} value={o.value} id={o.id} defaultChecked={o.value === defaultValue} className="peer sr-only" />
          <span className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl bg-white p-3 text-center font-bold ring-2 ring-slate-200 peer-checked:bg-brand-600 peer-checked:text-white peer-checked:ring-brand-600">
            {o.icon && <span className="text-2xl">{o.icon}</span>}{o.label}
          </span>
        </label>
      ))}
    </div>
  );
}

export default async function DriverHome({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ view?: string; ok?: string; err?: string }> }) {
  const sp = await searchParams;
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const a = d.driverApp;
  const { supabase, driver, demo } = await requireDriver(locale);

  const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
  // Chaque écran ne charge que ce qu'il montre : l'écran principal reste léger et rapide.
  const view = sp.view === "new" || sp.view === "problem" || sp.view === "more" ? sp.view : "home";
  const none = Promise.resolve({ data: null });
  const [{ data: tripsData }, { data: vehiclesData }, { data: docsData }, { data: contractsData }, photos] = await Promise.all([
    supabase.from("trips").select("*").eq("driver_id", driver.id).neq("status", "cancelled")
      .or(`status.in.(planned,in_progress),trip_date.gte.${startOfDay.toISOString()}`).order("trip_date"),
    supabase.from("vehicles").select("*").eq("company_id", driver.company_id).order("plate"),
    view === "more" ? supabase.from("documents").select("id, kind, expires_on").eq("driver_id", driver.id).order("expires_on") : none,
    view === "new" ? supabase.from("contracts").select("id, kind, reference, clients(name)").eq("company_id", driver.company_id).eq("active", true).order("created_at") : none,
    view === "more" ? driverPhotoUrls(driver) : Promise.resolve(null),
  ]);
  const contracts = (contractsData ?? []) as unknown as (Pick<Contract, "id" | "kind" | "reference"> & { clients: { name: string } | null })[];
  const trips = (tripsData ?? []) as Trip[];
  const vehicles = (vehiclesData ?? []) as Vehicle[];
  const vOf = (id: string | null) => vehicles.find((v) => v.id === id);
  // Les courses venues d'une demande en direct sont pilotées par <DriverLive>.
  const live = trips.some((t) => t.status === "in_progress" && t.is_live);
  const current = trips.filter((t) => t.status === "in_progress" && !t.is_live);
  const upcoming = trips.filter((t) => t.status === "planned");
  const done = trips.filter((t) => t.status === "done" && new Date(t.finished_at ?? t.trip_date) >= startOfDay);
  const myVehicle = vOf(current[0]?.vehicle_id ?? upcoming[0]?.vehicle_id ?? driver.default_vehicle_id ?? null);
  const v1 = d.v1;
  const back = `/${locale}/chauffeur`;
  const flash = sp.ok ? { cls: "bg-emerald-600 text-white", text: v1[`ok_${sp.ok}` as keyof typeof v1] as string | undefined }
    : sp.err ? { cls: "bg-red-600 text-white", text: (v1[`err_${sp.err}` as keyof typeof v1] as string | undefined) ?? v1.err_failed } : null;
  const hidden = <input type="hidden" name="locale" value={locale} />;
  const vehicleSelect = (
    <select name="vehicle_id" required defaultValue={myVehicle?.id ?? ""} className="input text-lg" aria-label={v1.vehicleUsed}>
      <option value="" disabled>{v1.vehicleUsed}</option>
      {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plate}{v.status === "maintenance" ? ` · ${d.vehicle.st_maintenance}` : ""}</option>)}
    </select>
  );

  if (view === "new") {
    const agIcons: Record<string, string> = { direct: "💵", location: "📝", convention: "🏥", assistance: "🛡️" };
    return (
      <form action={createTrip} className="group space-y-5">
        {hidden}<input type="hidden" name="plate" value={myVehicle?.plate ?? ""} />
        <div className="flex items-center justify-between"><h1 className="text-xl font-extrabold">➕ {v1.newTrip}</h1><Link href={back} className="btn-ghost">{d.dash.cancel}</Link></div>
        {flash?.text && <p className={`rounded-xl p-3 font-semibold ${flash.cls}`}>{flash.text}</p>}
        <section className="card space-y-2 p-4"><div className="font-bold">🚑 {v1.vehicleUsed}</div>{vehicleSelect}</section>
        <section className="card space-y-2 p-4">
          <div className="font-bold">{v1.agreement}</div>
          <Tiles name="agreement" defaultValue="direct" cols={2} options={AGREEMENTS.map((x) => ({ value: x, id: `ag-${x}`, label: v1[`ag_${x}`], icon: agIcons[x] }))} />
          <div className="space-y-2 pt-2 group-has-[#ag-direct:checked]:hidden">
            <label className="label" htmlFor="contract_id">{v1.contract}</label>
            <select id="contract_id" name="contract_id" defaultValue="" className="input text-lg">
              <option value="">—</option>
              {contracts.map((k) => <option key={k.id} value={k.id}>{v1[`ag_${k.kind}`]} · {k.clients?.name ?? "—"}{k.reference ? ` · ${k.reference}` : ""}</option>)}
            </select>
            <div className="hidden group-has-[#ag-assistance:checked]:block">
              <input name="pec_number" placeholder={v1.pecNumber} className="input text-lg" dir="ltr" />
            </div>
          </div>
        </section>
        <section className="card space-y-3 p-4">
          <div><label className="label" htmlFor="pickup">{d.trip.pickup} *</label><input id="pickup" name="pickup" required className="input text-lg" /></div>
          <div><label className="label" htmlFor="dropoff">{d.trip.dropoff}</label><input id="dropoff" name="dropoff" className="input text-lg" /></div>
          <div><label className="label" htmlFor="amount">{v1.agreedPrice} *</label>
            <input id="amount" name="amount" type="number" inputMode="decimal" min="0" step="1" required placeholder="0" dir="ltr" className="input text-center text-3xl font-extrabold" /></div>
          <div className="grid grid-cols-2 gap-2">
            <input name="contact_name" placeholder={d.trip.contactName} className="input" />
            <input name="contact_phone" type="tel" placeholder={d.trip.contactPhone} className="input" dir="ltr" />
          </div>
        </section>
        <section className="card space-y-2 p-4">
          <div className="font-bold">{v1.source}</div>
          <Tiles name="source" defaultValue="own" options={[{ value: "site", label: v1.src_site, icon: "🌐" }, { value: "own", label: v1.src_own, icon: "👤" }]} />
        </section>
        <SubmitButton className="btn w-full bg-brand-600 py-5 text-xl text-white hover:bg-brand-700">▶️ {v1.createAndStart}</SubmitButton>
      </form>
    );
  }

  if (view === "problem") {
    const icons: Record<string, string> = { panne: "🔧", accident: "💥", manque: "📦", autre: "❓" };
    return (
      <form action={reportProblem} encType="multipart/form-data" className="space-y-5">
        {hidden}{current[0] && <input type="hidden" name="trip_id" value={current[0].id} />}
        <div className="flex items-center justify-between"><h1 className="text-xl font-extrabold text-red-700">⚠️ {v1.problem}</h1><Link href={back} className="btn-ghost">{d.dash.cancel}</Link></div>
        {flash?.text && <p className={`rounded-xl p-3 font-semibold ${flash.cls}`}>{flash.text}</p>}
        <Tiles name="kind" options={PROBLEM_KINDS.map((k) => ({ value: k, label: v1[`pb_${k}`], icon: icons[k] }))} />
        <section className="card space-y-3 p-4">
          {vehicleSelect}
          <textarea name="note" rows={3} placeholder={v1.problemNote} className="input text-lg" />
          <label className="btn-outline w-full cursor-pointer py-4 text-base">📷 {v1.addPhoto}
            <input name="photo" type="file" accept="image/*" capture="environment" className="sr-only" />
          </label>
        </section>
        <SubmitButton className="btn w-full bg-red-600 py-5 text-xl text-white hover:bg-red-700">📣 {v1.sendProblem}</SubmitButton>
      </form>
    );
  }
  const stCls: Record<string, string> = { available: "bg-emerald-600 text-white", busy: "bg-blue-600 text-white", maintenance: "bg-slate-700 text-white" };
  // Courses terminées où il manque encore l'argent reçu ou la prise en charge.
  const incomplete = done.filter((t) => (t.agreement === "direct" && !t.cash_received_at) || (t.agreement === "assistance" && (!t.pec_number || !t.pec_photo_path)));

  if (view === "more") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between"><h1 className="text-xl font-extrabold">🚑 {v1.moreDriver}</h1><Link href={back} className="btn-ghost">{v1.back}</Link></div>
        {flash?.text && <p className={`rounded-xl p-3 text-center font-semibold ${flash.cls}`}>{flash.text}</p>}
        {myVehicle && (
          <section className="card p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-bold">{a.myVehicle}</h2>
              <span className="font-semibold" dir="ltr">{myVehicle.plate}</span>
            </div>
            <form action={setVehicleStatus} className="grid grid-cols-3 gap-2">
              <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={myVehicle.id} />
              {VEHICLE_STATUSES.map((s) => (
                <button key={s} name="status" value={s} className={`btn py-3 ${myVehicle.status === s ? stCls[s] : "bg-white text-slate-600 ring-1 ring-slate-200"}`}>
                  {d.vehicle[`st_${s}`]}
                </button>
              ))}
            </form>
          </section>
        )}
        <section className="card p-4">
          <h2 className="font-bold">{a.odometer}</h2>
          <p className="mt-1 text-sm text-slate-600">{a.odometerHelp}</p>
          <form action={setOdometer} className="mt-3 space-y-3">
            <input type="hidden" name="locale" value={locale} />
            {myVehicle ? <input type="hidden" name="id" value={myVehicle.id} /> : (
              <select name="id" required className="input text-lg" aria-label={d.vehicle.plate} defaultValue="">
                <option value="" disabled>{d.vehicle.plate}</option>
                {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plate}</option>)}
              </select>
            )}
            {myVehicle?.odometer_km != null && <p className="text-sm text-slate-500">{t(a.odometerNow, { km: formatKm(myVehicle.odometer_km, locale) })}</p>}
            <input name="km" type="number" inputMode="numeric" min="0" step="1" required placeholder="123456" dir="ltr" className="input text-center text-2xl font-bold tracking-wider" aria-label={a.odometer} />
            <SubmitButton className="btn w-full bg-slate-900 py-3 text-base text-white hover:bg-slate-800">{a.odometerSave}</SubmitButton>
          </form>
        </section>
        {done.length > 0 && (
          <section className="space-y-2">
            <h2 className="font-bold text-slate-500">{a.doneToday} · {done.length}</h2>
            {done.map((t) => (
              <div key={t.id} className="card flex items-center justify-between gap-3 p-3 text-sm">
                <span className="truncate">{t.pickup} → {t.dropoff}</span>
                <span className="badge bg-emerald-100 text-emerald-700">{d.trip.st_done}</span>
              </div>
            ))}
          </section>
        )}
        <section className="card p-4">
          <h2 className="mb-2 font-bold">{d.photos.title}</h2>
          <DriverPhotos driverId={driver.id} urls={photos ?? {}} d={d} locale={locale} />
        </section>
        {(docsData ?? []).length > 0 && (
          <section className="card p-4">
            <h2 className="mb-2 font-bold">{a.myDocs}</h2>
            <ul className="divide-y divide-slate-100 text-sm">
              {(docsData ?? []).map((x) => (
                <li key={x.id} className="flex items-center justify-between gap-2 py-2">
                  <span>{d.doc[`k_${x.kind}` as keyof typeof d.doc]} · {formatDate(x.expires_on, locale)}</span>
                  <DocStatus expires={x.expires_on} d={d} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    );
  }

  // Écran principal : une seule mission à la fois, avec de gros boutons.
  const mission = current[0] ?? upcoming[0];
  const others = [...current.slice(1), ...upcoming.filter((t) => t.id !== mission?.id)];
  const big = "flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl p-4 text-center text-lg font-extrabold text-white shadow-sm active:scale-95";

  return (
    <div className="space-y-5">
      {flash?.text && <p className={`rounded-xl p-3 text-center font-semibold ${flash.cls}`}>{flash.text}</p>}
      <DriverLive d={d} vehicles={vehicles.map(({ id, plate, status }) => ({ id, plate, status }))} demoDriver={demo ? driver.id : null} hasRide={live} />

      <section className="space-y-2">
        <h2 className="text-lg font-extrabold">{v1.myMission}</h2>
        {mission
          ? <TripCard trip={mission} vehicle={vOf(mission.vehicle_id)} vehicles={vehicles} d={d} locale={locale} emphasis={mission.status === "in_progress"} />
          : <p className="card p-8 text-center text-lg font-semibold text-slate-500">{v1.noMission}</p>}
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link href={`${back}?view=new`} className={`${big} bg-brand-600`}><span className="text-3xl">➕</span>{v1.newTrip}</Link>
        <Link href={`${back}?view=problem`} className={`${big} bg-red-600`}><span className="text-3xl">⚠️</span>{v1.problem}</Link>
      </div>

      {incomplete.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-bold text-amber-700">{v1.toComplete} · {incomplete.length}</h2>
          {incomplete.map((t) => <TripCard key={t.id} trip={t} vehicle={vOf(t.vehicle_id)} vehicles={vehicles} d={d} locale={locale} />)}
        </section>
      )}

      {others.length > 0 && (
        <details className="group">
          <summary className="card flex cursor-pointer list-none items-center justify-between p-4 font-bold">
            {v1.nextMissions} · {others.length}<span className="transition group-open:rotate-90">›</span>
          </summary>
          <div className="mt-3 space-y-3">
            {others.map((t) => <TripCard key={t.id} trip={t} vehicle={vOf(t.vehicle_id)} vehicles={vehicles} d={d} locale={locale} />)}
          </div>
        </details>
      )}

      <Link href={`${back}?view=more`} className="card flex items-center justify-between p-4 font-bold">
        <span>🚑 {v1.moreDriver}{myVehicle ? <span className="ms-2 font-normal text-slate-500" dir="ltr">{myVehicle.plate}</span> : null}</span><span>›</span>
      </Link>
    </div>
  );
}
