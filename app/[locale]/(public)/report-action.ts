"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { cleanPhone, ipHash } from "@/lib/request";
import { createAdminClient } from "@/lib/supabase/admin";
import { NEW_PHONE_MARK } from "@/lib/report";

export type ReportState = { ok?: boolean; claim?: boolean; error?: "phone" | "many" | "failed" };
const Body = z.object({
  company: z.guid(), kind: z.enum(["claim", "wrong_info", "closed", "remove"]),
  name: z.string().trim().max(80), phone: z.string().max(30), message: z.string().trim().max(500),
});

export async function sendReport(_: ReportState, f: FormData): Promise<ReportState> {
  if (f.get("website")) return { ok: true }; // champ caché : rempli seulement par les robots
  const parsed = Body.safeParse(Object.fromEntries(["company", "kind", "name", "phone", "message"].map((k) => [k, String(f.get(k) ?? "")])));
  if (!parsed.success) return { error: "failed" };
  const b = parsed.data;
  // « Le numéro a changé ? » : le nouveau numéro va dans le message, sous une forme que l'admin peut appliquer.
  const rawNew = String(f.get("new_phone") ?? "").trim();
  if (rawNew) {
    const fresh = cleanPhone(rawNew);
    if (!fresh || b.kind !== "wrong_info") return { error: "phone" };
    b.message = `${NEW_PHONE_MARK} : ${fresh}${b.message ? `\n${b.message}` : ""}`.slice(0, 500);
  }
  const owner = b.kind === "claim" || b.kind === "remove";
  const phone = cleanPhone(b.phone);
  if (!phone && (owner || b.phone.trim())) return { error: "phone" };

  const db = createAdminClient();
  const ip = ipHash(await headers());
  const { count, error: countError } = await db.from("listing_reports").select("id", { count: "exact", head: true }).eq("ip_hash", ip).gte("created_at", new Date(Date.now() - 3_600_000).toISOString());
  if (countError) { console.error("[signalement]", countError.message); return { error: "failed" }; }
  if ((count ?? 0) >= 5) return { error: "many" };
  const { error } = await db.from("listing_reports").insert({ company_id: b.company, kind: b.kind, name: b.name || null, phone, message: b.message || null, ip_hash: ip });
  if (error) { console.error("[signalement]", error.message); return { error: "failed" }; }
  return { ok: true, claim: b.kind === "claim" };
}
