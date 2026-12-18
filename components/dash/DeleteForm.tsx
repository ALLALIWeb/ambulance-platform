import { deleteRow } from "@/app/[locale]/dashboard/actions";
import { ConfirmButton } from "@/components/ui/client";
import type { Dict } from "@/lib/i18n";

export default function DeleteForm({ table, id, locale, d }: { table: string; id: string; locale: string; d: Dict }) {
  return (
    <form action={deleteRow} className="inline">
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="locale" value={locale} />
      <ConfirmButton message={d.dash.confirmDelete}>{d.dash.delete}</ConfirmButton>
    </form>
  );
}
