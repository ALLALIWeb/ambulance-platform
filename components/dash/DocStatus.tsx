import type { Dict } from "@/lib/i18n";
import { ALERT_DAYS } from "@/lib/constants";
import { daysUntil } from "@/lib/utils";

export function docState(expires: string | null) {
  const n = daysUntil(expires);
  if (n === null) return { state: "none" as const, n };
  if (n < 0) return { state: "expired" as const, n };
  if (n <= ALERT_DAYS) return { state: "soon" as const, n };
  return { state: "ok" as const, n };
}

export default function DocStatus({ expires, d }: { expires: string | null; d: Dict }) {
  const { state, n } = docState(expires);
  const map = {
    none: ["bg-slate-100 text-slate-600", d.doc.noExpiry],
    expired: ["bg-red-100 text-red-700", `${d.doc.expired} · ${Math.abs(n ?? 0)} j`],
    soon: ["bg-amber-100 text-amber-800", `${d.doc.soon} · ${n} j`],
    ok: ["bg-emerald-100 text-emerald-700", d.doc.ok],
  } as const;
  const [cls, label] = map[state];
  return <span className={`badge ${cls}`}>{label}</span>;
}
