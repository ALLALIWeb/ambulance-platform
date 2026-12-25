const KEY = "ambulance-demande";

/** Dernière demande envoyée depuis ce téléphone (le jeton donne accès au suivi). */
export const savedRide = {
  get: () => { try { return localStorage.getItem(KEY); } catch { return null; } },
  set: (token: string) => { try { localStorage.setItem(KEY, token); } catch {} },
  clear: () => { try { localStorage.removeItem(KEY); } catch {} },
};

export type RideStatus = {
  status: "pending" | "accepted" | "onboard" | "completed" | "declined" | "expired" | "cancelled";
  company_name: string; company_phone: string; is_demo: boolean; driver_name: string | null; plate: string | null;
  pickup_lat: number; pickup_lng: number; lat: number | null; lng: number | null;
  position_at: string | null; expires_at: string; reviewed: boolean;
};
