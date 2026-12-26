"use server";
import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { getCompanyFormCities } from "@/lib/cities";
import { isLocale, SERVICES } from "@/lib/constants";
import { DEMO_COOKIE, PUBLIC_LIST_SLUGS } from "@/lib/demo";
import { demoPhone, seedDemoActivity } from "@/lib/demo-data";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/utils";

async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  return { locale, page: `/${locale}/admin/demo`, ...(await requireAdmin(locale)) };
}
const text = (f: FormData, k: string) => String(f.get(k) || "").trim().slice(0, 300) || null;

export async function createDemoCompany(f: FormData) {
  const { supabase, page } = await ctx(f);
  const name = text(f, "name");
  const city = (await getCompanyFormCities()).find((c) => c.slug === f.get("city_slug"));
  if (!name || !city) redirect(`${page}?err=1`);
  const { count } = await supabase.from("companies").select("id", { count: "exact", head: true }).eq("is_demo", true);
  const n = (count ?? 0) + 1;
  const day = (x: number) => new Date(Date.now() + x * 86_400_000).toISOString().slice(0, 10);
  // Session admin (et non service-role) : le trigger d'insertion n'accepte is_demo que d'un admin.
  const { data, error } = await supabase.from("companies").insert({
    owner_id: null, is_demo: true, name, slug: `demo-${slugify(name)}-${randomUUID().slice(0, 6)}`, city_slug: city.slug,
    address: text(f, "address"), lat: city.lat + ((n % 5) - 2) * 0.006, lng: city.lng + ((n % 3) - 1) * 0.008,
    phone: text(f, "phone") ?? demoPhone(n), whatsapp: text(f, "phone") ?? demoPhone(n),
    description_fr: "Fiche de démonstration : activité et numéro fictifs.", description_ar: "صفحة تجريبية: النشاط والرقم ماشي حقيقيين.",
    services: SERVICES.filter((_, i) => i < 3 || (i + n) % 2 === 0), is_24h: true,
    ice: text(f, "ice"), rc: text(f, "rc"), if_number: text(f, "if_number"), patente: text(f, "patente"),
    status: "approved", subscription_until: day(n % 3 === 0 ? 9 : 30 * n), featured_until: n === 1 ? day(30) : null,
  }).select("id").single();
  if (error) {
    console.error("[demo] companies :", error.message);
    redirect(`${page}?err=1`);
  }
  try {
    const fleet = Number(f.get("fleet"));
    await seedDemoActivity(data.id, city.name_fr, n, Number.isInteger(fleet) && fleet >= 1 && fleet <= 20 ? fleet : undefined);
  } catch (e) {
    console.error("[demo]", e);
    await supabase.from("companies").delete().eq("id", data.id).eq("is_demo", true);
    redirect(`${page}?err=1`);
  }
  redirect(page);
}

export async function startDemo(f: FormData) {
  const { supabase, page, locale } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const { data } = await supabase.from("companies").select("id").eq("id", id).eq("is_demo", true).maybeSingle();
  if (!data) redirect(`${page}?err=1`);
  (await cookies()).set(DEMO_COOKIE, id, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 12 * 3600 });
  revalidatePath("/", "layout");
  redirect(`/${locale}/${f.get("to") === "dashboard" ? "dashboard" : f.get("to") === "chauffeur" ? "chauffeur" : ""}`);
}

export async function stopDemo(f: FormData) {
  const { page } = await ctx(f);
  (await cookies()).delete(DEMO_COOKIE);
  revalidatePath("/", "layout");
  redirect(page);
}

/** Affiche ou masque d'un coup la liste non vérifiée sur le site public. */
export async function setPublicList(f: FormData) {
  const { supabase, page } = await ctx(f);
  const { error } = await supabase.from("companies")
    .update({ status: f.get("show") === "1" ? "approved" : "suspended" })
    .eq("is_demo", true).like("slug", PUBLIC_LIST_SLUGS);
  if (error) {
    console.error("[demo] affichage public :", error.message);
    redirect(`${page}?err=1`);
  }
  revalidatePath("/", "layout");
  redirect(page);
}

export async function deleteDemoCompany(f: FormData) {
  const { supabase, page } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const { data: company } = await supabase.from("companies").select("id").eq("id", id).eq("is_demo", true).maybeSingle();
  if (!company) redirect(`${page}?err=1`);
  const [{ data: drivers }, { data: docs }] = await Promise.all([
    supabase.from("drivers").select("cin_recto_path, cin_verso_path, permis_recto_path, permis_verso_path").eq("company_id", id),
    supabase.from("documents").select("file_path").eq("company_id", id),
  ]);
  const files = [...(drivers ?? []), ...(docs ?? [])].flatMap((x) => Object.values(x) as (string | null)[]).filter((p): p is string => !!p?.startsWith(`${id}/`));
  if (files.length) await createAdminClient().storage.from("documents").remove(files);
  await supabase.from("companies").delete().eq("id", id).eq("is_demo", true);
  const store = await cookies();
  if (store.get(DEMO_COOKIE)?.value === id) store.delete(DEMO_COOKIE);
  revalidatePath("/", "layout");
  redirect(page);
}
