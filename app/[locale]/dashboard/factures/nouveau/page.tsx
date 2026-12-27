import { dashCtx } from "@/lib/dash";
import { formatDate } from "@/lib/utils";
import InvoiceEditor from "@/components/dash/InvoiceEditor";
import { PageHeader } from "@/components/ui/form";

type SP = Promise<{ kind?: string; client?: string; trips?: string | string[] }>;

export default async function NewInvoice({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale, d, supabase, company } = await dashCtx(params, "account");
  const sp = await searchParams;
  const kind = sp.kind === "quote" ? "quote" : "invoice";
  const tripIds = ([] as string[]).concat(sp.trips ?? []).filter((x) => /^[0-9a-f-]{36}$/.test(x));

  const { data: clients } = await supabase.from("clients").select("id, name, ice, address").eq("company_id", company.id).order("name");
  const { data: trips } = tripIds.length
    ? await supabase.from("trips").select("id, trip_date, pickup, dropoff, amount, client_id").eq("company_id", company.id).in("id", tripIds).order("trip_date")
    : { data: [] as { id: string; trip_date: string; pickup: string; dropoff: string; amount: number; client_id: string | null }[] };

  const clientId = sp.client ?? trips?.find((x) => x.client_id)?.client_id ?? null;
  const client = clients?.find((c) => c.id === clientId);
  const items = (trips ?? []).map((x) => ({
    description: `Transport sanitaire ${formatDate(x.trip_date, "fr")} : ${x.pickup} → ${x.dropoff}`,
    quantity: 1,
    unit_price: Math.round((Number(x.amount) / (1 + Number(company.default_tva_rate) / 100)) * 100) / 100,
    trip_id: x.id,
  }));

  return (
    <>
      <PageHeader title={kind === "quote" ? d.invoice.newQuote : d.invoice.newInvoice} />
      <InvoiceEditor
        d={d}
        locale={locale}
        clients={clients ?? []}
        draft={{
          kind,
          client_id: client?.id ?? null, client_name: client?.name ?? "", client_ice: client?.ice, client_address: client?.address,
          issue_date: new Date().toISOString().slice(0, 10),
          tva_rate: Number(company.default_tva_rate),
          items,
        }}
      />
    </>
  );
}
