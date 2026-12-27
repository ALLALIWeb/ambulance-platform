import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { AGREEMENTS, TRIP_SOURCES, TRIP_STATUSES } from "@/lib/constants";
import type { Trip } from "@/lib/types";
import { formatDateTime, formatMAD } from "@/lib/utils";
import { saveTrip } from "../actions";
import { Field, Select, TextArea, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { PlusIcon } from "@/components/icons";

type SP = Promise<{ edit?: string; new?: string; month?: string; err?: string }>;

export default async function Trips({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale, d, supabase, company } = await dashCtx(params, "dispatch");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/courses`;
  const month = /^\d{4}-\d{2}$/.test(sp.month ?? "") ? sp.month! : new Date().toISOString().slice(0, 7);
  const [y, m] = month.split("-").map(Number);
  const from = new Date(y, m - 1, 1).toISOString();
  const to = new Date(y, m, 1).toISOString();

  const [tripsRes, vRes, drRes, cRes, invoiced, kRes] = await Promise.all([
    supabase.from("trips").select("*").eq("company_id", company.id).gte("trip_date", from).lt("trip_date", to).order("trip_date", { ascending: false }),
    supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate"),
    supabase.from("drivers").select("id, full_name").eq("company_id", company.id).eq("active", true).order("full_name"),
    supabase.from("clients").select("id, name").eq("company_id", company.id).order("name"),
    supabase.from("invoice_items").select("trip_id, invoices!inner(company_id, kind)").eq("invoices.company_id", company.id).eq("invoices.kind", "invoice").not("trip_id", "is", null),
    supabase.from("contracts").select("id, kind, reference, clients(name)").eq("company_id", company.id).eq("active", true).order("created_at"),
  ]);
  const contracts = (kRes.data ?? []) as unknown as { id: string; kind: string; reference: string | null; clients: { name: string } | null }[];
  const v1 = d.v1;
  const trips = (tripsRes.data ?? []) as Trip[];
  const vehicles = (vRes.data ?? []) as { id: string; plate: string }[];
  const drivers = (drRes.data ?? []) as { id: string; full_name: string }[];
  const clients = (cRes.data ?? []) as { id: string; name: string }[];
  const invoicedIds = new Set((invoiced.data ?? []).map((r) => r.trip_id as string));
  let editing = sp.edit ? trips.find((x) => x.id === sp.edit) : undefined;
  if (sp.edit && !editing) {
    const { data } = await supabase.from("trips").select("*").eq("id", sp.edit).eq("company_id", company.id).maybeSingle();
    editing = (data as Trip) ?? undefined;
  }
  const t = d.trip;
  const total = trips.filter((x) => x.status === "done").reduce((s, x) => s + Number(x.amount), 0);
  const localInput = (iso?: string) => {
    const dt = iso ? new Date(iso) : new Date();
    return new Date(dt.getTime() - dt.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };
  const shift = (delta: number) => {
    const dt = new Date(y, m - 1 + delta, 1);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}`;
  };
  const statusCls: Record<string, string> = { planned: "bg-blue-100 text-blue-700", in_progress: "bg-amber-100 text-amber-800", done: "bg-emerald-100 text-emerald-700", cancelled: "bg-slate-100 text-slate-500" };

  return (
    <>
      <PageHeader title={d.dash.trips}>
        <Link href={`${base}?new=1&month=${month}`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>

      {sp.err === "docs" && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{v1.err_docs}</p>}
      {(sp.new || editing) && (
        <FormCard action={saveTrip} locale={locale} id={editing?.id} cancelHref={`${base}?month=${month}`} d={d} title={editing ? d.dash.edit : d.dash.add}>
          <Field label={t.date} name="trip_date" type="datetime-local" required defaultValue={localInput(editing?.trip_date)} />
          <Field label={t.pickup} name="pickup" required defaultValue={editing?.pickup} />
          <Field label={t.dropoff} name="dropoff" required defaultValue={editing?.dropoff} />
          <Field label={t.distance} name="distance_km" type="number" step="0.1" defaultValue={editing?.distance_km} />
          <Field label={t.amount} name="amount" type="number" step="0.01" min={0} required defaultValue={editing?.amount ?? ""} />
          <Select label={t.status} name="status" defaultValue={editing?.status ?? "done"} options={TRIP_STATUSES.map((s) => ({ value: s, label: t[`st_${s}`] }))} />
          <Select label={t.vehicle} name="vehicle_id" emptyLabel={t.none} defaultValue={editing?.vehicle_id} options={vehicles.map((v) => ({ value: v.id, label: v.plate }))} />
          <Select label={t.driver} name="driver_id" emptyLabel={t.none} defaultValue={editing?.driver_id} options={drivers.map((v) => ({ value: v.id, label: v.full_name }))} />
          <Select label={t.client} name="client_id" emptyLabel={t.none} defaultValue={editing?.client_id} options={clients.map((v) => ({ value: v.id, label: v.name }))} />
          <Field label={t.contactName} name="contact_name" defaultValue={editing?.contact_name} />
          <Field label={t.contactPhone} name="contact_phone" type="tel" defaultValue={editing?.contact_phone} dir="ltr" />
          <Select label={v1.agreement} name="agreement" defaultValue={editing?.agreement ?? "direct"} options={AGREEMENTS.map((a) => ({ value: a, label: v1[`ag_${a}`] }))} />
          <Select label={v1.contract} name="contract_id" emptyLabel={t.none} defaultValue={editing?.contract_id} options={contracts.map((k) => ({ value: k.id, label: `${v1[`ag_${k.kind}` as keyof typeof v1]} · ${k.clients?.name ?? "—"}${k.reference ? ` · ${k.reference}` : ""}` }))} />
          <Select label={v1.source} name="source" emptyLabel={t.none} defaultValue={editing?.source} options={TRIP_SOURCES.map((x) => ({ value: x, label: v1[`src_${x}`] }))} />
          <Field label={v1.pecNumber} name="pec_number" defaultValue={editing?.pec_number} dir="ltr" />
          {editing?.cash_received_at && <p className="self-end text-sm font-semibold text-emerald-700">💵 {v1.cashDone} · {formatMAD(editing.cash_amount ?? editing.amount, locale)}</p>}
          {editing?.pec_photo_path && <p className="self-end text-sm font-semibold text-emerald-700">📄 {v1.pecPhotoDone}</p>}
          <TextArea label={t.notes} name="notes" defaultValue={editing?.notes} className="sm:col-span-2 lg:col-span-3" />
        </FormCard>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Link href={`${base}?month=${shift(-1)}`} className="btn-outline btn-sm">‹</Link>
          <span className="min-w-24 text-center font-semibold" dir="ltr">{month}</span>
          <Link href={`${base}?month=${shift(1)}`} className="btn-outline btn-sm">›</Link>
        </div>
        <div className="text-sm text-slate-600">{trips.length} · <span className="font-bold text-slate-900">{formatMAD(total, locale)}</span></div>
      </div>

      <form action={`/${locale}/dashboard/factures/nouveau`} method="GET" className="card overflow-x-auto">
        {trips.length === 0 ? <Empty text={d.dash.empty} /> : (
          <>
            <table className="table">
              <thead><tr><th></th><th>{t.date}</th><th>{t.pickup} → {t.dropoff}</th><th>{t.vehicle}</th><th>{t.client}</th><th>{v1.agreement}</th><th>{t.amount}</th><th>{t.status}</th><th></th></tr></thead>
              <tbody>
                {trips.map((x) => (
                  <tr key={x.id}>
                    <td>{!invoicedIds.has(x.id) && x.status === "done" && <input type="checkbox" name="trips" value={x.id} className="h-4 w-4 rounded border-slate-300" />}</td>
                    <td className="whitespace-nowrap">{formatDateTime(x.trip_date, locale)}</td>
                    <td className="max-w-xs"><span className="line-clamp-2">{x.pickup} → {x.dropoff}</span></td>
                    <td dir="ltr">{vehicles.find((v) => v.id === x.vehicle_id)?.plate ?? "—"}</td>
                    <td>{clients.find((c) => c.id === x.client_id)?.name ?? "—"}</td>
                    <td className="whitespace-nowrap text-xs">
                      {v1[`ag_${x.agreement ?? "direct"}` as keyof typeof v1] as string}
                      {x.source && <div className="text-slate-500">{v1[`src_${x.source}` as keyof typeof v1] as string}</div>}
                      {x.created_by_driver && <div className="text-amber-700">{v1.byDriver}</div>}
                      {x.agreement === "assistance" && <div className={x.pec_number ? "text-emerald-700" : "text-red-600"}>PEC {x.pec_number ?? v1.pecMissing}</div>}
                    </td>
                    <td className="whitespace-nowrap font-semibold">{formatMAD(x.amount, locale)}{x.cash_received_at && <div className="text-xs font-normal text-emerald-700">💵 {v1.cashShort}</div>}</td>
                    <td>
                      <span className={`badge ${statusCls[x.status]}`}>{t[`st_${x.status}` as keyof typeof t]}</span>
                      {invoicedIds.has(x.id) && <span className="badge ms-1 bg-violet-100 text-violet-700">{d.invoice.invoice}</span>}
                    </td>
                    <td className="whitespace-nowrap text-end">
                      <Link href={`${base}?edit=${x.id}&month=${month}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-end border-t border-slate-100 p-4">
              <button className="btn-dark btn-sm">{t.invoiceSelected}</button>
            </div>
          </>
        )}
      </form>
      {editing && (
        <div className="mt-4 text-end"><DeleteForm table="trips" id={editing.id} locale={locale} d={d} /></div>
      )}
    </>
  );
}
