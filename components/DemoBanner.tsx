import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import { getDemoCompanyId } from "@/lib/demo";
import { stopDemo } from "@/app/[locale]/admin/demo/actions";

/** Bandeau affiché sur tous les écrans quand l'admin est en mode démo. */
export default async function DemoBanner({ d, locale }: { d: Dict; locale: string }) {
  if (!(await getDemoCompanyId())) return null;
  const link = "rounded-md bg-black/10 px-2 py-1 font-semibold hover:bg-black/20";
  return (
    <div className="no-print flex flex-wrap items-center justify-center gap-2 bg-amber-400 px-4 py-2 text-xs text-slate-900">
      <strong>{d.demo.banner}</strong>
      <Link className={link} href={`/${locale}`}>{d.demo.directory}</Link>
      <Link className={link} href={`/${locale}/dashboard`}>{d.demo.companySpace}</Link>
      <Link className={link} href={`/${locale}/chauffeur`}>{d.demo.driverSpace}</Link>
      <Link className={link} href={`/${locale}/admin`}>{d.nav.admin}</Link>
      <form action={stopDemo}><input type="hidden" name="locale" value={locale} /><button className={link}>{d.demo.stop}</button></form>
    </div>
  );
}
