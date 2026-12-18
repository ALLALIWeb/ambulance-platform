import { isLocale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { PRIVACY } from "@/lib/legal";
import LegalPage from "@/components/public/LegalPage";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale = isLocale(l) ? l : "fr";
  return <LegalPage title={getDict(locale).legal.privacyTitle} sections={PRIVACY[locale]} />;
}
