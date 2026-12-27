import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { DOCUMENT_KINDS } from "@/lib/constants";
import type { DocumentRow } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { saveDocument } from "../actions";
import { Field, TextArea, PageHeader, Empty } from "@/components/ui/form";
import FormCard from "@/components/dash/FormCard";
import DeleteForm from "@/components/dash/DeleteForm";
import DocStatus, { docState } from "@/components/dash/DocStatus";
import { PlusIcon } from "@/components/icons";

type SP = Promise<{ edit?: string; new?: string; vehicle?: string; driver?: string; state?: string; err?: string }>;

export default async function Documents({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: SP }) {
  const { locale, d, supabase, company } = await dashCtx(params, "admin");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/documents`;

  const [docsRes, vRes, drRes] = await Promise.all([
    supabase.from("documents").select("*").eq("company_id", company.id).order("expires_on", { ascending: true, nullsFirst: false }),
    supabase.from("vehicles").select("id, plate").eq("company_id", company.id).order("plate"),
    supabase.from("drivers").select("id, full_name").eq("company_id", company.id).order("full_name"),
  ]);
  const vehicles = (vRes.data ?? []) as { id: string; plate: string }[];
  const drivers = (drRes.data ?? []) as { id: string; full_name: string }[];
  let docs = (docsRes.data ?? []) as DocumentRow[];
  const editing = sp.edit ? docs.find((x) => x.id === sp.edit) : undefined;

  if (sp.vehicle) docs = docs.filter((x) => x.vehicle_id === sp.vehicle);
  if (sp.driver) docs = docs.filter((x) => x.driver_id === sp.driver);
  if (sp.state) docs = docs.filter((x) => docState(x.expires_on).state === sp.state);

  // URLs signées (1 h) pour consulter les fichiers privés
  const paths = docs.map((x) => x.file_path).filter(Boolean) as string[];
  const signed = paths.length ? (await supabase.storage.from("documents").createSignedUrls(paths, 3600)).data ?? [] : [];
  const urlOf = (p: string | null) => signed.find((s) => s.path === p)?.signedUrl;

  const ownerName = (x: DocumentRow) =>
    x.vehicle_id ? vehicles.find((v) => v.id === x.vehicle_id)?.plate : drivers.find((v) => v.id === x.driver_id)?.full_name;
  const defaultOwner = editing
    ? editing.vehicle_id ? `v:${editing.vehicle_id}` : `d:${editing.driver_id}`
    : sp.vehicle ? `v:${sp.vehicle}` : sp.driver ? `d:${sp.driver}` : "";
  const t = d.doc;
  const filters = [
    { key: "", label: d.dash.all },
    { key: "expired", label: t.expired },
    { key: "soon", label: t.soon },
    { key: "ok", label: t.ok },
  ];

  return (
    <>
      <PageHeader title={d.dash.documents}>
        <Link href={`${base}?new=1${sp.vehicle ? `&vehicle=${sp.vehicle}` : ""}${sp.driver ? `&driver=${sp.driver}` : ""}`} className="btn-primary"><PlusIcon className="h-4 w-4" />{d.dash.add}</Link>
      </PageHeader>

      {sp.err === "expiry" && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{d.v1.err_expiry}</p>}
      {(sp.new || editing) && (
        <FormCard action={saveDocument} locale={locale} id={editing?.id} cancelHref={base} d={d} title={editing ? d.dash.edit : d.dash.add} multipart>
          <div>
            <label className="label" htmlFor="owner">{t.owner} <span className="text-brand-600">*</span></label>
            <select id="owner" name="owner" required defaultValue={defaultOwner} className="input">
              <option value="" disabled>—</option>
              <optgroup label={t.vehicle}>{vehicles.map((v) => <option key={v.id} value={`v:${v.id}`}>{v.plate}</option>)}</optgroup>
              <optgroup label={t.driver}>{drivers.map((v) => <option key={v.id} value={`d:${v.id}`}>{v.full_name}</option>)}</optgroup>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="kind">{t.kind} <span className="text-brand-600">*</span></label>
            <select id="kind" name="kind" required defaultValue={editing?.kind ?? "assurance"} className="input">
              {DOCUMENT_KINDS.map((k) => <option key={k} value={k}>{t[`k_${k}`]}</option>)}
            </select>
          </div>
          <Field label={t.reference} name="reference" defaultValue={editing?.reference} dir="ltr" />
          <Field label={t.issued_on} name="issued_on" type="date" defaultValue={editing?.issued_on} />
          <Field label={t.expires_on} name="expires_on" type="date" defaultValue={editing?.expires_on} />
          <Field label={t.file} name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" />
          <TextArea label={t.notes} name="notes" defaultValue={editing?.notes} className="sm:col-span-2 lg:col-span-3" />
        </FormCard>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link key={f.key} href={f.key ? `${base}?state=${f.key}` : base}
            className={`badge px-3 py-1.5 text-sm ${(sp.state ?? "") === f.key ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"}`}>{f.label}</Link>
        ))}
      </div>

      <div className="card overflow-x-auto">
        {docs.length === 0 ? <Empty text={d.dash.empty} /> : (
          <table className="table">
            <thead><tr><th>{t.kind}</th><th>{t.owner}</th><th>{t.reference}</th><th>{t.expires_on}</th><th></th><th></th></tr></thead>
            <tbody>
              {docs.map((x) => {
                const url = urlOf(x.file_path);
                return (
                  <tr key={x.id}>
                    <td className="font-semibold">{t[`k_${x.kind}` as keyof typeof t]}</td>
                    <td>{ownerName(x) ?? "—"}</td>
                    <td dir="ltr">{x.reference ?? "—"}</td>
                    <td>{formatDate(x.expires_on, locale)}</td>
                    <td><DocStatus expires={x.expires_on} d={d} /></td>
                    <td className="whitespace-nowrap text-end">
                      {url && <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost btn-sm">{t.viewFile}</a>}
                      <Link href={`${base}?edit=${x.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                      <DeleteForm table="documents" id={x.id} locale={locale} d={d} />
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
