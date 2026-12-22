-- INSTALLATION COMPLÈTE sur une base VIDE (0001 → 0005 en une seule fois).
-- Copier-coller dans un éditeur SQL (Supabase ou Vercel > Storage > Query, « Read-only » décoché).
-- Tout ou rien : en cas d'erreur, rien n'est créé. Ne pas relancer sur une base déjà installée.
do $wrapper$ begin execute $install$
-- ===== 0001_schema.sql =====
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

-- ===== 0002_drivers_app_push.sql =====
-- =====================================================================
-- v2 : espace chauffeur (application mobile) + notifications push
-- À exécuter APRÈS 0001_schema.sql
-- =====================================================================

-- 1) Rôle chauffeur ----------------------------------------------------
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('company', 'admin', 'driver'));

alter table public.drivers add column if not exists user_id uuid unique references auth.users(id) on delete set null;
alter table public.drivers add column if not exists email text;

-- Identifiant chauffeur de l'utilisateur connecté (null sinon)
create or replace function public.my_driver_id()
returns uuid language sql stable security definer set search_path = public as $$
  select id from public.drivers where user_id = auth.uid() and active limit 1;
$$;

create or replace function public.my_driver_company()
returns uuid language sql stable security definer set search_path = public as $$
  select company_id from public.drivers where user_id = auth.uid() and active limit 1;
$$;

-- Un chauffeur ne peut pas créer de société
create or replace function public.force_pending_on_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and role = 'driver') then
    raise exception 'drivers cannot create companies';
  end if;
  if not public.is_admin() then
    new.status := 'pending';
    new.subscription_until := null;
    new.featured_until := null;
    new.owner_id := auth.uid();
  end if;
  return new;
end $$;

-- 2) Courses : statut "en cours" + téléphone de contact -----------------
alter table public.trips drop constraint if exists trips_status_check;
alter table public.trips add constraint trips_status_check check (status in ('planned', 'in_progress', 'done', 'cancelled'));
alter table public.trips add column if not exists contact_name text;
alter table public.trips add column if not exists contact_phone text;
alter table public.trips add column if not exists started_at timestamptz;
alter table public.trips add column if not exists finished_at timestamptz;
create index if not exists trips_driver_idx on public.trips(driver_id, trip_date);

-- 3) Lecture pour le chauffeur -------------------------------------------
create policy "drivers self read" on public.drivers for select using (user_id = auth.uid());
create policy "companies driver read" on public.companies for select using (id = public.my_driver_company());
create policy "vehicles driver read" on public.vehicles for select using (company_id = public.my_driver_company());
create policy "trips driver read" on public.trips for select using (driver_id is not null and driver_id = public.my_driver_id());
create policy "documents driver read" on public.documents for select using (driver_id is not null and driver_id = public.my_driver_id());

