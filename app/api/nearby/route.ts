import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { directoryView, getUnverifiedCompanies } from "@/lib/demo";
import type { PublicCompany } from "@/lib/types";

const LIMIT = 24;
const PAGE_SIZE = 500;
const FEATURED_RADIUS_KM = 25;

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = (x: number) => (x * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** Tri sur la distance exacte (comme la fonction SQL), arrondi seulement à l'affichage. */
function nearest(rows: PublicCompany[], lat: number, lng: number) {
  return rows
    .map((c) => ({ ...c, distance_km: distanceKm(lat, lng, c.lat, c.lng) }))
    .sort((a, b) => {
      const fa = a.featured && a.distance_km <= FEATURED_RADIUS_KM ? 1 : 0;
      const fb = b.featured && b.distance_km <= FEATURED_RADIUS_KM ? 1 : 0;
      return fb - fa || a.distance_km - b.distance_km;
    })
    .slice(0, LIMIT)
    .map((c) => ({ ...c, distance_km: Math.round(c.distance_km * 10) / 10 }));
}

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return NextResponse.json({ error: "invalid coordinates" }, { status: 400 });
  }
  const supabase = await createClient();
  const headers = { "cache-control": "no-store" };

  // Une société inscrite passe toujours avant : les fiches non vérifiées ne servent que si la recherche est vide.
  const orUnverified = async (found: PublicCompany[]) => (found.length ? found : nearest(await getUnverifiedCompanies(), lat, lng));

  // 1) Fonction SQL (rapide, calcul en base)
  //    (jamais les sociétés de démo : en mode démo, l'admin passe directement au calcul ci-dessous)
  const view = await directoryView();
  if (view === "public_companies") {
    const { data, error } = await supabase.rpc("nearby_companies", { p_lat: lat, p_lng: lng, p_limit: LIMIT });
    if (!error) return NextResponse.json(await orUnverified((data ?? []) as PublicCompany[]), { headers });
    console.error("[nearby] nearby_companies :", error.code, error.message, error.hint ?? "");
  }

  // 2) Secours : la vue publique + calcul de distance ici, pour que la recherche marche
  //    même si la fonction SQL est absente ou cassée dans la base.
  //    PostgREST plafonne chaque réponse (1000 lignes par défaut) : on lit par pages.
  const rows: PublicCompany[] = [];
  for (;;) {
    const { data: page, error: viewError } = await supabase
      .from(view)
      .select(view === "demo_companies" ? "*" : "id, name, slug, city_slug, address, phone, whatsapp, is_24h, services, lat, lng, featured, vehicle_count")
      .order("id")
      .range(rows.length, rows.length + PAGE_SIZE - 1);
    if (viewError) {
      console.error(`[nearby] ${view} :`, viewError.code, viewError.message);
      return NextResponse.json({ error: "search failed" }, { status: 500 });
    }
    rows.push(...((page ?? []) as unknown as PublicCompany[]));
    if ((page?.length ?? 0) < PAGE_SIZE) break;
  }
  const results = nearest(rows, lat, lng);
  return NextResponse.json(view === "public_companies" ? await orUnverified(results) : results, { headers });
}
