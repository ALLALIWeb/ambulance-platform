"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { isLocale } from "@/lib/constants";

async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const s = await requireAdmin(locale);
  return { ...s, locale, id: z.string().uuid().parse(f.get("id")) };
}

function addMonths(from: string | null, months: number) {
  const today = new Date();
  const start = from && new Date(from) > today ? new Date(from) : today;
  start.setMonth(start.getMonth() + months);
  return start.toISOString().slice(0, 10);
}

export async function setCompanyStatus(f: FormData) {
  const { supabase, locale, id } = await ctx(f);
  const status = z.enum(["pending", "approved", "suspended"]).parse(f.get("status"));
  const patch: Record<string, unknown> = { status };
  // Première validation : 1 mois d'essai offert si aucun abonnement
  if (status === "approved") {
    const { data } = await supabase.from("companies").select("subscription_until").eq("id", id).single();
    if (!data?.subscription_until) patch.subscription_until = addMonths(null, 1);
  }
  await supabase.from("companies").update(patch).eq("id", id);
  revalidatePath(`/${locale}/admin`, "layout");
  redirect(`/${locale}/admin/societes/${id}`);
}

export async function extendSubscription(f: FormData) {
  const { supabase, locale, id } = await ctx(f);
  const field = f.get("field") === "featured_until" ? "featured_until" : "subscription_until";
  const months = z.coerce.number().int().min(-24).max(24).parse(f.get("months"));
  const { data } = await supabase.from("companies").select(field).eq("id", id).single();
  const current = (data as Record<string, string | null> | null)?.[field] ?? null;
  await supabase.from("companies").update({ [field]: addMonths(current, months) }).eq("id", id);
  revalidatePath(`/${locale}/admin`, "layout");
  redirect(`/${locale}/admin/societes/${id}`);
}

export async function setDates(f: FormData) {
  const { supabase, locale, id } = await ctx(f);
  const v = (k: string) => (String(f.get(k) || "") || null);
  await supabase.from("companies").update({
    subscription_until: v("subscription_until"),
    featured_until: v("featured_until"),
    admin_notes: v("admin_notes"),
  }).eq("id", id);
  revalidatePath(`/${locale}/admin`, "layout");
  redirect(`/${locale}/admin/societes/${id}`);
}

/** Nouveau mot de passe pour le responsable d'une société (compte par téléphone : pas de lien par email). */
export async function resetOwnerPassword(f: FormData) {
  const { supabase, locale, id } = await ctx(f);
  const back = `/${locale}/admin/societes/${id}`;
  const password = String(f.get("password") || "");
  if (password.length < 8) redirect(`${back}?mdp=erreur`);
  const { data: company } = await supabase.from("companies").select("owner_id").eq("id", id).single();
  if (!company?.owner_id) redirect(`${back}?mdp=erreur`);
  const { data: owner } = await supabase.from("profiles").select("role").eq("id", company.owner_id).single();
  if (owner?.role !== "company") redirect(`${back}?mdp=erreur`); // jamais sur un compte admin
  const { error } = await createAdminClient().auth.admin.updateUserById(company.owner_id, { password });
  if (error) console.error("[admin] updateUserById :", error.code, error.message);
  redirect(`${back}?mdp=${error ? "erreur" : "ok"}`);
}
