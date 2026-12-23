import { isLocale, type Locale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import EmergencyBanner from "@/components/public/EmergencyBanner";
import DemoBanner from "@/components/DemoBanner";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import PwaInstall from "@/components/public/PwaInstall";

export default async function PublicLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner d={d} locale={locale} />
      <EmergencyBanner d={d} />
      <Header locale={locale} d={d} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} d={d} />
      <PwaInstall d={d} />
    </div>
  );
}
