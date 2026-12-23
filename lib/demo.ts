import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { getSession } from "@/lib/auth";

export const DEMO_COOKIE = "demo-company";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Société de démo ouverte, ou null. Le cookie ne suffit pas : il faut aussi être connecté en admin. */
export const getDemoCompanyId = cache(async (): Promise<string | null> => {
  const id = (await cookies()).get(DEMO_COOKIE)?.value;
  if (!id || !UUID.test(id)) return null;
  const { profile } = await getSession();
  return profile?.role === "admin" ? id : null;
});

/** Vue à lire pour l'annuaire : réelle pour tout le monde, démo pour l'admin en mode démo. */
export const directoryView = async () => ((await getDemoCompanyId()) ? "demo_companies" : "public_companies");
