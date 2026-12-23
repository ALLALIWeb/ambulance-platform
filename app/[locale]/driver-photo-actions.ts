"use server";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getSession, requireCompany, requireDriver } from "@/lib/auth";
import { isLocale } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";
import { DRIVER_PHOTOS, driverFolder, photoColumn } from "@/lib/driver-photos";
import { driverPhotoPaths } from "@/lib/driver-photos-server";
import type { Driver } from "@/lib/types";

/** Chauffeur : seulement lui-même. Société : seulement ses chauffeurs. */
async function resolveDriver(f: FormData): Promise<Driver | null> {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  const { profile } = await getSession();
  if (profile?.role === "driver") return (await requireDriver(locale)).driver;
  const { supabase, company } = await requireCompany(locale);
  const id = z.string().uuid().safeParse(f.get("driver"));
  if (!id.success) return null;
  const { data } = await supabase.from("drivers").select("*").eq("id", id.data).eq("company_id", company.id).maybeSingle();
  return data as Driver | null;
}

function imageType(b: Uint8Array): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: "png", mime: "image/png" };
  const s = String.fromCharCode(...b.slice(0, 12));
  if (s.startsWith("RIFF") && s.endsWith("WEBP")) return { ext: "webp", mime: "image/webp" };
  return null;
}

/** Ajoute, remplace ou supprime (champ `remove`) une photo d'identité. */
export async function saveDriverPhoto(f: FormData): Promise<{ ok: boolean }> {
  const kind = z.enum(DRIVER_PHOTOS).safeParse(f.get("kind"));
  const driver = await resolveDriver(f);
  if (!kind.success || !driver) return { ok: false };
  const column = photoColumn(kind.data);
  const admin = createAdminClient();
  const bucket = admin.storage.from("documents");
  let path: string | null = null;

  if (!f.get("remove")) {
    const file = f.get("file");
    if (!(file instanceof File) || file.size === 0 || file.size > 4 * 1024 * 1024) return { ok: false };
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = imageType(bytes);
    if (!type) return { ok: false };
    path = `${driverFolder(driver.company_id, driver.id)}${kind.data}-${randomUUID()}.${type.ext}`;
    const { error } = await bucket.upload(path, bytes, { contentType: type.mime });
    if (error) {
      console.error("[photos] upload :", error.message);
      return { ok: false };
    }
  }

  const old = driverPhotoPaths(driver)[kind.data];
  const { error } = await admin.from("drivers").update({ [column]: path }).eq("id", driver.id);
  if (error) {
    console.error("[photos] update :", error.message);
    if (path) await bucket.remove([path]);
    return { ok: false };
  }
  if (old) await bucket.remove([old]);
  revalidatePath("/[locale]/chauffeur", "page");
  revalidatePath("/[locale]/dashboard/chauffeurs", "page");
  return { ok: true };
}
