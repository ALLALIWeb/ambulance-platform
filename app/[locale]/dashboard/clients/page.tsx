import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import type { Client } from "@/lib/types";
import { saveClient } from "../actions";
import { Field, PageHeader, Empty, Select } from "@/components/ui/form";
import { CLIENT_KINDS } from "@/lib/constants";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { PlusIcon } from "@/components/icons";

export default async function Clients({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ edit?: string; new?: string }> }) {
  const { locale, d, supabase, company, access } = await dashCtx(params);
  const sp = await searchParams;
  const base = `/${locale}/dashboard/clients`;
  const { data } = await supabase.from("clients").select("*").eq("company_id", company.id).order("name");
  const clients = (data ?? []) as Client[];
  const editing = sp.edit ? clients.find((x) => x.id === sp.edit) : undefined;
  const t = d.client;
  return (
    <>
      <PageHeader title={d.dash.clients}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>
      {(sp.new || editing) && (
        <FormCard action={saveClient} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : d.dash.add}>
          <Field label={t.name} name="name" required defaultValue={editing?.name} />
          <Select label={d.v1.clientKind} name="kind" defaultValue={editing?.kind ?? "particulier"} options={CLIENT_KINDS.map((k) => ({ value: k, label: d.v1[`ck_${k}`] }))} />
          <Field label={t.phone} name="phone" defaultValue={editing?.phone} dir="ltr" />
          <Field label={t.email} name="email" type="email" defaultValue={editing?.email} dir="ltr" />
          <Field label={t.ice} name="ice" defaultValue={editing?.ice} dir="ltr" />
          <Field label={t.address} name="address" defaultValue={editing?.address} className="sm:col-span-2" />
        </FormCard>
      )}
      <div className="card overflow-x-auto">
        {clients.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{t.name}</th><th>{d.v1.clientKind}</th><th>{t.phone}</th><th>{t.ice}</th><th>{t.address}</th><th></th></tr></thead>
            <tbody>
              {clients.map((x) => (
                <tr key={x.id}>
                  <td className="font-semibold">{x.name}</td>
                  <td><span className="badge bg-slate-100 text-slate-700">{d.v1[`ck_${x.kind ?? "particulier"}` as keyof typeof d.v1] as string}</span></td>
                  <td dir="ltr">{x.phone ?? "—"}</td>
                  <td dir="ltr">{x.ice ?? "—"}</td>
                  <td className="max-w-xs truncate">{x.address ?? "—"}</td>
                  <td className="whitespace-nowrap text-end">
                    {access.account && x.kind !== "particulier" && <Link href={`/${locale}/dashboard/contrats?new=1&client=${x.id}`} className="btn-ghost btn-sm">{d.v1.newContract}</Link>}
                    {access.account && <Link href={`/${locale}/dashboard/factures/nouveau?client=${x.id}`} className="btn-ghost btn-sm">{d.invoice.newInvoice}</Link>}
                    <Link href={`${base}?edit=${x.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                    <DeleteForm table="clients" id={x.id} locale={locale} d={d} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
