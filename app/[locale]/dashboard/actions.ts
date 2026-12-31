"use server";
import { randomUUID } from "crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { sniffDocument } from "@/lib/file-type";
import { z } from "zod";
import { requireCompany, type Need } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { TENANT_MODE } from "@/lib/tenant";
import { normalizePhone, phoneToLoginEmail } from "@/lib/phone-login";
import { driverPhotoPaths } from "@/lib/driver-photos-server";
import type { Driver } from "@/lib/types";
import { sendPushToUsers } from "@/lib/push";
import { getDict } from "@/lib/i18n";
import { formatDateTime } from "@/lib/utils";
import { nextDue } from "@/lib/fleet";
import { isLocale, type Locale, PAYMENT_REPEATS, VEHICLE_CATEGORIES, VEHICLE_STATUSES, DOCUMENT_KINDS, TRIP_STATUSES, INVOICE_STATUSES, AGREEMENTS, TRIP_SOURCES, CLIENT_KINDS, CONTRACT_KINDS, PAYMENT_CATEGORIES, MEMBER_ROLES, EXPIRING_DOC_KINDS, planForFleet } from "@/lib/constants";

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
async function ctx(f: FormData, need: Need = "admin") {
  const locale = loc(f);
  const { supabase, company, access, user } = await requireCompany(locale, need);
  return { locale, supabase, company, access, user, base: `/${locale}/dashboard` };
}
const uuidOrNull = (v: string | null) => (v && z.string().uuid().safeParse(v).success ? v : null);
function fail(message: string): never {
  throw new Error(message);
}

// ---------------------------------------------------------------------------
// Suppression générique (tables whitelistées, RLS garantit la propriété)
// ---------------------------------------------------------------------------
const DELETABLE = { vehicles: "vehicules", drivers: "chauffeurs", documents: "documents", trips: "courses", clients: "clients", invoices: "factures", payments: "paiements", contracts: "contrats" } as const;
const DELETE_NEED: Record<keyof typeof DELETABLE, Need> = { vehicles: "admin", drivers: "admin", documents: "admin", trips: "dispatch", clients: "any", invoices: "account", payments: "account", contracts: "account" };

