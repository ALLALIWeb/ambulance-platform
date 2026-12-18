import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Body = z.object({ companyId: z.string().uuid(), kind: z.enum(["call", "whatsapp", "view"]) });

export async function POST(req: NextRequest) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const supabase = await createClient();
  await supabase.from("contact_events").insert({ company_id: parsed.data.companyId, kind: parsed.data.kind });
  return NextResponse.json({ ok: true });
}
