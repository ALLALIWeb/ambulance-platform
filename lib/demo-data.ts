import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

const DAY = 86_400_000;
const iso = (days: number, hour = 10) => { const x = new Date(Date.now() + days * DAY); x.setUTCHours(hour, 0, 0, 0); return x.toISOString(); };
const date = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
/** Numéros factices, clairement reconnaissables. */
export const demoPhone = (n: number) => `06 00 00 ${String(Math.floor(n / 100) % 100).padStart(2, "0")} ${String(n % 100).padStart(2, "0")}`;

/** Remplit une société de démo avec une activité entièrement fictive. */
export async function seedDemoActivity(companyId: string, city: string, seed: number, fleet?: number, track?: (table: string, ids: string[]) => Promise<void>) {
  const db = createAdminClient();
  const add = async <T extends object>(table: string, rows: T[]) => {
    const { data, error } = await db.from(table).insert(rows).select("id");
    if (error) throw new Error(`${table} : ${error.message}`);
    const ids = (data as { id: string }[]).map((x) => x.id);
    // Application privée : chaque ligne de démo est notée, pour pouvoir tout enlever d'un clic.
    if (track) await track(table, ids);
    return ids;
  };
  const c = { company_id: companyId };
  const n = fleet ?? 3 + (seed % 4);
  // seed sert aussi aux plaques et aux numéros ; pour les volumes on n'en garde qu'un petit chiffre,
  // sinon les chiffres grossissent avec le nombre de sociétés de démo (des centaines de courses par mois).
  const k = seed % 10;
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
    default_vehicle_id: vehicles[i % n],
  })));
  // Types de client : hôpital / clinique (convention), assurance, particulier (cash), entreprise (location).
  const clientRows: [string, string][] = [["Clinique Démo", "hopital"], ["Centre de dialyse Démo", "hopital"], ["Assurance Démo", "assurance"], ["Famille Exemple", "particulier"], ["Société Démo (location)", "entreprise"]];
  const clients = await add("clients", clientRows.map(([name, kind], i) => ({ ...c, name, kind, phone: demoPhone(seed * 100 + 20 + i), address: city })));
  const contracts = await add("contracts", [
    // Mêmes colonnes sur chaque ligne : une colonne absente serait envoyée vide (null), pas avec sa valeur par défaut.
    { client_id: clients[0], kind: "convention", reference: "CONV-DEMO-1", starts_on: date(-200), ends_on: null, monthly_amount: null, vehicle_id: null },
    { client_id: clients[1], kind: "convention", reference: "CONV-DEMO-2", starts_on: date(-120), ends_on: null, monthly_amount: null, vehicle_id: null },
    { client_id: clients[2], kind: "assistance", reference: "ASSIST-DEMO", starts_on: date(-300), ends_on: null, monthly_amount: null, vehicle_id: null },
    { client_id: clients[4], kind: "location", reference: "LOC-DEMO", starts_on: date(-60), ends_on: date(305), monthly_amount: 12000, vehicle_id: vehicles[n - 1] },
  ].map((x) => ({ ...c, ...x, with_driver: true, active: true })));
  const { error: orderError } = await db.rpc("contract_order", { p_contract: contracts[3] });
  if (orderError) throw new Error(`bon de commande : ${orderError.message}`);
  // Documents obligatoires (carte grise, assurance, autorisation, visite technique) + vignette, tous valides au départ :
  // sans eux une ambulance ne peut pas partir en course. Quelques-uns passent ensuite « à renouveler ».
  await add("documents", [
    ...vehicles.flatMap((vehicle_id, i) => (["carte_grise", "assurance", "autorisation_transport", "visite_technique", "vignette"] as const).map((kind, k) => ({
      ...c, vehicle_id, driver_id: null, kind, reference: `DEMO-${i + 1}${k + 1}`,
      expires_on: kind === "carte_grise" ? null : date(kind === "vignette" ? 370 : 60 + ((i * 47 + k * 83) % 280)),
    }))),
    { ...c, vehicle_id: null, driver_id: drivers[0], kind: "permis", reference: "DEMO-P1", expires_on: date(400) },
    { ...c, vehicle_id: null, driver_id: drivers[1], kind: "carte_professionnelle", reference: "DEMO-P2", expires_on: date(12) },
  ]);
  // Paiements à faire et payés : fournisseurs, loyer, CNSS, salaires, crédit, carburant et entretien par ambulance.
  await add("payments", [
    { label: "Oxygène médical", payee: "Fournisseur oxygène (démo)", amount: 1800, due_on: date(3), repeat: "monthly", category: "fournisseur" },
    { label: "Loyer du garage", payee: "Propriétaire (démo)", amount: 4500, due_on: date(5), repeat: "monthly", category: "loyer" },
    { label: "CNSS", payee: "CNSS", amount: 6200, due_on: date(-2), repeat: "monthly", category: "cnss" },
    { label: "Salaires des chauffeurs", payee: null, amount: nd * 3500, due_on: date(8), repeat: "monthly", category: "salaire" },
    { label: "Crédit ambulance", payee: "Banque (démo)", amount: 5200, due_on: date(15), repeat: "monthly", category: "credit" },
    { label: "Réparation carrosserie", payee: "Garage (démo)", amount: 2300, due_on: date(20), repeat: "none", category: "entretien", vehicle_id: vehicles[3 % n] },
    ...vehicles.map((vehicle_id, i) => ({ label: "Carburant", payee: "Station (démo)", amount: 900 + ((i * 230) % 700), due_on: date(-1 - i), repeat: "none", paid_on: date(-1 - i), category: "carburant", vehicle_id })),
    { label: "Vidange et filtres", payee: "Garage (démo)", amount: 650, due_on: date(-4), repeat: "none", paid_on: date(-4), category: "entretien", vehicle_id: vehicles[1 % n] },
  ].map((x) => ({ ...c, paid_on: null, vehicle_id: null, ...x })));
  const legs = [["Domicile du patient", "Clinique Démo"], ["Domicile du patient", "Centre de dialyse Démo"], ["Lieu de l'accident", "Hôpital Démo"], ["Hôpital Démo", "Domicile du patient"]];
  // Client i % 4 : convention clinique, convention dialyse, assurance (avec prise en charge), particulier payé cash.
  const agreementOf = ["convention", "convention", "assistance", "direct"];
  const trip = (day: number, i: number, status: string) => {
    const k = i % 4;
    return {
      ...c, vehicle_id: vehicles[i % n], driver_id: drivers[i % nd], client_id: clients[k], trip_date: iso(day, 7 + (i % 11)),
      pickup: `${legs[k][0]}, ${city}`, dropoff: `${legs[k][1]}, ${city}`, distance_km: 5 + ((i * 7) % 40), amount: 250 + ((i * 50) % 600), status,
      contact_name: "Patient Démo", contact_phone: null, started_at: status === "planned" ? null : iso(day, 7 + (i % 11)), finished_at: status === "done" ? iso(day, 8 + (i % 11)) : null,
      agreement: agreementOf[k], contract_id: k < 3 ? contracts[k] : null, source: i % 3 === 0 ? "site" : "own",
      pec_number: k === 2 && i % 5 !== 0 ? `PEC-${seed}${String(i).padStart(3, "0")}` : null,
      cash_amount: k === 3 && status === "done" ? 250 + ((i * 50) % 600) : null, cash_received_at: k === 3 && status === "done" ? iso(day, 9 + (i % 11)) : null,
      created_by_driver: k === 3 && i % 2 === 1,
    };
  };
  const tripIds = await add("trips", [
    ...Array.from({ length: Math.max(24 + k * 3, n * 12) }, (_, i) => trip(-1 - (i % 28), i, "done")),
    trip(0, 0, "in_progress"), trip(1, 3, "planned"), trip(1, 1, "planned"), trip(2, 2, "planned"), trip(2, 6, "planned"),
  ]);
  // Quelques documents à renouveler bientôt, et une ambulance libre bloquée (visite technique expirée) pour montrer la règle.
  const planned = new Set([0, 3, 1, 2, 6].map((i) => i % n));
  const blocked = [...Array(n).keys()].reverse().find((i) => !planned.has(i) && i !== n - 1);
  const soonDocs: [number, string, number][] = [[0, "assurance", 6], [1 % n, "vignette", 5], [2 % n, "visite_technique", 12]];
  if (blocked !== undefined) soonDocs.push([blocked, "visite_technique", -3]);
  for (const [i, kind, days] of soonDocs) {
    const { error } = await db.from("documents").update({ expires_on: date(days) }).eq("vehicle_id", vehicles[i]).eq("kind", kind);
    if (error) throw new Error(`documents : ${error.message}`);
  }
  // Un problème signalé par un chauffeur et des notifications, comme le responsable les reçoit.
  await add("driver_problems", [{ ...c, driver_id: drivers[1 % nd], vehicle_id: vehicles[3 % n], kind: "panne", note: "Voyant moteur allumé, bruit au freinage (démo)" }]);
  await add("notifications", [
    { ...c, kind: "driver_trip", title: `Nouvelle course : ${first[1]} (démo) · DÉMO-${seed}2`, body: `Domicile du patient → Clinique Démo · 400 DH`, link: `/dashboard/courses?edit=${tripIds[1]}` },
    { ...c, kind: "problem", title: `Panne : ${first[1]} (démo) · DÉMO-${seed}${(3 % n) + 1}`, body: "Voyant moteur allumé, bruit au freinage (démo)", link: "/dashboard" },
  ]);
  // Application privée seulement : demandes des clients et leurs avis, pour l'écran « En direct ».
  if (track) {
    const comments = [
      ["Très professionnels, arrivés en 12 minutes.", 5], ["Chauffeur gentil et prudent.", 5], ["Un peu de retard mais bon service.", 4],
      ["شكرا بزاف، خدمة مزيانة", 5], ["Ambulance propre et bien équipée.", 4],
    ] as const;
    const reqIds = await add("ride_requests", comments.map((_, i) => ({
      ...c, vehicle_id: vehicles[i % n], driver_id: drivers[i % nd], customer_name: ["Fatima Z.", "Mohamed A.", "Nadia B.", "Omar T.", "Salma K."][i],
      customer_phone: `+21260000${String(50 + i).padStart(4, "0")}`, pickup_lat: 35.77 - i * 0.006, pickup_lng: -5.81 - i * 0.008, dropoff: legs[i % 4][1],
      status: "completed", created_at: iso(-i, 9 + i), expires_at: iso(-i, 9 + i), accepted_at: iso(-i, 9 + i), finished_at: iso(-i, 10 + i),
    })));
    const { error: revError } = await db.from("reviews").insert(reqIds.map((request_id, i) => ({ request_id, ...c, rating: comments[i][1], comment: comments[i][0], created_at: iso(-i, 11 + i) })));
    if (revError) throw new Error(`reviews : ${revError.message}`);
  }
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
  await add("contact_events", Array.from({ length: 90 + k * 25 }, (_, i) => ({
    ...c, kind: ["call", "view", "whatsapp", "view", "call"][i % 5], created_at: new Date(Date.now() - ((i * 37) % 29) * DAY * (0.5 + (i % 3) / 4)).toISOString(),
  })));
}
