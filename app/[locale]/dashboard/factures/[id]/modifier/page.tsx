import { notFound } from "next/navigation";
import { dashCtx } from "@/lib/dash";
import type { Invoice, InvoiceItem } from "@/lib/types";
import InvoiceEditor from "@/components/dash/InvoiceEditor";
import { PageHeader } from "@/components/ui/form";

export default async function EditInvoice({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const p = await params;
  const { locale, d, supabase, company } = await dashCtx(Promise.resolve(p), "account");
  const [{ data }, { data: clients }] = await Promise.all([
    supabase.from("invoices").select("*, invoice_items(*)").eq("id", p.id).eq("company_id", company.id).maybeSingle(),
    supabase.from("clients").select("id, name, ice, address").eq("company_id", company.id).order("name"),
  ]);
  if (!data) notFound();
  const inv = data as Invoice & { invoice_items: InvoiceItem[] };
  return (
    <>
      <PageHeader title={`${d.dash.edit} · ${inv.number}`} />
      <InvoiceEditor d={d} locale={locale} clients={clients ?? []} draft={{
        ...inv,
        items: [...inv.invoice_items].sort((a, b) => a.position - b.position).map((x) => ({ description: x.description, quantity: x.quantity, unit_price: x.unit_price, trip_id: x.trip_id })),
      }} />
    </>
  );
}
