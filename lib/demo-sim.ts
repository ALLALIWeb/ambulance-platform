/**
 * Démonstration (application privée) : les chauffeurs dont le nom contient « (démo) » bougent sur la carte
 * « En direct » sans téléphone ni GPS. Rien n'est écrit en base : tout est calculé dans le navigateur.
 * Activée par NEXT_PUBLIC_TENANT_DEMO=1 ; pour l'enlever : supprimer ces chauffeurs, ou vider la variable.
 * Course en cours (lancée par le chauffeur) : l'ambulance va du départ à l'arrivée en DEMO_TRIP_MIN minutes,
 * lieux reconnus par mots-clés (sinon trajet par défaut). Sans course : petit tour dans Tanger, en boucle.
 */
export const DEMO_SIM = process.env.NEXT_PUBLIC_TENANT_MODE === "1" && process.env.NEXT_PUBLIC_TENANT_DEMO === "1";
export const DEMO_TRIP_MIN = 4;
const LOOP_MIN = 3;

export const isDemoDriver = (name: string | null | undefined) => /\(d[ée]mo\)/i.test(name ?? "");

type Place = { name: string; ar?: string; keys: string[]; lat: number; lng: number };
/** Repères de Tanger (positions approchées, pour la démonstration seulement). */
const PLACES: Place[] = [
  { name: "Hôpital Mohammed V", ar: "مستشفى محمد الخامس", keys: ["mohammed v", "mohamed v", "hopital", "hôpital", "مستشفى"], lat: 35.7712, lng: -5.8076 },
  { name: "CHU Mohammed VI", ar: "المستشفى الجامعي محمد السادس", keys: ["chu", "mohammed vi", "mohamed vi"], lat: 35.7393, lng: -5.8835 },
  { name: "Aéroport Ibn Battouta", ar: "مطار ابن بطوطة", keys: ["aeroport", "aéroport", "airport", "ibn battouta", "ibn batouta", "مطار"], lat: 35.7269, lng: -5.9169 },
  { name: "Gare Tanger Ville", ar: "محطة طنجة المدينة", keys: ["gare", "train", "محطة"], lat: 35.7731, lng: -5.7895 },
  { name: "Centre-ville", ar: "وسط المدينة", keys: ["centre", "pasteur", "ville", "clinique", "وسط"], lat: 35.779, lng: -5.8127 },
  { name: "Malabata", ar: "ملاباطا", keys: ["malabata", "ملاباطا"], lat: 35.7756, lng: -5.766 },
  { name: "Boukhalef", ar: "بوخالف", keys: ["boukhalef", "بوخالف"], lat: 35.735, lng: -5.895 },
  { name: "Mesnana", ar: "مسنانة", keys: ["mesnana", "مسنانة"], lat: 35.757, lng: -5.846 },
  { name: "Beni Makada", ar: "بني مكادة", keys: ["beni makada", "makada", "بني مكادة"], lat: 35.761, lng: -5.822 },
  { name: "Médina", ar: "المدينة القديمة", keys: ["medina", "médina", "kasbah", "المدينة"], lat: 35.788, lng: -5.813 },
  { name: "Route de Rabat", ar: "طريق الرباط", keys: ["rabat", "marjane", "مرجان"], lat: 35.747, lng: -5.823 },
];
const DEFAULT_TRIPS: [number, number][] = [[0, 2], [3, 1], [5, 7]];
const LOOPS: number[][] = [[4, 0, 8, 10, 4], [9, 3, 5, 3, 9], [7, 6, 1, 7]];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function findPlace(text: string | null | undefined) {
  const t = norm(text ?? "");
  if (!t) return -1;
  return PLACES.findIndex((p) => p.keys.some((k) => t.includes(norm(k))));
}

function along(points: Place[], f: number) {
  // Position sur une ligne brisée, f entre 0 et 1, proportionnelle à la distance.
  const seg = points.slice(1).map((p, i) => Math.hypot(p.lat - points[i].lat, p.lng - points[i].lng));
  const total = seg.reduce((a, b) => a + b, 0) || 1;
  let d = Math.min(Math.max(f, 0), 1) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(d / seg[i], 1) : 1;
      return { lat: points[i].lat + (points[i + 1].lat - points[i].lat) * k, lng: points[i].lng + (points[i + 1].lng - points[i].lng) * k };
    }
    d -= seg[i];
  }
  return { lat: points[0].lat, lng: points[0].lng };
}

export type DemoTrip = { pickup: string; dropoff: string; started_at: string | null };
/** Position de démonstration du chauffeur n° index, maintenant. */
export function demoPosition(index: number, trip: DemoTrip | null, now = Date.now(), lang: "fr" | "ar" = "fr") {
  const nm = (p: Place) => (lang === "ar" && p.ar ? p.ar : p.name);
  if (trip) {
    let a = findPlace(trip.pickup), b = findPlace(trip.dropoff);
    const [da, db] = DEFAULT_TRIPS[index % DEFAULT_TRIPS.length];
    if (a < 0) a = da;
    if (b < 0 || b === a) b = a === db ? da : db;
    // Petit détour par un point intermédiaire pour que le trajet ne soit pas une ligne droite.
    const A = PLACES[a], B = PLACES[b];
    const mid: Place = { ...A, lat: (A.lat + B.lat) / 2 + (B.lng - A.lng) * 0.15, lng: (A.lng + B.lng) / 2 - (B.lat - A.lat) * 0.15 };
    const start = trip.started_at ? new Date(trip.started_at).getTime() : now;
    // Démo : le trajet recommence en boucle (départ → arrivée, courte pause), pour qu'on le voie toujours bouger.
    const period = DEMO_TRIP_MIN * 60_000;
    const f = (((now - start) % (period * 1.15)) + period * 1.15) % (period * 1.15) / period;
    return { ...along([A, mid, B], f), route: lang === "ar" ? `${nm(A)} ← ${nm(B)}` : `${nm(A)} → ${nm(B)}`, arrived: f >= 1 };
  }
  const loop = LOOPS[index % LOOPS.length].map((i) => PLACES[i]);
  const period = LOOP_MIN * 60_000;
  const f = ((now + index * 47_000) % period) / period;
  return { ...along(loop, f), route: "", arrived: false };
}
