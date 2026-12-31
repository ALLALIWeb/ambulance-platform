import fr, { type Dict } from "./fr";
import ar from "./ar";
import type { Locale } from "../constants";
import { TENANT_NAME } from "../tenant";

// Mode privé : le nom de la société remplace « Ambulance Proche » partout où le site affiche son nom.
const brand = (d: Dict): Dict => (TENANT_NAME ? { ...d, meta: { ...d.meta, siteName: TENANT_NAME } } : d);
const dicts: Record<Locale, Dict> = { fr: brand(fr), ar: brand(ar) };
export const getDict = (l: Locale): Dict => dicts[l] ?? fr;
export type { Dict };

/** Remplace {var} dans une chaîne */
export function t(s: string, vars: Record<string, string | number> = {}) {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
