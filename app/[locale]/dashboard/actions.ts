"use server";
import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sniffDocument } from "@/lib/file-type";
import { z } from "zod";
import { requireCompany } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { normalizePhone, phoneToLoginEmail } from "@/lib/phone-login";
import { driverPhotoPaths } from "@/lib/driver-photos-server";
import type { Driver } from "@/lib/types";
import { sendPushToUsers } from "@/lib/push";
import { getDict } from "@/lib/i18n";
import { formatDateTime } from "@/lib/utils";
import { nextDue } from "@/lib/fleet";
import { isLocale, type Locale, PAYMENT_REPEATS, VEHICLE_CATEGORIES, VEHICLE_STATUSES, DOCUMENT_KINDS, TRIP_STATUSES, INVOICE_STATUSES } from "@/lib/constants";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
};
const num = (f: FormData, k: string) => {
  const v = str(f, k);
  if (v === null) return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : null;
};
const loc = (f: FormData): Locale => {
  const l = String(f.get("locale"));
  return isLocale(l) ? l : "fr";
};
async function ctx(f: FormData) {
  const locale = loc(f);
  const { supabase, company } = await requireCompany(locale);
  return { locale, supabase, company, base: `/${locale}/dashboard` };
}
function fail(message: string): never {
  throw new Error(message);
}

// ---------------------------------------------------------------------------
// Suppression générique (tables whitelistées, RLS garantit la propriété)
// ---------------------------------------------------------------------------
const DELETABLE = { vehicles: "vehicules", drivers: "chauffeurs", documents: "documents", trips: "courses", clients: "clients", invoices: "factures", payments: "paiements" } as const;

export async function deleteRow(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const table = String(f.get("table")) as keyof typeof DELETABLE;
  if (!(table in DELETABLE)) fail("table");
  const id = String(f.get("id"));
  if (table === "drivers") {
    const { data } = await supabase.from("drivers").select("*").eq("id", id).eq("company_id", company.id).maybeSingle();
    const photos = data ? Object.values(driverPhotoPaths(data as Driver)) : [];
    if (photos.length) await supabase.storage.from("documents").remove(photos);
    if (data?.user_id) await assertDriverAccount(data.user_id);
    if (data?.user_id) await createAdminClient().auth.admin.deleteUser(data.user_id);
  }
  if (table === "documents") {
    const { data } = await supabase.from("documents").select("file_path").eq("id", id).eq("company_id", company.id).maybeSingle();
    if (data?.file_path) await supabase.storage.from("documents").remove([data.file_path]);
  }
  await supabase.from(table).delete().eq("id", id).eq("company_id", company.id);
  revalidatePath(`${base}/${DELETABLE[table]}`);
  redirect(`${base}/${DELETABLE[table]}`);
}

// ---------------------------------------------------------------------------
// Ambulances
// ---------------------------------------------------------------------------
export async function saveVehicle(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const row = {
    company_id: company.id,
    plate: str(f, "plate") ?? fail("plate"),
    brand: str(f, "brand"),
    model: str(f, "model"),
    year: num(f, "year"),
    category: z.enum(VEHICLE_CATEGORIES).parse(str(f, "category") ?? "transport"),
    status: z.enum(VEHICLE_STATUSES).parse(str(f, "status") ?? "available"),
    notes: str(f, "notes"),
    ...kmFields(f),
  };
  const id = str(f, "id");
  const q = id ? supabase.from("vehicles").update(row).eq("id", id).eq("company_id", company.id) : supabase.from("vehicles").insert(row);
  const { error } = await q;
  if (error) fail(error.message);
  revalidatePath(`${base}/vehicules`);
  redirect(`${base}/vehicules`);
}

/** Kilométrage et vidange saisis par la société (champs vides : inchangés). */
function kmFields(f: FormData) {
  const km = (k: string) => { const n = num(f, k); return n === null ? undefined : z.number().min(0).max(3_000_000).parse(n); };
  const odometer = km("odometer_km");
  const every = num(f, "oil_every_km");
  return {
    ...(odometer !== undefined && { odometer_km: odometer, odometer_at: new Date().toISOString(), gps_at: null }),
    ...(km("oil_last_km") !== undefined && { oil_last_km: km("oil_last_km") }),
    ...(every !== null && { oil_every_km: z.number().int().min(1000).max(100_000).parse(Math.round(every)) }),
  };
}

