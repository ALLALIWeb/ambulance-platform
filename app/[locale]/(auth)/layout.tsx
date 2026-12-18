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
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-10">
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-2 font-extrabold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white"><AmbulanceIcon /></span>
          {d.meta.siteName}
        </Link>
        <LangSwitcher locale={locale} />
      </div>
      <div className="card w-full max-w-md p-6 sm:p-8">{children}</div>
    </div>
  );
}
