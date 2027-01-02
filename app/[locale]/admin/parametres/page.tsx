import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import { CONTACT_EMAIL } from "@/lib/site";
import { SubmitButton } from "@/components/ui/client";
import { saveSiteSettings } from "./actions";

export const metadata = { robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SiteSettingsPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const p = d.admin.settings;
  const sp = await searchParams;
  const { supabase } = await requireAdmin(locale);
  // Lecture directe (sans cache) : l'admin voit toujours ce qui est enregistré.
  const { data, error } = await supabase.from("site_settings").select("contact_email, whatsapp, phone, updated_at").eq("id", 1).maybeSingle();
  const missing = !!error;
  const err = sp.err ? (p[`err_${sp.err}` as keyof typeof p] ?? p.err_failed) : missing ? p.err_table : null;
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">{p.title}</h1>
      <p className="text-sm text-slate-600">{p.intro}</p>
      {sp.ok && <p className="rounded-xl bg-emerald-50 p-3 font-semibold text-emerald-700">{p.ok}</p>}
      {err && <p className="rounded-xl bg-red-50 p-3 font-semibold text-red-700">{err}</p>}
      <form action={saveSiteSettings} className="card space-y-4 p-6">
        <input type="hidden" name="locale" value={locale} />
        <div><label className="label" htmlFor="contact_email">{p.email}</label><input id="contact_email" name="contact_email" type="email" defaultValue={data ? (data.contact_email ?? CONTACT_EMAIL) : CONTACT_EMAIL} className="input" dir="ltr" autoComplete="off" /></div>
        <div>
          <label className="label" htmlFor="whatsapp">{p.whatsapp}</label>
          <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" defaultValue={data?.whatsapp ?? ""} className="input" dir="ltr" placeholder="06 12 34 56 78" />
          <p className="mt-1 text-xs text-slate-500">{p.whatsappHint}</p>
        </div>
        <div><label className="label" htmlFor="phone">{p.phone}</label><input id="phone" name="phone" type="tel" inputMode="tel" defaultValue={data?.phone ?? ""} className="input" dir="ltr" /></div>
        <SubmitButton className="btn-primary w-full">{p.save}</SubmitButton>
        {data?.updated_at && <p className="text-center text-xs text-slate-400">{p.updated} : {new Date(data.updated_at).toLocaleString(locale === "ar" ? "ar-MA" : "fr-MA", { timeZone: "Africa/Casablanca" })}</p>}
      </form>
    </div>
  );
}
