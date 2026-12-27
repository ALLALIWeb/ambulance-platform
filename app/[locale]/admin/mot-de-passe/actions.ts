"use server";
import { redirect } from "next/navigation";
import { createClient as createPlainClient } from "@supabase/supabase-js";
import { isLocale } from "@/lib/constants";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

/** L'admin change son propre mot de passe : l'ancien est vérifié d'abord. */
export async function changeMyPassword(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const back = `/${locale}/admin/mot-de-passe`;
  const { user } = await requireAdmin(locale);
  const current = String(f.get("current") || "");
  const next = String(f.get("password") || "");
  if (next.length < 8) redirect(`${back}?err=short`);
  if (next !== String(f.get("confirm") || "")) redirect(`${back}?err=match`);
  if (!user.email) redirect(`${back}?err=failed`);
  // Vérification sans toucher aux cookies de la session en cours.
  const check = createPlainClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error: wrong } = await check.auth.signInWithPassword({ email: user.email, password: current });
  if (wrong) redirect(`${back}?err=current`);
  const { error } = await createAdminClient().auth.admin.updateUserById(user.id, { password: next });
  if (error) {
    console.error("[admin] changement de mot de passe :", error.code, error.message);
    redirect(`${back}?err=${error.code === "weak_password" ? "short" : "failed"}`);
  }
  redirect(`${back}?ok=1`);
}
