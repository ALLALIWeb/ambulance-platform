import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";
import { phoneKey } from "@/lib/geo";
import { createAdminClient } from "@/lib/supabase/admin";
import type { PublicCompany } from "@/lib/types";

export const DEMO_COOKIE = "demo-company";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Société de démo ouverte, ou null. Le cookie ne suffit pas : il faut aussi être connecté en admin. */
export const getDemoCompanyId = cache(async (): Promise<string | null> => {
  const id = (await cookies()).get(DEMO_COOKIE)?.value;
  if (!id || !UUID.test(id)) return null;
  const { profile } = await getSession();
  return profile?.role === "admin" ? id : null;
});

/** Vue à lire pour l'annuaire : réelle pour tout le monde, démo pour l'admin en mode démo. */
export const directoryView = async () => ((await getDemoCompanyId()) ? "demo_companies" : "public_companies");

/** Liste relevée sur Google Maps et montrée aux visiteurs. status = approved : affichée ; suspended : masquée. */
export const PUBLIC_LIST_SLUGS = "demo-liste-%";

/** Début de admin_notes d'une fiche retirée à la main : elle reste masquée même si toute la liste est réaffichée. */
export const HIDDEN_NOTE = "masquee ";

/**
 * Fiches non vérifiées, à n'afficher que s'il n'y a aucune société inscrite.
 * Lecture service-role (la RLS réserve is_demo à l'admin) : ne sélectionner que des colonnes publiques.
 * admin_notes contient « source:maps » si le numéro est réel (jamais de numéro fictif en public),
 * et se termine par « position:maps » si la position vient aussi de la fiche Maps.
 * « note:4.9/314 » (note et nombre d'avis) et « h24 » sont les informations affichées sur la fiche Maps.
 */
export const getUnverifiedCompanies = cache(async (filter: { city?: string; slug?: string } = {}): Promise<PublicCompany[]> => {
  let query = createAdminClient()
    .from("companies")
    .select("id, name, slug, city_slug, address, phone, whatsapp, lat, lng, admin_notes")
    .eq("is_demo", true).eq("status", "approved").like("slug", PUBLIC_LIST_SLUGS)
    .like("admin_notes", "%source:maps%").not("admin_notes", "like", `${HIDDEN_NOTE}%`);
  if (filter.city) query = query.eq("city_slug", filter.city);
  if (filter.slug) query = query.eq("slug", filter.slug);
  const { data, error } = await query.order("name").limit(500);
  if (error) console.error("[liste publique]", error.message);
  // Même numéro deux fois dans la même ville : une seule fiche.
  const seen = new Set<string>();
  const unique = (data ?? []).filter((c) => { const k = `${c.city_slug}|${phoneKey(c.phone)}`; return !seen.has(k) && !!seen.add(k); });
  return unique.map(({ admin_notes, ...c }) => {
    const rating = admin_notes?.match(/ note:([\d.]+)\/(\d+)/);
    return {
    ...c, services: [], is_24h: false, featured: false, vehicle_count: 0,
    unverified: true, approx_position: !admin_notes?.endsWith("position:maps"),
    maps_24h: / h24\b/.test(admin_notes ?? ""), maps_rating: rating ? Number(rating[1]) : undefined, maps_reviews: rating ? Number(rating[2]) : undefined,
    };
  });
});

/** Toutes les fiches à montrer sur la carte d'accueil : les sociétés inscrites, sinon la liste non vérifiée. */
export async function getDirectory(): Promise<PublicCompany[]> {
  const { supabase } = await getSession();
  const view = await directoryView();
  const { data, error } = await supabase.from(view).select("*").order("id").limit(1000);
  if (error) console.error("[carte]", error.message);
  const rows = (data ?? []) as PublicCompany[];
  return rows.length || view !== "public_companies" ? rows : getUnverifiedCompanies();
}
