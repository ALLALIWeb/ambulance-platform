import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import LangSwitcher from "./LangSwitcher";
import { AmbulanceIcon } from "../icons";

export default async function Header({ locale, d }: { locale: Locale; d: Dict }) {
  const { user, profile } = await getSession();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand">
            <AmbulanceIcon />
          </span>
          <span className="text-lg leading-tight text-slate-900 max-[400px]:sr-only">{d.meta.siteName}</span>
        </Link>
        <nav className="flex items-center gap-1">
          <LangSwitcher locale={locale} />
          {user ? (
            <>
              <Link href={`/${locale}/${profile?.role === "driver" ? "chauffeur" : profile?.role === "admin" ? "admin" : "dashboard"}`} className="btn-dark btn-sm">{profile?.role === "driver" ? d.driverApp.title : profile?.role === "admin" ? d.nav.admin : d.nav.dashboard}</Link>
            </>
          ) : (
            <>
              <Link href={`/${locale}/connexion`} className="btn-ghost btn-sm">{d.nav.login}</Link>
              <Link href={`/${locale}/inscription`} className="btn-primary btn-sm">{d.nav.register}</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
