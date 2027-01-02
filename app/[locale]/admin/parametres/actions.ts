"use server";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { isLocale } from "@/lib/constants";
import { isWhatsAppable } from "@/lib/utils";
import { SITE_SETTINGS_TAG } from "@/lib/site-settings";

const clean = (v: FormDataEntryValue | null) => String(v ?? "").trim().slice(0, 120);

/** Enregistre le contact du site (une seule ligne, id = 1). Réservé à l'admin, vérifié aussi par RLS. */
export async function saveSiteSettings(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const { supabase, user } = await requireAdmin(locale);
  const back = `/${locale}/admin/parametres`;

  const contact_email = clean(f.get("contact_email"));
  const whatsapp = clean(f.get("whatsapp"));
  const phone = clean(f.get("phone"));
  if (contact_email && !z.string().email().safeParse(contact_email).success) redirect(`${back}?err=email`);
  if (whatsapp && !isWhatsAppable(whatsapp)) redirect(`${back}?err=whatsapp`);
  if (phone && !/^\+?[\d\s.-]{8,20}$/.test(phone)) redirect(`${back}?err=phone`);

  const { data, error } = await supabase
    .from("site_settings")
    .update({ contact_email: contact_email || null, whatsapp: whatsapp || null, phone: phone || null, updated_at: new Date().toISOString(), updated_by: user.id })
    .eq("id", 1)
    .select("id");
  if (error || !data?.length) {
    console.error("[site_settings] save :", error?.message ?? "aucune ligne");
    redirect(`${back}?err=${error && /site_settings|relation|schema cache/i.test(error.message) ? "table" : "failed"}`);
  }
  revalidateTag(SITE_SETTINGS_TAG);
  revalidatePath("/", "layout");
  redirect(`${back}?ok=1`);
}
