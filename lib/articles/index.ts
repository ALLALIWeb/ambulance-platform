import type { Locale } from "@/lib/constants";
import { buildArticle } from "./build";
import { casablanca } from "./casablanca";
import { CITY_FACTS } from "./villes";
import { MEDIUM_CITY_FACTS } from "./villes-moyennes";
import { LOCAL_CITY_FACTS } from "./local-data";
import { buildLocalArticle } from "./local";
import { withExtras } from "./extras";

/** Bloc d'article : titre, paragraphe, liste, image, tableau à deux colonnes ou sources. */
export type Block =
  | { h: string; id: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { img: string; alt: string }
  | { table: { head: [string, string]; rows: [string, string][] } }
  | { sources: { label: string; url: string }[] }
  | { links: { label: string; href: string }[] };

export type CityArticle = {
  h1: string; title: string; description: string; image: string; updated: string;
  heading: string; blocks: Block[]; faqTitle: string; faq: { q: string; a: string }[]; listTitle: string; listIntro: string;
};

/** Pages ville avec un article. Ces pages sont indexées par Google même si la liste n'est pas vérifiée. */
const FULL: Record<string, Record<Locale, CityArticle>> = {
  casablanca,
  ...Object.fromEntries(Object.entries({ ...CITY_FACTS, ...MEDIUM_CITY_FACTS }).map(([slug, facts]) => [slug, buildArticle(facts)])),
};
/** Villes avec un guide complet, puis les autres avec un guide court (province, hôpitaux, villes proches). */
const ARTICLES: Record<string, Record<Locale, CityArticle>> = {
  ...Object.fromEntries(
    Object.entries(LOCAL_CITY_FACTS)
      .filter(([slug]) => !FULL[slug])
      .map(([slug, f]) => [slug, buildLocalArticle(slug, f)] as const)
      .filter((x): x is [string, Record<Locale, CityArticle>] => !!x[1]),
  ),
  ...Object.fromEntries(Object.entries(FULL).map(([slug, a]) => [slug, withExtras(slug, a)])),
};

export const getCityArticle = (slug: string, locale: Locale): CityArticle | undefined => ARTICLES[slug]?.[locale];

/** Villes qui ont un article complet (utilisé par /llms.txt). */
export const ARTICLE_SLUGS = Object.keys(ARTICLES);
