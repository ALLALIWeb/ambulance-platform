"use server";
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isLocale } from "@/lib/constants";
import { SITE_URL } from "@/lib/site";
import { RECOVERY_COOKIE } from "@/lib/recovery";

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
  const origin = (await headers()).get("origin") ?? SITE_URL;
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

export async function requestPasswordReset(_: AuthState, form: FormData): Promise<AuthState> {
  const l = String(form.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const email = String(form.get("email") || "").trim();
  if (!email) return { error: "invalid" };
  const supabase = await createClient();
  const origin = (await headers()).get("origin") ?? SITE_URL;
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/api/auth/callback?next=/${locale}/nouveau-mot-de-passe`,
  });
  // Supabase répond pareil que le compte existe ou non ; une erreur ici veut dire que l'email n'est pas parti
  // (limite d'envoi, service email…) : on le dit pour que la personne puisse réessayer.
  if (error) {
    console.error("[auth] resetPasswordForEmail :", error.message);
    return { error: "send" };
  }
  return { ok: "sent" };
}

export async function updatePassword(_: AuthState, form: FormData): Promise<AuthState> {
  const l = String(form.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const password = String(form.get("password") || "");
  if (password.length < 8) return { error: "reset" };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const store = await cookies();
  // Le compte connecté doit être celui du lien de récupération ouvert il y a moins de 15 minutes.
  if (!user || store.get(RECOVERY_COOKIE)?.value !== user.id) return { error: "expired" };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "reset" };
  store.delete(RECOVERY_COOKIE);
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  redirect(profile?.role === "driver" ? `/${locale}/chauffeur` : `/${locale}/dashboard`);
}
