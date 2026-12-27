"use client";
import { useActionState } from "react";
import { sendReport, type ReportState } from "@/app/[locale]/(public)/report-action";
import type { Dict } from "@/lib/i18n";
import { PhoneIcon } from "../icons";

/** Bouton « Le numéro a changé ? » : le nouveau numéro arrive chez l'admin, qui le vérifie puis l'applique en un clic. */
export default function PhoneChangeForm({ companyId, d }: { companyId: string; d: Dict }) {
  const r = d.report;
  const [state, action, pending] = useActionState<ReportState, FormData>(sendReport, {});
  if (state.ok) return <p role="status" className="card mt-4 p-4 text-sm font-semibold text-emerald-800">{r.newPhoneOk}</p>;
  return (
    <details className="card mt-4 p-4 text-sm">
      <summary className="flex min-h-6 cursor-pointer items-center gap-2 font-semibold"><PhoneIcon className="h-4 w-4" />{r.newPhoneOpen}</summary>
      <form action={action} className="mt-3 space-y-3">
        <input type="hidden" name="company" value={companyId} />
        <input type="hidden" name="kind" value="wrong_info" />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <div>
          <label className="label" htmlFor="new-phone">{r.newPhoneLabel}</label>
          <input id="new-phone" name="new_phone" type="tel" required dir="ltr" placeholder="06 00 00 00 00" className="input text-lg" />
          <p className="mt-1 text-xs text-slate-600">{r.newPhoneHelp}</p>
        </div>
        {state.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{r[`e_${state.error}`]}</p>}
        <button disabled={pending} className="btn-dark w-full">{pending ? "…" : r.newPhoneSend}</button>
      </form>
    </details>
  );
}