/** « Vidange faite » : la prochaine est comptée à partir du kilométrage actuel. */
export async function oilChangeDone(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const id = z.string().uuid().parse(str(f, "id"));
  const { data } = await supabase.from("vehicles").select("odometer_km").eq("id", id).eq("company_id", company.id).maybeSingle();
  if (data?.odometer_km != null) await supabase.from("vehicles").update({ oil_last_km: data.odometer_km }).eq("id", id).eq("company_id", company.id);
  revalidatePath(base, "layout");
}

export async function setVehicleStatus(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  await supabase.from("vehicles")
    .update({ status: z.enum(VEHICLE_STATUSES).parse(str(f, "status")) })
    .eq("id", String(f.get("id"))).eq("company_id", company.id);
  revalidatePath(`${base}/vehicules`);
}

// ---------------------------------------------------------------------------
// Chauffeurs
// ---------------------------------------------------------------------------
export async function saveDriver(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const row = {
    company_id: company.id,
    full_name: str(f, "full_name") ?? fail("full_name"),
    phone: str(f, "phone"),
    cin: str(f, "cin"),
    active: f.get("active") === "on",
  };
  const id = str(f, "id");
  const { error } = id
    ? await supabase.from("drivers").update(row).eq("id", id).eq("company_id", company.id)
    : await supabase.from("drivers").insert(row);
  if (error) fail(error.message);
  revalidatePath(`${base}/chauffeurs`);
  redirect(`${base}/chauffeurs`);
}

// Accès application chauffeur : téléphone + mot de passe, choisis par le responsable de la société.

/**
 * Vérifie que le compte lié est bien un compte chauffeur avant toute action service-role :
 * drivers.user_id est modifiable par la société, il ne suffit donc pas à prouver quoi que ce soit.
 */
async function assertDriverAccount(userId: string) {
  const { data } = await createAdminClient().from("profiles").select("role").eq("id", userId).maybeSingle();
  if (data?.role !== "driver") fail("forbidden");
}

export async function createDriverAccess(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const driverId = z.string().uuid().parse(str(f, "id"));
  const back = `${base}/chauffeurs?access=${driverId}`;
  if (company.is_demo) redirect(`${back}&err=demo`); // pas de vrai compte pour un chauffeur fictif
  const phone = normalizePhone(str(f, "phone") ?? "");
  if (!phone) redirect(`${back}&err=phone`);
  const password = String(f.get("password") || "");
  if (password.length < 8) redirect(`${back}&err=password`);
  // Vérifie (avec RLS) que le chauffeur appartient bien à la société
  const { data: drv } = await supabase.from("drivers").select("id, full_name, user_id").eq("id", driverId).eq("company_id", company.id).maybeSingle();
  if (!drv) fail("forbidden");
  if (drv.user_id) fail("already has access");
  const email = phoneToLoginEmail(phone);
  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: drv.full_name, phone: `+${phone}` } });
  if (error) {
    console.error("[chauffeurs] createUser :", error.code, error.message);
    redirect(`${back}&err=${error.code === "email_exists" ? "exists" : error.code === "weak_password" ? "password" : "failed"}`);
  }
  const { error: roleError } = await admin.from("profiles").update({ role: "driver", full_name: drv.full_name }).eq("id", data.user.id);
  const { error: linkError } = roleError ? { error: roleError } : await admin.from("drivers").update({ user_id: data.user.id, email }).eq("id", driverId);
  if (linkError) {
    // Ne pas laisser un compte à moitié créé qui bloquerait le numéro
    console.error("[chauffeurs] liaison du compte :", linkError.message);
    await admin.auth.admin.deleteUser(data.user.id);
    redirect(`${back}&err=failed`);
  }
  revalidatePath(`${base}/chauffeurs`);
  redirect(`${base}/chauffeurs`);
}

export async function setDriverPassword(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const driverId = z.string().uuid().parse(str(f, "id"));
  const back = `${base}/chauffeurs?access=${driverId}`;
  const password = String(f.get("password") || "");
  if (password.length < 8) redirect(`${back}&err=password`);
  const { data: drv } = await supabase.from("drivers").select("user_id").eq("id", driverId).eq("company_id", company.id).maybeSingle();
  if (!drv?.user_id) fail("forbidden");
  await assertDriverAccount(drv.user_id);
  const { error } = await createAdminClient().auth.admin.updateUserById(drv.user_id, { password });
  if (error) redirect(`${back}&err=${error.code === "weak_password" ? "password" : "failed"}`);
  redirect(`${base}/chauffeurs`);
}

