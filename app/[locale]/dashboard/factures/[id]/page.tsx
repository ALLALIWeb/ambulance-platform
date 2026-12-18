import Link from "next/link";
import { notFound } from "next/navigation";
import { dashCtx } from "@/lib/dash";
import type { Invoice, InvoiceItem } from "@/lib/types";
import { setInvoiceStatus, convertQuote } from "../../actions";
import InvoiceDocument, { STATUS_CLS } from "@/components/dash/InvoiceDocument";
import DeleteForm from "@/components/dash/DeleteForm";
import { PrintButton, SubmitButton } from "@/components/ui/client";
import { PrinterIcon } from "@/components/icons";

export default async function InvoicePage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const p = await params;
  const { locale, d, supabase, company } = await dashCtx(Promise.resolve(p));
  const { data } = await supabase.from("invoices").select("*, invoice_items(*)").eq("id", p.id).eq("company_id", company.id).maybeSingle();
  if (!data) notFound();
  const { invoice_items, ...invoice } = data as Invoice & { invoice_items: InvoiceItem[] };
  const items = [...invoice_items].sort((a, b) => a.position - b.position);
  const t = d.invoice;
  const base = `/${locale}/dashboard/factures`;
  const nextStatuses = invoice.kind === "invoice" ? (["draft", "sent", "paid", "cancelled"] as const) : (["draft", "sent", "accepted", "cancelled"] as const);

  return (
    <>
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href={`${base}?kind=${invoice.kind}`} className="btn-ghost btn-sm">←</Link>
          <h1 className="text-xl font-bold" dir="ltr">{invoice.number}</h1>
          <span className={`badge ${STATUS_CLS[invoice.status]}`}>{t[`st_${invoice.status}` as keyof typeof t]}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <form action={setInvoiceStatus} className="flex flex-wrap gap-1">
            <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={invoice.id} />
            {nextStatuses.filter((s) => s !== invoice.status).map((s) => (
              <button key={s} name="status" value={s} className="btn-outline btn-sm">{t[`st_${s}`]}</button>
            ))}
          </form>
          {invoice.kind === "quote" && invoice.status !== "accepted" && (
            <form action={convertQuote}>
              <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={invoice.id} />
              <SubmitButton className="btn-outline btn-sm">{t.convert}</SubmitButton>
            </form>
          )}
          <Link href={`${base}/${invoice.id}/modifier`} className="btn-outline btn-sm">{d.dash.edit}</Link>
          <PrintButton><PrinterIcon className="h-4 w-4" />{t.print}</PrintButton>
        </div>
      </div>
      <InvoiceDocument company={company} invoice={invoice} items={items} />
      {invoice.status === "draft" && (
        <div className="no-print mt-4 text-end"><DeleteForm table="invoices" id={invoice.id} locale={locale} d={d} /></div>
      )}
    </>
  );
}
