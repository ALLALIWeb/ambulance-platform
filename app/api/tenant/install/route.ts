import { NextResponse } from "next/server";
import { readFile, readdir } from "fs/promises";
import path from "path";
import { Client } from "pg";
import { TENANT_MODE } from "@/lib/tenant";

/**
 * Application privée : installe le schéma dans SA base (vide au départ), puis chaque nouvelle migration
 * du dépôt, une seule fois. Rien à faire à la main dans un éditeur SQL : ouvrir /api/tenant/install.
 * - base vide : supabase/install_complet.sql (0001 → 0005), puis 0006, 0007…
 * - ensuite : seulement les migrations pas encore passées (table public._tenant_migrations).
 * Sans effet hors mode privé (ambulances.ma garde son installation manuelle).
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DIR = path.join(process.cwd(), "supabase");
const IN_INSTALL = ["0001", "0002", "0003", "0004", "0005"];

function connectionString() {
  const raw = process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL || "";
  if (!raw) return "";
  const u = new URL(raw);
  // Le certificat Supabase n'est pas dans le magasin de Node : SSL activé plus bas, sans vérification stricte.
  u.searchParams.delete("sslmode");
  u.searchParams.delete("supa");
  u.searchParams.delete("pgbouncer");
  return u.toString();
}

export async function GET() {
  if (!TENANT_MODE) return NextResponse.json({ error: "not found" }, { status: 404 });
  const cs = connectionString();
  if (!cs) return NextResponse.json({ error: "POSTGRES_URL manquant" }, { status: 500 });

  const db = new Client({ connectionString: cs, ssl: { rejectUnauthorized: false } });
  const ran: string[] = [];
  try {
    await db.connect();
    await db.query("create table if not exists public._tenant_migrations (name text primary key, applied_at timestamptz not null default now())");
    await db.query("alter table public._tenant_migrations enable row level security");
    const done = new Set((await db.query<{ name: string }>("select name from public._tenant_migrations")).rows.map((r) => r.name));

    const { rows } = await db.query<{ ok: boolean }>("select to_regclass('public.profiles') is not null as ok");
    if (!rows[0]?.ok) {
      await db.query(await readFile(path.join(DIR, "install_complet.sql"), "utf8"));
      ran.push("install_complet.sql");
    }
    const files = (await readdir(path.join(DIR, "migrations"))).filter((f) => f.endsWith(".sql")).sort();
    for (const f of files) {
      if (done.has(f)) continue;
      // 0001-0005 sont dans install_complet.sql : on les note comme passées sans les relancer.
      if (!IN_INSTALL.includes(f.slice(0, 4))) {
        await db.query("begin");
        try {
          await db.query(await readFile(path.join(DIR, "migrations", f), "utf8"));
          await db.query("insert into public._tenant_migrations(name) values ($1)", [f]);
          await db.query("commit");
        } catch (e) {
          await db.query("rollback");
          throw new Error(`${f} : ${(e as Error).message}`);
        }
        ran.push(f);
      } else {
        await db.query("insert into public._tenant_migrations(name) values ($1) on conflict do nothing", [f]);
      }
    }
    return NextResponse.json({ ok: true, ran });
  } catch (e) {
    console.error("[tenant/install]", (e as Error).message);
    return NextResponse.json({ ok: false, ran, error: (e as Error).message }, { status: 500 });
  } finally {
    await db.end().catch(() => {});
  }
}
