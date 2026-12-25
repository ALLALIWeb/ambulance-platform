import { createHash } from "node:crypto";
import { after, NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getDemoCompanyId } from "@/lib/demo";
import { sendPushToUsers } from "@/lib/push";
import { createAdminClient } from "@/lib/supabase/admin";

const Body = z.object({
  vehicle: z.guid(),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  phone: z.string().max(30),
  name: z.string().max(80).nullish(),
  dropoff: z.string().max(200).nullish(),
});

/** 06…, +212 6…, 00212 6… → 06XXXXXXXX ; numéro étranger accepté seulement avec +. */
function cleanPhone(raw: string) {
  const p = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const local = p.replace(/^\+?212(?=0?[5-8]\d{8}$)/, "").replace(/^(?=[5-8]\d{8}$)/, "0");
  if (/^0[5-8]\d{8}$/.test(local)) return local;
  return /^\+(?!212)\d{8,15}$/.test(p) ? p : null;
}

/** Demande d'ambulance. La base garantit qu'une ambulance n'a qu'une demande à la fois. */
export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "failed" }, { status: 400 });
  const b = parsed.data;
  const phone = cleanPhone(b.phone);
  if (!phone) return NextResponse.json({ error: "phone" }, { status: 400 });

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  const demo = !!(await getDemoCompanyId());
  const { data, error } = await createAdminClient().rpc("create_ride", {
    p_vehicle: b.vehicle, p_name: b.name ?? "", p_phone: phone, p_lat: b.lat, p_lng: b.lng, p_dropoff: b.dropoff ?? "",
    p_ip: createHash("sha256").update(`${process.env.SUPABASE_SERVICE_ROLE_KEY}|${ip}`).digest("hex").slice(0, 32), p_demo: demo,
  }).maybeSingle();
  if (error || !data) {
    const known = ["taken", "already_active", "too_many", "too_far"].find((k) => k === error?.message);
    if (!known) console.error("[demande]", error?.code, error?.message);
    return NextResponse.json({ error: known ?? "failed" }, { status: known === "too_many" ? 429 : known ? 409 : 500 });
  }
  const ride = data as { token: string; driver_user: string | null };
  // Après la réponse : une notification lente ne doit pas retarder le lien de suivi du client.
  const driver = ride.driver_user;
  if (driver) {
    after(() => sendPushToUsers([driver], { title: "Nouvelle demande · طلب جديد", body: "Répondez dans les 90 secondes. جاوب قبل 90 ثانية.", url: "/fr/chauffeur" }));
  }
  return NextResponse.json({ token: ride.token }, { headers: { "cache-control": "no-store" } });
}
