import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lng = Number(req.nextUrl.searchParams.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return NextResponse.json({ error: "invalid coordinates" }, { status: 400 });
  }
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("nearby_companies", { p_lat: lat, p_lng: lng, p_limit: 24 });
  if (error) {
    console.error("[nearby] nearby_companies :", error.message);
    return NextResponse.json({ error: "search failed" }, { status: 500 });
  }
  return NextResponse.json(data ?? [], { headers: { "cache-control": "no-store" } });
}
