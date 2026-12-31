"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireCompany } from "@/lib/auth";
import { isLocale } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";
import { seedDemoActivity } from "@/lib/demo-data";
import { TENANT_MODE } from "@/lib/tenant";

/**
 * Application privée : données de démonstration (3 ambulances DÉMO, 3 chauffeurs « (démo) », courses,
 * paiements, factures…) dans la société elle-même, et suppression complète d'un clic.
 */
async function ctx(f: FormData) {
  const l = String(f.get("locale"));
  const locale = isLocale(l) ? l : "fr";
  if (!TENANT_MODE) redirect(`/${locale}/dashboard`);
  const { company } = await requireCompany(locale, "owner");
  return { locale, company, page: `/${locale}/dashboard/parametres` };
}

export async function addTenantDemo(f: FormData) {
  const { company, page } = await ctx(f);
  const db = createAdminClient();
  const { count } = await db.from("tenant_demo_rows").select("row_id", { count: "exact", head: true }).eq("company_id", company.id);
  if (count) redirect(`${page}?demo=exists`);
  try {
    await seedDemoActivity(company.id, "Tanger", 1, 3, async (table, ids) => {
      const { error } = await db.from("tenant_demo_rows").insert(ids.map((row_id) => ({ company_id: company.id, table_name: table, row_id: String(row_id) })));
      if (error) throw new Error(`tenant_demo_rows : ${error.message}`);
    });
  } catch (e) {
    console.error("[tenant demo]", (e as Error).message);
    await removeRows(company.id);
    redirect(`${page}?demo=err`);
  }
  revalidatePath("/", "layout");
  redirect(`${page}?demo=added`);
}

export async function removeTenantDemo(f: FormData) {
  const { company, page } = await ctx(f);
  await removeRows(company.id);
  revalidatePath("/", "layout");
  redirect(`${page}?demo=removed`);
}

/** Enfants d'abord ; les comptes de connexion des chauffeurs de démo sont aussi supprimés. */
// invoice_items partent avec leurs factures, reviews avec leurs demandes (cascade).
const ORDER = ["invoices", "notifications", "driver_problems", "ride_requests", "trips", "contact_events", "payments", "documents", "contracts", "clients", "drivers", "vehicles"];
async function removeRows(companyId: string) {
  const db = createAdminClient();
  const { data } = await db.from("tenant_demo_rows").select("table_name, row_id").eq("company_id", companyId);
  const by = new Map<string, string[]>();
  for (const r of data ?? []) by.set(r.table_name, [...(by.get(r.table_name) ?? []), r.row_id]);
  const contracts = by.get("contracts") ?? [];
  // Bons de commande créés par la base pour les contrats de démo.
  if (contracts.length) await db.from("invoices").delete().eq("company_id", companyId).in("contract_id", contracts);
  const drivers = by.get("drivers") ?? [];
  if (drivers.length) {
    const { data: users } = await db.from("drivers").select("user_id").in("id", drivers).not("user_id", "is", null);
    for (const u of users ?? []) await db.auth.admin.deleteUser(u.user_id as string).catch(() => {});
    await db.from("vehicle_live").delete().in("driver_id", drivers);
  }
  for (const table of ORDER) {
    const ids = by.get(table) ?? [];
    for (let i = 0; i < ids.length; i += 200) {
      const { error } = await db.from(table).delete().eq("company_id", companyId).in("id", ids.slice(i, i + 200));
      if (error) console.error("[tenant demo] suppression", table, error.message);
    }
  }
  await db.from("tenant_demo_rows").delete().eq("company_id", companyId);
}
