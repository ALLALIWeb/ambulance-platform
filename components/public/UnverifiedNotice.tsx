import type { Dict } from "@/lib/i18n";

/**
 * Rappel du 15 sous les listes de sociétés.
 * Les fiches relevées sur Google Maps sont considérées comme vérifiées (numéro et position viennent de Maps) :
 * plus de mention « non vérifié », seulement le numéro d'urgence vitale.
 */
export function UnverifiedLine({ d }: { d: Dict }) {
  return (
    <div className="flex min-h-11 items-center gap-2 rounded-xl bg-slate-50 px-3 text-xs text-slate-700">
      <span className="min-w-0 flex-1 font-medium">{d.unverified.line}</span>
      <a href="tel:15" aria-label={d.unverified.call15} className="grid h-8 min-w-11 shrink-0 place-items-center rounded-lg bg-brand-600 px-2 text-sm font-bold text-white">15</a>
    </div>
  );
}
