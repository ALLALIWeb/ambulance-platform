import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireDriver } from "@/lib/auth";
import { logout } from "@/app/[locale]/(auth)/actions";
import LangSwitcher from "@/components/public/LangSwitcher";
import DemoBanner from "@/components/DemoBanner";
import NativeBridge from "@/components/NativeBridge";
import { AmbulanceIcon } from "@/components/icons";

export const dynamic = "force-dynamic";

export default async function DriverLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { driver } = await requireDriver(locale);
  return (
    <div className="min-h-screen bg-[#f6f7fb] pb-10">
      <NativeBridge />
      <DemoBanner d={d} locale={locale} />
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand"><AmbulanceIcon /></span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold text-slate-900">{driver.full_name}</div>
              <div className="truncate text-xs text-slate-500">{driver.companies.name}</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <LangSwitcher locale={locale} />
            <form action={logout}>
              <input type="hidden" name="locale" value={locale} />
              <button className="btn-ghost btn-sm">{d.nav.logout}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 pt-4">{children}</main>
    </div>
  );
}
