import type { City } from "@/lib/types";

/** Distance en km entre deux points (Haversine). */
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const r = (x: number) => (x * Math.PI) / 180;
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** Les n villes les plus proches d'un point, de la plus proche à la plus lointaine. */
export function nearestCities(lat: number, lng: number, cities: City[], n = 1) {
  return cities
    .map((c) => ({ city: c, km: distanceKm(lat, lng, c.lat, c.lng) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}

/**
 * Rayons de recherche successifs (km), puis tout le Maroc (null).
 * On part de 25 km : c'est le rayon où les sociétés mises en avant passent en tête (voir nearby_companies).
 */
export const SEARCH_RADII_KM = [25, 50, 100, 200, 400] as const;

/** Le plus petit rayon qui contient une société située à plus de `beyondKm`. null = tout le Maroc. */
export function radiusFor(distances: number[], beyondKm = -1): number | null {
  const next = Math.min(...distances.filter((km) => km > beyondKm));
  return SEARCH_RADII_KM.find((r) => next <= r) ?? null;
}

/** Minuscules, sans accents ni ponctuation : « Kelâat M'Gouna » → « kelaat mgouna ». */
export function normalizeName(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[''`’-]/g, " ")
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}
