import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { CONTRACT_KINDS, planForFleet } from "@/lib/constants";
import type { Contract } from "@/lib/types";
import { t as fill } from "@/lib/i18n";
import { formatDate, formatMAD } from "@/lib/utils";
import { generateMonth, makeContractOrder, saveContract } from "../actions";
import { Field, Select, TextArea, Checkbox, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { SubmitButton } from "@/components/ui/client";
import { PlusIcon } from "@/components/icons";

type SP = Promise<{ edit?: string; new?: string; client?: string; err?: string; generated?: string; month?: string }>;

export default async function Contracts({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale, d, supabase, company } = await dashCtx(params, "account");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/contrats`;
  const v1 = d.v1;
  const [kRes, cRes, vRes, pRes] = await Promise.all([
    supabase.from("contracts").select("*, clients(name), invoices!contracts_order_fk(id, number)").eq("company_id", company.id).order("active", { ascending: false }).order("created_at", { ascending: false }),
    supabase.from("clients").select("id, name, kind").eq("company_id", company.id).order("name"),
    supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate"),
    supabase.from("contract_periods").select("contract_id, period, invoice_id").order("period", { ascending: false }).limit(200),
  ]);
  type Row = Contract & { clients: { name: string } | null; invoices: { id: string; number: string } | null };
  const contracts = (kRes.data ?? []) as unknown as Row[];
  const clients = (cRes.data ?? []) as { id: string; name: string; kind: string }[];
  const vehicles = (vRes.data ?? []) as { id: string; plate: string }[];
  const periods = (pRes.data ?? []) as { contract_id: string; period: string; invoice_id: string | null }[];
  const editing = sp.edit ? contracts.find((x) => x.id === sp.edit) : undefined;
  const paid = planForFleet(vehicles.length).paid;
  // Mois à facturer : le mois dernier par défaut.
  const now = new Date();
  const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, "0")}`;
  const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  return (
    <>
      <PageHeader title={v1.contracts}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{v1.newContract}</Link>
      </PageHeader>
      <p className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">{v1.contractsHelp}</p>
      {sp.err && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{sp.err === "plan" ? v1.paidOnly : sp.err === "amount" ? v1.err_amount : v1.err_dates}</p>}
      {sp.generated && <p className="mb-4 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700">{fill(v1.generated, { n: sp.generated, month: sp.month ?? "" })} <Link href={`/${locale}/dashboard/factures`} className="underline">{d.dash.invoices}</Link></p>}

      {(sp.new || editing) && (
        <FormCard action={saveContract} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : v1.newContract}>
          <Select label={v1.contractKind} name="kind" required defaultValue={editing?.kind ?? "convention"} options={CONTRACT_KINDS.map((k) => ({ value: k, label: v1[`ag_${k}`] }))} />
          <Select label={d.trip.client} name="client_id" required defaultValue={editing?.client_id ?? sp.client} emptyLabel="" options={clients.map((c) => ({ value: c.id, label: `${c.name} · ${v1[`ck_${c.kind}` as keyof typeof v1] as string}` }))} />
          <Field label={v1.reference} name="reference" defaultValue={editing?.reference} dir="ltr" />
          <Field label={v1.startsOn} name="starts_on" type="date" required defaultValue={editing?.starts_on ?? now.toISOString().slice(0, 10)} dir="ltr" />
          <Field label={v1.endsOn} name="ends_on" type="date" defaultValue={editing?.ends_on} dir="ltr" />
          <Field label={v1.monthlyAmount} name="monthly_amount" type="number" min={0} step="0.01" defaultValue={editing?.monthly_amount} dir="ltr" />
          <Select label={v1.rentedVehicle} name="vehicle_id" emptyLabel="—" defaultValue={editing?.vehicle_id} options={vehicles.map((v) => ({ value: v.id, label: v.plate }))} />
          <div className="flex flex-col justify-end gap-2 pb-2">
            <Checkbox label={v1.withDriver} name="with_driver" defaultChecked={editing?.with_driver ?? true} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="active" value="off" defaultChecked={editing ? !editing.active : false} className="h-4 w-4 rounded border-slate-300" />{v1.ended}</label>
          </div>
          <p className="text-xs text-slate-500 sm:col-span-2 lg:col-span-3">{v1.rentalHelp}</p>
          <TextArea label={d.trip.notes} name="notes" defaultValue={editing?.notes} className="sm:col-span-2 lg:col-span-3" />
        </FormCard>
      )}

      <section className="card mb-6 flex flex-wrap items-end justify-between gap-4 p-5">
        <div>
          <h2 className="font-bold">{v1.monthInvoices}</h2>
          <p className="text-sm text-slate-600">{paid ? v1.monthInvoicesHelp : v1.paidOnly}</p>
        </div>
        {paid && (
          <form action={generateMonth} className="flex items-end gap-2">
            <input type="hidden" name="locale" value={locale} />
            <div><label className="label" htmlFor="month">{v1.month}</label><input id="month" name="month" type="month" defaultValue={lastMonth} max={thisMonth} className="input" dir="ltr" /></div>
            <SubmitButton>{v1.generate}</SubmitButton>
          </form>
        )}
      </section>

      <div className="card overflow-x-auto">
        {contracts.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{d.trip.client}</th><th>{v1.contractKind}</th><th>{v1.period}</th><th>{v1.monthlyAmount}</th><th>{v1.lastInvoiced}</th><th></th></tr></thead>
            <tbody>
              {contracts.map((k) => {
                const lastP = periods.find((p) => p.contract_id === k.id && p.invoice_id);
                return (
                  <tr key={k.id} className={k.active ? "" : "opacity-60"}>
                    <td className="font-semibold">{k.clients?.name ?? "—"}{k.reference && <div className="text-xs font-normal text-slate-500" dir="ltr">{k.reference}</div>}</td>
                    <td><span className="badge bg-violet-100 text-violet-700">{v1[`ag_${k.kind}`]}</span>{!k.active && <span className="badge ms-1 bg-slate-100 text-slate-500">{v1.ended}</span>}</td>
                    <td className="whitespace-nowrap text-sm">{formatDate(k.starts_on, locale)} → {k.ends_on ? formatDate(k.ends_on, locale) : "…"}</td>
                    <td className="whitespace-nowrap">{k.monthly_amount != null ? formatMAD(k.monthly_amount, locale) : v1.perTrip}</td>
                    <td className="whitespace-nowrap text-sm">{lastP ? <Link href={`/${locale}/dashboard/factures/${lastP.invoice_id}`} className="text-brand-700 hover:underline">{lastP.period.slice(0, 7)}</Link> : "—"}</td>
                    <td className="whitespace-nowrap text-end">
                      {k.kind === "location" && (k.invoices
                        ? <Link href={`/${locale}/dashboard/factures/${k.invoices.id}`} className="btn-ghost btn-sm" dir="ltr">{k.invoices.number}</Link>
                        : <form action={makeContractOrder} className="inline"><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={k.id} /><button className="btn-ghost btn-sm">{v1.makeOrder}</button></form>)}
                      <Link href={`${base}?edit=${k.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                      <DeleteForm table="contracts" id={k.id} locale={locale} d={d} />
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
