import Link from "next/link";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { getDemoCompanyId, getDirectory } from "@/lib/demo";
import { getCities } from "@/lib/cities";
import { MAJOR_CITY_SLUGS } from "@/lib/cities-data";
import CityPicker from "@/components/public/CityPicker";
import MapExplorer from "@/components/live/MapExplorer";
import { SITE_URL } from "@/lib/site";
import { LocateIcon, PhoneIcon, ShieldIcon, BuildingIcon } from "@/components/icons";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const [cities, demoId, companies] = await Promise.all([getCities(), getDemoCompanyId(), getDirectory()]);

  const siteLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITE_URL}/#organisation`, name: d.meta.siteName, url: SITE_URL, logo: `${SITE_URL}/icons/icon-512.png`, areaServed: { "@type": "Country", name: "Maroc" } },
      { "@type": "WebSite", name: d.meta.siteName, url: SITE_URL, inLanguage: ["fr", "ar"], publisher: { "@id": `${SITE_URL}/#organisation` } },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd).replace(/</g, "\\u003c") }} />
      <MapExplorer d={d} locale={locale} title={d.home.heroTitle} cities={cities} companies={companies} demo={!!demoId} />

      <div className="container-page relative z-10 space-y-14 bg-slate-50 py-12">
        <section id="villes" className="scroll-mt-20">
          <h2 className="text-xl font-bold">{d.home.chooseCity}</h2>
          <div className="mt-4">
            <CityPicker cities={cities} majorSlugs={MAJOR_CITY_SLUGS} d={d} locale={locale} />
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold">{d.home.howTitle}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { i: <LocateIcon />, t: d.home.how1, s: d.home.how1d },
              { i: <ShieldIcon />, t: d.home.how2, s: d.home.how2d },
              { i: <PhoneIcon />, t: d.home.how3, s: d.home.how3d },
            ].map((x, k) => (
              <div key={k} className="card p-5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">{x.i}</div>
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-slate-600">{x.s}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card flex flex-col items-start gap-4 bg-slate-900 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10"><BuildingIcon /></div>
            <div>
              <h2 className="text-lg font-bold">{d.nav.forCompanies}</h2>
              <p className="text-sm text-slate-300">{d.auth.registerSubtitle}</p>
            </div>
          </div>
          <Link href={`/${locale}/inscription`} className="btn-primary">{d.nav.register}</Link>
        </section>
      </div>
    </>
  );
}
