import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { SIGNUP_OPEN } from "@/lib/tenant";

export default function Footer({ locale, d }: { locale: Locale; d: Dict }) {
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2"><p className="font-bold text-slate-900">{d.meta.siteName}</p><p>{d.home.disclaimer}</p></div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={`/${locale}/conditions`} className="hover:text-slate-800">{d.footer.terms}</Link>
          <Link href={`/${locale}/confidentialite`} className="hover:text-slate-800">{d.footer.privacy}</Link>
          {SIGNUP_OPEN && <Link href={`/${locale}/inscription`} className="hover:text-slate-800">{d.nav.forCompanies}</Link>}
          <span>© {new Date().getFullYear()} {d.meta.siteName}</span>
        </div>
      </div>
    </footer>
  );
}