/** Active / désactive un chauffeur. Désactivé : connexion refusée et données inaccessibles tout de suite (RLS). */
export async function setDriverActive(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const { error } = await supabase.from("drivers").update({ active: f.get("active") === "1" })
    .eq("id", String(f.get("id"))).eq("company_id", company.id);
  if (error) fail(error.message);
  revalidatePath(`${base}/chauffeurs`);
  redirect(`${base}/chauffeurs`);
}

// ---------------------------------------------------------------------------
// Documents (+ fichier dans le bucket privé "documents")
// ---------------------------------------------------------------------------
export async function saveDocument(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const owner = str(f, "owner") ?? fail("owner"); // "v:<id>" ou "d:<id>"
  const [type, ownerId] = owner.split(":");
  const row: Record<string, unknown> = {
    company_id: company.id,
    vehicle_id: type === "v" ? ownerId : null,
    driver_id: type === "d" ? ownerId : null,
    kind: z.enum(DOCUMENT_KINDS).parse(str(f, "kind")),
    reference: str(f, "reference"),
    issued_on: str(f, "issued_on"),
    expires_on: str(f, "expires_on"),
    notes: str(f, "notes"),
    last_alert_at: null,
  };
  const file = f.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) fail("file too large");
    // Le type vient du contenu, pas du nom ni du navigateur : un programme renommé en .pdf est refusé.
    const bytes = new Uint8Array(await file.arrayBuffer());
    const type = sniffDocument(bytes) ?? fail("PDF, JPG, PNG, WebP");
    const path = `${company.id}/${randomUUID()}.${type.ext}`;
    const { error } = await supabase.storage.from("documents").upload(path, bytes, { contentType: type.mime });
    if (error) fail(error.message);
    row.file_path = path;
  }
  const id = str(f, "id");
  if (id && row.file_path) {
    const { data: old } = await supabase.from("documents").select("file_path").eq("id", id).maybeSingle();
    if (old?.file_path) await supabase.storage.from("documents").remove([old.file_path]);
  }
  const { error } = id
    ? await supabase.from("documents").update(row).eq("id", id).eq("company_id", company.id)
    : await supabase.from("documents").insert(row);
  if (error) fail(error.message);
  revalidatePath(base);
  redirect(`${base}/documents`);
}

// ---------------------------------------------------------------------------
// Clients
// ---------------------------------------------------------------------------
export async function saveClient(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const row = {
    company_id: company.id,
    name: str(f, "name") ?? fail("name"),
    phone: str(f, "phone"),
    email: str(f, "email"),
    ice: str(f, "ice"),
    address: str(f, "address"),
  };
  const id = str(f, "id");
  const { error } = id
    ? await supabase.from("clients").update(row).eq("id", id).eq("company_id", company.id)
    : await supabase.from("clients").insert(row);
  if (error) fail(error.message);
  revalidatePath(`${base}/clients`);
  redirect(`${base}/clients`);
}

// ---------------------------------------------------------------------------
// Courses
// ---------------------------------------------------------------------------
export async function saveTrip(f: FormData) {
  const { supabase, company, base, locale } = await ctx(f);
  const date = str(f, "trip_date");
  const row = {
    company_id: company.id,
    trip_date: date ? new Date(date).toISOString() : new Date().toISOString(),
    pickup: str(f, "pickup") ?? fail("pickup"),
    dropoff: str(f, "dropoff") ?? fail("dropoff"),
    distance_km: num(f, "distance_km"),
    amount: num(f, "amount") ?? 0,
    vehicle_id: str(f, "vehicle_id"),
    driver_id: str(f, "driver_id"),
    client_id: str(f, "client_id"),
    status: z.enum(TRIP_STATUSES).parse(str(f, "status") ?? "done"),
    notes: str(f, "notes"),
    contact_name: str(f, "contact_name"),
    contact_phone: str(f, "contact_phone"),
  };
  const id = str(f, "id");
  let previousDriver: string | null = null;
  if (id) {
    const { data: prev } = await supabase.from("trips").select("driver_id").eq("id", id).eq("company_id", company.id).maybeSingle();
    previousDriver = prev?.driver_id ?? null;
  }
  const { error } = id
    ? await supabase.from("trips").update(row).eq("id", id).eq("company_id", company.id)
    : await supabase.from("trips").insert(row);
  if (error) fail(error.message);

  // Notification au chauffeur quand une course planifiée lui est (ré)assignée
  if (row.driver_id && row.driver_id !== previousDriver && (row.status === "planned" || row.status === "in_progress")) {
    const { data: drv } = await supabase.from("drivers").select("user_id").eq("id", row.driver_id).maybeSingle();
    if (drv?.user_id) {
      const d = getDict(locale);
      await sendPushToUsers([drv.user_id], {
        title: `${d.driverApp.pushAssigned} · ${formatDateTime(row.trip_date, locale)}`,
        body: `${row.pickup} → ${row.dropoff}`,
        url: `/${locale}/chauffeur`,
      });
    }
  }
  revalidatePath(`${base}/courses`);
  redirect(`${base}/courses`);
}

