import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const DAY = 86_400_000;
const iso = (days: number, hour = 10) => { const x = new Date(Date.now() + days * DAY); x.setUTCHours(hour, 0, 0, 0); return x.toISOString(); };
const date = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
/** Numéros factices, clairement reconnaissables. */
export const demoPhone = (n: number) => `06 00 00 ${String(Math.floor(n / 100) % 100).padStart(2, "0")} ${String(n % 100).padStart(2, "0")}`;

/** Remplit une société de démo avec une activité entièrement fictive. */
export async function seedDemoActivity(companyId: string, city: string, seed: number, fleet?: number) {
  const db = createAdminClient();
  const add = async <T extends object>(table: string, rows: T[]) => {
    const { data, error } = await db.from(table).insert(rows).select("id");
    if (error) throw new Error(`${table} : ${error.message}`);
    return (data as { id: string }[]).map((x) => x.id);
  };
  const c = { company_id: companyId };
  const n = fleet ?? 3 + (seed % 4);
  const models = [["Renault", "Trafic"], ["Mercedes", "Sprinter"], ["Ford", "Transit"], ["Volkswagen", "Crafter"], ["Peugeot", "Boxer"], ["Fiat", "Ducato"]];
  // Kilomètres restants avant vidange : une dépassée, une bientôt, les autres à jour.
  const oilLeft = [600, -350, 4200, 7800, 2600, 9100, 5400];
  const vehicles = await add("vehicles", Array.from({ length: n }, (_, i) => {
    const odometer = 85_000 + ((i * 37_919 + seed * 7_001) % 160_000);
    return {
      ...c, plate: `DÉMO-${seed}${i + 1}`, brand: models[i % 6][0], model: models[i % 6][1], year: 2017 + (i % 8),
      category: ["transport", "medicalisee", "reanimation"][i % 3], status: ["busy", "available", "available", "maintenance", "available", "available"][i % 6],
      odometer_km: odometer, odometer_at: iso(-(i % 6) - 1), oil_every_km: 10_000, oil_last_km: odometer - 10_000 + oilLeft[i % oilLeft.length],
    };
  }));
  // Noms par ordre alphabétique : l'espace chauffeur de démo ouvre le premier (celui de la course en cours).
  const first = ["Adil", "Hamza", "Karim", "Mehdi", "Mustapha", "Rachid", "Said", "Yassine", "Youssef", "Zakaria"];
  const nd = Math.max(3, Math.min(n, first.length));
  const drivers = await add("drivers", first.slice(0, nd).map((name, i) => ({
    ...c, full_name: `${name} ${"BEKMRT"[i % 6]}. (démo)`, phone: demoPhone(seed * 100 + 10 + i), cin: `DEMO${seed}${i + 1}`, active: true,
  })));
  const clients = await add("clients", ["Clinique Démo", "Centre de dialyse Démo", "Assurance Démo", "Famille Exemple"].map((name, i) => ({
    ...c, name, phone: demoPhone(seed * 100 + 20 + i), address: city,
  })));
  // Assurance, visite technique et vignette (taxe annuelle) pour chaque ambulance ; quelques-unes à renouveler.
  const soon: Record<string, number> = { "0assurance": 6, "1visite_technique": -3, "2vignette": 5, "3assurance": 12, "4visite_technique": 20 };
  await add("documents", [
    ...vehicles.flatMap((vehicle_id, i) => (["assurance", "visite_technique", "vignette"] as const).map((kind, k) => ({
      ...c, vehicle_id, driver_id: null, kind, reference: `DEMO-${i + 1}${k + 1}`,
      expires_on: date(soon[`${i}${kind}`] ?? (kind === "vignette" ? 370 : 60 + ((i * 47 + k * 83) % 280))),
    }))),
    { ...c, vehicle_id: vehicles[2 % n], driver_id: null, kind: "autorisation_transport", reference: "DEMO-AT", expires_on: date(240) },
    { ...c, vehicle_id: null, driver_id: drivers[0], kind: "permis", reference: "DEMO-P1", expires_on: date(400) },
    { ...c, vehicle_id: null, driver_id: drivers[1], kind: "carte_professionnelle", reference: "DEMO-P2", expires_on: date(12) },
  ]);
  // Paiements à faire : fournisseurs, loyer, CNSS, salaires, crédit.
  await add("payments", [
    { label: "Oxygène médical", payee: "Fournisseur oxygène (démo)", amount: 1800, due_on: date(3), repeat: "monthly" },
    { label: "Loyer du garage", payee: "Propriétaire (démo)", amount: 4500, due_on: date(5), repeat: "monthly" },
    { label: "CNSS", payee: "CNSS", amount: 6200, due_on: date(-2), repeat: "monthly" },
    { label: "Salaires des chauffeurs", payee: null, amount: nd * 3500, due_on: date(8), repeat: "monthly" },
    { label: "Crédit ambulance", payee: "Banque (démo)", amount: 5200, due_on: date(15), repeat: "monthly" },
    { label: "Réparation carrosserie", payee: "Garage (démo)", amount: 2300, due_on: date(20), repeat: "none" },
    { label: "Carburant", payee: "Station (démo)", amount: 3900, due_on: date(-10), repeat: "none", paid_on: date(-11) },
  ].map((x) => ({ ...c, ...x })));
  const legs = [["Domicile du patient", "Centre de dialyse Démo"], ["Clinique Démo", "Hôpital Démo"], ["Hôpital Démo", "Domicile du patient"], ["Aéroport", "Clinique Démo"]];
  const trip = (day: number, i: number, status: string) => ({
    ...c, vehicle_id: vehicles[i % n], driver_id: drivers[i % nd], client_id: clients[i % 4], trip_date: iso(day, 7 + (i % 11)),
    pickup: `${legs[i % 4][0]}, ${city}`, dropoff: `${legs[i % 4][1]}, ${city}`, distance_km: 5 + ((i * 7) % 40), amount: 250 + ((i * 50) % 600), status,
    contact_name: "Patient Démo", contact_phone: null, started_at: status === "planned" ? null : iso(day, 7 + (i % 11)), finished_at: status === "done" ? iso(day, 8 + (i % 11)) : null,
  });
  await add("trips", [
    ...Array.from({ length: Math.max(24 + seed * 3, n * 9) }, (_, i) => trip(-1 - (i % 28), i, "done")),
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
