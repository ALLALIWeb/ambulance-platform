"use client";
import { useMemo, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { saveInvoice } from "@/app/[locale]/dashboard/actions";
import { SubmitButton } from "@/components/ui/client";
import { formatMAD, invoiceTotals } from "@/lib/utils";
import type { Locale } from "@/lib/constants";

type Line = { description: string; quantity: number | string; unit_price: number | string; trip_id?: string | null };
type ClientOpt = { id: string; name: string; ice: string | null; address: string | null };

export type InvoiceDraft = {
  id?: string; kind: "invoice" | "quote" | "order" | "statement"; client_id?: string | null; client_name?: string; client_ice?: string | null; client_address?: string | null;
  issue_date: string; due_date?: string | null; tva_rate: number; payment_method?: string | null; notes?: string | null; items: Line[];
};

export default function InvoiceEditor({ d, locale, clients, draft }: { d: Dict; locale: Locale; clients: ClientOpt[]; draft: InvoiceDraft }) {
  const t = d.invoice;
  const [items, setItems] = useState<Line[]>(draft.items.length ? draft.items : [{ description: "", quantity: 1, unit_price: 0 }]);
  const [tva, setTva] = useState<number | string>(draft.tva_rate);
  const [client, setClient] = useState({ id: draft.client_id ?? "", name: draft.client_name ?? "", ice: draft.client_ice ?? "", address: draft.client_address ?? "" });
  const totals = useMemo(() => invoiceTotals(items, Number(tva) || 0), [items, tva]);

  const update = (i: number, patch: Partial<Line>) => setItems((xs) => xs.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const pickClient = (id: string) => {
    const c = clients.find((x) => x.id === id);
    setClient(c ? { id: c.id, name: c.name, ice: c.ice ?? "", address: c.address ?? "" } : { ...client, id: "" });
  };

  return (
    <form action={saveInvoice} className="space-y-6">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="kind" value={draft.kind} />
      {draft.id && <input type="hidden" name="id" value={draft.id} />}
      <input type="hidden" name="client_id" value={client.id} />
      <input type="hidden" name="items" value={JSON.stringify(items.map((x) => ({ ...x, quantity: Number(x.quantity), unit_price: Number(x.unit_price) })))} />

      <section className="card grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="label">{t.pickClient}</label>
          <select className="input" value={client.id} onChange={(e) => pickClient(e.target.value)}>
            <option value="">—</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label">{t.clientName} <span className="text-brand-600">*</span></label>
          <input name="client_name" required className="input" value={client.name} onChange={(e) => setClient({ ...client, name: e.target.value })} />
        </div>
        <div>
          <label className="label">{t.clientIce}</label>
          <input name="client_ice" className="input" dir="ltr" value={client.ice} onChange={(e) => setClient({ ...client, ice: e.target.value })} />
        </div>
        <div className="sm:col-span-1 lg:col-span-3">
          <label className="label">{t.clientAddress}</label>
          <input name="client_address" className="input" value={client.address} onChange={(e) => setClient({ ...client, address: e.target.value })} />
        </div>
        <div><label className="label">{t.issueDate}</label><input type="date" name="issue_date" required defaultValue={draft.issue_date} className="input" /></div>
        <div><label className="label">{t.dueDate}</label><input type="date" name="due_date" defaultValue={draft.due_date ?? ""} className="input" /></div>
        <div><label className="label">{t.tva}</label><input type="number" step="0.01" min={0} name="tva_rate" value={tva} onChange={(e) => setTva(e.target.value)} className="input" /></div>
        <div><label className="label">{t.paymentMethod}</label><input name="payment_method" defaultValue={draft.payment_method ?? ""} className="input" placeholder="Virement, chèque, espèces…" /></div>
      </section>

      <section className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th className="w-1/2">{t.description}</th><th>{t.qty}</th><th>{t.unitPrice}</th><th>{t.lineTotal}</th><th></th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i}>
                <td><input required className="input" value={it.description} onChange={(e) => update(i, { description: e.target.value })} /></td>
                <td><input type="number" step="0.01" min={0.01} required className="input w-24" value={it.quantity} onChange={(e) => update(i, { quantity: e.target.value })} /></td>
                <td><input type="number" step="0.01" min={0} required className="input w-32" value={it.unit_price} onChange={(e) => update(i, { unit_price: e.target.value })} /></td>
                <td className="whitespace-nowrap font-semibold">{formatMAD(Number(it.quantity) * Number(it.unit_price), locale)}</td>
                <td>{items.length > 1 && <button type="button" onClick={() => setItems(items.filter((_, k) => k !== i))} className="btn-danger btn-sm">×</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-4 border-t border-slate-100 p-4 sm:flex-row sm:items-start sm:justify-between">
          <button type="button" onClick={() => setItems([...items, { description: "", quantity: 1, unit_price: 0 }])} className="btn-outline btn-sm">+ {t.addLine}</button>
          <dl className="w-full max-w-xs space-y-1 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">{t.totalHT}</dt><dd className="font-medium">{formatMAD(totals.ht, locale)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">{t.totalTVA} ({tva}%)</dt><dd className="font-medium">{formatMAD(totals.tva, locale)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-1 text-base"><dt className="font-bold">{t.totalTTC}</dt><dd className="font-extrabold">{formatMAD(totals.ttc, locale)}</dd></div>
          </dl>
        </div>
      </section>

      <section className="card p-6">
        <label className="label">{t.notes}</label>
        <textarea name="notes" rows={2} defaultValue={draft.notes ?? ""} className="input" />
      </section>

      <div className="flex justify-end"><SubmitButton>{d.dash.save}</SubmitButton></div>
    </form>
  );
}
