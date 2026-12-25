"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { sendReport, type ReportState } from "@/app/[locale]/(public)/report-action";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";

export default function ReportForm({ companyId, unverified, d, locale }: { companyId: string; unverified: boolean; d: Dict; locale: Locale }) {
  const r = d.report;
  const [state, action, pending] = useActionState<ReportState, FormData>(sendReport, {});
  const kinds = unverified ? (["claim", "remove", "wrong_info", "closed"] as const) : (["wrong_info", "closed"] as const);
  const [kind, setKind] = useState<string>(kinds[0]);
  // Contrôlés : le formulaire garde ce qui a été écrit quand le serveur renvoie une erreur.
  const [v, setV] = useState({ name: "", phone: "", message: "" });
  const field = (k: keyof typeof v) => ({ name: k, value: v[k], onChange: (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value }) });
  if (state.ok) {
    return (
      <div role="status" className="card mt-4 space-y-3 p-5 text-sm">
        <p className="font-semibold text-emerald-800">{r.ok}</p>
        {state.claim && <Link href={`/${locale}/inscription`} className="btn-primary w-full">{r.register}</Link>}
      </div>
    );
  }
  const owner = kind === "claim" || kind === "remove";
  return (
    <details className="card mt-4 p-5 text-sm">
      <summary className="min-h-6 cursor-pointer font-semibold">{r.open}</summary>
      <form action={action} className="mt-4 space-y-3">
        <input type="hidden" name="company" value={companyId} />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div>
          <label className="label" htmlFor="report-kind">{r.kind}</label>
          <select id="report-kind" name="kind" value={kind} onChange={(e) => setKind(e.target.value)} className="input !text-base">
            {kinds.map((k) => <option key={k} value={k}>{r[`k_${k}`]}</option>)}
          </select>
        </div>
        <div><label className="label" htmlFor="report-name">{r.name}</label><input id="report-name" {...field("name")} maxLength={80} required={owner} autoComplete="name" className="input !text-base" /></div>
        <div>
          <label className="label" htmlFor="report-phone">{r.phone}</label>
          <input id="report-phone" {...field("phone")} type="tel" dir="ltr" required={owner} autoComplete="tel" aria-describedby="report-phone-help" className="input !text-base" />
          <p id="report-phone-help" className="mt-1 text-xs text-slate-600">{r.phoneHelp}</p>
        </div>
        <div><label className="label" htmlFor="report-message">{r.message}</label><textarea id="report-message" {...field("message")} rows={2} maxLength={500} className="input !text-base" /></div>
        {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{r[`e_${state.error}`]}</p>}
        <p className="text-xs text-slate-600">{r.privacy}</p>
        <button disabled={pending} className="btn-dark w-full">{pending ? "…" : r.send}</button>
      </form>
    </details>
  );
}
