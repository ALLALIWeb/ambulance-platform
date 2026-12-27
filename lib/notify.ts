import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendPushToUsers } from "@/lib/push";

/**
 * Notification push au responsable de la société et aux membres « admin ».
 * La notification dans le tableau de bord est déjà écrite par la base (fonctions driver_*).
 */
export async function pushToManagers(companyId: string, msg: { title: string; body: string; url: string }) {
  try {
    const admin = createAdminClient();
    const [{ data: c }, { data: members }] = await Promise.all([
      admin.from("companies").select("owner_id, is_demo").eq("id", companyId).maybeSingle(),
      admin.from("company_members").select("user_id, roles").eq("company_id", companyId).eq("active", true),
    ]);
    if (!c || c.is_demo) return;
    const ids = [c.owner_id, ...(members ?? []).filter((m) => (m.roles as string[]).includes("admin")).map((m) => m.user_id as string)].filter(Boolean) as string[];
    await sendPushToUsers(ids, msg);
  } catch (e) {
    console.error("[notifications]", e);
  }
}
