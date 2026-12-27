/** Affiché tout de suite au clic, pendant que la page suivante se charge. */
export default function Loading() {
  return (
    <div className="animate-pulse space-y-6" aria-busy="true">
      <div className="h-8 w-56 rounded-lg bg-slate-200" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl bg-slate-200" />)}</div>
      <div className="h-64 rounded-2xl bg-slate-200" />
    </div>
  );
}
