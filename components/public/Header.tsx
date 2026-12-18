import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import LangSwitcher from "./LangSwitcher";
import { AmbulanceIcon } from "../icons";

export default async function Header({ locale, d }: { locale: Locale; d: Dict }) {
  const { user, profile } = await getSession();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
            <AmbulanceIcon />
          </span>
          <span className="text-lg">{d.meta.siteName}</span>
        </Link>
        <nav className="flex items-center gap-1">
          <LangSwitcher locale={locale} />
          {user ? (
            <>
              {profile?.role === "admin" && (
                <Link href={`/${locale}/admin`} className="btn-ghost btn-sm hidden sm:inline-flex">{d.nav.admin}</Link>
              )}
              <Link href={profile?.role === "driver" ? `/${locale}/chauffeur` : `/${locale}/dashboard`} className="btn-dark btn-sm">{profile?.role === "driver" ? d.driverApp.title : d.nav.dashboard}</Link>
            </>
          ) : (
            <>
              <Link href={`/${locale}/connexion`} className="btn-ghost btn-sm hidden sm:inline-flex">{d.nav.login}</Link>
              <Link href={`/${locale}/inscription`} className="btn-primary btn-sm">{d.nav.register}</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
