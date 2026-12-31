import "server-only";
import { cache } from "react";
import { TENANT_LOGO, TENANT_MODE, TENANT_NAME } from "@/lib/tenant";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Application privée : nom et logo affichés. La société inscrite dans SA base fait foi (nom saisi par elle,
 * et son icône par défaut tant qu'elle n'a pas de logo à elle) ; les variables NEXT_PUBLIC_TENANT_* servent
 * seulement avant la création de la société. Hors mode privé : null.
 */
export const getTenantBrand = cache(async (): Promise<{ name: string; logo: string; phone?: string; citySlug?: string } | null> => {
  if (!TENANT_MODE) return null;
  try {
    const { data } = await createAdminClient().from("companies").select("name, phone, city_slug").eq("status", "approved")
      .order("created_at", { ascending: true }).limit(1).maybeSingle();
    if (data?.name) return { name: data.name as string, logo: "", phone: (data.phone as string) || undefined, citySlug: (data.city_slug as string) || undefined };
  } catch (e) {
    console.error("[tenant] marque :", (e as Error).message);
  }
  return { name: TENANT_NAME, logo: TENANT_LOGO };
});
