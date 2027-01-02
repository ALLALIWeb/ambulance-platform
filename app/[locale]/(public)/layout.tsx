import { isLocale, type Locale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import EmergencyBanner from "@/components/public/EmergencyBanner";
import DemoBanner from "@/components/DemoBanner";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import PwaInstall from "@/components/public/PwaInstall";
import ChatLauncher from "@/components/public/chat/ChatLauncher";
import { getSiteSettings, siteWhatsApp } from "@/lib/site-settings";

export default async function PublicLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const settings = await getSiteSettings();
  return (
    <div className="flex min-h-screen flex-col">
      <DemoBanner d={d} locale={locale} />
      <EmergencyBanner d={d} />
      <Header locale={locale} d={d} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} d={d} email={settings.contact_email} whatsapp={siteWhatsApp(settings)} phone={settings.phone} />
      <PwaInstall d={d} />
      <ChatLauncher locale={locale} contact={{ whatsapp: siteWhatsApp(settings), email: settings.contact_email }} />
    </div>
  );
}
