/** Affiché tout de suite au clic, pendant que l'écran suivant se charge. */
export default function Loading() {
  return (
    <div className="animate-pulse space-y-5" aria-busy="true">
      <div className="h-6 w-40 rounded-lg bg-slate-200" />
      <div className="h-56 rounded-2xl bg-slate-200" />
      <div className="grid grid-cols-2 gap-3"><div className="h-24 rounded-2xl bg-slate-200" /><div className="h-24 rounded-2xl bg-slate-200" /></div>
    </div>
  );
}
