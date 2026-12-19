import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_CITIES } from "@/lib/cities-data";
import type { City } from "@/lib/types";
import type { Locale } from "@/lib/constants";

export const getCities = cache(async (): Promise<City[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("cities").select("*").order("name_fr");
  if (error) console.error("[cities] lecture impossible, liste de secours utilisée :", error.message);
  else if (!data?.length) console.error("[cities] table vide (migration 0001 non exécutée ?), liste de secours utilisée");
  return data?.length ? (data as City[]) : DEFAULT_CITIES;
});

export const cityName = (c: City, locale: Locale) => (locale === "ar" ? c.name_ar : c.name_fr);
