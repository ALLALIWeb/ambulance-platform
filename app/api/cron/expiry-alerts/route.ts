import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { ALERT_DAYS, planForFleet } from "@/lib/constants";
import { toWhatsAppNumber } from "@/lib/utils";
import { sendPushToUsers } from "@/lib/push";

export const dynamic = "force-dynamic";

const KIND_FR: Record<string, string> = {
  assurance: "Assurance", visite_technique: "Visite technique", vignette: "Vignette", carte_grise: "Carte grise",
  autorisation_transport: "Autorisation transport sanitaire", permis: "Permis", carte_professionnelle: "Carte professionnelle", autre: "Document",
};

async function sendWhatsApp(to: string, params: string[]) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return { skipped: true };
  const r = await fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: process.env.WHATSAPP_TEMPLATE_NAME || "document_expiry_alert",
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "fr" },
        components: [{ type: "body", parameters: params.map((text) => ({ type: "text", text: text.slice(0, 1000) })) }],
      },
    }),
  });
  return { ok: r.ok, status: r.status };
}

/**
 * Tous les jours (vercel.json) : regroupe par société les documents qui expirent
 * dans ALERT_DAYS jours ou sont expirés, envoie 1 message WhatsApp par société,
 * puis marque les documents (pas de nouvelle alerte avant 7 jours).
 */
export async function GET(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const supabase = createAdminClient();

  await supabase.from("ride_requests").update({ status: "expired", finished_at: new Date().toISOString() })
    .eq("status", "pending").lt("expires_at", new Date().toISOString());
  // Demandes d'ambulance de plus de 30 jours : on efface ce qui identifie le client.
  const { error: purgeError } = await supabase.from("ride_requests")
    .update({ customer_name: null, customer_phone: "", pickup_lat: 0, pickup_lng: 0, dropoff: null, ip_hash: null })
    .lt("created_at", new Date(Date.now() - 30 * 86_400_000).toISOString()).neq("customer_phone", "")
    .not("status", "in", "(pending,accepted,onboard)");
  if (purgeError) console.error("[demandes] anonymisation :", purgeError.message);
  const monthly = await monthlyInvoices(supabase);
  const limit = new Date(Date.now() + ALERT_DAYS * 86_400_000).toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 86_400_000).toISOString();

  const { data, error } = await supabase
    .from("documents")
    .select("id, kind, expires_on, last_alert_at, vehicles(plate), drivers(full_name), companies!inner(id, owner_id, name, phone, whatsapp, status, is_demo)")
    .eq("companies.is_demo", false)
    .not("expires_on", "is", null)
    .lte("expires_on", limit)
    .or(`last_alert_at.is.null,last_alert_at.lt.${weekAgo}`)
    .neq("companies.status", "suspended");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  type Row = { id: string; kind: string; expires_on: string; vehicles: { plate: string } | null; drivers: { full_name: string } | null; companies: { id: string; owner_id: string; name: string; phone: string; whatsapp: string | null } };
  const byCompany = new Map<string, Row[]>();
  for (const r of (data ?? []) as unknown as Row[]) {
    byCompany.set(r.companies.id, [...(byCompany.get(r.companies.id) ?? []), r]);
  }

  const results: { company: string; docs: number; sent: unknown; push: unknown }[] = [];
  for (const rows of byCompany.values()) {
    const c = rows[0].companies;
    const minDays = Math.min(...rows.map((r) => Math.round((new Date(r.expires_on).getTime() - Date.now()) / 86_400_000)));
    const list = rows
      .map((r) => `${KIND_FR[r.kind] ?? r.kind} (${r.vehicles?.plate ?? r.drivers?.full_name ?? "—"}) : ${r.expires_on}`)
      .join(" | ");
    const sent = await sendWhatsApp(toWhatsAppNumber(c.whatsapp || c.phone), [c.name, list, String(Math.max(minDays, 0))]);
    const push = await sendPushToUsers([c.owner_id], {
      title: `Documents à renouveler (${rows.length})`,
      body: list.slice(0, 180),
      url: "/fr/dashboard/documents?state=soon",
    });
    if ((!("skipped" in sent) && sent.ok) || (push.sent ?? 0) > 0) {
      await supabase.from("documents").update({ last_alert_at: new Date().toISOString() }).in("id", rows.map((r) => r.id));
    }
    results.push({ company: c.name, docs: rows.length, sent, push });
  }
  return NextResponse.json({ companies: results.length, results, monthly });
}

/**
 * Le 1er du mois : factures (et relevés) du mois passé, en brouillon, pour les contrats actifs
 * des sociétés en formule payante. La base ne refait jamais un mois déjà facturé.
 */
async function monthlyInvoices(supabase: ReturnType<typeof createAdminClient>) {
  const now = new Date();
  if (now.getUTCDate() !== 1) return null;
  const prev = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1)).toISOString().slice(0, 10);
  const { data: rows, error } = await supabase.from("contracts").select("company_id, companies!inner(status, is_demo)")
    .eq("active", true).eq("companies.is_demo", false).neq("companies.status", "suspended");
  if (error) {
    console.error("[factures du mois]", error.message);
    return { error: error.message };
  }
  const done: { company: string; invoices: number }[] = [];
  for (const company of new Set((rows ?? []).map((r) => r.company_id as string))) {
    const { count } = await supabase.from("vehicles").select("id", { count: "exact", head: true }).eq("company_id", company);
    if (!planForFleet(count ?? 0).paid) continue;
    const { data, error: e } = await supabase.rpc("company_month", { p_company: company, p_period: prev });
    if (e) console.error("[factures du mois]", company, e.message);
    else done.push({ company, invoices: Number(data ?? 0) });
  }
  return { period: prev, done };
}
