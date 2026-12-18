import Link from "next/link";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireAdmin } from "@/lib/auth";
import LangSwitcher from "@/components/public/LangSwitcher";

export default async function AdminLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  await requireAdmin(locale);
  const d = getDict(locale);
  return (
    <div className="min-h-screen">
      <header className="bg-slate-900 text-white">
        <div className="container-page flex h-14 items-center justify-between">
          <Link href={`/${locale}/admin`} className="font-bold">{d.admin.title}</Link>
          <div className="flex items-center gap-2 text-sm">
            <Link href={`/${locale}`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.nav.home}</Link>
            <Link href={`/${locale}/dashboard`} className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.nav.dashboard}</Link>
            <LangSwitcher locale={locale} className="!text-slate-300 hover:!bg-white/10" />
          </div>
        </div>
      </header>
      <main className="container-page py-8">{children}</main>
    </div>
  );
}
