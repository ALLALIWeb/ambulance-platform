import Link from "next/link";
import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { AmbulanceIcon } from "@/components/icons";
import LangSwitcher from "@/components/public/LangSwitcher";

export default async function AuthLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f6f7fb] px-4 pb-10 pt-[max(2.5rem,env(safe-area-inset-top))]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-brand-100/70 via-rose-50/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="relative mb-8 flex w-full max-w-md items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 text-lg font-extrabold text-slate-900">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-brand"><AmbulanceIcon /></span>
          {d.meta.siteName}
        </Link>
        <LangSwitcher locale={locale} />
      </div>
      <div className="card relative w-full max-w-md p-6 shadow-lift sm:p-8">{children}</div>
    </div>
  );
}
