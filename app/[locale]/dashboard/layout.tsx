import { dashCtx } from "@/lib/dash";
import Sidebar from "@/components/dash/Sidebar";
import { logout } from "@/app/[locale]/(auth)/actions";
import LangSwitcher from "@/components/public/LangSwitcher";
import DemoBanner from "@/components/DemoBanner";
import NativeBridge from "@/components/NativeBridge";

export default async function DashLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale, d, company, profile, access, supabase, user } = await dashCtx(params);
  const [{ count: unread }, { count: drives }] = await Promise.all([
    access.admin ? supabase.from("notifications").select("id", { count: "exact", head: true }).eq("company_id", company.id).is("read_at", null) : Promise.resolve({ count: 0 }),
    supabase.from("drivers").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("active", true),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  const banner =
    company.status === "pending" ? ["bg-amber-50 text-amber-800", d.onboarding.pending]
    : company.status === "suspended" ? ["bg-red-50 text-red-700", d.onboarding.suspended]
    : !company.subscription_until || company.subscription_until < today ? ["bg-red-50 text-red-700", d.onboarding.expired]
    : null;

  const logoutForm = (
    <div className="flex items-center justify-between gap-2">
      <form action={logout}>
        <input type="hidden" name="locale" value={locale} />
        <button className="text-sm text-slate-400 hover:text-white">{d.nav.logout}</button>
      </form>
      <LangSwitcher locale={locale} className="!text-slate-300 hover:!bg-white/10" />
    </div>
  );

  return (
    <div className="min-h-screen lg:flex">
      <NativeBridge />
      <Sidebar locale={locale} d={d} companyName={company.name} isAdmin={profile?.role === "admin"} logout={logoutForm} access={access} unread={unread ?? 0} drives={!company.is_demo && (drives ?? 0) > 0} />
      <div className="min-w-0 flex-1">
        <DemoBanner d={d} locale={locale} />
        {banner && <div className={`no-print px-6 py-3 text-sm font-medium ${banner[0]}`}>{banner[1]}</div>}
        <div className="mx-auto max-w-6xl p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
