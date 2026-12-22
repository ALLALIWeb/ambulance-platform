/** Barres par jour (une seule série) : infobulle au survol ou au clavier, et tableau des valeurs. */
export default function DailyBars({ data, dateLabel, valueLabel, tableLabel }: { data: { label: string; value: number }[]; dateLabel: string; valueLabel: string; tableLabel: string }) {
  const max = Math.max(...data.map((x) => x.value), 1);
  return (
    <>
      <div className="mt-10 flex" dir="ltr">
        <div className="flex h-40 w-8 shrink-0 flex-col justify-between text-xs leading-none text-slate-500"><span>{max}</span><span>0</span></div>
        <div className="flex h-40 min-w-0 flex-1 items-stretch gap-[2px] border-b border-t border-b-slate-300 border-t-slate-100">
          {data.map((x, i) => (
            <div key={x.label} tabIndex={0} aria-label={`${x.label} : ${x.value}`} className="group relative flex flex-1 items-end justify-center outline-none">
              <div className="w-full max-w-5 rounded-t bg-blue-600 group-hover:bg-blue-800 group-focus:bg-blue-800" style={{ height: `${(x.value / max) * 100}%` }} />
              <div className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs text-white group-hover:block group-focus:block ${i < 5 ? "left-0" : i > data.length - 6 ? "right-0" : ""}`}>{x.label} · <strong>{x.value}</strong></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex justify-between ps-8 text-xs text-slate-500" dir="ltr"><span>{data[0].label}</span><span>{data[data.length - 1].label}</span></div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>
        <table className="table mt-2"><thead><tr><th>{dateLabel}</th><th>{valueLabel}</th></tr></thead>
          <tbody>{data.map((x) => <tr key={x.label}><td>{x.label}</td><td>{x.value}</td></tr>)}</tbody></table>
      </details>
    </>
  );
}
