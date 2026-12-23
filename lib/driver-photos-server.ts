import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Driver } from "@/lib/types";
import { DRIVER_PHOTOS, driverFolder, photoColumn, type DriverPhoto } from "./driver-photos";

/** Chemins valides uniquement : la société peut modifier la ligne drivers, on ne signe donc jamais hors du dossier du chauffeur. */
export function driverPhotoPaths(driver: Driver) {
  const folder = driverFolder(driver.company_id, driver.id);
  const out: Partial<Record<DriverPhoto, string>> = {};
  for (const k of DRIVER_PHOTOS) {
    const p = driver[photoColumn(k)];
    if (p?.startsWith(folder) && !p.includes("..")) out[k] = p;
  }
  return out;
}

/** Liens temporaires (10 min). L'appelant doit avoir vérifié l'accès au chauffeur. */
export async function driverPhotoUrls(driver: Driver): Promise<Partial<Record<DriverPhoto, string>>> {
  const paths = driverPhotoPaths(driver);
  const keys = Object.keys(paths) as DriverPhoto[];
  if (!keys.length) return {};
  const { data, error } = await createAdminClient().storage.from("documents").createSignedUrls(keys.map((k) => paths[k]!), 600);
  if (error) console.error("[photos] createSignedUrls :", error.message);
  return Object.fromEntries(keys.map((k, i) => [k, data?.[i]?.signedUrl]).filter(([, u]) => u));
}
