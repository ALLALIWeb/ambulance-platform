"use server";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireDriver } from "@/lib/auth";
import { AGREEMENTS, isLocale, PROBLEM_KINDS, TRIP_SOURCES } from "@/lib/constants";
import { sniffDocument } from "@/lib/file-type";
import { createAdminClient } from "@/lib/supabase/admin";
import { pushToManagers } from "@/lib/notify";

async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const s = await requireDriver(locale);
  return { locale, ...s, demoDriver: s.demo ? s.driver.id : null, home: `/${locale}/chauffeur` };
}
const text = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max) || null;
const uuid = (f: FormData, k: string) => { const r = z.string().uuid().safeParse(f.get(k)); return r.success ? r.data : null; };
const money = (f: FormData, k: string) => {
  const v = String(f.get(k) ?? "").replace(/\s/g, "").replace(",", ".");
  return v === "" ? null : z.coerce.number().min(0).max(1_000_000).parse(v);
};
/** Message d'erreur de la base → code court pour la page. */
const errCode = (m: string) => (m.includes("vehicle_docs_missing") ? "docs" : "failed");

/** Photo (prise en charge, problème) : image ou PDF de 5 Mo maximum, déposée dans le dossier privé de la société. */
async function upload(f: FormData, key: string, companyId: string, folder: "pec" | "problemes") {
  const file = f.get(key);
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > 5 * 1024 * 1024) throw new Error("file too large");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = sniffDocument(bytes);
  if (!type) throw new Error("file type");
  const path = `${companyId}/${folder}/${randomUUID()}.${type.ext}`;
  const { error } = await createAdminClient().storage.from("documents").upload(path, bytes, { contentType: type.mime });
  if (error) throw new Error(error.message);
  return path;
}

export async function setTripStatus(f: FormData) {
  const { supabase, home, demoDriver } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const status = z.enum(["in_progress", "done"]).parse(f.get("status"));
  const { error } = status === "in_progress"
    ? await supabase.rpc("driver_trip_start", { p_trip: id, p_vehicle: uuid(f, "vehicle_id"), p_demo_driver: demoDriver })
    : await supabase.rpc("driver_trip_finish", { p_trip: id, p_demo_driver: demoDriver });
  if (error) {
    console.error("[chauffeur] course :", error.message);
    redirect(`${home}?err=${errCode(error.message)}`);
  }
  revalidatePath(home);
}

export async function setVehicleStatus(f: FormData) {
  const { supabase, locale, driver, demo } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const status = z.enum(["available", "busy", "maintenance"]).parse(f.get("status"));
  if (demo) await supabase.from("vehicles").update({ status }).eq("id", id).eq("company_id", driver.company_id);
  else await supabase.rpc("driver_set_vehicle_status", { p_vehicle: id, p_status: status });
  revalidatePath(`/${locale}/chauffeur`);
}

/** Relevé du compteur : remplace le kilométrage estimé par le GPS. */
export async function setOdometer(f: FormData) {
  const { supabase, locale, driver, demo } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const km = z.coerce.number().min(0).max(3_000_000).parse(String(f.get("km") ?? "").replace(/[\s.,]/g, ""));
  const { error } = await supabase.rpc("driver_set_odometer", { p_vehicle: id, p_km: km, p_demo_driver: demo ? driver.id : null });
  if (error) console.error("[compteur]", error.message);
  revalidatePath(`/${locale}/chauffeur`);
}

