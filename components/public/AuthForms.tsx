"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { SIGNUP_OPEN } from "@/lib/tenant";
import { login, register, requestPasswordReset, updatePassword } from "@/app/[locale]/(auth)/actions";

export function LoginForm({ d, locale, next, inactive }: { d: Dict; locale: Locale; next?: string; inactive?: boolean }) {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={next ?? ""} />
      <div><label className="label" htmlFor="identifier">{d.auth.identifier}</label><input id="identifier" name="identifier" required className="input" autoComplete="username" autoCapitalize="none" placeholder="06…" dir="ltr" /></div>
      <div>
        <div className="flex items-center justify-between gap-2">
          <label className="label">{d.auth.password}</label>
          <Link className="mb-1 text-xs font-semibold text-brand-700" href={`/${locale}/mot-de-passe-oublie`}>{d.auth.forgotLink}</Link>
        </div>
        <input name="password" type="password" required className="input" autoComplete="current-password" dir="ltr" />
      </div>
      {(state?.error || inactive) && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{(state?.error ?? "inactive") === "inactive" ? d.auth.inactive : d.auth.invalid}</p>}
      <button className="btn-primary w-full py-3 text-base" disabled={pending}>{d.auth.submitLogin}</button>
      {SIGNUP_OPEN && <p className="text-center text-sm text-slate-600">{d.auth.noAccount} <Link className="font-semibold text-brand-700" href={`/${locale}/inscription`}>{d.nav.register}</Link></p>}
    </form>
  );
}

export function RegisterForm({ d, locale }: { d: Dict; locale: Locale }) {
  const [state, action, pending] = useActionState(register, undefined);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <div><label className="label">{d.auth.fullName}</label><input name="full_name" required className="input" autoComplete="name" /></div>
      <div><label className="label" htmlFor="identifier">{d.auth.identifier}</label><input id="identifier" name="identifier" required className="input" autoComplete="username" autoCapitalize="none" placeholder="06… / nom@email.com" dir="ltr" /><p className="mt-1 text-xs text-slate-500">{d.auth.identifierHelp}</p></div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div><label className="label">{d.auth.password}</label><input name="password" type="password" required minLength={8} className="input" autoComplete="new-password" dir="ltr" /></div>
      {state?.error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{d.auth.registerErrors[state.error as keyof typeof d.auth.registerErrors] ?? d.auth.registerErrors.failed}</p>}
      <button className="btn-primary w-full py-3 text-base" disabled={pending}>{d.auth.submitRegister}</button>
      <p className="text-center text-sm text-slate-600">{d.auth.haveAccount} <Link className="font-semibold text-brand-700" href={`/${locale}/connexion`}>{d.nav.login}</Link></p>
    </form>
  );
}

export function ForgotPasswordForm({ d, locale }: { d: Dict; locale: Locale }) {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  if (state?.ok) return <p className="rounded-2xl bg-emerald-50 p-4 text-emerald-800">{d.auth.forgotSent}</p>;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <div><label className="label" htmlFor="forgot-email">{d.auth.email}</label><input id="forgot-email" name="email" type="email" required className="input" autoComplete="email" dir="ltr" /></div>
      {state?.error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{d.auth.forgotError}</p>}
      <button className="btn-primary w-full py-3 text-base" disabled={pending}>{d.auth.submitForgot}</button>
      <p className="text-center text-sm"><Link className="font-semibold text-brand-700" href={`/${locale}/connexion`}>{d.auth.backToLogin}</Link></p>
    </form>
  );
}

export function ResetPasswordForm({ d, locale }: { d: Dict; locale: Locale }) {
  const [state, action, pending] = useActionState(updatePassword, undefined);
  if (state?.error === "expired") return <ExpiredLink d={d} locale={locale} />;
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="locale" value={locale} />
      <div><label className="label" htmlFor="new-password">{d.auth.newPassword}</label><input id="new-password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" dir="ltr" /></div>
      {state?.error && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{d.auth.resetError}</p>}
      <button className="btn-primary w-full py-3 text-base" disabled={pending}>{d.auth.submitReset}</button>
    </form>
  );
}

export function ExpiredLink({ d, locale }: { d: Dict; locale: Locale }) {
  return (
    <div className="space-y-4">
      <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">{d.auth.resetExpired}</p>
      <Link className="btn-primary w-full" href={`/${locale}/mot-de-passe-oublie`}>{d.auth.submitForgot}</Link>
    </div>
  );
}
