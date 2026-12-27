import type { Company, Invoice, InvoiceItem } from "@/lib/types";
import { amountInFrenchWords, formatMAD, invoiceTotals } from "@/lib/utils";

export const STATUS_CLS: Record<string, string> = {
  draft: "bg-slate-100 text-slate-600", sent: "bg-blue-100 text-blue-700", paid: "bg-emerald-100 text-emerald-700",
  accepted: "bg-violet-100 text-violet-700", cancelled: "bg-red-100 text-red-700",
};

const fmtDate = (d: string | null) => (d ? new Date(d + "T00:00:00").toLocaleDateString("fr-FR") : "—");

/** Document A4 imprimable (toujours en français, usage courant au Maroc) */
export default function InvoiceDocument({ company, invoice, items }: { company: Company; invoice: Invoice; items: InvoiceItem[] }) {
  const { ht, tva, ttc } = invoiceTotals(items, invoice.tva_rate);
  const title = { quote: "DEVIS", order: "BON DE COMMANDE", statement: "RELEVÉ DES TRANSPORTS", invoice: "FACTURE" }[invoice.kind] ?? "FACTURE";
  const legal = [
    company.ice && `ICE : ${company.ice}`, company.rc && `RC : ${company.rc}`, company.if_number && `IF : ${company.if_number}`,
    company.patente && `Patente : ${company.patente}`, company.cnss && `CNSS : ${company.cnss}`,
  ].filter(Boolean);

  return (
    <div dir="ltr" lang="fr" className="print-sheet card mx-auto max-w-[210mm] bg-white p-8 text-[13px] leading-relaxed text-slate-800 sm:p-12">
      <header className="flex items-start justify-between gap-6 border-b-2 border-brand-600 pb-6">
        <div>
          <div className="text-xl font-extrabold text-slate-900">{company.name}</div>
          {company.address && <div>{company.address}</div>}
          <div>Tél : {company.phone}{company.email ? ` · ${company.email}` : ""}</div>
          {company.license_number && <div>Autorisation transport sanitaire : {company.license_number}</div>}
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold tracking-wide text-brand-700">{title}</div>
          <div className="mt-1 font-semibold">N° {invoice.number}</div>
          <div>Date : {fmtDate(invoice.issue_date)}</div>
          {invoice.due_date && <div>Échéance : {fmtDate(invoice.due_date)}</div>}
        </div>
      </header>

      <section className="mt-6 flex justify-end">
        <div className="w-full max-w-sm rounded-lg border border-slate-200 p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Client</div>
          <div className="mt-1 font-bold text-slate-900">{invoice.client_name}</div>
          {invoice.client_address && <div>{invoice.client_address}</div>}
          {invoice.client_ice && <div>ICE : {invoice.client_ice}</div>}
        </div>
      </section>

      <table className="mt-6 w-full border-collapse">
        <thead>
          <tr className="bg-slate-900 text-left text-white">
            <th className="px-3 py-2 font-semibold">Désignation</th>
            <th className="w-16 px-3 py-2 text-right font-semibold">Qté</th>
            <th className="w-32 px-3 py-2 text-right font-semibold">P.U. HT</th>
            <th className="w-32 px-3 py-2 text-right font-semibold">Total HT</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.id} className="border-b border-slate-200">
              <td className="px-3 py-2">{it.description}</td>
              <td className="px-3 py-2 text-right">{Number(it.quantity)}</td>
              <td className="px-3 py-2 text-right">{formatMAD(it.unit_price)}</td>
              <td className="px-3 py-2 text-right">{formatMAD(Number(it.quantity) * Number(it.unit_price))}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="mt-4 flex justify-end">
        <dl className="w-full max-w-xs">
          <div className="flex justify-between py-1"><dt>Total HT</dt><dd>{formatMAD(ht)}</dd></div>
          <div className="flex justify-between py-1"><dt>TVA ({Number(invoice.tva_rate)} %)</dt><dd>{formatMAD(tva)}</dd></div>
          <div className="mt-1 flex justify-between rounded bg-brand-50 px-2 py-2 text-base font-extrabold text-brand-900"><dt>Total TTC</dt><dd>{formatMAD(ttc)}</dd></div>
        </dl>
      </section>

      <p className="mt-6">
        Arrêté{{ quote: " le présent devis", order: " le présent bon de commande", statement: " le présent relevé", invoice: "e la présente facture" }[invoice.kind] ?? "e la présente facture"} à la somme de : <strong>{amountInFrenchWords(Math.round(ttc * 100) / 100)} TTC</strong>.
      </p>
      {invoice.payment_method && <p className="mt-2">Mode de paiement : {invoice.payment_method}</p>}
      {invoice.notes && <p className="mt-2 whitespace-pre-line">{invoice.notes}</p>}

      <div className="mt-12 flex justify-end">
        <div className="w-56 border-t border-slate-400 pt-2 text-center text-xs text-slate-500">Cachet et signature</div>
      </div>

      <footer className="mt-10 border-t border-slate-200 pt-4 text-center text-[11px] text-slate-500">
        {company.invoice_footer && <div className="whitespace-pre-line">{company.invoice_footer}</div>}
        {legal.length > 0 && <div className="mt-1">{legal.join(" · ")}</div>}
      </footer>
    </div>
  );
}