export async function deleteRow(f: FormData) {
  const table = String(f.get("table")) as keyof typeof DELETABLE;
  if (!(table in DELETABLE)) fail("table");
  const { supabase, company, base } = await ctx(f, DELETE_NEED[table]);
  const id = String(f.get("id"));
  if (table === "drivers") {
    const { data } = await supabase.from("drivers").select("*").eq("id", id).eq("company_id", company.id).maybeSingle();
    const photos = data ? Object.values(driverPhotoPaths(data as Driver)) : [];
    if (photos.length) await supabase.storage.from("documents").remove(photos);
    // Compte chauffeur seul : supprimé. Responsable ou membre d'équipe qui conduit : seulement délié (la fiche part, le compte reste).
    if (data?.user_id && (await isDriverAccount(data.user_id))) await createAdminClient().auth.admin.deleteUser(data.user_id);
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
    default_vehicle_id: uuidOrNull(str(f, "default_vehicle_id")),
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
async function isDriverAccount(userId: string) {
  const { data } = await createAdminClient().from("profiles").select("role").eq("id", userId).maybeSingle();
  return data?.role === "driver";
}
async function assertDriverAccount(userId: string) {
  if (!(await isDriverAccount(userId))) fail("forbidden");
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
  // Assurance, visite technique, autorisation… : sans date de fin, aucune alerte ne pourrait partir.
  if ((EXPIRING_DOC_KINDS as readonly string[]).includes(String(row.kind)) && !row.expires_on) redirect(`${base}/documents?err=expiry&${type === "v" ? "vehicle" : "driver"}=${ownerId}`);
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
  const { supabase, company, base } = await ctx(f, "any");
  const row = {
    company_id: company.id,
    kind: z.enum(CLIENT_KINDS).parse(str(f, "kind") ?? "particulier"),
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
  const { supabase, company, base, locale } = await ctx(f, "dispatch");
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
    agreement: z.enum(AGREEMENTS).parse(str(f, "agreement") ?? "direct"),
    contract_id: uuidOrNull(str(f, "contract_id")),
    source: str(f, "source") ? z.enum(TRIP_SOURCES).parse(str(f, "source")) : null,
    pec_number: str(f, "pec_number")?.slice(0, 60) ?? null,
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
  // Ambulance sans ses documents obligatoires : on revient au formulaire avec le message.
  if (error?.message.includes("vehicle_docs_missing")) redirect(`${base}/courses?${id ? `edit=${id}` : "new=1"}&err=docs`);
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
  const { supabase, company, base } = await ctx(f, "account");
  const items = z.array(Item).min(1).parse(JSON.parse(String(f.get("items") || "[]")));
  const kind = z.enum(["invoice", "quote", "order", "statement"]).parse(str(f, "kind") ?? "invoice");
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
  const { supabase, company, base } = await ctx(f, "account");
  const id = String(f.get("id"));
  await supabase.from("invoices")
    .update({ status: z.enum(INVOICE_STATUSES).parse(str(f, "status")) })
    .eq("id", id).eq("company_id", company.id);
  revalidatePath(`${base}/factures`);
  redirect(`${base}/factures/${id}`);
}

export async function convertQuote(f: FormData) {
  const { supabase, company, base } = await ctx(f, "account");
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
  const { supabase, company, base } = await ctx(f, "owner");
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
  // Application privée : l'application appartient à cette société, elle est validée tout de suite
  // (pas d'étape admin), sans date de fin d'abonnement proche.
  if (TENANT_MODE) {
    const { error: e } = await createAdminClient().from("companies")
      .update({ status: "approved", subscription_until: "2099-12-31" }).eq("owner_id", user.id);
    if (e) console.error("[tenant] validation société :", e.message);
  }
  redirect(`/${locale}/dashboard`);
}

// ---------------------------------------------------------------------------
// Paiements à faire
// ---------------------------------------------------------------------------
export async function savePayment(f: FormData) {
  const { supabase, company, base } = await ctx(f, "account");
  const amount = num(f, "amount");
  const row = {
    company_id: company.id,
    label: (str(f, "label") ?? fail("label")).slice(0, 120),
    payee: str(f, "payee")?.slice(0, 120) ?? null,
    amount: amount === null ? null : z.number().min(0).max(1e9).parse(amount),
    due_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).parse(str(f, "due_on")),
    repeat: z.enum(PAYMENT_REPEATS).parse(str(f, "repeat") ?? "none"),
    notes: str(f, "notes")?.slice(0, 500) ?? null,
    category: str(f, "category") ? z.enum(PAYMENT_CATEGORIES).parse(str(f, "category")) : null,
    vehicle_id: uuidOrNull(str(f, "vehicle_id")),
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
  const { supabase, company, base } = await ctx(f, "account");
  const id = z.string().uuid().parse(str(f, "id"));
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await supabase.from("payments").update({ paid_on: today })
    .eq("id", id).eq("company_id", company.id).is("paid_on", null).select("*").maybeSingle();
  const next = data ? nextDue(data.due_on, data.repeat) : null;
  if (data && next) {
    await supabase.from("payments").insert({ company_id: company.id, label: data.label, payee: data.payee, amount: data.amount, due_on: next, repeat: data.repeat, notes: data.notes, category: data.category, vehicle_id: data.vehicle_id });
  }
  revalidatePath(base, "layout");
}

// ---------------------------------------------------------------------------
// Contrats : location (bon de commande + facture du mois), convention (relevé + facture), assistance
// ---------------------------------------------------------------------------
export async function saveContract(f: FormData) {
  const { supabase, company, base } = await ctx(f, "account");
  const kind = z.enum(CONTRACT_KINDS).parse(str(f, "kind"));
  const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
  const monthly = num(f, "monthly_amount");
  if (kind === "location" && (monthly === null || monthly < 0)) redirect(`${base}/contrats?${str(f, "id") ? `edit=${str(f, "id")}` : "new=1"}&err=amount`);
  const row = {
    company_id: company.id,
    client_id: z.string().uuid().parse(str(f, "client_id")),
    kind,
    reference: str(f, "reference")?.slice(0, 80) ?? null,
    starts_on: day.parse(str(f, "starts_on")),
    ends_on: str(f, "ends_on") ? day.parse(str(f, "ends_on")) : null,
    monthly_amount: kind === "location" ? z.number().min(0).max(1e9).parse(monthly) : null,
    with_driver: f.get("with_driver") === "on",
    vehicle_id: kind === "location" ? uuidOrNull(str(f, "vehicle_id")) : null,
    notes: str(f, "notes")?.slice(0, 1000) ?? null,
    active: f.get("active") !== "off",
  };
  if (row.ends_on && row.ends_on < row.starts_on) redirect(`${base}/contrats?new=1&err=dates`);
  const id = str(f, "id");
  const { data, error } = id
    ? await supabase.from("contracts").update(row).eq("id", id).eq("company_id", company.id).select("id").single()
    : await supabase.from("contracts").insert(row).select("id").single();
  if (error) fail(error.message);
  // Location : le bon de commande est créé tout de suite (une seule fois par contrat).
  if (kind === "location" && !id) {
    const { error: e } = await supabase.rpc("contract_order", { p_contract: data.id });
    if (e) console.error("[contrats] bon de commande :", e.message);
  }
  revalidatePath(`${base}/contrats`);
  redirect(`${base}/contrats`);
}

export async function makeContractOrder(f: FormData) {
  const { supabase, base } = await ctx(f, "account");
  const id = z.string().uuid().parse(str(f, "id"));
  const { data, error } = await supabase.rpc("contract_order", { p_contract: id });
  if (error) fail(error.message);
  redirect(`${base}/factures/${data}`);
}

/** Factures (et relevés) du mois pour tous les contrats actifs. Réservé aux formules payantes. */
export async function generateMonth(f: FormData) {
  const { supabase, company, base } = await ctx(f, "account");
  const { count } = await supabase.from("vehicles").select("id", { count: "exact", head: true }).eq("company_id", company.id);
  if (!planForFleet(count ?? 0).paid) redirect(`${base}/contrats?err=plan`);
  const month = z.string().regex(/^\d{4}-\d{2}$/).parse(str(f, "month"));
  const { data, error } = await supabase.rpc("company_month", { p_company: company.id, p_period: `${month}-01` });
  if (error) fail(error.message);
  revalidatePath(`${base}/factures`);
  redirect(`${base}/contrats?generated=${data ?? 0}&month=${month}`);
}

// ---------------------------------------------------------------------------
// Notifications et problèmes signalés par les chauffeurs
// ---------------------------------------------------------------------------
export async function markNotificationsRead(f: FormData) {
  const { supabase, company, base } = await ctx(f, "admin");
  const id = uuidOrNull(str(f, "id"));
  let q = supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("company_id", company.id).is("read_at", null);
  if (id) q = q.eq("id", id);
  await q;
  revalidatePath(base, "layout");
}

export async function resolveProblem(f: FormData) {
  const { supabase, company, base } = await ctx(f, "dispatch");
  const id = z.string().uuid().parse(str(f, "id"));
  await supabase.from("driver_problems").update({ resolved_at: new Date().toISOString() }).eq("id", id).eq("company_id", company.id);
  revalidatePath(base, "layout");
}

// ---------------------------------------------------------------------------
// Équipe : admin, dispatcher, comptable (une personne peut avoir plusieurs rôles, et aussi conduire)
// ---------------------------------------------------------------------------
const rolesOf = (f: FormData) => z.array(z.enum(MEMBER_ROLES)).min(1).safeParse(f.getAll("roles").map(String));

export async function createMember(f: FormData) {
  const { company, base } = await ctx(f, "owner");
  const back = `${base}/equipe?new=1`;
  if (company.is_demo) redirect(`${back}&err=demo`);
  const full_name = (str(f, "full_name") ?? "").slice(0, 120);
  const phone = normalizePhone(str(f, "phone") ?? "");
  const roles = rolesOf(f);
  const password = String(f.get("password") || "");
  if (!full_name || !phone) redirect(`${back}&err=phone`);
  if (!roles.success) redirect(`${back}&err=roles`);
  if (password.length < 8) redirect(`${back}&err=password`);
  const admin = createAdminClient();
  const email = phoneToLoginEmail(phone);
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name, phone: `+${phone}` } });
  if (error) redirect(`${back}&err=${error.code === "email_exists" ? "exists" : error.code === "weak_password" ? "password" : "failed"}`);
  const uid = data.user.id;
  const { error: mErr } = await admin.from("company_members").insert({ company_id: company.id, user_id: uid, full_name, phone: `+${phone}`, roles: roles.data });
  // « Il conduit aussi » : une fiche chauffeur liée au même compte.
  const { error: dErr } = mErr || f.get("drives") !== "on" ? { error: null } : await admin.from("drivers").insert({ company_id: company.id, full_name, phone: `+${phone}`, user_id: uid, email, active: true });
  if (mErr || dErr) {
    console.error("[équipe]", (mErr ?? dErr)?.message);
    await admin.auth.admin.deleteUser(uid);
    redirect(`${back}&err=failed`);
  }
  revalidatePath(`${base}/equipe`);
  redirect(`${base}/equipe`);
}

