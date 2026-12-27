/** Affiché tout de suite au clic, pendant que la page suivante se charge. */
export default function Loading() {
  return (
    <div className="container-page animate-pulse space-y-6 py-10" aria-busy="true">
      <div className="h-8 w-2/3 max-w-md rounded-lg bg-slate-200" />
      <div className="h-72 rounded-2xl bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2"><div className="h-32 rounded-2xl bg-slate-200" /><div className="h-32 rounded-2xl bg-slate-200" /></div>
    </div>
  );
}