-- 4) Actions du chauffeur (uniquement via ces fonctions) -----------------
create or replace function public.driver_set_trip_status(p_trip uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
declare t public.trips;
begin
  if p_status not in ('in_progress', 'done') then raise exception 'invalid status'; end if;
  select * into t from public.trips where id = p_trip;
  if t.id is null or t.driver_id is distinct from public.my_driver_id() then raise exception 'forbidden'; end if;
  update public.trips set
    status = p_status,
    started_at = case when p_status = 'in_progress' then coalesce(started_at, now()) else started_at end,
    finished_at = case when p_status = 'done' then now() else finished_at end
  where id = p_trip;
  if t.vehicle_id is not null then
    update public.vehicles set status = case when p_status = 'in_progress' then 'busy' else 'available' end
    where id = t.vehicle_id;
  end if;
end $$;

create or replace function public.driver_set_vehicle_status(p_vehicle uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('available', 'busy', 'maintenance') then raise exception 'invalid status'; end if;
  update public.vehicles set status = p_status
  where id = p_vehicle and company_id = public.my_driver_company();
  if not found then raise exception 'forbidden'; end if;
end $$;

grant execute on function public.driver_set_trip_status(uuid, text) to authenticated;
grant execute on function public.driver_set_vehicle_status(uuid, text) to authenticated;

-- 5) Jetons push (FCM) -----------------------------------------------------
create table public.device_tokens (
  token text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null check (platform in ('android', 'ios', 'web')),
  updated_at timestamptz not null default now()
);
create index device_tokens_user_idx on public.device_tokens(user_id);
alter table public.device_tokens enable row level security;
create policy "device_tokens self" on public.device_tokens for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ===== 0003_villes_maroc.sql =====
-- Ajoute toutes les villes du Maroc (les 17 villes existantes ne sont pas modifiées).
-- À exécuter une fois dans Supabase > SQL Editor. Sans risque si exécuté plusieurs fois.
insert into public.cities (slug, name_fr, name_ar, lat, lng) values
  ('agadir', 'Agadir', 'أكادير', 30.4278, -9.5981),
  ('agdz', 'Agdz', 'أكدز', 30.697, -6.45),
  ('ahfir', 'Ahfir', 'أحفير', 34.9537, -2.1003),
  ('ain-aouda', 'Aïn Aouda', 'عين عودة', 33.81, -6.79),
  ('ain-bni-mathar', 'Aïn Bni Mathar', 'عين بني مطهر', 34.0097, -2.0324),
  ('ain-harrouda', 'Aïn Harrouda', 'عين حرودة', 33.6372, -7.4497),
  ('ain-taoujdate', 'Aïn Taoujdate', 'عين تاوجطات', 33.9333, -5.2167),
  ('ait-melloul', 'Aït Melloul', 'أيت ملول', 30.3342, -9.4972),
  ('ait-ourir', 'Aït Ourir', 'أيت أورير', 31.5633, -7.6631),
  ('al-aaroui', 'Al Aaroui', 'العروي', 35.0109, -3.0094),
  ('al-hoceima', 'Al Hoceïma', 'الحسيمة', 35.2517, -3.9372),
  ('asilah', 'Asilah', 'أصيلة', 35.4652, -6.0342),
  ('assa', 'Assa', 'أسا', 28.6086, -9.4272),
  ('azemmour', 'Azemmour', 'أزمور', 33.2895, -8.3425),
  ('azilal', 'Azilal', 'أزيلال', 31.9667, -6.5667),
  ('azrou', 'Azrou', 'أزرو', 33.4344, -5.2213),
  ('ben-guerir', 'Ben Guerir', 'ابن جرير', 32.236, -7.9538),
  ('beni-ansar', 'Beni Ansar', 'بني أنصار', 35.26, -2.93),
  ('beni-mellal', 'Béni Mellal', 'بني ملال', 32.3373, -6.3498),
  ('benslimane', 'Benslimane', 'بنسليمان', 33.6122, -7.1211),
  ('berkane', 'Berkane', 'بركان', 34.92, -2.32),
  ('berrechid', 'Berrechid', 'برشيد', 33.2655, -7.5875),
  ('biougra', 'Biougra', 'بيوكرى', 30.2144, -9.3708),
  ('bir-jdid', 'Bir Jdid', 'البئر الجديد', 33.37, -8.0),
  ('bouarfa', 'Bouarfa', 'بوعرفة', 32.5338, -1.9621),
  ('boujad', 'Boujad', 'أبي الجعد', 32.76, -6.4),
  ('boujdour', 'Boujdour', 'بوجدور', 26.1258, -14.4847),
  ('boulemane', 'Boulemane', 'بولمان', 33.3625, -4.7303),
  ('boumalne-dades', 'Boumalne Dadès', 'بومالن دادس', 31.37, -5.99),
  ('bouskoura', 'Bouskoura', 'بوسكورة', 33.4489, -7.6486),
  ('bouznika', 'Bouznika', 'بوزنيقة', 33.7894, -7.1597),
  ('casablanca', 'Casablanca', 'الدار البيضاء', 33.5731, -7.5898),
  ('chefchaouen', 'Chefchaouen', 'شفشاون', 35.1688, -5.2636),
  ('chichaoua', 'Chichaoua', 'شيشاوة', 31.5433, -8.7647),
  ('dakhla', 'Dakhla', 'الداخلة', 23.6848, -15.958),
  ('dar-bouazza', 'Dar Bouazza', 'دار بوعزة', 33.52, -7.82),
  ('dcheira', 'Dcheira El Jihadia', 'الدشيرة الجهادية', 30.37, -9.53),
  ('demnate', 'Demnate', 'دمنات', 31.7317, -7.0361),
  ('driouch', 'Driouch', 'الدريوش', 34.9767, -3.3889),
  ('el-aioun-sidi-mellouk', 'El Aïoun Sidi Mellouk', 'العيون سيدي ملوك', 34.5832, -2.5061),
  ('el-hajeb', 'El Hajeb', 'الحاجب', 33.6879, -5.371),
  ('el-jadida', 'El Jadida', 'الجديدة', 33.2316, -8.5007),
  ('el-kelaa-des-sraghna', 'El Kelâa des Sraghna', 'قلعة السراغنة', 32.0481, -7.4083),
  ('erfoud', 'Erfoud', 'أرفود', 31.4353, -4.2326),
  ('errachidia', 'Errachidia', 'الرشيدية', 31.9314, -4.4266),
  ('essaouira', 'Essaouira', 'الصويرة', 31.5125, -9.77),
  ('fes', 'Fès', 'فاس', 34.0181, -5.0078),
  ('figuig', 'Figuig', 'فكيك', 32.1089, -1.2286),
  ('fnideq', 'Fnideq', 'الفنيدق', 35.8491, -5.3575),
  ('fquih-ben-salah', 'Fquih Ben Salah', 'الفقيه بن صالح', 32.5021, -6.6877),
  ('goulmima', 'Goulmima', 'كلميمة', 31.6944, -4.9592),
  ('guelmim', 'Guelmim', 'كلميم', 28.987, -10.0574),
  ('guercif', 'Guercif', 'جرسيف', 34.2257, -3.3536),
  ('had-soualem', 'Had Soualem', 'حد السوالم', 33.42, -7.85),
  ('ifrane', 'Ifrane', 'إفران', 33.5267, -5.1102),
  ('imzouren', 'Imzouren', 'إمزورن', 35.1464, -3.8506),
  ('inezgane', 'Inezgane', 'إنزكان', 30.3553, -9.5369),
  ('jerada', 'Jerada', 'جرادة', 34.31, -2.16),
  ('kasba-tadla', 'Kasba Tadla', 'قصبة تادلة', 32.5977, -6.2684),
  ('kelaat-mgouna', 'Kelâat M''Gouna', 'قلعة مكونة', 31.2457, -6.1326),
  ('kenitra', 'Kénitra', 'القنيطرة', 34.261, -6.5802),
  ('khemisset', 'Khémisset', 'الخميسات', 33.824, -6.0663),
  ('khenifra', 'Khénifra', 'خنيفرة', 32.9349, -5.6617),
  ('khouribga', 'Khouribga', 'خريبكة', 32.8811, -6.9063),
  ('ksar-el-kebir', 'Ksar El Kébir', 'القصر الكبير', 35.0004, -5.9038),
  ('laayoune', 'Laâyoune', 'العيون', 27.1253, -13.1625),
  ('larache', 'Larache', 'العرائش', 35.1932, -6.1557),
  ('mdiq', 'M''diq', 'المضيق', 35.6858, -5.3253),
  ('mrirt', 'M''rirt', 'مريرت', 33.1667, -5.5667),
  ('marrakech', 'Marrakech', 'مراكش', 31.6295, -7.9811),
  ('martil', 'Martil', 'مرتيل', 35.6166, -5.2752),
  ('mechra-bel-ksiri', 'Mechra Bel Ksiri', 'مشرع بلقصيري', 34.5737, -5.9558),
  ('mediouna', 'Médiouna', 'مديونة', 33.4533, -7.515),
  ('meknes', 'Meknès', 'مكناس', 33.8935, -5.5473),
  ('midar', 'Midar', 'ميضار', 34.9402, -3.5331),
  ('midelt', 'Midelt', 'ميدلت', 32.6852, -4.7451),
  ('missour', 'Missour', 'ميسور', 33.0472, -3.9928),
  ('mohammedia', 'Mohammedia', 'المحمدية', 33.6866, -7.383),
  ('moulay-bousselham', 'Moulay Bousselham', 'مولاي بوسلهام', 34.878, -6.293),
  ('moulay-yacoub', 'Moulay Yacoub', 'مولاي يعقوب', 34.087, -5.18),
  ('nador', 'Nador', 'الناظور', 35.1681, -2.9335),
  ('oualidia', 'Oualidia', 'الوليدية', 32.735, -9.03),
  ('ouarzazate', 'Ouarzazate', 'ورزازات', 30.9189, -6.8934),
  ('oued-laou', 'Oued Laou', 'واد لاو', 35.45, -5.09),
  ('oued-zem', 'Oued Zem', 'وادي زم', 32.8627, -6.5736),
  ('ouezzane', 'Ouezzane', 'وزان', 34.7958, -5.5785),
  ('oujda', 'Oujda', 'وجدة', 34.6814, -1.9086),
  ('ouled-teima', 'Ouled Teïma', 'أولاد تايمة', 30.3947, -9.209),
  ('oulmes', 'Oulmès', 'والماس', 33.4258, -6.0014),
  ('rabat', 'Rabat', 'الرباط', 34.0209, -6.8416),
  ('rissani', 'Rissani', 'الريصاني', 31.2832, -4.2656),
  ('rommani', 'Rommani', 'الرماني', 33.53, -6.6),
  ('safi', 'Safi', 'آسفي', 32.2994, -9.2372),
  ('saidia', 'Saïdia', 'السعيدية', 35.085, -2.239),
  ('sale', 'Salé', 'سلا', 34.0331, -6.7985),
  ('sebt-gzoula', 'Sebt Gzoula', 'سبت جزولة', 32.1167, -9.0833),
  ('sefrou', 'Sefrou', 'صفرو', 33.8319, -4.828),
  ('selouane', 'Selouane', 'سلوان', 35.07, -2.94),
  ('settat', 'Settat', 'سطات', 33.001, -7.6166),
  ('sidi-bennour', 'Sidi Bennour', 'سيدي بنور', 32.6524, -8.4277),
  ('sidi-ifni', 'Sidi Ifni', 'سيدي إفني', 29.3798, -10.173),
  ('sidi-kacem', 'Sidi Kacem', 'سيدي قاسم', 34.2215, -5.7077),
  ('sidi-slimane', 'Sidi Slimane', 'سيدي سليمان', 34.2648, -5.926),
  ('sidi-yahya-el-gharb', 'Sidi Yahya El Gharb', 'سيدي يحيى الغرب', 34.3049, -6.304),
  ('skhirat', 'Skhirat', 'الصخيرات', 33.8527, -7.0317),
  ('smara', 'Smara', 'السمارة', 26.7384, -11.6719),
  ('souk-el-arbaa', 'Souk El Arbaa', 'سوق الأربعاء الغرب', 34.6866, -6.0027),
  ('souk-sebt-oulad-nemma', 'Souk Sebt Oulad Nemma', 'سوق السبت أولاد النمة', 32.293, -6.698),
  ('tahla', 'Tahla', 'تاهلة', 34.0496, -4.4216),
  ('taliouine', 'Taliouine', 'تالوين', 30.53, -7.92),
  ('tamansourt', 'Tamansourt', 'تامنصورت', 31.7333, -8.1167),
  ('tamesna', 'Tamesna', 'تامسنا', 33.8167, -6.9167),
  ('tan-tan', 'Tan-Tan', 'طانطان', 28.438, -11.1032),
  ('tanger', 'Tanger', 'طنجة', 35.7595, -5.834),
  ('taounate', 'Taounate', 'تاونات', 34.5366, -4.6401),
  ('taourirt', 'Taourirt', 'تاوريرت', 34.4073, -2.8973),
  ('tarfaya', 'Tarfaya', 'طرفاية', 27.9394, -12.9261),
  ('targuist', 'Targuist', 'تارجيست', 34.9377, -4.3186),
  ('taroudant', 'Taroudant', 'تارودانت', 30.4703, -8.877),
  ('tata', 'Tata', 'طاطا', 29.7428, -7.9725),
  ('taza', 'Taza', 'تازة', 34.21, -4.01),
  ('temara', 'Témara', 'تمارة', 33.9287, -6.9066),
  ('tetouan', 'Tétouan', 'تطوان', 35.5785, -5.3684),
  ('tiflet', 'Tiflet', 'تيفلت', 33.8947, -6.3065),
  ('tinejdad', 'Tinejdad', 'تنجداد', 31.51, -5.03),
  ('tinghir', 'Tinghir', 'تنغير', 31.5147, -5.5328),
  ('tit-mellil', 'Tit Mellil', 'تيط مليل', 33.558, -7.486),
  ('tiznit', 'Tiznit', 'تيزنيت', 29.6974, -9.7316),
  ('youssoufia', 'Youssoufia', 'اليوسفية', 32.2463, -8.5294),
  ('zagora', 'Zagora', 'زاكورة', 30.3324, -5.8384),
  ('zaio', 'Zaïo', 'زايو', 34.9428, -2.7329),
  ('zemamra', 'Zemamra', 'الزمامرة', 32.63, -8.7)
on conflict (slug) do nothing;

-- ===== 0004_repair_nearby.sql =====
-- Répare la recherche « ambulances proches de vous ».
-- À exécuter dans Supabase > SQL Editor si /api/nearby répond « search failed ».
-- Sans risque : recrée seulement la fonction, ne touche à aucune donnée.

drop function if exists public.nearby_companies(double precision, double precision, int);

create function public.nearby_companies(p_lat double precision, p_lng double precision, p_limit int default 20)
returns table (
  id uuid, name text, slug text, city_slug text, address text, phone text, whatsapp text,
  is_24h boolean, services text[], lat double precision, lng double precision,
  distance_km double precision, featured boolean, vehicle_count bigint
) language sql stable security definer set search_path = public as $$
  with base as (
    select c.id as cid, c.name as cname, c.slug as cslug, c.city_slug as ccity, c.address as caddr,
      c.phone as cphone, c.whatsapp as cwa, c.is_24h as c24, c.services as csvc, c.lat as clat, c.lng as clng,
      6371 * 2 * asin(sqrt(
        power(sin(radians(c.lat - p_lat) / 2), 2) +
        cos(radians(p_lat)) * cos(radians(c.lat)) * power(sin(radians(c.lng - p_lng) / 2), 2)
      )) as dist,
      coalesce(c.featured_until >= current_date, false) as is_featured
    from public.companies c
    where c.status = 'approved'
      and c.subscription_until is not null and c.subscription_until >= current_date
  )
  select b.cid, b.cname, b.cslug, b.ccity, b.caddr, b.cphone, b.cwa, b.c24, b.csvc, b.clat, b.clng,
         round(b.dist::numeric, 1)::double precision, b.is_featured,
         (select count(*) from public.vehicles v where v.company_id = b.cid)
  from base b
  order by (b.is_featured and b.dist <= 25) desc, b.dist asc
  limit least(greatest(coalesce(p_limit, 20), 1), 50);
$$;

grant execute on function public.nearby_companies(double precision, double precision, int) to anon, authenticated;

-- Demande à l'API Supabase de relire la liste des fonctions
notify pgrst, 'reload schema';

-- Test : doit renvoyer des lignes (ou rien si aucune société validée), jamais une erreur


-- ===== 0005_stats_contact_et_profils.sql =====
-- À exécuter APRÈS 0001 → 0004. Sans risque si exécuté plusieurs fois.

-- 1) Statistiques appels / WhatsApp : la règle précédente lisait public.companies, table que
--    le visiteur n'a pas le droit de lire (RLS) ; aucun clic n'était donc enregistré.
create or replace function public.is_listed_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.companies
    where id = cid and status = 'approved'
      and subscription_until is not null and subscription_until >= current_date
  );
$$;
grant execute on function public.is_listed_company(uuid) to anon, authenticated;

drop policy if exists "contact_events public insert" on public.contact_events;
create policy "contact_events public insert" on public.contact_events for insert
  with check (public.is_listed_company(company_id));

-- 2) Comptes créés avant l'installation du schéma : créer leur profil manquant
insert into public.profiles (id, full_name, phone)
select u.id, u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'phone'
from auth.users u
on conflict (id) do nothing;

notify pgrst, 'reload schema';

$install$; end $wrapper$;