/** Nouvelle course sur place, avec le prix convenu avec le client. Le responsable est prévenu. */
export async function createTrip(f: FormData) {
  const { supabase, home, demoDriver, driver, locale } = await ctx(f);
  const vehicle = uuid(f, "vehicle_id");
  const amount = money(f, "amount");
  const pickup = text(f, "pickup");
  if (!vehicle || amount === null || !pickup) redirect(`${home}?view=new&err=missing`);
  const agreement = z.enum(AGREEMENTS).parse(f.get("agreement") ?? "direct");
  const source = z.enum(TRIP_SOURCES).safeParse(f.get("source"));
  const { data, error } = await supabase.rpc("driver_create_trip", {
    p_vehicle: vehicle, p_pickup: pickup, p_dropoff: text(f, "dropoff"), p_amount: amount, p_agreement: agreement,
    p_contract: agreement === "direct" ? null : uuid(f, "contract_id"), p_source: source.success ? source.data : null,
    p_pec: text(f, "pec_number", 60), p_contact_name: text(f, "contact_name", 80), p_contact_phone: text(f, "contact_phone", 30),
    p_demo_driver: demoDriver,
  });
  if (error) {
    console.error("[chauffeur] nouvelle course :", error.message);
    redirect(`${home}?view=new&err=${errCode(error.message)}`);
  }
  const plate = String(f.get("plate") ?? "");
  await pushToManagers(driver.company_id, {
    title: `Nouvelle course · ${driver.full_name}${plate ? ` · ${plate}` : ""}`,
    body: `${pickup} → ${text(f, "dropoff") ?? "—"} · ${amount} DH`,
    url: `/${locale}/dashboard/courses?edit=${data}`,
  });
  revalidatePath(home);
  redirect(`${home}?ok=trip`);
}

/** « J'ai reçu l'argent » (transport payé en cash). */
export async function cashReceived(f: FormData) {
  const { supabase, home, demoDriver } = await ctx(f);
  const amount = money(f, "amount");
  if (amount === null) redirect(`${home}?err=missing`);
  const { error } = await supabase.rpc("driver_trip_cash", { p_trip: z.string().uuid().parse(f.get("id")), p_amount: amount, p_demo_driver: demoDriver });
  if (error) redirect(`${home}?err=failed`);
  revalidatePath(home);
}

/** Prise en charge de l'assurance : numéro et photo. */
export async function savePec(f: FormData) {
  const { supabase, home, demoDriver, driver } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  let photo: string | null = null;
  try {
    photo = await upload(f, "photo", driver.company_id, "pec");
  } catch {
    redirect(`${home}?err=photo`);
  }
  const { error } = await supabase.rpc("driver_trip_pec", { p_trip: id, p_number: text(f, "pec_number", 60), p_photo: photo, p_demo_driver: demoDriver });
  if (error) {
    if (photo) await createAdminClient().storage.from("documents").remove([photo]);
    redirect(`${home}?err=failed`);
  }
  revalidatePath(home);
  redirect(`${home}?ok=pec`);
}

/** « J'ai un problème » : panne, accident, chose qui manque, avec photo si besoin. */
export async function reportProblem(f: FormData) {
  const { supabase, home, demoDriver, driver, locale } = await ctx(f);
  const kind = z.enum(PROBLEM_KINDS).safeParse(f.get("kind"));
  if (!kind.success) redirect(`${home}?view=problem&err=missing`);
  let photo: string | null = null;
  try {
    photo = await upload(f, "photo", driver.company_id, "problemes");
  } catch {
    redirect(`${home}?view=problem&err=photo`);
  }
  const { error } = await supabase.rpc("driver_report_problem", {
    p_kind: kind.data, p_note: text(f, "note", 500), p_vehicle: uuid(f, "vehicle_id"), p_trip: uuid(f, "trip_id"), p_photo: photo, p_demo_driver: demoDriver,
  });
  if (error) {
    console.error("[chauffeur] problème :", error.message);
    if (photo) await createAdminClient().storage.from("documents").remove([photo]);
    redirect(`${home}?view=problem&err=failed`);
  }
  await pushToManagers(driver.company_id, { title: `Problème signalé · ${driver.full_name}`, body: text(f, "note", 150) ?? kind.data, url: `/${locale}/dashboard` });
  revalidatePath(home);
  redirect(`${home}?ok=problem`);
}
