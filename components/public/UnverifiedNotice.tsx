import type { Dict } from "@/lib/i18n";

/** Avertissement au-dessus des fiches relevées sur Google Maps et non vérifiées. */
export default function UnverifiedNotice({ d }: { d: Dict }) {
  return (
    <div role="note" className="mt-4 rounded-xl border-2 border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
      <strong className="block text-base">{d.unverified.title}</strong>
      <p className="mt-1">{d.unverified.notice}</p>
      <a href="tel:15" className="btn-primary mt-3 inline-flex">{d.unverified.call15}</a>
    </div>
  );
}
