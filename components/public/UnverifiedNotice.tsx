import type { Dict } from "@/lib/i18n";

/** Même avertissement sur une seule ligne, détail au toucher ; le 15 reste toujours visible. */
export function UnverifiedLine({ d }: { d: Dict }) {
  return (
    <details className="group rounded-xl bg-amber-50 text-xs text-amber-900">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 font-medium">{d.unverified.line}</span>
        <span className="shrink-0 underline">{d.unverified.more}</span>
        <a href="tel:15" aria-label={d.unverified.call15} className="grid h-8 min-w-11 shrink-0 place-items-center rounded-lg bg-brand-600 px-2 text-sm font-bold text-white">15</a>
      </summary>
      <p className="px-3 pb-3">{d.unverified.notice}</p>
    </details>
  );
}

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