// ---------------------------------------------------------------------------
// Factures & devis
// ---------------------------------------------------------------------------
const Item = z.object({
  description: z.string().min(1),
  quantity: z.coerce.number().positive(),
  unit_price: z.coerce.number().min(0),
  trip_id: z.string().uuid().nullable().optional(),
});

export async function saveInvoice(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const items = z.array(Item).min(1).parse(JSON.parse(String(f.get("items") || "[]")));
  const kind = z.enum(["invoice", "quote"]).parse(str(f, "kind") ?? "invoice");
  const header = {
    company_id: company.id,
    kind,
    client_id: str(f, "client_id"),
    client_name: str(f, "client_name") ?? fail("client_name"),
    client_ice: str(f, "client_ice"),
    client_address: str(f, "client_address"),
    issue_date: str(f, "issue_date") ?? new Date().toISOString().slice(0, 10),
    due_date: str(f, "due_date"),
    tva_rate: num(f, "tva_rate") ?? 0,
    payment_method: str(f, "payment_method"),
    notes: str(f, "notes"),
  };

  let id = str(f, "id");
  if (id) {
    const { error } = await supabase.from("invoices").update(header).eq("id", id).eq("company_id", company.id);
    if (error) fail(error.message);
    await supabase.from("invoice_items").delete().eq("invoice_id", id);
  } else {
    const { data: number, error: nErr } = await supabase.rpc("next_invoice_number", { p_company: company.id, p_kind: kind });
    if (nErr) fail(nErr.message);
    const { data, error } = await supabase.from("invoices").insert({ ...header, number }).select("id").single();
    if (error) fail(error.message);
    id = data.id as string;
  }
  const { error: iErr } = await supabase.from("invoice_items").insert(
    items.map((it, i) => ({ invoice_id: id, position: i, description: it.description, quantity: it.quantity, unit_price: it.unit_price, trip_id: it.trip_id ?? null })),
  );
  if (iErr) fail(iErr.message);
  revalidatePath(`${base}/factures`);
  redirect(`${base}/factures/${id}`);
}

export async function setInvoiceStatus(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const id = String(f.get("id"));
  await supabase.from("invoices")
    .update({ status: z.enum(INVOICE_STATUSES).parse(str(f, "status")) })
    .eq("id", id).eq("company_id", company.id);
  revalidatePath(`${base}/factures`);
  redirect(`${base}/factures/${id}`);
}

export async function convertQuote(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const id = String(f.get("id"));
  const { data: q } = await supabase.from("invoices").select("*, invoice_items(*)").eq("id", id).eq("company_id", company.id).single();
  if (!q || q.kind !== "quote") fail("not a quote");
  const { data: number } = await supabase.rpc("next_invoice_number", { p_company: company.id, p_kind: "invoice" });
  const { data: inv, error } = await supabase.from("invoices").insert({
    company_id: company.id, kind: "invoice", number,
    client_id: q.client_id, client_name: q.client_name, client_ice: q.client_ice, client_address: q.client_address,
    tva_rate: q.tva_rate, payment_method: q.payment_method, notes: q.notes,
  }).select("id").single();
  if (error) fail(error.message);
  type It = { position: number; description: string; quantity: number; unit_price: number; trip_id: string | null };
  await supabase.from("invoice_items").insert(
    (q.invoice_items as It[]).map((it) => ({ invoice_id: inv.id, position: it.position, description: it.description, quantity: it.quantity, unit_price: it.unit_price, trip_id: it.trip_id })),
  );
  await supabase.from("invoices").update({ status: "accepted" }).eq("id", id);
  revalidatePath(`${base}/factures`);
  redirect(`${base}/factures/${inv.id}`);
}

