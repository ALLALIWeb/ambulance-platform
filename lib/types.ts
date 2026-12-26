export type Company = {
  id: string; owner_id: string | null; is_demo: boolean; name: string; slug: string; city_slug: string;
  address: string | null; lat: number; lng: number; phone: string; whatsapp: string | null; email: string | null;
  description_fr: string | null; description_ar: string | null; services: string[]; is_24h: boolean;
  ice: string | null; rc: string | null; if_number: string | null; patente: string | null; cnss: string | null;
  license_number: string | null; status: "pending" | "approved" | "suspended";
  subscription_until: string | null; featured_until: string | null; admin_notes: string | null;
  invoice_footer: string | null; default_tva_rate: number; created_at: string;
};
export type PublicCompany = {
  id: string; name: string; slug: string; city_slug: string; address: string | null; phone: string;
  whatsapp: string | null; is_24h: boolean; services: string[]; lat: number; lng: number;
  distance_km?: number; is_demo?: boolean; unverified?: boolean; approx_position?: boolean; city_label?: string; maps_24h?: boolean; maps_rating?: number; maps_reviews?: number; featured: boolean; vehicle_count: number;
  email?: string | null; description_fr?: string | null; description_ar?: string | null;
};
export type City = { slug: string; name_fr: string; name_ar: string; lat: number; lng: number };
export type Vehicle = { id: string; company_id: string; plate: string; brand: string | null; model: string | null; year: number | null; category: string; status: string; notes: string | null;
  odometer_km?: number | null; odometer_at?: string | null; oil_every_km?: number; oil_last_km?: number | null };
export type Driver = { id: string; company_id: string; full_name: string; phone: string | null; cin: string | null; active: boolean; user_id: string | null; email: string | null; cin_recto_path: string | null; cin_verso_path: string | null; permis_recto_path: string | null; permis_verso_path: string | null };
export type DocumentRow = { id: string; company_id: string; vehicle_id: string | null; driver_id: string | null; kind: string; reference: string | null; issued_on: string | null; expires_on: string | null; file_path: string | null; notes: string | null };
export type Client = { id: string; company_id: string; name: string; phone: string | null; email: string | null; ice: string | null; address: string | null };
export type Trip = { id: string; company_id: string; vehicle_id: string | null; driver_id: string | null; client_id: string | null; trip_date: string; pickup: string; dropoff: string; distance_km: number | null; amount: number; status: string; notes: string | null; contact_name: string | null; contact_phone: string | null; started_at: string | null; finished_at: string | null; is_live?: boolean };
export type Invoice = { id: string; company_id: string; kind: "invoice" | "quote"; number: string; client_id: string | null; client_name: string; client_ice: string | null; client_address: string | null; issue_date: string; due_date: string | null; tva_rate: number; status: string; payment_method: string | null; notes: string | null };
export type InvoiceItem = { id: string; invoice_id: string; position: number; description: string; quantity: number; unit_price: number; trip_id: string | null };
export type Payment = { id: string; company_id: string; label: string; payee: string | null; amount: number | null; due_on: string; repeat: "none" | "monthly" | "yearly"; paid_on: string | null; notes: string | null };
