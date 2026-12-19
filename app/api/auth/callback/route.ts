import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { RECOVERY_COOKIE, RECOVERY_MAX_AGE } from "@/lib/recovery";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const next = req.nextUrl.searchParams.get("next") ?? "/fr/dashboard";
  const safe = /^\/(fr|ar)\//.test(next) ? next : "/fr/dashboard";
  const isRecovery = /^\/(fr|ar)\/nouveau-mot-de-passe$/.test(safe);

  let userId: string | null = null;
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) console.error("[auth] exchangeCodeForSession :", error.message);
    userId = data?.user?.id ?? null;
  }

  if (isRecovery) {
    // Lien invalide ou expiré : on ne montre jamais le formulaire, même si un autre compte est connecté.
    if (!userId) return NextResponse.redirect(new URL(`${safe}?lien=expire`, req.url));
    const res = NextResponse.redirect(new URL(safe, req.url));
    res.cookies.set(RECOVERY_COOKIE, userId, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: RECOVERY_MAX_AGE,
    });
    return res;
  }
  return NextResponse.redirect(new URL(safe, req.url));
}
