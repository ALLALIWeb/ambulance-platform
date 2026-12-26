-- À exécuter APRÈS 0008. Sans risque si exécuté plusieurs fois ; ne modifie aucune donnée existante.
-- Kilométrage des ambulances (GPS du téléphone + compteur), vidange et paiements à faire.
do $wrapper$ begin execute $m$

-- 1) Kilométrage et vidange, par ambulance.
alter table public.vehicles add column if not exists odometer_km numeric(10,1) check (odometer_km between 0 and 3000000);
alter table public.vehicles add column if not exists odometer_at timestamptz;     -- dernier relevé du compteur
alter table public.vehicles add column if not exists oil_every_km int not null default 10000 check (oil_every_km between 1000 and 100000);
alter table public.vehicles add column if not exists oil_last_km numeric(10,1) check (oil_last_km between 0 and 3000000);
-- Dernier point GPS compté (interne) : sert à additionner les kilomètres entre deux positions.
alter table public.vehicles add column if not exists gps_lat double precision;
alter table public.vehicles add column if not exists gps_lng double precision;
alter table public.vehicles add column if not exists gps_at timestamptz;

-- Chaque position envoyée par le téléphone du chauffeur ajoute la distance parcourue.
-- Moins de 50 m : bruit GPS, on attend. Plus de 160 km/h ou plus de 5 min sans position : saut, on repart sans compter.
create or replace function public.vehicle_live_km()
returns trigger language plpgsql security definer set search_path = public as $$
declare v public.vehicles; d double precision; h double precision;
begin
  select * into v from public.vehicles where id = new.vehicle_id for no key update;
  if not found then return null; end if;
  if v.gps_lat is null or v.gps_at is null or v.gps_at < now() - interval '5 minutes' then
    update public.vehicles set gps_lat = new.lat, gps_lng = new.lng, gps_at = now() where id = v.id;
    return null;
  end if;
  d := public.km_between(v.gps_lat, v.gps_lng, new.lat, new.lng);
  if d < 0.05 then
    update public.vehicles set gps_at = now() where id = v.id;
    return null;
  end if;
  h := greatest(extract(epoch from now() - v.gps_at) / 3600.0, 1.0 / 3600);
  if d / h > 160 then
    update public.vehicles set gps_lat = new.lat, gps_lng = new.lng, gps_at = now() where id = v.id;
    return null;
  end if;
  update public.vehicles set odometer_km = least(coalesce(odometer_km, 0) + d, 3000000),
    gps_lat = new.lat, gps_lng = new.lng, gps_at = now() where id = v.id;
  return null;
end $$;
revoke all on function public.vehicle_live_km() from public, anon, authenticated;
drop trigger if exists vehicle_live_km on public.vehicle_live;
create trigger vehicle_live_km after insert or update of lat, lng on public.vehicle_live
  for each row execute function public.vehicle_live_km();

-- Relevé du compteur par le chauffeur (ou l'admin en mode démo) : remplace l'estimation GPS.
create or replace function public.driver_set_odometer(p_vehicle uuid, p_km numeric, p_demo_driver uuid default null)
returns void language plpgsql security definer set search_path = public as $$
declare me public.drivers;
begin
  me := public.acting_driver(p_demo_driver);
  if me.id is null then raise exception 'forbidden'; end if;
  if p_km is null or p_km < 0 or p_km > 3000000 then raise exception 'invalid km'; end if;
  update public.vehicles set odometer_km = round(p_km, 1), odometer_at = now(), gps_at = null
    where id = p_vehicle and company_id = me.company_id;
  if not found then raise exception 'forbidden'; end if;
end $$;
revoke all on function public.driver_set_odometer(uuid, numeric, uuid) from public, anon;
grant execute on function public.driver_set_odometer(uuid, numeric, uuid) to authenticated;

-- 2) Paiements à faire (fournisseur, loyer, salaire, CNSS, crédit…), avec date limite.
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  label text not null check (char_length(label) between 1 and 120),
  payee text check (char_length(payee) <= 120),
  amount numeric(12,2) check (amount >= 0),
  due_on date not null,
  repeat text not null default 'none' check (repeat in ('none', 'monthly', 'yearly')),
  paid_on date,
  notes text check (char_length(notes) <= 500),
  created_at timestamptz not null default now()
);
create index if not exists payments_company_idx on public.payments(company_id, due_on);
alter table public.payments enable row level security;
drop policy if exists "payments owner all" on public.payments;
create policy "payments owner all" on public.payments for all
  using (public.owns_company(company_id) or public.is_admin())
  with check (public.owns_company(company_id) or public.is_admin());
revoke all on public.payments from anon;
grant select, insert, update, delete on public.payments to authenticated;
grant all on public.payments to service_role;

notify pgrst, 'reload schema';
$m$; end $wrapper$;
