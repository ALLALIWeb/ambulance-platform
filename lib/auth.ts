import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/constants";
import type { Company, Member } from "@/lib/types";
import { getDemoCompanyId } from "@/lib/demo";

export const getSession = cache(async () => {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, profile: null };
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return { supabase, user, profile: profile as { id: string; full_name: string | null; role: "company" | "admin" | "driver" } | null };
});

export async function requireUser(locale: Locale) {
  const s = await getSession();
  if (!s.user) redirect(`/${locale}/connexion`);
  return s as typeof s & { user: NonNullable<typeof s.user> };
}

export const getMyCompany = cache(async (): Promise<Company | null> => {
  const { supabase, user } = await getSession();
  if (!user) return null;
  const demo = await getDemoCompanyId();
  if (demo) {
    const { data } = await supabase.from("companies").select("*").eq("id", demo).eq("is_demo", true).maybeSingle();
    return (data as Company) ?? null;
  }
  const { data } = await supabase.from("companies").select("*").eq("owner_id", user.id).maybeSingle();
  if (data) return data as Company;
  // Membre d'équipe (admin, dispatcher, comptable) : la société où il travaille.
  const member = await getMyMembership();
  if (!member) return null;
  const { data: c } = await supabase.from("companies").select("*").eq("id", member.company_id).maybeSingle();
  return (c as Company) ?? null;
});

export const getMyMembership = cache(async (): Promise<Member | null> => {
  const { supabase, user } = await getSession();
  if (!user) return null;
  const { data } = await supabase.from("company_members").select("*").eq("user_id", user.id).eq("active", true).maybeSingle();
  return (data as Member) ?? null;
});

/** Ce que la personne connectée peut faire dans sa société. Le responsable (et l'admin en démo) peut tout faire. */
export type Access = { owner: boolean; admin: boolean; dispatch: boolean; account: boolean; roles: string[] };
export const getAccess = cache(async (company: Company): Promise<Access> => {
  const { user, profile } = await getSession();
  const full = { owner: true, admin: true, dispatch: true, account: true, roles: ["owner"] };
  if ((company.is_demo && profile?.role === "admin") || (user && company.owner_id === user.id)) return full;
  const m = await getMyMembership();
  const roles = m?.company_id === company.id ? m.roles : [];
  const admin = roles.includes("admin");
  return { owner: false, admin, dispatch: admin || roles.includes("dispatcher"), account: admin || roles.includes("accountant"), roles };
});

export type Need = "owner" | "admin" | "dispatch" | "account" | "any";
export const allowed = (a: Access, need: Need) => need === "any" || a[need];
/** Première page que la personne a le droit d'ouvrir. */
export const homeFor = (a: Access) => (a.admin || a.account ? "" : a.dispatch ? "/courses" : "");

export async function requireCompany(locale: Locale, need: Need = "any") {
  const s = await requireUser(locale);
  if (s.profile?.role === "driver") redirect(`/${locale}/chauffeur`);
  const company = await getMyCompany();
  if (!company && s.profile?.role === "admin") redirect(`/${locale}/admin`);
  if (!company) redirect(`/${locale}/onboarding`);
  const access = await getAccess(company);
  if (!allowed(access, need)) redirect(`/${locale}/dashboard${homeFor(access)}?refuse=1`);
  return { ...s, company, access };
}

/** Mis en cache pour la requête : la mise en page et la page du chauffeur le demandent toutes les deux. */
export const requireDriver = cache(async (locale: Locale) => {
  const s = await requireUser(locale);
  type DriverRow = import("@/lib/types").Driver & { companies: { name: string; phone: string } };
  const demo = await getDemoCompanyId();
  if (demo) {
    const { data } = await s.supabase.from("drivers").select("*, companies!inner(name, phone, is_demo)").eq("company_id", demo).eq("companies.is_demo", true).eq("active", true).order("full_name").limit(1).maybeSingle();
    if (!data) redirect(`/${locale}/admin/demo`);
    return { ...s, driver: data as DriverRow, demo: true };
  }
  const { data: driver } = await s.supabase.from("drivers").select("*, companies(name, phone)").eq("user_id", s.user.id).eq("active", true).maybeSingle();
  // Un responsable ou un membre d'équipe peut aussi conduire : sa fiche chauffeur est liée à son compte.
  if (!driver && s.profile?.role !== "driver") redirect(`/${locale}/dashboard`);
  if (!driver) redirect(`/${locale}/connexion?inactive=1`);
  return { ...s, driver: driver as DriverRow, demo: false };
});

export async function requireAdmin(locale: Locale) {
  const s = await requireUser(locale);
  if (s.profile?.role !== "admin") redirect(`/${locale}`);
  return s;
}
