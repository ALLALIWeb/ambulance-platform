import Link from "next/link";
import { cache } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict, type Dict } from "@/lib/i18n";
import { getCities, cityName } from "@/lib/cities";
import { createClient } from "@/lib/supabase/server";
import { directoryView, getUnverifiedCompanies } from "@/lib/demo";
import { shareMetadata } from "@/lib/seo";
import type { PublicCompany } from "@/lib/types";
import { ContactButtons } from "@/components/public/CompanyCard";
import { mapsUrl } from "@/lib/utils";
import UnverifiedNotice from "@/components/public/UnverifiedNotice";
import ReportForm from "@/components/public/ReportForm";
import TrackView from "@/components/public/TrackView";
import { AmbulanceIcon, ClockIcon, PinIcon, StarIcon } from "@/components/icons";

type P = { params: Promise<{ locale: string; slug: string }> };
export const revalidate = 300;

const getCompany = cache(async (slug: string) => {
  const supabase = await createClient();
  const { data } = await supabase.from(await directoryView()).select("*").eq("slug", slug).maybeSingle();
  return (data as PublicCompany | null) ?? (await getUnverifiedCompanies({ slug }))[0] ?? null;
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const c = await getCompany(slug);
  if (!c) return {};
  if (c.unverified) return { title: `${c.name} (${getDict(locale).unverified.badge})`, robots: { index: false, follow: false } };
  const desc = (locale === "ar" ? c.description_ar || c.description_fr : c.description_fr || c.description_ar) || undefined;
  const path = `/${locale}/societe/${slug}`;
  return {
    title: c.name,
    description: desc,
    ...shareMetadata(locale, c.name, desc ?? getDict(locale).meta.description, path),
    alternates: { canonical: path },
  };
}

export default async function CompanyPage({ params }: P) {
  const { locale: l, slug } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const c = await getCompany(slug);
  if (!c) notFound();
  const { data: rated } = c.unverified || c.is_demo ? { data: null } : await (await createClient()).rpc("company_rating", { p_company: c.id }).maybeSingle();
  const rating = rated as { rating: number | null; review_count: number } | null;
  const city = (await getCities()).find((x) => x.slug === c.city_slug);
  const description = locale === "ar" ? c.description_ar || c.description_fr : c.description_fr || c.description_ar;
  const bbox = `${c.lng - 0.01},${c.lat - 0.006},${c.lng + 0.01},${c.lat + 0.006}`;

  return (
    <div className="container-page py-10">
      {!c.is_demo && <TrackView id={c.id} />}
      <Link href={city ? `/${locale}/ville/${city.slug}` : `/${locale}`} className="text-sm text-slate-500 hover:text-slate-900">
        ← {d.company.backToList}{city ? ` · ${cityName(city, locale)}` : ""}
      </Link>
      {c.unverified && <UnverifiedNotice d={d} />}
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-extrabold sm:text-3xl">{c.name}</h1>
              {c.unverified && <span className="badge bg-amber-100 text-amber-900">{d.unverified.badge}</span>}
              {c.featured && <span className="badge bg-amber-100 text-amber-800"><StarIcon className="h-3 w-3" /> {d.company.featured}</span>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {c.is_24h && <span className="badge bg-emerald-50 text-emerald-700"><ClockIcon className="h-3.5 w-3.5" /> {d.company.open24}</span>}
              {!!rating?.review_count && <span className="badge bg-amber-50 text-amber-900"><StarIcon className="h-3.5 w-3.5" /> {rating.rating} · {rating.review_count} {d.live.reviews}</span>}
              {c.vehicle_count > 0 && <span className="badge bg-slate-100 text-slate-700"><AmbulanceIcon className="h-3.5 w-3.5" /> {c.vehicle_count} {d.company.vehicles}</span>}
            </div>
            {description && (
              <>
                <h2 className="mt-6 font-semibold">{d.company.about}</h2>
                <p className="mt-2 whitespace-pre-line text-slate-700">{description}</p>
              </>
            )}
            {c.services.length > 0 && (
              <>
                <h2 className="mt-6 font-semibold">{d.company.services}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.services.map((s) => <span key={s} className="badge bg-brand-50 px-3 py-1 text-sm text-brand-700">{d.services[s as keyof Dict["services"]] ?? s}</span>)}
                </div>
              </>
            )}
          </div>
          <div className="card overflow-hidden">
            {c.approx_position && <p className="bg-amber-50 p-3 text-sm text-amber-900">{d.unverified.approxLong}</p>}
            <iframe
              title="map"
              className="h-72 w-full"
              loading="lazy"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${c.lat},${c.lng}`}
            />
          </div>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-4 p-6">
            <ContactButtons c={c} d={d} size="lg" />
            <p className="text-center text-lg font-bold tracking-wide" dir="ltr">{c.phone}</p>
            {c.address && (
              <p className="flex items-start gap-2 text-sm text-slate-600"><PinIcon className="mt-0.5 h-4 w-4 shrink-0" /> {c.address}</p>
            )}
            <a href={c.unverified ? mapsUrl(c) : `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lng}`} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
              <PinIcon className="h-4 w-4" /> Google Maps
            </a>
          </div>
          {!c.is_demo && <ReportForm companyId={c.id} unverified={!!c.unverified} d={d} locale={locale} />}
        </aside>
      </div>
    </div>
  );
}
