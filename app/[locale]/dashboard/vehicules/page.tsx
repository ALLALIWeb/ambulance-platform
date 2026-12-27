import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { REQUIRED_VEHICLE_DOCS, VEHICLE_CATEGORIES, VEHICLE_STATUSES } from "@/lib/constants";
import type { Vehicle } from "@/lib/types";
import { oilChangeDone, saveVehicle, setVehicleStatus } from "../actions";
import { formatKm, oilState } from "@/lib/fleet";
import { t } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import { Field, Select, TextArea, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import { PlusIcon } from "@/components/icons";

type SP = Promise<{ edit?: string; new?: string }>;

export default async function Vehicles({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale, d, supabase, company } = await dashCtx(params, "admin");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/vehicules`;
  const { data } = await supabase.from("vehicles").select("*, documents(kind, expires_on)").eq("company_id", company.id).order("created_at");
  const vehicles = (data ?? []) as (Vehicle & { documents: { kind: string; expires_on: string | null }[] })[];
  const editing = sp.edit ? vehicles.find((v) => v.id === sp.edit) : undefined;
  const v = d.vehicle;
  const today = new Date().toISOString().slice(0, 10);
  const statusCls: Record<string, string> = { available: "bg-emerald-100 text-emerald-700", busy: "bg-blue-100 text-blue-700", maintenance: "bg-slate-200 text-slate-700" };

  return (
    <>
      <PageHeader title={d.dash.vehicles}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>

      {(sp.new || editing) && (
        <FormCard action={saveVehicle} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : d.dash.add}>
          <Field label={v.plate} name="plate" required defaultValue={editing?.plate} dir="ltr" />
          <Field label={v.brand} name="brand" defaultValue={editing?.brand} />
          <Field label={v.model} name="model" defaultValue={editing?.model} />
          <Field label={v.year} name="year" type="number" defaultValue={editing?.year} />
          <Select label={v.category} name="category" defaultValue={editing?.category ?? "transport"} options={VEHICLE_CATEGORIES.map((c) => ({ value: c, label: v[`cat_${c}`] }))} />
          <Select label={v.status} name="status" defaultValue={editing?.status ?? "available"} options={VEHICLE_STATUSES.map((s) => ({ value: s, label: v[`st_${s}`] }))} />
          <Field label={v.km} name="odometer_km" type="number" min="0" step="1" dir="ltr" placeholder={editing?.odometer_km != null ? String(Math.round(Number(editing.odometer_km))) : undefined} />
          <Field label={v.oilEvery} name="oil_every_km" type="number" min="1000" step="500" dir="ltr" defaultValue={editing?.oil_every_km ?? 10000} />
          <Field label={v.oilLast} name="oil_last_km" type="number" min="0" step="1" dir="ltr" defaultValue={editing?.oil_last_km != null ? Math.round(Number(editing.oil_last_km)) : undefined} />
          <p className="text-xs text-slate-500 sm:col-span-2 lg:col-span-3">{v.kmHelp}</p>
          <TextArea label={v.notes} name="notes" defaultValue={editing?.notes} className="sm:col-span-2 lg:col-span-3" />
        </FormCard>
      )}

      <p className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">{d.v1.requiredDocsHelp}</p>
      <div className="card overflow-x-auto">
        {vehicles.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{v.plate}</th><th>{v.brand}</th><th>{v.category}</th><th>{v.status}</th><th>{v.km}</th><th>{v.oil}</th><th>{v.docs}</th><th></th></tr></thead>
            <tbody>
              {vehicles.map((x) => {
                const expired = x.documents.filter((doc) => doc.expires_on && doc.expires_on < today).length;
                const oil = oilState(x);
                // Documents obligatoires manquants ou expirés : l'ambulance ne peut pas partir en course.
                const missing = REQUIRED_VEHICLE_DOCS.filter((k) => !x.documents.some((doc) => doc.kind === k && (!doc.expires_on || doc.expires_on >= today)));
                const oilCls = { unknown: "bg-slate-100 text-slate-600", ok: "bg-emerald-100 text-emerald-700", soon: "bg-amber-100 text-amber-800", due: "bg-red-100 text-red-700" }[oil.state];
                const oilLabel = oil.left === null ? v.oilUnknown : t(oil.state === "due" ? v.oilDue : oil.state === "soon" ? v.oilSoon : v.oilOk, { n: Math.abs(oil.left).toLocaleString("fr-FR") });
                return (
                  <tr key={x.id}>
                    <td className="font-semibold" dir="ltr">{x.plate}</td>
                    <td>{[x.brand, x.model, x.year].filter(Boolean).join(" ") || "—"}</td>
                    <td>{v[`cat_${x.category}` as keyof typeof v]}</td>
                    <td>
                      <form action={setVehicleStatus} className="flex items-center gap-1">
                        <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                        {VEHICLE_STATUSES.map((s) => (
                          <button key={s} name="status" value={s} className={`badge ${x.status === s ? statusCls[s] : "bg-white text-slate-400 ring-1 ring-slate-200 hover:text-slate-700"}`}>{v[`st_${s}`]}</button>
                        ))}
                      </form>
                    </td>
                    <td className="whitespace-nowrap" dir="ltr">
                      {formatKm(x.odometer_km, locale)}
                      {x.odometer_at && <div className="text-xs text-slate-400">{t(v.kmRead, { date: formatDate(x.odometer_at, locale) })}</div>}
                    </td>
                    <td className="whitespace-nowrap">
                      {oil.state === "unknown" ? <Link href={`${base}?edit=${x.id}`} className={`badge ${oilCls}`}>{oilLabel}</Link> : <span className={`badge ${oilCls}`}>{oilLabel}</span>}
                      {(oil.state === "due" || oil.state === "soon") && (
                        <form action={oilChangeDone} className="mt-1">
                          <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                          <button className="btn-ghost btn-sm">{v.oilDone}</button>
                        </form>
                      )}
                    </td>
                    <td>
                      <Link href={`/${locale}/dashboard/documents?vehicle=${x.id}`} className={`badge ${expired ? "bg-red-100 text-red-700" : "bg-slate-100 text-slate-700"}`}>
                        {x.documents.length}{expired ? ` · ${expired} ${d.doc.expired}` : ""}
                      </Link>
                      {missing.length > 0 && (
                        <Link href={`/${locale}/dashboard/documents?vehicle=${x.id}&new=1`} className={`mt-1 block text-xs font-semibold ${x.docs_required ? "text-red-700" : "text-amber-700"}`}>
                          {x.docs_required ? `⛔ ${d.v1.blocked}` : `⚠️ ${d.v1.missingDocs}`} : {missing.map((k) => d.doc[`k_${k}`]).join(", ")}
                        </Link>
                      )}
                    </td>
                    <td className="whitespace-nowrap text-end">
                      <Link href={`${base}?edit=${x.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                      <DeleteForm table="vehicles" id={x.id} locale={locale} d={d} />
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
