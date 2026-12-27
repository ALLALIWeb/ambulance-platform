import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import { SubmitButton } from "@/components/ui/client";
import { changeMyPassword } from "./actions";

export const metadata = { robots: { index: false } };

export default async function ChangePassword({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const p = d.admin.password;
  const sp = await searchParams;
  const { user } = await requireAdmin(locale);
  const login = user.email?.endsWith("@tel.ambulances.ma") ? `0${user.email.split("@")[0].slice(3)}` : user.email;
  const err = sp.err ? (p[`err_${sp.err}` as keyof typeof p] ?? p.err_failed) : null;
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">{p.title}</h1>
      <p className="text-sm text-slate-600">{p.account} : <b dir="ltr">{login}</b></p>
      {sp.ok && <p className="rounded-xl bg-emerald-50 p-3 font-semibold text-emerald-700">{p.ok}</p>}
      {err && <p className="rounded-xl bg-red-50 p-3 font-semibold text-red-700">{err}</p>}
      <form action={changeMyPassword} className="card space-y-4 p-6">
        <input type="hidden" name="locale" value={locale} />
        <div><label className="label" htmlFor="current">{p.current}</label><input id="current" name="current" type="password" required autoComplete="current-password" className="input" dir="ltr" /></div>
        <div><label className="label" htmlFor="password">{p.next}</label><input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="input" dir="ltr" /></div>
        <div><label className="label" htmlFor="confirm">{p.confirm}</label><input id="confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className="input" dir="ltr" /></div>
        <SubmitButton className="btn-primary w-full">{p.save}</SubmitButton>
      </form>
    </div>
  );
}
