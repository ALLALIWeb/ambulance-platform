"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import type { City } from "@/lib/types";
import { t } from "@/lib/i18n";
import { normalizeName } from "@/lib/geo";
import { PinIcon } from "../icons";

/** Grandes villes en boutons, puis recherche dans toutes les villes. */
export default function CityPicker({ cities, majorSlugs, d, locale }: { cities: City[]; majorSlugs: string[]; d: Dict; locale: Locale }) {
  const [q, setQ] = useState("");
  const name = (c: City) => (locale === "ar" ? c.name_ar : c.name_fr);

  const majors = useMemo(
    () => majorSlugs.map((s) => cities.find((c) => c.slug === s)).filter((c): c is City => Boolean(c)),
    [cities, majorSlugs],
  );
  const sorted = useMemo(
    () => [...cities].sort((a, b) => name(a).localeCompare(name(b), locale)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cities, locale],
  );
  const results = useMemo(() => {
    const n = normalizeName(q);
    if (!n) return sorted;
    return sorted.filter((c) =>
      [c.name_fr, c.name_ar, c.slug].some((v) => normalizeName(v).includes(n)),
    );
  }, [q, sorted]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{d.home.majorCities}</h3>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {majors.map((c) => (
            <Link
              key={c.slug}
              href={`/${locale}/ville/${c.slug}`}
              className="card flex items-center gap-2 px-4 py-3 font-semibold hover:border-brand-500 hover:text-brand-700"
            >
              <PinIcon className="h-4 w-4 shrink-0 text-brand-600" />
              <span className="truncate">{name(c)}</span>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{t(d.home.allCities, { count: cities.length })}</h3>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={d.home.citySearch}
          aria-label={d.home.citySearch}
          className="input mt-3 text-base"
          autoComplete="off"
          enterKeyHint="search"
        />
        <div className="card mt-2 max-h-80 overflow-y-auto">
          {results.length === 0 ? (
            <p className="p-4 text-sm text-slate-500">{d.home.noCityFound}</p>
          ) : (
            <ul className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
              {results.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${locale}/ville/${c.slug}`} className="block px-4 py-2.5 text-sm hover:bg-brand-50 hover:text-brand-700">
                    {name(c)}
                    {locale === "ar" ? null : <span className="ms-2 text-xs text-slate-400" dir="rtl">{c.name_ar}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
