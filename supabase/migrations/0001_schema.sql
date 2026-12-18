-- =====================================================================
-- Plateforme Ambulances Maroc — schéma initial
-- À exécuter dans Supabase > SQL Editor (ou `supabase db push`)
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Profils (1 par utilisateur auth)
-- ---------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'company' check (role in ('company', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone');
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ---------------------------------------------------------------------
-- Villes (pages SEO)
-- ---------------------------------------------------------------------
create table public.cities (
  slug text primary key,
  name_fr text not null,
  name_ar text not null,
  lat double precision not null,
  lng double precision not null
);

insert into public.cities (slug, name_fr, name_ar, lat, lng) values
  ('casablanca', 'Casablanca', 'الدار البيضاء', 33.5731, -7.5898),
  ('rabat', 'Rabat', 'الرباط', 34.0209, -6.8416),
  ('sale', 'Salé', 'سلا', 34.0331, -6.7985),
  ('tanger', 'Tanger', 'طنجة', 35.7595, -5.8340),
  ('marrakech', 'Marrakech', 'مراكش', 31.6295, -7.9811),
  ('fes', 'Fès', 'فاس', 34.0181, -5.0078),
  ('meknes', 'Meknès', 'مكناس', 33.8935, -5.5473),
  ('agadir', 'Agadir', 'أكادير', 30.4278, -9.5981),
  ('oujda', 'Oujda', 'وجدة', 34.6814, -1.9086),
  ('kenitra', 'Kénitra', 'القنيطرة', 34.2610, -6.5802),
  ('tetouan', 'Tétouan', 'تطوان', 35.5785, -5.3684),
  ('el-jadida', 'El Jadida', 'الجديدة', 33.2316, -8.5007),
  ('mohammedia', 'Mohammedia', 'المحمدية', 33.6866, -7.3830),
  ('beni-mellal', 'Béni Mellal', 'بني ملال', 32.3373, -6.3498),
  ('nador', 'Nador', 'الناظور', 35.1681, -2.9335),
  ('safi', 'Safi', 'آسفي', 32.2994, -9.2372),
  ('laayoune', 'Laâyoune', 'العيون', 27.1253, -13.1625);

-- ---------------------------------------------------------------------
-- Sociétés d'ambulance
-- ---------------------------------------------------------------------
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  city_slug text not null references public.cities(slug),
  address text,
  lat double precision not null,
  lng double precision not null,
  phone text not null,
  whatsapp text,
  email text,
  description_fr text,
  description_ar text,
  services text[] not null default '{}',
  is_24h boolean not null default true,
  -- Mentions légales (factures)
  ice text, rc text, if_number text, patente text, cnss text,
  license_number text,
  -- Gestion plateforme
  status text not null default 'pending' check (status in ('pending', 'approved', 'suspended')),
  subscription_until date,
  featured_until date,
  admin_notes text,
  -- Facturation
  invoice_footer text,
  default_tva_rate numeric(5,2) not null default 20,
  invoice_seq int not null default 0,
  quote_seq int not null default 0,
  created_at timestamptz not null default now()
);
create unique index companies_owner_idx on public.companies(owner_id); -- 1 société par compte
create index companies_city_idx on public.companies(city_slug);

create or replace function public.owns_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.companies where id = cid and owner_id = auth.uid());
$$;

-- Empêche une société de modifier ses champs "plateforme"
create or replace function public.protect_company_admin_fields()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() and auth.role() <> 'service_role' then
    new.status := old.status;
    new.subscription_until := old.subscription_until;
    new.featured_until := old.featured_until;
    new.admin_notes := old.admin_notes;
    new.owner_id := old.owner_id;
  end if;
  return new;
end $$;
create trigger companies_protect before update on public.companies
  for each row execute function public.protect_company_admin_fields();

create or replace function public.force_pending_on_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then
    new.status := 'pending';
    new.subscription_until := null;
    new.featured_until := null;
    new.owner_id := auth.uid();
  end if;
  return new;
end $$;
create trigger companies_insert_defaults before insert on public.companies
  for each row execute function public.force_pending_on_insert();

-- ---------------------------------------------------------------------
-- Flotte : véhicules et chauffeurs
-- ---------------------------------------------------------------------
create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  plate text not null,
  brand text,
  model text,
  year int,
  category text not null default 'transport'
    check (category in ('transport', 'medicalisee', 'reanimation')),
  status text not null default 'available'
    check (status in ('available', 'busy', 'maintenance')),
  notes text,
  created_at timestamptz not null default now()
);
create index vehicles_company_idx on public.vehicles(company_id);

