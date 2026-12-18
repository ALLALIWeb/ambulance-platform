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
  const { supabase, locale } = await ctx(f);
  await supabase.rpc("driver_set_trip_status", {
    p_trip: z.string().uuid().parse(f.get("id")),
    p_status: z.enum(["in_progress", "done"]).parse(f.get("status")),
  });
  revalidatePath(`/${locale}/chauffeur`);
}

export async function setVehicleStatus(f: FormData) {
  const { supabase, locale } = await ctx(f);
  await supabase.rpc("driver_set_vehicle_status", {
    p_vehicle: z.string().uuid().parse(f.get("id")),
    p_status: z.enum(["available", "busy", "maintenance"]).parse(f.get("status")),
  });
  revalidatePath(`/${locale}/chauffeur`);
}
