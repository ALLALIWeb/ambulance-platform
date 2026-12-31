"use server";
import { redirect } from "next/navigation";
import { cookies, headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isLocale } from "@/lib/constants";
import { SIGNUP_OPEN } from "@/lib/tenant";
import { SITE_URL } from "@/lib/site";
import { RECOVERY_COOKIE } from "@/lib/recovery";
import { createAdminClient } from "@/lib/supabase/admin";
import { identifierToEmail, isPhoneLoginEmail, normalizePhone, phoneToLoginEmail } from "@/lib/phone-login";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AuthState = { error?: string; ok?: string } | undefined;

export async function login(_: AuthState, form: FormData): Promise<AuthState> {
  const locale = String(form.get("locale"));
  const next = String(form.get("next") || "");
  const email = identifierToEmail(String(form.get("identifier") || ""));
  if (!email) return { error: "invalid" };
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password: String(form.get("password")),
  });
  if (error) return { error: "invalid" };
  const l = isLocale(locale) ? locale : "fr";
  const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
  if (profile?.role === "driver") {
    const { data: drv } = await supabase.from("drivers").select("active").eq("user_id", data.user.id).maybeSingle();
    if (!drv?.active) {
      await supabase.auth.signOut();
      return { error: "inactive" };
    }
    redirect(`/${l}/chauffeur`);
  }
  const safeNext = next.startsWith(`/${l}/`) ? next : `/${l}/${profile?.role === "admin" ? "admin" : "dashboard"}`;
  redirect(safeNext);
}

export async function register(_: AuthState, form: FormData): Promise<AuthState> {
  const l = String(form.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  // Champ piège invisible : seuls les robots le remplissent.
  if (form.get("website")) return { error: "failed" };
  // Application privée : inscription fermée une fois les comptes créés.
  if (!SIGNUP_OPEN) return { error: "failed" };
  // Téléphone OU email, au choix de la société
  const identifier = String(form.get("identifier") || "").trim();
  const isEmail = identifier.includes("@");
  const phone = isEmail ? null : normalizePhone(identifier);
  const email = isEmail ? identifier.toLowerCase() : phone && phoneToLoginEmail(phone);
  if (!email || isEmail && (!EMAIL_RE.test(email) || isPhoneLoginEmail(email))) return { error: "identifier" };
  const password = String(form.get("password") || "");
  if (password.length < 8) return { error: "password" };
  // Pas d'email à confirmer : le compte est actif tout de suite, la société reste invisible jusqu'à validation.
  const { error } = await createAdminClient().auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: String(form.get("full_name") || "").trim().slice(0, 120), phone: phone ? `+${phone}` : null },
  });
  if (error) {
    if (error.code === "email_exists" || error.code === "user_already_exists") return { error: "exists" };
    if (error.code === "weak_password") return { error: "password" };
    console.error("[auth] createUser :", error.code, error.message);
    return { error: "failed" };
  }
  const supabase = await createClient();
  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  redirect(signInError ? `/${locale}/connexion` : `/${locale}/onboarding`);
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
  if (!email.includes("@") || isPhoneLoginEmail(email)) return { error: "send" };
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
  redirect(`/${locale}/${profile?.role === "driver" ? "chauffeur" : profile?.role === "admin" ? "admin" : "dashboard"}`);
}
