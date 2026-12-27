import "server-only";
import { isLocale, type Locale } from "@/lib/constants";
import { getDict } from "@/lib/i18n";
import { requireCompany, type Need } from "@/lib/auth";

/** Contexte commun aux pages du tableau de bord */
export async function dashCtx(params: Promise<{ locale: string }>, need: Need = "any") {
  const { locale: l } = await params;
  const locale: Locale = isLocale(l) ? l : "fr";
  const d = getDict(locale);
  const s = await requireCompany(locale, need);
  return { locale, d, ...s };
}