/** Vérifie que le compte est bien un membre de cette société (et pas un responsable ni un chauffeur seul). */
async function memberOf(companyId: string, memberId: string) {
  const admin = createAdminClient();
  const { data } = await admin.from("company_members").select("id, user_id").eq("id", memberId).eq("company_id", companyId).maybeSingle();
  if (!data) fail("forbidden");
  const [{ data: p }, { count }] = await Promise.all([
    admin.from("profiles").select("role").eq("id", data.user_id).maybeSingle(),
    admin.from("companies").select("id", { count: "exact", head: true }).eq("owner_id", data.user_id),
  ]);
  if (p?.role !== "company" || (count ?? 0) > 0) fail("forbidden");
  return { admin, member: data };
}

export async function updateMember(f: FormData) {
  const { company, base } = await ctx(f, "owner");
  const id = z.string().uuid().parse(str(f, "id"));
  const { admin, member } = await memberOf(company.id, id);
  const roles = rolesOf(f);
  if (!roles.success) redirect(`${base}/equipe?edit=${id}&err=roles`);
  await admin.from("company_members").update({ roles: roles.data, active: f.get("active") === "on" }).eq("id", member.id);
  const password = String(f.get("password") || "");
  if (password) {
    if (password.length < 8) redirect(`${base}/equipe?edit=${id}&err=password`);
    const { error } = await admin.auth.admin.updateUserById(member.user_id, { password });
    if (error) redirect(`${base}/equipe?edit=${id}&err=password`);
  }
  revalidatePath(`${base}/equipe`);
  redirect(`${base}/equipe`);
}

export async function deleteMember(f: FormData) {
  const { company, base } = await ctx(f, "owner");
  const { admin, member } = await memberOf(company.id, z.string().uuid().parse(str(f, "id")));
  // La fiche chauffeur éventuelle reste (historique des courses), sans compte.
  await admin.auth.admin.deleteUser(member.user_id);
  revalidatePath(`${base}/equipe`);
  redirect(`${base}/equipe`);
}

/** Le responsable conduit aussi : sa fiche chauffeur est liée à son propre compte. */
export async function linkMeAsDriver(f: FormData) {
  const { supabase, company, base, user, access } = await ctx(f, "owner");
  if (company.is_demo || !access.owner) redirect(`${base}/chauffeurs`);
  const id = z.string().uuid().parse(str(f, "id"));
  const { count } = await supabase.from("drivers").select("id", { count: "exact", head: true }).eq("user_id", user.id);
  if (!count) {
    const { error } = await createAdminClient().from("drivers").update({ user_id: user.id }).eq("id", id).eq("company_id", company.id).is("user_id", null);
    if (error) fail(error.message);
  }
  revalidatePath(base, "layout");
  redirect(`${base}/chauffeurs`);
}
