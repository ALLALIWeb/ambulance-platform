import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { DEFAULT_LOCALE, isLocale } from "@/lib/constants";
import { TENANT_MODE, SIGNUP_OPEN, isDirectorySection } from "@/lib/tenant";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";

  // 1) Préfixe de langue obligatoire
  if (!isLocale(first)) {
    const preferred = request.headers.get("accept-language")?.toLowerCase().startsWith("ar") ? "ar" : DEFAULT_LOCALE;
    const url = request.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const section = pathname.split("/")[2];

  // 1 bis) Application privée d'une société : pas d'annuaire public, l'accueil est la connexion.
  if (TENANT_MODE && (isDirectorySection(section) || (section === "inscription" && !SIGNUP_OPEN))) {
    const url = request.nextUrl.clone();
    url.pathname = `/${first}/connexion`;
    url.search = "";
    return NextResponse.redirect(url);
  }

  // 2) Visiteur sans session sur une page publique : rien à vérifier, on ne fait pas d'appel réseau.
  const protectedSection = section === "dashboard" || section === "admin" || section === "onboarding" || section === "chauffeur";
  if (!protectedSection && !request.cookies.getAll().some((c) => c.name.startsWith("sb-"))) return NextResponse.next();

  // 3) Rafraîchissement de la session Supabase
  let response = NextResponse.next({ request });
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    },
  );
  const { data: { user } } = await supabase.auth.getUser();

  // 4) Espaces protégés
  if (!user && protectedSection) {
    const url = request.nextUrl.clone();
    url.pathname = `/${first}/connexion`;
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|sw.js|offline.html|.*\\.(?:png|jpg|jpeg|svg|webp|ico|js|html|txt)$).*)"],
};
