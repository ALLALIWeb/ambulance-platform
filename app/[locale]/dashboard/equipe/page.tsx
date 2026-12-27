import Link from "next/link";
import { dashCtx } from "@/lib/dash";
import { MEMBER_ROLES } from "@/lib/constants";
import type { Member } from "@/lib/types";
import { createMember, deleteMember, updateMember } from "../actions";
import { Field, Checkbox, PageHeader, Empty } from "@/components/ui/form";
import { ConfirmButton, SubmitButton } from "@/components/ui/client";
import { PlusIcon } from "@/components/icons";

export default async function Team({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ new?: string; edit?: string; err?: string }> }) {
  const { locale, d, supabase, company, profile } = await dashCtx(params, "owner");
  const sp = await searchParams;
  const base = `/${locale}/dashboard/equipe`;
  const v1 = d.v1;
  const [{ data }, { data: drv }] = await Promise.all([
    supabase.from("company_members").select("*").eq("company_id", company.id).order("full_name"),
    supabase.from("drivers").select("user_id").eq("company_id", company.id).not("user_id", "is", null),
  ]);
  const members = (data ?? []) as Member[];
  const drives = new Set((drv ?? []).map((x) => x.user_id as string));
  const editing = sp.edit ? members.find((m) => m.id === sp.edit) : undefined;
  const hidden = <input type="hidden" name="locale" value={locale} />;
  const errText = sp.err ? (v1[`err_${sp.err}` as keyof typeof v1] as string | undefined) ?? d.auth.registerErrors[sp.err as keyof typeof d.auth.registerErrors] ?? v1.err_failed : null;
  const roleBoxes = (current: string[]) => (
    <fieldset className="sm:col-span-2 lg:col-span-3">
      <legend className="label">{v1.roles}</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {MEMBER_ROLES.map((r) => (
          <label key={r} className="flex cursor-pointer items-start gap-2 rounded-xl p-3 ring-1 ring-slate-200">
            <input type="checkbox" name="roles" value={r} defaultChecked={current.includes(r)} className="mt-1 h-4 w-4 rounded border-slate-300" />
            <span><span className="font-semibold">{v1[`role_${r}`]}</span><span className="block text-xs text-slate-500">{v1[`roleHelp_${r}`]}</span></span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
      <PageHeader title={v1.team}>
        <Link href={`${base}?new=1`} className="btn-primary"><PlusIcon className="h-4 w-4" />{v1.addMember}</Link>
      </PageHeader>
      <p className="mb-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">{v1.teamHelp}</p>
      {errText && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700">{errText}</p>}

      {sp.new && (
        <form action={createMember} className="card mb-6 p-6">
          {hidden}
          <h2 className="mb-4 font-bold">{v1.addMember}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label={d.driver.full_name} name="full_name" required />
            <Field label={d.auth.phone} name="phone" type="tel" required placeholder="06…" dir="ltr" />
            <Field label={d.auth.password} name="password" type="text" required dir="ltr" />
            {roleBoxes(["dispatcher"])}
            <Checkbox label={v1.alsoDrives} name="drives" />
          </div>
          <p className="mt-3 text-xs text-slate-500">{v1.memberLoginHelp}</p>
          <div className="mt-6 flex justify-end gap-2"><Link href={base} className="btn-ghost">{d.dash.cancel}</Link><SubmitButton>{d.driverApp.createAccess}</SubmitButton></div>
        </form>
      )}

      {editing && (
        <form action={updateMember} className="card mb-6 p-6">
          {hidden}<input type="hidden" name="id" value={editing.id} />
          <h2 className="mb-4 font-bold">{editing.full_name}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {roleBoxes(editing.roles)}
            <Checkbox label={d.driver.active} name="active" defaultChecked={editing.active} />
            <Field label={d.driverApp.newPassword} name="password" type="text" dir="ltr" />
          </div>
          <div className="mt-6 flex justify-end gap-2"><Link href={base} className="btn-ghost">{d.dash.cancel}</Link><SubmitButton>{d.dash.save}</SubmitButton></div>
        </form>
      )}

      <div className="card overflow-x-auto">
        <table className="table">
          <thead><tr><th>{d.driver.full_name}</th><th>{d.auth.phone}</th><th>{v1.roles}</th><th></th></tr></thead>
          <tbody>
            <tr>
              <td className="font-semibold">{profile?.full_name ?? "—"}</td><td>—</td>
              <td><span className="badge bg-slate-900 text-white">{v1.role_owner}</span></td><td />
            </tr>
            {members.map((m) => (
              <tr key={m.id} className={m.active ? "" : "opacity-60"}>
                <td className="font-semibold">{m.full_name}</td>
                <td dir="ltr">{m.phone ?? "—"}</td>
                <td className="space-x-1">
                  {m.roles.map((r) => <span key={r} className="badge bg-brand-50 text-brand-700">{v1[`role_${r}` as keyof typeof v1] as string}</span>)}
                  {drives.has(m.user_id) && <span className="badge bg-emerald-100 text-emerald-700">{v1.role_driver}</span>}
                  {!m.active && <span className="badge bg-slate-100 text-slate-500">{d.driver.inactive}</span>}
                </td>
                <td className="whitespace-nowrap text-end">
                  <Link href={`${base}?edit=${m.id}`} className="btn-ghost btn-sm">{d.dash.edit}</Link>
                  <form action={deleteMember} className="inline">{hidden}<input type="hidden" name="id" value={m.id} /><ConfirmButton message={d.dash.confirmDelete}>{d.dash.delete}</ConfirmButton></form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {members.length === 0 && <Empty text={v1.noMembers} />}
      </div>
    </>
  );
}
