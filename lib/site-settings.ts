import "server-only";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { CONTACT_EMAIL } from "@/lib/site";
import { isWhatsAppable, toWhatsAppNumber } from "@/lib/utils";

export type SiteSettings = { contact_email: string; whatsapp: string; phone: string };
export const SITE_SETTINGS_TAG = "site-settings";

/**
 * Contact du site, modifiable dans Admin > Paramètres du site.
 * Tant que la migration 0011 n'est pas passée (ou si la base ne répond pas), on garde
 * NEXT_PUBLIC_CONTACT_EMAIL : le site ne casse jamais à cause de ces paramètres.
 */
export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const fallback: SiteSettings = { contact_email: CONTACT_EMAIL, whatsapp: "", phone: "" };
    try {
      const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      const { data, error } = await supabase.from("site_settings").select("contact_email, whatsapp, phone").eq("id", 1).maybeSingle();
      if (error || !data) {
        if (error) console.error("[site_settings]", error.message);
        return fallback;
      }
      return {
        // NULL = jamais réglé (on garde la variable Vercel) ; "" = effacé exprès dans l'admin.
        contact_email: data.contact_email === null ? CONTACT_EMAIL : data.contact_email.trim(),
        whatsapp: (data.whatsapp ?? "").trim(),
        phone: (data.phone ?? "").trim(),
      };
    } catch (e) {
      console.error("[site_settings]", e);
      return fallback;
    }
  },
  ["site-settings"],
  { revalidate: 300, tags: [SITE_SETTINGS_TAG] },
);

/** Numéro pour wa.me (212…), ou null si ce n'est pas un mobile. */
export function siteWhatsApp(s: SiteSettings) {
  const n = s.whatsapp || s.phone;
  return isWhatsAppable(n) ? toWhatsAppNumber(n) : null;
}
