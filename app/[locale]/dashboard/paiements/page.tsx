import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { t } from "@/lib/i18n";
import { PAYMENT_ALERT_DAYS, PAYMENT_CATEGORIES, PAYMENT_REPEATS } from "@/lib/constants";
import type { Payment } from "@/lib/types";
import { daysUntil, formatDate, formatMAD } from "@/lib/utils";
import { markPaymentPaid, savePayment } from "../actions";
import { Field, Select, TextArea, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { SubmitButton } from "@/components/ui/client";
import { PlusIcon } from "@/components/icons";

export default async function Payments({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ edit?: string; new?: string }> }) {
  const { locale, d, supabase, company } = await dashCtx(params, "account");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/paiements`;
  const since = new Date(Date.now() - 60 * 86_400_000).toISOString().slice(0, 10);
  const { data } = await supabase.from("payments").select("*").eq("company_id", company.id)
    .or(`paid_on.is.null,paid_on.gte.${since}`).order("due_on");
  const all = (data ?? []) as Payment[];
  const { data: vData } = await supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate");
  const vehicles = (vData ?? []) as { id: string; plate: string }[];
  const open = all.filter((x) => !x.paid_on);
  const paid = all.filter((x) => x.paid_on).sort((a, b) => b.paid_on!.localeCompare(a.paid_on!)).slice(0, 15);
  const editing = sp.edit ? all.find((x) => x.id === sp.edit) : undefined;
  const p = d.payment;
  const total30 = open.filter((x) => (daysUntil(x.due_on) ?? 0) <= 30).reduce((s, x) => s + Number(x.amount ?? 0), 0);

  return (
    <>
      <PageHeader title={p.title}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>
      <p className="-mt-2 mb-4 text-sm text-slate-600">{p.intro}</p>

      {(sp.new || editing) && (
        <FormCard action={savePayment} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : d.dash.add}>
          <Field label={p.label} name="label" required defaultValue={editing?.label} />
          <Field label={p.payee} name="payee" defaultValue={editing?.payee} />
          <Field label={p.amount} name="amount" type="number" min="0" step="0.01" dir="ltr" defaultValue={editing?.amount} />
          <Field label={p.due_on} name="due_on" type="date" required dir="ltr" defaultValue={editing?.due_on} />
          <Select label={p.repeat} name="repeat" defaultValue={editing?.repeat ?? "none"} options={PAYMENT_REPEATS.map((r) => ({ value: r, label: p[`r_${r}`] }))} />
          <Select label={d.v1.category} name="category" emptyLabel="—" defaultValue={editing?.category} options={PAYMENT_CATEGORIES.map((c) => ({ value: c, label: d.v1[`cat_${c}`] }))} />
          <Select label={d.v1.forVehicle} name="vehicle_id" emptyLabel="—" defaultValue={editing?.vehicle_id} options={vehicles.map((v) => ({ value: v.id, label: v.plate }))} />
          <TextArea label={p.notes} name="notes" defaultValue={editing?.notes} className="sm:col-span-2 lg:col-span-3" />
        </FormCard>
      )}

      <div className="card mb-4 flex items-center justify-between p-5">
        <span className="text-sm text-slate-500">{p.total30}</span>
        <span className="text-2xl font-extrabold">{formatMAD(total30, locale)}</span>
      </div>

      <div className="card overflow-x-auto">
        {open.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{p.due_on}</th><th>{p.label}</th><th>{p.payee}</th><th>{p.amount}</th><th>{p.repeat}</th><th></th></tr></thead>
            <tbody>
              {open.map((x) => {
                const n = daysUntil(x.due_on) ?? 0;
                const cls = n < 0 ? "bg-red-100 text-red-700" : n <= PAYMENT_ALERT_DAYS ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-700";
                const label = n < 0 ? t(d.dash.payLate, { n: -n }) : n === 0 ? d.dash.payToday : t(d.dash.payIn, { n });
                return (
                  <tr key={x.id}>
                    <td className="whitespace-nowrap"><div>{formatDate(x.due_on, locale)}</div><span className={`badge ${cls}`}>{label}</span></td>
                    <td className="font-semibold">{x.label}</td>
                    <td>{x.payee ?? "—"}</td>
                    <td className="whitespace-nowrap">{x.amount != null ? formatMAD(x.amount, locale) : "—"}</td>
                    <td>{p[`r_${x.repeat}`]}</td>
                    <td className="whitespace-nowrap text-end">
                      <form action={markPaymentPaid} className="inline">
                        <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                        <SubmitButton className="btn btn-sm bg-emerald-600 text-white hover:bg-emerald-700">{p.markPaid}</SubmitButton>
                      </form>
                      <Link href={`${base}?edit=${x.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                      <DeleteForm table="payments" id={x.id} locale={locale} d={d} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {paid.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-2 font-bold text-slate-500">{p.recent}</h2>
          <ul className="card divide-y divide-slate-100 text-sm">
            {paid.map((x) => (
              <li key={x.id} className="flex items-center justify-between gap-3 p-3">
                <span>{x.label}{x.payee ? ` · ${x.payee}` : ""}</span>
                <span className="text-slate-500">{x.amount != null ? `${formatMAD(x.amount, locale)} · ` : ""}{t(p.paidOn, { date: formatDate(x.paid_on, locale) })}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
