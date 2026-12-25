import type { Locale } from "@/lib/constants";
import type { Dict } from "@/lib/i18n";
import { getSession } from "@/lib/auth";
import { formatDateTime } from "@/lib/utils";

type Row = { id: number; at: string; actor: string | null; entity: string; action: string; changes: Record<string, [unknown, unknown]> };
const show = (v: unknown) => (v === null || v === undefined || v === "" ? "—" : typeof v === "object" ? JSON.stringify(v) : String(v)).slice(0, 80);

/** 30 derniers changements d'une société (écrits par la base, non modifiables). */
export default async function AuditLog({ companyId, d, locale }: { companyId: string; d: Dict; locale: Locale }) {
  const { supabase } = await getSession();
  const { data, error } = await supabase.from("audit_log").select("id, at, actor, entity, action, changes").eq("company_id", companyId).order("at", { ascending: false }).limit(30);
  if (error) { console.error("[journal]", error.message); return null; }
  const rows = (data ?? []) as Row[];
  const ids = [...new Set(rows.map((r) => r.actor).filter((x): x is string => !!x))];
  const { data: people } = ids.length ? await supabase.from("profiles").select("id, full_name, role").in("id", ids) : { data: [] };
  const who = new Map((people ?? []).map((p) => [p.id, `${p.full_name || "—"} (${p.role})`]));
  return (
    <section className="card p-6">
      <h2 className="font-bold">{d.report.log}</h2>
      {rows.length === 0 ? <p className="mt-2 text-sm text-slate-600">{d.report.logNone}</p> : (
        <ul className="mt-2 divide-y divide-slate-100 text-sm">
          {rows.map((r) => (
            <li key={r.id} className="py-3">
              <div className="text-slate-600">{formatDateTime(r.at, locale)} · {r.actor ? who.get(r.actor) ?? r.actor.slice(0, 8) : d.report.system} · {r.entity} · {r.action}</div>
              {Object.entries(r.changes).map(([k, [before, after]]) => <div key={k} className="break-words"><b>{k}</b> : <span className="text-red-700">{show(before)}</span> → <span className="text-emerald-800">{show(after)}</span></div>)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
