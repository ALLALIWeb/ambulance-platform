import fr, { type Dict } from "./fr";
import ar from "./ar";
import type { Locale } from "../constants";

const dicts: Record<Locale, Dict> = { fr, ar };
export const getDict = (l: Locale): Dict => dicts[l] ?? fr;
export type { Dict };

/** Remplace {var} dans une chaîne */
export function t(s: string, vars: Record<string, string | number> = {}) {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
