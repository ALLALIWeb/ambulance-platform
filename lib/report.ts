import { cleanPhone } from "@/lib/request";

/** Début du message d'un signalement « Le numéro a changé ? ». */
export const NEW_PHONE_MARK = "Nouveau numéro";

/** Nouveau numéro envoyé depuis « Le numéro a changé ? » (null si ce n'est pas ce genre de signalement). */
export function newPhoneOf(message: string | null) {
  const m = new RegExp(`^${NEW_PHONE_MARK} : (\\S+)`).exec(message ?? "");
  return m ? cleanPhone(m[1]) : null;
}
