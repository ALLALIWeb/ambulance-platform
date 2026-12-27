import Link from "next/link";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import { logout } from "@/app/[locale]/(auth)/actions";
import DemoBanner from "@/components/DemoBanner";
import LangSwitcher from "@/components/public/LangSwitcher";

export default async function AdminLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  await requireAdmin(locale);
  const d = getDict(locale);
  return (
    <div className="min-h-screen">
      <DemoBanner d={d} locale={locale} />
      <header className="bg-slate-900 text-white">
        <div className="container-page flex min-h-14 flex-wrap items-center justify-between gap-x-4 py-2">
          <Link href={`/${locale}/admin`} className="font-bold">{d.admin.title}</Link>
          <div className="flex flex-wrap items-center gap-1 text-sm">
            <Link href={`/${locale}/admin`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.nav.dashboard}</Link>
            <Link href={`/${locale}/admin/societes`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.admin.companies}</Link>
            <Link href={`/${locale}/admin/signalements`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.report.nav}</Link>
            <Link href={`/${locale}/admin/demo`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.demo.nav}</Link>
            <Link href={`/${locale}/admin/mot-de-passe`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.admin.password.nav}</Link>
            <Link href={`/${locale}`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.admin.viewSite}</Link>
            <LangSwitcher locale={locale} className="!text-slate-300 hover:!bg-white/10" />
            <form action={logout}>
              <input type="hidden" name="locale" value={locale} />
              <button className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.nav.logout}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="container-page py-8">{children}</main>
    </div>
  );
}
