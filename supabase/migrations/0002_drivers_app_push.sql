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