create table public.drivers (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  full_name text not null,
  phone text,
  cin text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index drivers_company_idx on public.drivers(company_id);

-- ---------------------------------------------------------------------
-- Documents (véhicules + chauffeurs) avec date d'expiration
-- ---------------------------------------------------------------------
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete cascade,
  driver_id uuid references public.drivers(id) on delete cascade,
  kind text not null check (kind in (
    'assurance', 'visite_technique', 'vignette', 'carte_grise',
    'autorisation_transport', 'permis', 'carte_professionnelle', 'autre')),
  reference text,
  issued_on date,
  expires_on date,
  file_path text,
  notes text,
  last_alert_at timestamptz,
  created_at timestamptz not null default now(),
  check (vehicle_id is not null or driver_id is not null)
);
create index documents_company_idx on public.documents(company_id);
create index documents_expiry_idx on public.documents(expires_on);

-- ---------------------------------------------------------------------
-- Clients, trajets, factures / devis
-- ---------------------------------------------------------------------
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  name text not null,
  phone text,
  email text,
  ice text,
  address text,
  created_at timestamptz not null default now()
);
create index clients_company_idx on public.clients(company_id);

create table public.trips (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  driver_id uuid references public.drivers(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  trip_date timestamptz not null default now(),
  pickup text not null,
  dropoff text not null,
  distance_km numeric(8,1),
  amount numeric(12,2) not null default 0,
  status text not null default 'done' check (status in ('planned', 'done', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);
create index trips_company_date_idx on public.trips(company_id, trip_date desc);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  kind text not null default 'invoice' check (kind in ('invoice', 'quote')),
  number text not null,
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null,
  client_ice text,
  client_address text,
  issue_date date not null default current_date,
  due_date date,
  tva_rate numeric(5,2) not null default 20,
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'cancelled', 'accepted')),
  payment_method text,
  notes text,
  created_at timestamptz not null default now(),
  unique (company_id, number)
);
create index invoices_company_idx on public.invoices(company_id, issue_date desc);

