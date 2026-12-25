import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict, t } from "@/lib/i18n";
import { getCities, cityName } from "@/lib/cities";
import { createClient } from "@/lib/supabase/server";
import type { PublicCompany } from "@/lib/types";
import MapExplorer from "@/components/live/MapExplorer";
import { nearestCities, nearestCompanies } from "@/lib/geo";
import { directoryView, getDemoCompanyId, getUnverifiedCompanies } from "@/lib/demo";
import { shareMetadata } from "@/lib/seo";
import { getCityArticle } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";
import { mapsUrl } from "@/lib/utils";
import CityArticle from "@/components/public/CityArticle";

type P = { params: Promise<{ locale: string; city: string }> };

export const revalidate = 300;

async function load(slug: string) {
  const cities = await getCities();
  const city = cities.find((c) => c.slug === slug);
  return { city, cities };
}

/** Sociétés de la ville, sinon les plus proches, sinon les fiches non vérifiées de la ville. */
const loadCompanies = cache(async (slug: string, lat: number, lng: number) => {
  const supabase = await createClient();
  const view = await directoryView();
  const { data } = await supabase
    .from(view)
    .select("*")
    .eq("city_slug", slug)
    .order("featured", { ascending: false })
    .order("vehicle_count", { ascending: false });
  const companies = (data as PublicCompany[]) ?? [];
  if (companies.length > 0 || view !== "public_companies") return { companies, nearby: [], listed: [], listedNear: [] };
  const { data: near, error } = await supabase.rpc("nearby_companies", { p_lat: lat, p_lng: lng, p_limit: 6 });
  if (error) console.error("[ville] nearby_companies :", error.message);
  const nearby = (near as PublicCompany[]) ?? [];
  const listed = nearby.length || error ? [] : await getUnverifiedCompanies({ city: slug });
  // Ville sans aucune fiche : on montre les plus proches avec leur distance, plutôt qu'une page vide.
  const listedNear = companies.length || nearby.length || listed.length ? [] : nearestCompanies(await getUnverifiedCompanies(), lat, lng, 6, 200);
  return { companies, nearby, listed, listedNear };
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l, city: slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { city } = await load(slug);
  if (!city) return {};
  const name = cityName(city, locale);
  const article = getCityArticle(slug, locale);
  const title = article?.title ?? t(d.city.title, { city: name });
  const description = article?.description ?? t(d.city.subtitle, { city: name });
  const { listed, listedNear } = await loadCompanies(slug, city.lat, city.lng);
  return {
    ...((listed.length > 0 || listedNear.length > 0) && !article && { robots: { index: false, follow: true } }),
    title,
    description,
    ...shareMetadata(locale, title, description, `/${locale}/ville/${slug}`, article?.image),
    alternates: { canonical: `/${locale}/ville/${slug}`, languages: { fr: `/fr/ville/${slug}`, ar: `/ar/ville/${slug}` } },
  };
}

export default async function CityPage({ params }: P) {
  const { locale: l, city: slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { city, cities } = await load(slug);
  if (!city) notFound();

  const { companies, nearby, listed, listedNear } = await loadCompanies(slug, city.lat, city.lng);
  const demo = !!(await getDemoCompanyId());
  const article = getCityArticle(slug, locale);
  // Sous l'article : les sociétés inscrites de la ville d'abord, puis toute la liste relevée sur Google Maps.
  const directory = article ? [...companies, ...(demo ? [] : await getUnverifiedCompanies({ city: slug }))] : companies;
  const name = cityName(city, locale);
  const nearCities = nearestCities(city.lat, city.lng, cities.filter((c) => c.slug !== slug), 12).map((x) => x.city);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: article?.listTitle ?? t(d.city.title, { city: name }),
    numberOfItems: directory.length,
    itemListElement: directory.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "LocalBusiness", name: c.name, telephone: c.phone, areaServed: name, hasMap: mapsUrl(c),
        address: { "@type": "PostalAddress", streetAddress: c.address ?? undefined, addressLocality: name, addressCountry: "MA" },
      },
    })),
  };

  const pageUrl = `${SITE_URL}/${locale}/ville/${slug}`;
  const articleLd = article && {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title, description: article.description, image: SITE_URL + article.image, inLanguage: locale,
    datePublished: article.updated, dateModified: article.updated, mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: d.meta.siteName, url: SITE_URL }, publisher: { "@type": "Organization", name: d.meta.siteName, url: SITE_URL },
  };

  const faqLd = article && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: article.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: d.meta.siteName, item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: article?.h1 ?? t(d.city.title, { city: name }), item: pageUrl },
    ],
  };

  return (
    <>
      {articleLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }} />}
      {[jsonLd, faqLd, crumbsLd].map((x, i) => x && <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x).replace(/</g, "\\u003c") }} />)}
      <MapExplorer
        d={d} locale={locale} title={article?.h1 ?? t(d.city.title, { city: name })} city={city} demo={demo}
        companies={companies.length ? companies : nearby.length ? nearby : listed.length ? listed : listedNear.map((c) => { const x = cities.find((v) => v.slug === c.city_slug); return { ...c, city_label: x && cityName(x, locale) }; })}
        intro={listedNear.length ? t(d.city.nearbyListed, { city: name }) : !companies.length && nearby.length ? t(d.city.nearbyIntro, { city: name }) : t(d.city.subtitle, { city: name })}
      />
      {article && <CityArticle a={article} companies={directory} city={name} d={d} locale={locale} />}
      <div className="container-page relative z-10 bg-slate-50 py-10">
      <h2 className="text-lg font-bold">{d.city.nearCities}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {nearCities.map((c) => (
          <Link key={c.slug} href={`/${locale}/ville/${c.slug}`} className="badge bg-white px-3 py-1.5 text-sm text-slate-700 ring-1 ring-slate-200 hover:ring-brand-500">
            {cityName(c, locale)}
          </Link>
        ))}
        <Link href={`/${locale}#villes`} className="badge bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700 ring-1 ring-brand-200">
          {d.city.allCitiesLink}
        </Link>
      </div>
      </div>
    </>
  );
}
