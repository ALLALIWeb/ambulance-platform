import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { PublicCompany } from "@/lib/types";

const LIMIT = 24;
const FEATURED_RADIUS_KM = 25;

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = (x: number) => (x * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return NextResponse.json({ error: "invalid coordinates" }, { status: 400 });
  }
  const supabase = await createClient();
  const headers = { "cache-control": "no-store" };

  // 1) Fonction SQL (rapide, calcul en base)
  const { data, error } = await supabase.rpc("nearby_companies", { p_lat: lat, p_lng: lng, p_limit: LIMIT });
  if (!error) return NextResponse.json(data ?? [], { headers });
  console.error("[nearby] nearby_companies :", error.code, error.message, error.hint ?? "");

  // 2) Secours : la vue publique + calcul de distance ici, pour que la recherche marche
  //    même si la fonction SQL est absente ou cassée dans la base.
  const { data: rows, error: viewError } = await supabase
    .from("public_companies")
    .select("id, name, slug, city_slug, address, phone, whatsapp, is_24h, services, lat, lng, featured, vehicle_count");
  if (viewError) {
    console.error("[nearby] public_companies :", viewError.code, viewError.message);
    return NextResponse.json({ error: "search failed" }, { status: 500 });
  }
  const results = ((rows ?? []) as PublicCompany[])
    .map((c) => ({ ...c, distance_km: Math.round(distanceKm(lat, lng, c.lat, c.lng) * 10) / 10 }))
    .sort((a, b) => {
      const fa = a.featured && a.distance_km <= FEATURED_RADIUS_KM ? 1 : 0;
      const fb = b.featured && b.distance_km <= FEATURED_RADIUS_KM ? 1 : 0;
      return fb - fa || a.distance_km - b.distance_km;
    })
    .slice(0, LIMIT);
  return NextResponse.json(results, { headers });
}
