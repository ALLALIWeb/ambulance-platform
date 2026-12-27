import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import type { Driver } from "@/lib/types";
import { saveDriver, createDriverAccess, setDriverPassword, setDriverActive, linkMeAsDriver } from "../actions";
import { SubmitButton } from "@/components/ui/client";
import { Field, Checkbox, PageHeader, Empty, Select } from "@/components/ui/form";
import DriverPhotos from "@/components/dash/DriverPhotos";
import { DRIVER_PHOTOS } from "@/lib/driver-photos";
import { driverPhotoPaths, driverPhotoUrls } from "@/lib/driver-photos-server";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { PlusIcon } from "@/components/icons";

export default async function Drivers({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ edit?: string; new?: string; access?: string; err?: string; photos?: string }> }) {
  const { locale, d, supabase, company, access: rights, user } = await dashCtx(params, "admin");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/chauffeurs`;
  const { data } = await supabase.from("drivers").select("*, documents(expires_on)").eq("company_id", company.id).order("full_name");
  const drivers = (data ?? []) as (Driver & { documents: { expires_on: string | null }[] })[];
  const { data: vData } = await supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate");
  const vehicles = (vData ?? []) as { id: string; plate: string }[];
  const { data: staff } = await supabase.from("company_members").select("user_id").eq("company_id", company.id);
  // Comptes qui ne sont pas des comptes chauffeur seuls : le responsable lui-même, ou un membre de l'équipe.
  const notDriverAccount = new Set([company.owner_id, ...(staff ?? []).map((m) => m.user_id as string)].filter(Boolean));
  const iDrive = drivers.some((x) => x.user_id === user.id);
  const editing = sp.edit ? drivers.find((x) => x.id === sp.edit) : undefined;
  const access = sp.access ? drivers.find((x) => x.id === sp.access) : undefined;
  const photosOf = sp.photos ? drivers.find((x) => x.id === sp.photos) : undefined;
  const t = d.driver;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader title={d.dash.drivers}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>
      {(sp.new || editing) && (
        <FormCard action={saveDriver} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : d.dash.add}>
          <Field label={t.full_name} name="full_name" required defaultValue={editing?.full_name} />
          <Field label={t.phone} name="phone" defaultValue={editing?.phone} dir="ltr" />
          <Field label={t.cin} name="cin" defaultValue={editing?.cin} dir="ltr" />
          <Select label={d.v1.defaultVehicle} name="default_vehicle_id" emptyLabel="—" defaultValue={editing?.default_vehicle_id} options={vehicles.map((v) => ({ value: v.id, label: v.plate }))} />
          <Checkbox label={t.active} name="active" defaultChecked={editing?.active ?? true} />
        </FormCard>
      )}
      {photosOf && (
        <section className="card mb-6 p-6">
          <div className="mb-2 flex items-center justify-between gap-3"><h2 className="font-bold">{d.photos.title} · {photosOf.full_name}</h2><Link href={base} className="btn-ghost btn-sm">{d.dash.cancel}</Link></div>
          <DriverPhotos driverId={photosOf.id} urls={await driverPhotoUrls(photosOf)} d={d} locale={locale} />
        </section>
      )}
      {access && (
        <form action={access.user_id ? setDriverPassword : createDriverAccess} className="card mb-6 p-6">
          <h2 className="font-bold">{access.user_id ? d.driverApp.newPassword : d.driverApp.access} · {access.full_name}</h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">{access.user_id ? d.driverApp.newPasswordHelp : d.driverApp.accessHelp}</p>
          {sp.err && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{d.auth.registerErrors[sp.err as keyof typeof d.auth.registerErrors] ?? d.auth.registerErrors.failed}</p>}
          <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={access.id} />
          <div className="grid gap-4 sm:grid-cols-2">
            {!access.user_id && <Field label={d.auth.phone} name="phone" type="tel" required defaultValue={access.phone} placeholder="06…" dir="ltr" />}
            <Field label={d.auth.password} name="password" type="text" required dir="ltr" />
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Link href={base} className="btn-ghost">{d.dash.cancel}</Link>
            <SubmitButton>{access.user_id ? d.dash.save : d.driverApp.createAccess}</SubmitButton>
          </div>
        </form>
      )}
      <div className="card overflow-x-auto">
        {drivers.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{t.full_name}</th><th>{t.phone}</th><th>{t.cin}</th><th>{d.dash.documents}</th><th>{d.driverApp.access}</th><th></th><th></th></tr></thead>
            <tbody>
              {drivers.map((x) => {
                const expired = x.documents.filter((doc) => doc.expires_on && doc.expires_on < today).length;
                return (
                  <tr key={x.id}>
                    <td className="font-semibold">{x.full_name}</td>
                    <td dir="ltr">{x.phone ?? "—"}</td>
                    <td><span dir="ltr">{x.cin ?? "—"}</span><Link href={`${base}?photos=${x.id}`} className="block text-xs font-semibold text-brand-700 hover:underline">{d.photos.short} {Object.keys(driverPhotoPaths(x)).length}/{DRIVER_PHOTOS.length}</Link></td>
                    <td><Link href={`/${locale}/dashboard/documents?driver=${x.id}`} className={`badge ${expired ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>{x.documents.length}{expired ? ` · ${expired} ${d.doc.expired}` : ""}</Link></td>
                    <td>
                      {x.user_id && notDriverAccount.has(x.user_id) ? (
                        <span className="badge bg-brand-50 text-brand-700">{x.user_id === user.id ? d.v1.thisIsYou : d.v1.teamMember}</span>
                      ) : x.user_id ? (
                        <div className="flex flex-wrap items-center gap-1">
                          <span className={`badge ${x.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>{x.active ? d.driverApp.accessActive : d.driverApp.accessInactive}</span>
                          <form action={setDriverActive} key={x.active ? "on" : "off"}>
                            <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                            <input type="hidden" name="active" value={x.active ? "0" : "1"} />
                            <button className="btn-outline btn-sm">{x.active ? d.driverApp.deactivate : d.driverApp.activate}</button>
                          </form>
                          <Link href={`${base}?access=${x.id}`} className="btn-ghost btn-sm">{d.driverApp.newPassword}</Link>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-1">
                          <Link href={`${base}?access=${x.id}`} className="btn-outline btn-sm">{d.driverApp.createAccess}</Link>
                          {rights.owner && !iDrive && !company.is_demo && (
                            <form action={linkMeAsDriver}>
                              <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                              <button className="btn-ghost btn-sm">{d.v1.itsMe}</button>
                            </form>
                          )}
                        </div>
                      )}
                    </td>
                    <td><span className={`badge ${x.active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{x.active ? t.active : t.inactive}</span></td>
                    <td className="whitespace-nowrap text-end">
                      <Link href={`${base}?edit=${x.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                      <DeleteForm table="drivers" id={x.id} locale={locale} d={d} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
