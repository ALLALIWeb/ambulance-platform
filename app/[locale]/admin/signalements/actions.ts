"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { isLocale } from "@/lib/constants";
import { HIDDEN_NOTE, PUBLIC_LIST_SLUGS } from "@/lib/demo";

async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const { supabase } = await requireAdmin(locale);
  return { supabase, locale, id: z.guid().parse(f.get("id")) };
}

export async function handleReport(f: FormData) {
  const { supabase, locale, id } = await ctx(f);
  const { error } = await supabase.from("listing_reports").update({ handled_at: new Date().toISOString() }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/${locale}/admin/signalements`);
}

/** Masque ou réaffiche une fiche de la liste Google Maps (jamais une société inscrite). */
export async function setListingHidden(f: FormData) {
  const { supabase, id } = await ctx(f);
  const { data, error } = await supabase.from("companies").select("admin_notes").eq("id", id).eq("is_demo", true).like("slug", PUBLIC_LIST_SLUGS).single();
  if (error) throw new Error(error.message);
  const notes = (data.admin_notes ?? "").replace(new RegExp(`^${HIDDEN_NOTE}`), "");
  const { error: e2 } = await supabase.from("companies").update({ admin_notes: f.get("hidden") === "1" ? HIDDEN_NOTE + notes : notes }).eq("id", id);
  if (e2) throw new Error(e2.message);
  revalidatePath("/", "layout");
}
