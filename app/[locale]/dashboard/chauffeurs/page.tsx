import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import type { Driver } from "@/lib/types";
import { saveDriver, createDriverAccess, revokeDriverAccess } from "../actions";
import { SubmitButton, ConfirmButton } from "@/components/ui/client";
import { Field, Checkbox, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { PlusIcon } from "@/components/icons";

export default async function Drivers({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ edit?: string; new?: string; access?: string }> }) {
  const { locale, d, supabase, company } = await dashCtx(params);
  const sp = await searchParams;
  const base = `/${locale}/dashboard/chauffeurs`;
  const { data } = await supabase.from("drivers").select("*, documents(expires_on)").eq("company_id", company.id).order("full_name");
  const drivers = (data ?? []) as (Driver & { documents: { expires_on: string | null }[] })[];
  const editing = sp.edit ? drivers.find((x) => x.id === sp.edit) : undefined;
  const access = sp.access ? drivers.find((x) => x.id === sp.access && !x.user_id) : undefined;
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
          <Checkbox label={t.active} name="active" defaultChecked={editing?.active ?? true} />
        </FormCard>
      )}
      {access && (
        <form action={createDriverAccess} className="card mb-6 p-6">
          <h2 className="font-bold">{d.driverApp.access} · {access.full_name}</h2>
          <p className="mb-4 mt-1 text-sm text-slate-600">{d.driverApp.accessHelp}</p>
          <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={access.id} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={d.auth.identifier} name="identifier" required defaultValue={access.phone} placeholder="06…" dir="ltr" />
            <Field label={d.auth.password} name="password" type="text" required dir="ltr" />
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Link href={base} className="btn-ghost">{d.dash.cancel}</Link>
            <SubmitButton>{d.driverApp.createAccess}</SubmitButton>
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
                    <td dir="ltr">{x.cin ?? "—"}</td>
                    <td><Link href={`/${locale}/dashboard/documents?driver=${x.id}`} className={`badge ${expired ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>{x.documents.length}{expired ? ` · ${expired} ${d.doc.expired}` : ""}</Link></td>
                    <td>
                      {x.user_id ? (
                        <form action={revokeDriverAccess} className="flex items-center gap-1">
                          <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                          <span className="badge bg-emerald-100 text-emerald-700" title={x.email ?? ""}>{d.driverApp.accessActive}</span>
                          <ConfirmButton message={d.dash.confirmDelete}>×</ConfirmButton>
                        </form>
                      ) : (
                        <Link href={`${base}?access=${x.id}`} className="btn-outline btn-sm">{d.driverApp.createAccess}</Link>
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
