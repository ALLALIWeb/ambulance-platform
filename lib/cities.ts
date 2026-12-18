import "server-only";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { City } from "@/lib/types";
import type { Locale } from "@/lib/constants";

export const getCities = cache(async (): Promise<City[]> => {
  const supabase = await createClient();
  const { data } = await supabase.from("cities").select("*").order("name_fr");
  return (data as City[]) ?? [];
});

export const cityName = (c: City, locale: Locale) => (locale === "ar" ? c.name_ar : c.name_fr);
