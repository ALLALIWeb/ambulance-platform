import type { Metadata } from "next";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { RECOVERY_COOKIE } from "@/lib/recovery";
import { ExpiredLink, ResetPasswordForm } from "@/components/public/AuthForms";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l } = await params;
  return { title: getDict(isLocale(l) ? l : "fr").auth.resetTitle, robots: { index: false } };
}

/** Ouverte depuis le lien de l'email (via /api/auth/callback, qui ouvre la session). */
export default async function Page({ params }: P) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  // Formulaire seulement si le lien de récupération a été validé pour ce compte précis.
  const verified = Boolean(user) && (await cookies()).get(RECOVERY_COOKIE)?.value === user!.id;
  return (
    <>
      <h1 className="mb-6 text-2xl font-extrabold">{d.auth.resetTitle}</h1>
      {verified ? <ResetPasswordForm d={d} locale={locale} /> : <ExpiredLink d={d} locale={locale} />}
    </>
  );
}
