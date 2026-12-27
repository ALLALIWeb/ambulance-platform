import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { formatDate, formatMAD, invoiceTotals } from "@/lib/utils";
import { PageHeader, Empty } from "@/components/ui/form";
import { PlusIcon } from "@/components/icons";
import { STATUS_CLS } from "@/components/dash/InvoiceDocument";


export default async function Invoices({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ kind?: string }> }) {
  const { locale, d, supabase, company } = await dashCtx(params, "account");
  const { kind = "invoice" } = await searchParams;
  const k = (["quote", "order", "statement"] as const).find((x) => x === kind) ?? "invoice";
  const base = `/${locale}/dashboard/factures`;
  const { data } = await supabase.from("invoices").select("*, invoice_items(quantity, unit_price)")
    .eq("company_id", company.id).eq("kind", k).order("issue_date", { ascending: false }).order("number", { ascending: false }).limit(200);
  const rows = data ?? [];
  const t = d.invoice;

  return (
    <>
      <PageHeader title={d.dash.invoices}>
        <Link href={`${base}/nouveau?kind=quote`} className="btn-outline"><PlusIcon className="h-4 w-4" />{t.newQuote}</Link>
        <Link href={`${base}/nouveau`} className="btn-primary"><PlusIcon className="h-4 w-4" />{t.newInvoice}</Link>
      </PageHeader>
      <div className="mb-4 flex gap-2">
        {(["invoice", "quote", "order", "statement"] as const).map((x) => (
          <Link key={x} href={`${base}?kind=${x}`} className={`badge px-3 py-1.5 text-sm ${k === x ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}>{x === "order" ? d.v1.orders : x === "statement" ? d.v1.statements : t[x]}</Link>
        ))}
      </div>
      <div className="card overflow-x-auto">
        {rows.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{t.number}</th><th>{t.issueDate}</th><th>{t.client}</th><th>{t.totalTTC}</th><th>{t.status}</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50">
                  <td><Link href={`${base}/${r.id}`} className="font-semibold text-brand-700 hover:underline" dir="ltr">{r.number}</Link></td>
                  <td>{formatDate(r.issue_date, locale)}</td>
                  <td>{r.client_name}</td>
                  <td className="whitespace-nowrap font-semibold">{formatMAD(invoiceTotals(r.invoice_items ?? [], r.tva_rate).ttc, locale)}</td>
                  <td><span className={`badge ${STATUS_CLS[r.status]}`}>{t[`st_${r.status}` as keyof typeof t]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
