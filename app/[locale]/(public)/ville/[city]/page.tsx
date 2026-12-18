import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict, t } from "@/lib/i18n";
import { getCities, cityName } from "@/lib/cities";
import { createClient } from "@/lib/supabase/server";
import type { PublicCompany } from "@/lib/types";
import CompanyCard from "@/components/public/CompanyCard";

type P = { params: Promise<{ locale: string; city: string }> };

export const revalidate = 300;

async function load(slug: string) {
  const cities = await getCities();
  const city = cities.find((c) => c.slug === slug);
  return { city, cities };
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l, city: slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { city } = await load(slug);
  if (!city) return {};
  const name = cityName(city, locale);
  return {
    title: t(d.city.title, { city: name }),
    description: t(d.city.subtitle, { city: name }),
    alternates: { canonical: `/${locale}/ville/${slug}`, languages: { fr: `/fr/ville/${slug}`, ar: `/ar/ville/${slug}` } },
  };
}

export default async function CityPage({ params }: P) {
  const { locale: l, city: slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const { city, cities } = await load(slug);
  if (!city) notFound();

  const supabase = await createClient();
  const { data } = await supabase
    .from("public_companies")
    .select("*")
    .eq("city_slug", slug)
    .order("featured", { ascending: false })
    .order("vehicle_count", { ascending: false });
  const companies = (data as PublicCompany[]) ?? [];
  const name = cityName(city, locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: companies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "EmergencyService", name: c.name, telephone: c.phone, address: c.address ?? undefined, areaServed: name },
    })),
  };

  return (
    <div className="container-page py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-3xl font-extrabold">{t(d.city.title, { city: name })}</h1>
      <p className="mt-2 text-slate-600">{t(d.city.subtitle, { city: name })}</p>

      {companies.length === 0 ? (
        <p className="mt-8 rounded-xl bg-slate-100 p-6 text-center text-slate-600">{d.home.noResults}</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((c) => <CompanyCard key={c.id} c={c} d={d} locale={locale} />)}
        </div>
      )}

      <h2 className="mt-14 text-lg font-bold">{d.city.otherCities}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {cities.filter((c) => c.slug !== slug).map((c) => (
          <Link key={c.slug} href={`/${locale}/ville/${c.slug}`} className="badge bg-white px-3 py-1.5 text-sm text-slate-700 ring-1 ring-slate-200 hover:ring-brand-500">
            {cityName(c, locale)}
          </Link>
        ))}
      </div>
    </div>
  );
}
