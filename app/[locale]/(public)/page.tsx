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
import { TENANT_MODE } from "@/lib/tenant";
import { getTenantBrand } from "@/lib/tenant-brand";

const PATIENT_TXT = {
  fr: { title: "Demandez une ambulance {name}", intro: "Les ambulances disponibles près de vous, en direct. Suivez l'arrivée sur la carte.", call: "Appeler" },
  ar: { title: "طلب أمبولانس من {name}", intro: "الأمبولانسات الخاوية حداك، مباشرة. وتبع الوصول ديالها فالخريطة.", call: "عيط" },
};

/** Application privée : l'accueil est la page du patient, avec les seules ambulances de la société. */
async function TenantPatientHome({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [brand, cities] = await Promise.all([getTenantBrand(), getCities()]);
  const tx = PATIENT_TXT[locale === "ar" ? "ar" : "fr"];
  const city = cities.find((c) => c.slug === brand?.citySlug) ?? cities.find((c) => c.slug === "tanger") ?? cities[0];
  return (
    <>
      <MapExplorer d={d} locale={locale} title={tx.title.replace("{name}", brand?.name ?? d.meta.siteName)} intro={tx.intro} city={city} companies={[]} demo={false} />
      {brand?.phone && (
        <div className="container-page py-6">
          <a href={`tel:${brand.phone}`} className="btn-primary w-full justify-center sm:w-auto"><PhoneIcon /> {tx.call} · <span dir="ltr">{brand.phone}</span></a>
        </div>
      )}
    </>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: l } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  if (TENANT_MODE) return <TenantPatientHome locale={locale} />;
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

      <div className="container-page relative z-10 space-y-16 bg-[#f6f7fb] py-14">
        <section id="villes" className="scroll-mt-20">
          <h2 className="text-2xl font-extrabold">{d.home.chooseCity}</h2>
          <div className="mt-4">
            <CityPicker cities={cities} majorSlugs={MAJOR_CITY_SLUGS} d={d} locale={locale} />
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">{d.home.howTitle}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { i: <LocateIcon />, t: d.home.how1, s: d.home.how1d },
              { i: <ShieldIcon />, t: d.home.how2, s: d.home.how2d },
              { i: <PhoneIcon />, t: d.home.how3, s: d.home.how3d },
            ].map((x, k) => (
              <div key={k} className="card relative overflow-hidden p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span aria-hidden className="absolute end-5 top-4 text-5xl font-extrabold text-slate-100">{k + 1}</span>
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">{x.i}</div>
                <h3 className="relative mt-4 text-base font-bold">{x.t}</h3>
                <p className="mt-1 text-sm text-slate-600">{x.s}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="relative flex flex-col items-start gap-5 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 via-brand-600 to-rose-700 p-8 text-white shadow-lift sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25"><BuildingIcon /></div>
            <div>
              <h2 className="text-xl font-extrabold">{d.nav.forCompanies}</h2>
              <p className="text-sm text-white/85">{d.auth.registerSubtitle}</p>
            </div>
          </div>
          <Link href={`/${locale}/inscription`} className="btn relative bg-white text-brand-700 shadow-lift hover:bg-brand-50">{d.nav.register}</Link>
        </section>
      </div>
    </>
  );
}