// ---------------------------------------------------------------------------
// Société (création à l'inscription + paramètres)
// ---------------------------------------------------------------------------
function companyRow(f: FormData) {
  return {
    name: str(f, "name") ?? fail("name"),
    city_slug: str(f, "city_slug") ?? fail("city"),
    address: str(f, "address"),
    lat: num(f, "lat") ?? fail("lat"),
    lng: num(f, "lng") ?? fail("lng"),
    phone: str(f, "phone") ?? fail("phone"),
    whatsapp: str(f, "whatsapp"),
    email: str(f, "email"),
    description_fr: str(f, "description_fr"),
    description_ar: str(f, "description_ar"),
    services: f.getAll("services").map(String),
    is_24h: f.get("is_24h") === "on",
    ice: str(f, "ice"),
    rc: str(f, "rc"),
    if_number: str(f, "if_number"),
    patente: str(f, "patente"),
    cnss: str(f, "cnss"),
    license_number: str(f, "license_number"),
    invoice_footer: str(f, "invoice_footer"),
    default_tva_rate: num(f, "default_tva_rate") ?? 20,
  };
}

export async function updateCompany(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const { error } = await supabase.from("companies").update(companyRow(f)).eq("id", company.id);
  if (error) fail(error.message);
  revalidatePath(base, "layout");
  redirect(`${base}/parametres?saved=1`);
}

export async function createCompany(f: FormData) {
  const locale = loc(f);
  const { createClient } = await import("@/lib/supabase/server");
  const { slugify } = await import("@/lib/utils");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(`/${locale}/connexion`);
  const row = companyRow(f);
  const baseSlug = `${slugify(row.name) || "ambulance"}-${row.city_slug}`;
  // Le slug est unique en base : en cas de collision on ajoute un suffixe aléatoire.
  let { error } = await supabase.from("companies").insert({ ...row, slug: baseSlug, owner_id: user.id });
  if (error?.code === "23505") {
    ({ error } = await supabase.from("companies").insert({ ...row, slug: `${baseSlug}-${randomUUID().slice(0, 6)}`, owner_id: user.id }));
  }
  if (error) fail(error.message);
  redirect(`/${locale}/dashboard`);
}

// ---------------------------------------------------------------------------
// Paiements à faire
// ---------------------------------------------------------------------------
export async function savePayment(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const amount = num(f, "amount");
  const row = {
    company_id: company.id,
    label: (str(f, "label") ?? fail("label")).slice(0, 120),
    payee: str(f, "payee")?.slice(0, 120) ?? null,
    amount: amount === null ? null : z.number().min(0).max(1e9).parse(amount),
    due_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).parse(str(f, "due_on")),
    repeat: z.enum(PAYMENT_REPEATS).parse(str(f, "repeat") ?? "none"),
    notes: str(f, "notes")?.slice(0, 500) ?? null,
  };
  const id = str(f, "id");
  const { error } = id
    ? await supabase.from("payments").update(row).eq("id", id).eq("company_id", company.id)
    : await supabase.from("payments").insert(row);
  if (error) fail(error.message);
  revalidatePath(base, "layout");
  redirect(`${base}/paiements`);
}

/** Marque payé ; un paiement qui se répète crée tout de suite la prochaine échéance. */
export async function markPaymentPaid(f: FormData) {
  const { supabase, company, base } = await ctx(f);
  const id = z.string().uuid().parse(str(f, "id"));
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await supabase.from("payments").update({ paid_on: today })
    .eq("id", id).eq("company_id", company.id).is("paid_on", null).select("*").maybeSingle();
  const next = data ? nextDue(data.due_on, data.repeat) : null;
  if (data && next) {
    await supabase.from("payments").insert({ company_id: company.id, label: data.label, payee: data.payee, amount: data.amount, due_on: next, repeat: data.repeat, notes: data.notes });
  }
  revalidatePath(base, "layout");
}