create table public.invoice_items (
  id uuid primary key default gen_random_uuid(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  position int not null default 0,
  description text not null,
  quantity numeric(10,2) not null default 1,
  unit_price numeric(12,2) not null default 0,
  trip_id uuid references public.trips(id) on delete set null
);
create index invoice_items_invoice_idx on public.invoice_items(invoice_id);

-- Numérotation atomique : F-2026-0001 / D-2026-0001
create or replace function public.next_invoice_number(p_company uuid, p_kind text)
returns text language plpgsql security definer set search_path = public as $$
declare n int; prefix text;
begin
  if not (public.owns_company(p_company) or public.is_admin()) then
    raise exception 'forbidden';
  end if;
  if p_kind = 'quote' then
    update public.companies set quote_seq = quote_seq + 1 where id = p_company returning quote_seq into n;
    prefix := 'D';
  else
    update public.companies set invoice_seq = invoice_seq + 1 where id = p_company returning invoice_seq into n;
    prefix := 'F';
  end if;
  return prefix || '-' || to_char(current_date, 'YYYY') || '-' || lpad(n::text, 4, '0');
end $$;

-- ---------------------------------------------------------------------
-- Statistiques de contact (appels / WhatsApp depuis l'annuaire)
-- ---------------------------------------------------------------------
create table public.contact_events (
  id bigint generated always as identity primary key,
  company_id uuid not null references public.companies(id) on delete cascade,
  kind text not null check (kind in ('call', 'whatsapp', 'view')),
  created_at timestamptz not null default now()
);
create index contact_events_company_idx on public.contact_events(company_id, created_at desc);

-- ---------------------------------------------------------------------
-- Recherche par proximité (Haversine) — sociétés visibles uniquement
-- ---------------------------------------------------------------------
create or replace function public.nearby_companies(p_lat double precision, p_lng double precision, p_limit int default 20)
returns table (
  id uuid, name text, slug text, city_slug text, address text, phone text, whatsapp text,
  is_24h boolean, services text[], lat double precision, lng double precision,
  distance_km double precision, featured boolean, vehicle_count bigint
) language sql stable security definer set search_path = public as $$
  with base as (
    select c.*,
      6371 * 2 * asin(sqrt(
        power(sin(radians(c.lat - p_lat) / 2), 2) +
        cos(radians(p_lat)) * cos(radians(c.lat)) * power(sin(radians(c.lng - p_lng) / 2), 2)
      )) as dist,
      (c.featured_until is not null and c.featured_until >= current_date) as is_featured
    from public.companies c
    where c.status = 'approved'
      and c.subscription_until is not null and c.subscription_until >= current_date
  )
  select b.id, b.name, b.slug, b.city_slug, b.address, b.phone, b.whatsapp, b.is_24h, b.services,
         b.lat, b.lng, round(b.dist::numeric, 1)::double precision, b.is_featured,
         (select count(*) from public.vehicles v where v.company_id = b.id)
  from base b
  order by (b.is_featured and b.dist <= 25) desc, b.dist asc
  limit least(greatest(p_limit, 1), 50);
$$;
grant execute on function public.nearby_companies(double precision, double precision, int) to anon, authenticated;

-- Vue publique (évite d'exposer les champs internes)
create or replace view public.public_companies with (security_invoker = false) as
  select c.id, c.name, c.slug, c.city_slug, c.address, c.phone, c.whatsapp, c.email,
         c.description_fr, c.description_ar, c.services, c.is_24h, c.lat, c.lng,
         (c.featured_until is not null and c.featured_until >= current_date) as featured,
         (select count(*) from public.vehicles v where v.company_id = c.id) as vehicle_count
  from public.companies c
  where c.status = 'approved'
    and c.subscription_until is not null and c.subscription_until >= current_date;
grant select on public.public_companies to anon, authenticated;

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.cities enable row level security;
alter table public.companies enable row level security;
alter table public.vehicles enable row level security;
alter table public.drivers enable row level security;
alter table public.documents enable row level security;
alter table public.clients enable row level security;
alter table public.trips enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_items enable row level security;
alter table public.contact_events enable row level security;

create policy "profiles self read" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles self update" on public.profiles for update using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- Seul un admin peut changer un rôle
create or replace function public.protect_profile_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role <> old.role and not public.is_admin() and auth.role() <> 'service_role' then
    new.role := old.role;
  end if;
  return new;
end $$;
create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_profile_role();

create policy "cities public read" on public.cities for select using (true);
create policy "cities admin write" on public.cities for all using (public.is_admin()) with check (public.is_admin());

create policy "companies owner read" on public.companies for select using (owner_id = auth.uid() or public.is_admin());
create policy "companies owner insert" on public.companies for insert with check (auth.uid() is not null);
create policy "companies owner update" on public.companies for update using (owner_id = auth.uid() or public.is_admin());
create policy "companies admin delete" on public.companies for delete using (public.is_admin());

-- Tables métier : accès réservé au propriétaire de la société (et admin)
do $$
declare t text;
begin
  foreach t in array array['vehicles', 'drivers', 'documents', 'clients', 'trips', 'invoices'] loop
    execute format('create policy "%1$s owner all" on public.%1$s for all
      using (public.owns_company(company_id) or public.is_admin())
      with check (public.owns_company(company_id) or public.is_admin())', t);
  end loop;
end $$;

create policy "invoice_items owner all" on public.invoice_items for all
  using (exists (select 1 from public.invoices i where i.id = invoice_id and (public.owns_company(i.company_id) or public.is_admin())))
  with check (exists (select 1 from public.invoices i where i.id = invoice_id and (public.owns_company(i.company_id) or public.is_admin())));

create policy "contact_events public insert" on public.contact_events for insert
  with check (exists (select 1 from public.companies c where c.id = company_id and c.status = 'approved'));
create policy "contact_events owner read" on public.contact_events for select
  using (public.owns_company(company_id) or public.is_admin());

-- ---------------------------------------------------------------------
-- Stockage des fichiers (scans des documents) — bucket privé
-- Chemin : <company_id>/<fichier>
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('documents', 'documents', false)
  on conflict (id) do nothing;

create policy "documents files owner" on storage.objects for all
  using (bucket_id = 'documents' and (public.owns_company(((storage.foldername(name))[1])::uuid) or public.is_admin()))
  with check (bucket_id = 'documents' and (public.owns_company(((storage.foldername(name))[1])::uuid) or public.is_admin()));
