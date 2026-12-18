"use server";
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isLocale } from "@/lib/constants";

export type AuthState = { error?: string; ok?: string } | undefined;

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  const locale = String(form.get("locale"));
  const next = String(form.get("next") || "");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: String(form.get("email")),
    password: String(form.get("password")),
  });
  if (error) return { error: "invalid" };
  const l = isLocale(locale) ? locale : "fr";
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
  if (profile?.role === "driver") redirect(`/${l}/chauffeur`);
  const safeNext = next.startsWith(`/${l}/`) ? next : `/${l}/dashboard`;
  redirect(safeNext);
}

export async function register(_: AuthState, form: FormData): Promise<AuthState> {
  const locale = String(form.get("locale"));
  const supabase = await createClient();
  const origin = (await headers()).get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const { data, error } = await supabase.auth.signUp({
    email: String(form.get("email")),
    password: String(form.get("password")),
    options: {
      data: { full_name: String(form.get("full_name")), phone: String(form.get("phone")) },
      emailRedirectTo: `${origin}/api/auth/callback?next=/${locale}/onboarding`,
    },
  });
  if (error) return { error: error.message };
  if (data.session) redirect(`/${locale}/onboarding`);
  return { ok: "checkEmail" };
}

export async function logout(form: FormData) {
  const supabase = await createClient();
  // Dans l'application : on détache l'appareil du compte (plus de notifications après déconnexion)
  const pushToken = (await cookies()).get("push-token")?.value;
  if (pushToken) await supabase.from("device_tokens").delete().eq("token", decodeURIComponent(pushToken));
  await supabase.auth.signOut();
  redirect(`/${String(form.get("locale") || "fr")}`);
}
