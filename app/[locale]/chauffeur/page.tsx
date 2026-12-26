import { isLocale, VEHICLE_STATUSES } from "@/lib/constants";
import { getDict, type Dict } from "@/lib/i18n";
import { requireDriver } from "@/lib/auth";
import type { Trip, Vehicle } from "@/lib/types";
import { formatDate, formatDateTime } from "@/lib/utils";
import { setOdometer, setTripStatus, setVehicleStatus } from "./actions";
import { formatKm } from "@/lib/fleet";
import { t } from "@/lib/i18n";
import { SubmitButton } from "@/components/ui/client";
import DriverPhotos from "@/components/dash/DriverPhotos";
import { driverPhotoUrls } from "@/lib/driver-photos-server";
import DriverLive from "@/components/driver/DriverLive";
import DocStatus from "@/components/dash/DocStatus";
import { PhoneIcon, PinIcon, RouteIcon, ClockIcon } from "@/components/icons";

const maps = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=driving`;

function TripCard({ trip, vehicle, d, locale, emphasis }: { trip: Trip; vehicle?: Vehicle; d: Dict; locale: string; emphasis?: boolean }) {
  const a = d.driverApp;
  const next = trip.status === "planned" ? "in_progress" : trip.status === "in_progress" ? "done" : null;
  return (
    <article className={`card overflow-hidden ${emphasis ? "ring-2 ring-amber-400" : ""}`}>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="flex items-center gap-1.5 font-semibold"><ClockIcon className="h-4 w-4" />{formatDateTime(trip.trip_date, locale as "fr" | "ar")}</span>
          {vehicle && <span className="badge bg-slate-100 text-slate-700" dir="ltr">{vehicle.plate}</span>}
        </div>
        <div className="space-y-2">
          <div className="flex gap-2"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" /><span className="font-medium">{trip.pickup}</span></div>
          <div className="flex gap-2"><span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-600" /><span className="font-medium">{trip.dropoff}</span></div>
        </div>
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
      </div>
      {next && (
        <form action={setTripStatus}>
          <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={trip.id} /><input type="hidden" name="status" value={next} />
          <SubmitButton className={`btn w-full rounded-none py-4 text-base text-white ${next === "done" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-brand-600 hover:bg-brand-700"}`}>
            {next === "done" ? a.finish : a.start}
          </SubmitButton>
        </form>
      )}
    </article>
  );
}

export default async function DriverHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const a = d.driverApp;
  const { supabase, driver, demo } = await requireDriver(locale);

  const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
  const [{ data: tripsData }, { data: vehiclesData }, { data: docsData }] = await Promise.all([
    supabase.from("trips").select("*").eq("driver_id", driver.id).neq("status", "cancelled")
      .or(`status.in.(planned,in_progress),trip_date.gte.${startOfDay.toISOString()}`).order("trip_date"),
    supabase.from("vehicles").select("*").eq("company_id", driver.company_id).order("plate"),
    supabase.from("documents").select("id, kind, expires_on").eq("driver_id", driver.id).order("expires_on"),
  ]);
  const photos = await driverPhotoUrls(driver);
  const trips = (tripsData ?? []) as Trip[];
  const vehicles = (vehiclesData ?? []) as Vehicle[];
  const vOf = (id: string | null) => vehicles.find((v) => v.id === id);
  // Les courses venues d'une demande en direct sont pilotées par <DriverLive>.
  const live = trips.some((t) => t.status === "in_progress" && t.is_live);
  const current = trips.filter((t) => t.status === "in_progress" && !t.is_live);
  const upcoming = trips.filter((t) => t.status === "planned");
  const done = trips.filter((t) => t.status === "done" && new Date(t.finished_at ?? t.trip_date) >= startOfDay);
  const myVehicle = vOf(current[0]?.vehicle_id ?? upcoming[0]?.vehicle_id ?? null);
  const stCls: Record<string, string> = { available: "bg-emerald-600 text-white", busy: "bg-blue-600 text-white", maintenance: "bg-slate-700 text-white" };

  return (
    <div className="space-y-6">
      <DriverLive d={d} vehicles={vehicles.map(({ id, plate, status }) => ({ id, plate, status }))} demoDriver={demo ? driver.id : null} hasRide={live} />

      {myVehicle && (
        <section className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">{a.myVehicle}</h2>
            <span className="font-semibold" dir="ltr">{myVehicle.plate}</span>
          </div>
          <form action={setVehicleStatus} className="grid grid-cols-3 gap-2">
            <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={myVehicle.id} />
            {VEHICLE_STATUSES.map((s) => (
              <button key={s} name="status" value={s} className={`btn btn-sm ${myVehicle.status === s ? stCls[s] : "bg-white text-slate-600 ring-1 ring-slate-200"}`}>
                {d.vehicle[`st_${s}`]}
              </button>
            ))}
          </form>
        </section>
      )}

      {current.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-bold text-amber-700">{a.current}</h2>
          {current.map((t) => <TripCard key={t.id} trip={t} vehicle={vOf(t.vehicle_id)} d={d} locale={locale} emphasis />)}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="font-bold">{a.upcoming}</h2>
        {upcoming.length === 0 ? <p className="card p-6 text-center text-sm text-slate-500">{a.none}</p>
          : upcoming.map((t) => <TripCard key={t.id} trip={t} vehicle={vOf(t.vehicle_id)} d={d} locale={locale} />)}
      </section>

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
            <div key={t.id} className="card flex items-center justify-between gap-3 p-3 text-sm opacity-80">
              <span className="truncate">{t.pickup} → {t.dropoff}</span>
              <span className="badge bg-emerald-100 text-emerald-700">{d.trip.st_done}</span>
            </div>
          ))}
        </section>
      )}

      <section className="card p-4">
        <h2 className="mb-2 font-bold">{d.photos.title}</h2>
        <DriverPhotos driverId={driver.id} urls={photos} d={d} locale={locale} />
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
