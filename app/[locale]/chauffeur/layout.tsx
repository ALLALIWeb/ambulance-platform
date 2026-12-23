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
    <div className="min-h-screen bg-slate-100 pb-10">
      <NativeBridge />
      <DemoBanner d={d} locale={locale} />
      <header className="sticky top-0 z-20 bg-slate-900 pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-600"><AmbulanceIcon /></span>
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">{driver.full_name}</div>
              <div className="truncate text-xs text-slate-400">{driver.companies.name}</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <LangSwitcher locale={locale} className="!text-slate-300 hover:!bg-white/10" />
            <form action={logout}>
              <input type="hidden" name="locale" value={locale} />
              <button className="btn-ghost btn-sm !text-slate-300 hover:!bg-white/10">{d.nav.logout}</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-xl px-4 pt-4">{children}</main>
    </div>
  );
}
