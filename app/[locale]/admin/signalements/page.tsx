import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import { HIDDEN_NOTE, PUBLIC_LIST_SLUGS } from "@/lib/demo";
import { phoneKey } from "@/lib/geo";
import { formatDateTime } from "@/lib/utils";
import { ConfirmButton, SubmitButton } from "@/components/ui/client";
import { applyNewPhone, handleReport, setListingHidden } from "./actions";
import { newPhoneOf } from "@/lib/report";

type Listing = { id: string; name: string; slug: string; city_slug: string; phone: string; address: string | null; admin_notes: string | null };
type Report = { id: string; kind: "claim" | "wrong_info" | "closed" | "remove"; name: string | null; phone: string | null; message: string | null; created_at: string; companies: Listing | null };

export default async function Reports({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const { supabase } = await requireAdmin(locale);
  const d = getDict(locale);
  const r = d.report;
  const cols = "id, name, slug, city_slug, phone, address, admin_notes";
  const [{ data: open, error }, { data: list }] = await Promise.all([
    supabase.from("listing_reports").select(`id, kind, name, phone, message, created_at, companies(${cols})`).is("handled_at", null).order("created_at", { ascending: false }).limit(100),
    supabase.from("companies").select(cols).eq("is_demo", true).like("slug", PUBLIC_LIST_SLUGS).order("name").limit(1000),
  ]);
  if (error) console.error("[signalements]", error.message);
  const reports = (open ?? []) as unknown as Report[];
  const newPhones = new Map(reports.map((x) => [x.id, newPhoneOf(x.message)] as const));
  const listings = (list ?? []) as Listing[];
  const isHidden = (c: Listing) => !!c.admin_notes?.startsWith(HIDDEN_NOTE);
  const byPhone = new Map<string, Listing[]>();
  for (const c of listings.filter((x) => !isHidden(x))) byPhone.set(phoneKey(c.phone), [...(byPhone.get(phoneKey(c.phone)) ?? []), c]);
  const duplicates = [...byPhone.values()].filter((g) => g.length > 1);
  const hidden = listings.filter(isHidden);

  const toggle = (c: Listing) => (
    <form action={setListingHidden}>
      <input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={c.id} /><input type="hidden" name="hidden" value={isHidden(c) ? "0" : "1"} />
      {isHidden(c) ? <SubmitButton className="btn-outline btn-sm">{r.unhide}</SubmitButton> : <ConfirmButton message={r.hideAsk}>{r.hide}</ConfirmButton>}
    </form>
  );
  const line = (c: Listing) => (
    <div className="min-w-0"><a href={`/${locale}/societe/${c.slug}`} target="_blank" className="font-semibold text-brand-700 hover:underline">{c.name}</a>
      <div className="text-xs text-slate-600"><span dir="ltr">{c.phone}</span> · {c.city_slug}{c.address ? ` · ${c.address}` : ""}</div></div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{r.title}</h1>
      <section className="card p-5">
        <h2 className="font-bold">{r.nav} ({reports.length})</h2>
        {reports.length === 0 ? <p className="mt-2 text-sm text-slate-600">{error ? d.demo.error : r.none}</p> : (
          <ul className="mt-2 divide-y divide-slate-100 text-sm">
            {reports.map((x) => (
              <li key={x.id} className="space-y-2 py-4">
                <div className="flex flex-wrap items-center gap-2"><span className="badge bg-amber-100 text-amber-900">{r[`k_${x.kind}`]}</span><span className="text-slate-600">{formatDateTime(x.created_at, locale)}</span></div>
                {x.companies && line(x.companies)}
                <div>{x.name ?? "—"}{x.phone && <> · <a href={`tel:${x.phone}`} dir="ltr" className="underline">{x.phone}</a></>}</div>
                {x.message && <p className="whitespace-pre-line break-words rounded-lg bg-slate-50 p-3">{x.message}</p>}
                <div className="flex flex-wrap gap-2">
                  {newPhones.get(x.id) && x.companies && (
                    <form action={applyNewPhone}><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} />
                      <ConfirmButton message={`${r.applyPhoneAsk} ${x.companies.phone} → ${newPhones.get(x.id)}`} className="btn-primary btn-sm">{r.applyPhone} : {newPhones.get(x.id)}</ConfirmButton>
                    </form>
                  )}
                  <form action={handleReport}><input type="hidden" name="locale" value={locale} /><input type="hidden" name="id" value={x.id} /><SubmitButton className="btn-green btn-sm">{r.done}</SubmitButton></form>
                  {x.companies?.slug.startsWith("demo-liste-") && toggle(x.companies)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="card p-5">
        <h2 className="font-bold">{r.dupTitle} ({duplicates.length})</h2>
        <p className="text-sm text-slate-600">{duplicates.length ? r.dupHelp : r.dupNone}</p>
        {duplicates.map((g) => (
          <ul key={g[0].id} className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 px-4 text-sm">
            {g.map((c) => <li key={c.id} className="flex items-center justify-between gap-3 py-3">{line(c)}{toggle(c)}</li>)}
          </ul>
        ))}
      </section>
      {hidden.length > 0 && (
        <section className="card p-5">
          <h2 className="font-bold">{r.hiddenTitle} ({hidden.length})</h2>
          <ul className="mt-2 divide-y divide-slate-100 text-sm">{hidden.map((c) => <li key={c.id} className="flex items-center justify-between gap-3 py-3">{line(c)}{toggle(c)}</li>)}</ul>
        </section>
      )}
    </div>
  );
}
