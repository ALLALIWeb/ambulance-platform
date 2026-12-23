import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const DAY = 86_400_000;
const iso = (days: number, hour = 10) => { const x = new Date(Date.now() + days * DAY); x.setUTCHours(hour, 0, 0, 0); return x.toISOString(); };
const date = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
/** Numéros factices, clairement reconnaissables. */
export const demoPhone = (n: number) => `06 00 00 ${String(Math.floor(n / 100) % 100).padStart(2, "0")} ${String(n % 100).padStart(2, "0")}`;

/** Remplit une société de démo avec une activité entièrement fictive. */
export async function seedDemoActivity(companyId: string, city: string, seed: number) {
  const db = createAdminClient();
  const add = async <T extends object>(table: string, rows: T[]) => {
    const { data, error } = await db.from(table).insert(rows).select("id");
    if (error) throw new Error(`${table} : ${error.message}`);
    return (data as { id: string }[]).map((x) => x.id);
  };
  const c = { company_id: companyId };
  const n = 3 + (seed % 4);
  const models = [["Renault", "Trafic"], ["Mercedes", "Sprinter"], ["Ford", "Transit"], ["Volkswagen", "Crafter"], ["Peugeot", "Boxer"], ["Fiat", "Ducato"]];
  const vehicles = await add("vehicles", Array.from({ length: n }, (_, i) => ({
    ...c, plate: `DÉMO-${seed}${i + 1}`, brand: models[i][0], model: models[i][1], year: 2019 + i,
    category: ["transport", "medicalisee", "reanimation"][i % 3], status: ["busy", "available", "available", "maintenance", "available", "available"][i],
  })));
  const drivers = await add("drivers", ["Chauffeur Démo A", "Chauffeur Démo B", "Chauffeur Démo C"].map((full_name, i) => ({
    ...c, full_name, phone: demoPhone(seed * 100 + 10 + i), cin: `DEMO${seed}${i + 1}`, active: true,
  })));
  const clients = await add("clients", ["Clinique Démo", "Centre de dialyse Démo", "Assurance Démo", "Famille Exemple"].map((name, i) => ({
    ...c, name, phone: demoPhone(seed * 100 + 20 + i), address: city,
  })));
  await add("documents", [
    { ...c, vehicle_id: vehicles[0], driver_id: null, kind: "assurance", reference: "DEMO-1", expires_on: date(6) },
    { ...c, vehicle_id: vehicles[1], driver_id: null, kind: "visite_technique", reference: "DEMO-2", expires_on: date(-3) },
    { ...c, vehicle_id: vehicles[2], driver_id: null, kind: "autorisation_transport", reference: "DEMO-3", expires_on: date(240) },
    { ...c, vehicle_id: null, driver_id: drivers[0], kind: "permis", reference: "DEMO-4", expires_on: date(400) },
    { ...c, vehicle_id: null, driver_id: drivers[1], kind: "carte_professionnelle", reference: "DEMO-5", expires_on: date(12) },
  ]);
  const legs = [["Domicile du patient", "Centre de dialyse Démo"], ["Clinique Démo", "Hôpital Démo"], ["Hôpital Démo", "Domicile du patient"], ["Aéroport", "Clinique Démo"]];
  const trip = (day: number, i: number, status: string) => ({
    ...c, vehicle_id: vehicles[i % 3], driver_id: drivers[i % 3], client_id: clients[i % 4], trip_date: iso(day, 7 + (i % 11)),
    pickup: `${legs[i % 4][0]}, ${city}`, dropoff: `${legs[i % 4][1]}, ${city}`, distance_km: 5 + ((i * 7) % 40), amount: 250 + ((i * 50) % 600), status,
    contact_name: "Patient Démo", contact_phone: null, started_at: status === "planned" ? null : iso(day, 7 + (i % 11)), finished_at: status === "done" ? iso(day, 8 + (i % 11)) : null,
  });
  await add("trips", [
    ...Array.from({ length: 24 + seed * 3 }, (_, i) => trip(-1 - (i % 28), i, "done")),
    trip(0, 0, "in_progress"), trip(1, 3, "planned"), trip(1, 1, "planned"), trip(2, 2, "planned"), trip(2, 6, "planned"),
  ]);
  const year = new Date().getFullYear();
  const names = ["Clinique Démo", "Centre de dialyse Démo", "Assurance Démo", "Clinique Démo"];
  const invoices = await add("invoices", names.map((client_name, i) => ({
    ...c, kind: i === 3 ? "quote" : "invoice", number: i === 3 ? `D-${year}-0001` : `F-${year}-000${i + 1}`, client_id: clients[i % 3], client_name,
    issue_date: date(-20 + i * 5), due_date: date(10 + i * 5), tva_rate: 20, status: ["paid", "sent", "sent", "draft"][i],
  })));
  await add("invoice_items", invoices.flatMap((invoice_id, i) => [
    { invoice_id, position: 0, description: "Transport sanitaire (démo)", quantity: 4 + i, unit_price: 350 },
    { invoice_id, position: 1, description: "Attente sur place (démo)", quantity: 2, unit_price: 100 },
  ]));
  const { error: seqError } = await db.from("companies").update({ invoice_seq: 3, quote_seq: 1 }).eq("id", companyId);
  if (seqError) throw new Error(seqError.message);
  await add("contact_events", Array.from({ length: 90 + seed * 25 }, (_, i) => ({
    ...c, kind: ["call", "view", "whatsapp", "view", "call"][i % 5], created_at: new Date(Date.now() - ((i * 37) % 29) * DAY * (0.5 + (i % 3) / 4)).toISOString(),
  })));
}
