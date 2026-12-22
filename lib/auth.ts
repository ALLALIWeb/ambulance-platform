import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Locale } from "@/lib/constants";
import type { Company } from "@/lib/types";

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
  const { data } = await supabase.from("companies").select("*").eq("owner_id", user.id).maybeSingle();
  return (data as Company) ?? null;
});

export async function requireCompany(locale: Locale) {
  const s = await requireUser(locale);
  if (s.profile?.role === "driver") redirect(`/${locale}/chauffeur`);
  const company = await getMyCompany();
  if (!company && s.profile?.role === "admin") redirect(`/${locale}/admin`);
  if (!company) redirect(`/${locale}/onboarding`);
  return { ...s, company };
}

export async function requireDriver(locale: Locale) {
  const s = await requireUser(locale);
  if (s.profile?.role !== "driver") redirect(`/${locale}/dashboard`);
  const { data: driver } = await s.supabase.from("drivers").select("*, companies(name, phone)").eq("user_id", s.user.id).eq("active", true).maybeSingle();
  if (!driver) redirect(`/${locale}/connexion?inactive=1`);
  return { ...s, driver: driver as import("@/lib/types").Driver & { companies: { name: string; phone: string } } };
}

export async function requireAdmin(locale: Locale) {
  const s = await requireUser(locale);
  if (s.profile?.role !== "admin") redirect(`/${locale}`);
  return s;
}
