import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const Body = z.object({ token: z.string().min(20).max(4096), platform: z.enum(["android", "ios", "web"]) });

/** Enregistre le jeton push de l'appareil pour l'utilisateur connecté */
export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });
  // Un appareil = un utilisateur : on réattribue le jeton s'il appartenait à un autre compte
  const admin = createAdminClient();
  await admin.from("device_tokens").upsert(
    { token: parsed.data.token, user_id: user.id, platform: parsed.data.platform, updated_at: new Date().toISOString() },
    { onConflict: "token" },
  );
  return NextResponse.json({ ok: true });
}

/** Supprime le jeton (déconnexion) */
export async function DELETE(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) return NextResponse.json({ ok: false }, { status: 400 });
  const supabase = await createClient();
  await supabase.from("device_tokens").delete().eq("token", token);
  return NextResponse.json({ ok: true });
}
