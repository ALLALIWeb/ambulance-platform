"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireDriver } from "@/lib/auth";
import { isLocale } from "@/lib/constants";

async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  return { locale, ...(await requireDriver(locale)) };
}

export async function setTripStatus(f: FormData) {
  const { supabase, locale, driver, demo } = await ctx(f);
  const id = z.string().uuid().parse(f.get("id"));
  const status = z.enum(["in_progress", "done"]).parse(f.get("status"));
  if (demo) {
    // Admin en mode démo : la fonction SQL n'accepte que le vrai chauffeur
    const now = new Date().toISOString();
    const { data } = await supabase.from("trips").update({ status, ...(status === "done" ? { finished_at: now } : { started_at: now }) })
      .eq("id", id).eq("driver_id", driver.id).select("vehicle_id").maybeSingle();
    if (data?.vehicle_id) await supabase.from("vehicles").update({ status: status === "done" ? "available" : "busy" }).eq("id", data.vehicle_id).eq("company_id", driver.company_id);
  } else {
    await supabase.rpc("driver_set_trip_status", { p_trip: id, p_status: status });
  }
  revalidatePath(`/${locale}/chauffeur`);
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
