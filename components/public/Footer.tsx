import Link from "next/link";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";

export default function Footer({ locale, d, email, whatsapp, phone }: { locale: Locale; d: Dict; email?: string; whatsapp?: string | null; phone?: string }) {
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl space-y-2"><p className="font-bold text-slate-900">{d.meta.siteName}</p><p>{d.home.disclaimer}</p></div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={`/${locale}/conditions`} className="hover:text-slate-800">{d.footer.terms}</Link>
          <Link href={`/${locale}/confidentialite`} className="hover:text-slate-800">{d.footer.privacy}</Link>
          <Link href={`/${locale}/inscription`} className="hover:text-slate-800">{d.nav.forCompanies}</Link>
          {phone && <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="hover:text-slate-800" dir="ltr">{phone}</a>}
          {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-slate-800">WhatsApp</a>}
          {email && <a href={`mailto:${email}`} className="hover:text-slate-800" dir="ltr">{email}</a>}
          <span>© {new Date().getFullYear()} {d.meta.siteName}</span>
        </div>
      </div>
    </footer>
  );
}
