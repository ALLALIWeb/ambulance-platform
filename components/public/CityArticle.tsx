import type { Locale } from "@/lib/constants";
import { t, type Dict } from "@/lib/i18n";
import type { CityArticle as Article, Block } from "@/lib/articles";
import type { PublicCompany } from "@/lib/types";
import { mapsUrl } from "@/lib/utils";
import { PinIcon, StarIcon } from "../icons";
import { ContactButtons } from "./CompanyCard";
import { UnverifiedLine } from "./UnverifiedNotice";

function BlockView({ b, first, sourcesLabel }: { b: Block; first: boolean; sourcesLabel: string }) {
  if ("h" in b) return <h2 id={b.id} className="scroll-mt-24 pt-6 text-xl font-bold sm:text-2xl">{b.h}</h2>;
  if ("p" in b) return <p>{b.p}</p>;
  if ("ul" in b) return <ul className="list-disc space-y-2 ps-6">{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  if ("ol" in b) return <ol className="list-decimal space-y-2 ps-6">{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>;
  if ("img" in b)
    // Déjà en WebP à la bonne taille : pas besoin de l'optimisation de next/image.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={b.img} alt={b.alt} width={1200} height={675} loading={first ? "eager" : "lazy"} className="h-auto w-full rounded-2xl" />;
  if ("links" in b)
    return (
      <ul className="grid gap-2 sm:grid-cols-2">
        {b.links.map((x) => <li key={x.href}><a href={x.href} className="block rounded-xl border border-slate-200 px-3 py-2 font-semibold text-brand-700 hover:bg-slate-50">{x.label}</a></li>)}
      </ul>
    );
  if ("sources" in b)
    return (
      <p className="text-sm text-slate-600">
        {sourcesLabel}{" "}
        {b.sources.map((s, i) => <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a></span>)}
      </p>
    );
  return (
    <table className="w-full border-collapse text-start">
      <thead><tr>{b.table.head.map((x) => <th key={x} scope="col" className="border-b-2 border-slate-300 py-2 pe-3 text-start">{x}</th>)}</tr></thead>
      <tbody>
        {b.table.rows.map(([a, v]) => (
          <tr key={a}>
            <td className="border-b border-slate-200 py-3 pe-3">{a}</td>
            <td className="whitespace-nowrap border-b border-slate-200 py-3 font-bold">{/^\d{2,3}$/.test(v) ? <a href={`tel:${v}`} className="text-brand-700 underline">{v}</a> : v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Fiche complète d'une société, rendue sur le serveur pour être lisible par les moteurs de recherche. */
function CompanyDetails({ c, d, locale }: { c: PublicCompany; d: Dict; locale: Locale }) {
  return (
    <article className="card flex min-w-0 flex-col gap-3 p-4">
      <div>
        <h3 className="font-bold leading-snug">{c.name}</h3>
      </div>
      <dl className="space-y-1.5 text-sm text-slate-700">
        <div className="flex gap-2"><dt className="font-semibold">{d.article.phone}</dt><dd><bdi dir="ltr">{c.phone}</bdi></dd></div>
        {c.address && <div className="flex gap-2"><dt className="shrink-0 font-semibold">{d.article.address}</dt><dd className="min-w-0 break-words">{c.address}</dd></div>}
        {(c.is_24h || c.maps_24h) && <div className="flex gap-2"><dt className="font-semibold">{d.article.hours}</dt><dd>{c.is_24h ? d.company.open24 : d.article.maps24}</dd></div>}
        {c.maps_rating && (
          <div className="flex gap-2">
            <dt className="font-semibold">{d.article.rating}</dt>
            <dd className="flex items-center gap-1"><StarIcon className="h-4 w-4 text-amber-500" />{t(d.article.ratingValue, { r: c.maps_rating.toLocaleString(locale === "ar" ? "ar-MA" : "fr-FR", { minimumFractionDigits: 1 }), n: c.maps_reviews ?? 0 })}</dd>
          </div>
        )}
      </dl>
      <div className="mt-auto space-y-2">
        <ContactButtons c={c} d={d} />
        <a href={mapsUrl(c)} target="_blank" rel="noopener noreferrer" className="btn-outline w-full"><PinIcon className="h-4 w-4" /> Google Maps</a>
      </div>
    </article>
  );
}

export default function CityArticle({ a, companies, city, d, locale }: { a: Article; companies: PublicCompany[]; city: string; d: Dict; locale: Locale }) {
  const firstImage = a.blocks.findIndex((b) => "img" in b);
  const headings = a.blocks.filter((b): b is Extract<Block, { h: string }> => "h" in b);
  return (
    <div className="relative z-10 bg-white">
      <div className="mx-auto max-w-3xl space-y-4 px-4 pt-10 text-base leading-relaxed text-slate-800">
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">{a.heading}</h2>
        <p className="text-sm text-slate-600">{t(d.article.updated, { date: new Date(a.updated).toLocaleDateString(locale === "ar" ? "ar-MA" : "fr-FR", { dateStyle: "long", timeZone: "UTC" }) })}</p>
        {/* Réponse courte et complète, facile à citer par les moteurs de recherche et les assistants IA. */}
        <p className="rounded-2xl border border-brand-200 bg-brand-50 p-4">
          <strong>{d.article.short}</strong><br />
          {t(d.article.shortAnswer, { city })}{companies.length > 0 && <> {t(d.article.shortList, { city, n: companies.length })}</>}
        </p>
        <nav aria-label={d.article.toc} className="rounded-2xl bg-slate-50 p-4 text-sm">
          <strong>{d.article.toc}</strong>
          <ul className="mt-1">
            {headings.map((h) => <li key={h.id}><a href={`#${h.id}`} className="block py-1.5 underline">{h.h}</a></li>)}
            {companies.length > 0 && <li><a href="#societes" className="block py-1.5 font-semibold underline">{a.listTitle}</a></li>}
          </ul>
        </nav>
        {a.blocks.map((b, i) => <BlockView key={i} b={b} first={i === firstImage} sourcesLabel={d.article.sources} />)}
        <h2 className="pt-6 text-xl font-bold sm:text-2xl">{a.faqTitle}</h2>
        {a.faq.map((f) => <div key={f.q}><h3 className="font-bold">{f.q}</h3><p className="mt-1">{f.a}</p></div>)}
      </div>
      {companies.length > 0 && (
        <section id="societes" className="container-page scroll-mt-20 py-10">
          <h2 className="text-xl font-bold sm:text-2xl">{a.listTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{t(a.listIntro, { n: companies.length })}</p>
          <div className="mt-3"><UnverifiedLine d={d} /></div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((c) => <CompanyDetails key={c.id} c={c} d={d} locale={locale} />)}
          </div>
        </section>
      )}
    </div>
  );
}
