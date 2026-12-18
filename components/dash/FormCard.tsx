import Link from "next/link";
import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { SubmitButton } from "@/components/ui/client";

/** Carte formulaire (ajout / modification) commune aux pages CRUD */
export default function FormCard({ action, locale, id, cancelHref, d, children, title, multipart }: {
  action: (f: FormData) => Promise<void>; locale: string; id?: string; cancelHref: string; d: Dict; children: ReactNode; title: string; multipart?: boolean;
}) {
  return (
    <form action={action} className="card mb-6 p-6" encType={multipart ? "multipart/form-data" : undefined}>
      <h2 className="mb-4 font-bold">{title}</h2>
      <input type="hidden" name="locale" value={locale} />
      {id && <input type="hidden" name="id" value={id} />}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
      <div className="mt-6 flex justify-end gap-2">
        <Link href={cancelHref} className="btn-ghost">{d.dash.cancel}</Link>
        <SubmitButton>{d.dash.save}</SubmitButton>
      </div>
    </form>
  );
}
