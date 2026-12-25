import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import RideTracker from "@/components/live/RideTracker";

// Lien privé, jamais indexé. strict-origin : les autres sites voient le domaine, pas l'adresse avec le jeton
// (OpenStreetMap refuse les cartes demandées sans aucun referrer).
export const metadata: Metadata = { robots: { index: false, follow: false }, referrer: "strict-origin" };

export default async function TrackPage({ params }: { params: Promise<{ locale: string; token: string }> }) {
  const { locale: l, token } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  return (
    <div className="container-page max-w-2xl py-8">
      <RideTracker token={token} d={getDict(locale)} locale={locale} />
    </div>
  );
}
