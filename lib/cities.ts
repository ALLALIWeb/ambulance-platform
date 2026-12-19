import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_CITIES } from "@/lib/cities-data";
import type { City } from "@/lib/types";
import type { Locale } from "@/lib/constants";

/** Villes enregistrées en base (référencées par les sociétés). */
export const getDbCities = cache(async (): Promise<City[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("cities").select("*").order("name_fr");
  if (error) console.error("[cities] lecture impossible :", error.message);
  else if (!data?.length) console.error("[cities] table vide (migrations 0001 et 0003 non exécutées ?)");
  return (data as City[]) ?? [];
});

/** Toutes les villes à afficher : la base, complétée par la liste intégrée. */
export const getCities = cache(async (): Promise<City[]> => {
  const db = await getDbCities();
  const bySlug = new Map(DEFAULT_CITIES.map((c) => [c.slug, c]));
  for (const c of db) bySlug.set(c.slug, c);
  return [...bySlug.values()].sort((a, b) => a.name_fr.localeCompare(b.name_fr, "fr"));
});

/**
 * Villes proposées dans le formulaire société : seulement celles présentes en base
 * (contrainte de clé étrangère), ou la liste intégrée si la base est vide.
 */
export const getCompanyFormCities = cache(async (): Promise<City[]> => {
  const db = await getDbCities();
  return db.length ? db.sort((a, b) => a.name_fr.localeCompare(b.name_fr, "fr")) : DEFAULT_CITIES;
});

export const cityName = (c: City, locale: Locale) => (locale === "ar" ? c.name_ar : c.name_fr);
