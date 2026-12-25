-- À exécuter APRÈS 0006. Sans risque si exécuté plusieurs fois ; ne modifie aucune donnée existante.
-- Ambulances en direct, demandes de prise en charge et avis.
do $wrapper$ begin execute $m$

-- 1) Position en direct : une ligne par ambulance en service, écrasée à chaque envoi (aucun historique).
create table if not exists public.vehicle_live (
  vehicle_id uuid primary key references public.vehicles(id) on delete cascade,
  driver_id uuid not null unique references public.drivers(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  lat double precision not null check (lat between -90 and 90),
  lng double precision not null check (lng between -180 and 180),
  updated_at timestamptz not null default now()
);

-- 2) Demandes. « token » est le secret du lien de suivi remis au client.
create table if not exists public.ride_requests (
  id uuid primary key default gen_random_uuid(),
  token uuid not null unique default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  driver_id uuid references public.drivers(id) on delete set null,
  trip_id uuid references public.trips(id) on delete set null,
  customer_name text,
  customer_phone text not null,
  pickup_lat double precision not null,
  pickup_lng double precision not null,
  dropoff text,
  ip_hash text,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'onboard', 'completed', 'declined', 'expired', 'cancelled')),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '90 seconds',
  accepted_at timestamptz,
  finished_at timestamptz
);
-- La garantie « une ambulance = une seule demande à la fois », même si deux clients cliquent ensemble.
create unique index if not exists ride_one_per_vehicle on public.ride_requests(vehicle_id) where status in ('pending', 'accepted', 'onboard');
create unique index if not exists ride_one_per_phone on public.ride_requests(customer_phone) where status in ('pending', 'accepted', 'onboard');
create unique index if not exists ride_one_per_driver on public.ride_requests(driver_id) where status in ('pending', 'accepted', 'onboard');
create index if not exists ride_company_idx on public.ride_requests(company_id, created_at desc);
create index if not exists ride_ip_idx on public.ride_requests(ip_hash, created_at desc);

-- Course créée par une demande en direct (marque fixée par la base, non modifiable).
alter table public.trips add column if not exists is_live boolean not null default false;

-- 3) Avis : un seul par demande, uniquement après une prise en charge terminée.
create table if not exists public.reviews (
  request_id uuid primary key references public.ride_requests(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text check (char_length(comment) <= 500),
  created_at timestamptz not null default now()
);
create index if not exists reviews_company_idx on public.reviews(company_id, created_at desc);

-- Lecture : la société (et l'admin). Aucune écriture directe : tout passe par les fonctions ci-dessous.
alter table public.vehicle_live enable row level security;
alter table public.ride_requests enable row level security;
alter table public.reviews enable row level security;
revoke all on public.vehicle_live, public.ride_requests, public.reviews from anon, authenticated;
grant select on public.vehicle_live, public.reviews to authenticated;
-- Le jeton du client et l'empreinte IP ne sont pas lisibles, même par la société.
grant select (id, company_id, vehicle_id, driver_id, trip_id, customer_name, customer_phone, pickup_lat, pickup_lng,
  dropoff, status, created_at, expires_at, accepted_at, finished_at) on public.ride_requests to authenticated;
grant all on public.vehicle_live, public.ride_requests, public.reviews to service_role;
drop policy if exists "vehicle_live owner read" on public.vehicle_live;
create policy "vehicle_live owner read" on public.vehicle_live for select using (public.owns_company(company_id) or public.is_admin());
drop policy if exists "ride_requests owner read" on public.ride_requests;
create policy "ride_requests owner read" on public.ride_requests for select using (public.owns_company(company_id) or public.is_admin());
drop policy if exists "reviews owner read" on public.reviews;
create policy "reviews owner read" on public.reviews for select using (public.owns_company(company_id) or public.is_admin());

-- ---------------------------------------------------------------------
-- Fonctions internes (non accessibles depuis le site)
-- ---------------------------------------------------------------------
-- Chauffeur qui agit : le chauffeur connecté, ou un chauffeur de DÉMO si c'est l'admin qui présente.
create or replace function public.acting_driver(p_demo_driver uuid)
returns public.drivers language sql stable security definer set search_path = public as $$
  select d.* from public.drivers d join public.companies c on c.id = d.company_id
  where d.active and case
    when p_demo_driver is null then d.user_id = auth.uid()
    else d.id = p_demo_driver and c.is_demo and public.is_admin() end
  limit 1;
$$;
revoke all on function public.acting_driver(uuid) from public, anon, authenticated;

-- Ambulances réellement proposables : en service, position fraîche, libres.
create or replace function public.free_ambulances(p_demo boolean)
returns table (vehicle_id uuid, driver_id uuid, company_id uuid, lat double precision, lng double precision, category text)
language sql stable security definer set search_path = public as $$
  select l.vehicle_id, l.driver_id, l.company_id, l.lat, l.lng, v.category
  from public.vehicle_live l
  join public.vehicles v on v.id = l.vehicle_id and v.status = 'available'
  join public.drivers d on d.id = l.driver_id and d.active
  join public.companies c on c.id = l.company_id and c.is_demo = p_demo and c.status = 'approved'
    and (p_demo or (c.subscription_until is not null and c.subscription_until >= current_date))
  where l.updated_at > now() - interval '2 minutes'
    and not exists (
      select 1 from public.ride_requests r where r.vehicle_id = l.vehicle_id
        and (r.status in ('accepted', 'onboard') or (r.status = 'pending' and r.expires_at > now())));
$$;
revoke all on function public.free_ambulances(boolean) from public, anon, authenticated;

create or replace function public.km_between(a_lat double precision, a_lng double precision, b_lat double precision, b_lng double precision)
returns double precision language sql immutable as $$
  select 6371 * 2 * asin(least(1, sqrt(power(sin(radians(b_lat - a_lat) / 2), 2)
    + cos(radians(a_lat)) * cos(radians(b_lat)) * power(sin(radians(b_lng - a_lng) / 2), 2))));
$$;

-- ---------------------------------------------------------------------
-- Côté visiteur
-- ---------------------------------------------------------------------
-- Position publique arrondie (~100 m) ; la position exacte n'est donnée qu'au client dont la demande est acceptée.
create or replace function public.live_ambulances(p_lat double precision, p_lng double precision, p_demo boolean default false)
returns table (vehicle_id uuid, company_id uuid, company_name text, company_slug text, category text,
  lat double precision, lng double precision, distance_km double precision, rating numeric, review_count bigint)
language sql stable security definer set search_path = public as $$
  select f.vehicle_id, c.id, c.name, c.slug, f.category,
    f.lat, f.lng, round(public.km_between(p_lat, p_lng, f.lat, f.lng)::numeric, 1)::double precision, s.rating, s.n
  -- Tout (position, distance, filtre, tri) part de la position arrondie : la position exacte ne peut pas être déduite.
  from (select a.vehicle_id, a.company_id, a.category, round(a.lat::numeric, 3)::double precision as lat,
      round(a.lng::numeric, 3)::double precision as lng from public.free_ambulances(p_demo and public.is_admin()) a) f
  join public.companies c on c.id = f.company_id
  left join lateral (select round(avg(r.rating), 1) as rating, count(*) as n from public.reviews r where r.company_id = c.id) s on true
  where public.km_between(p_lat, p_lng, f.lat, f.lng) <= 100
  order by public.km_between(p_lat, p_lng, f.lat, f.lng)
  limit 30;
$$;

-- Appelée par le serveur du site uniquement (service_role), qui fournit l'empreinte IP.
create or replace function public.create_ride(p_vehicle uuid, p_name text, p_phone text, p_lat double precision,
  p_lng double precision, p_dropoff text, p_ip text, p_demo boolean)
returns table (token uuid, driver_user uuid)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare f record; new_token uuid;
begin
  -- Une seule création à la fois par IP puis par téléphone : la limite horaire ne peut pas être contournée en parallèle.
  perform pg_advisory_xact_lock(hashtextextended('ride-ip:' || coalesce(p_ip, ''), 0));
  perform pg_advisory_xact_lock(hashtextextended('ride-tel:' || p_phone, 0));
  update public.ride_requests set status = 'expired', finished_at = now()
    where id in (select r.id from public.ride_requests r where r.status = 'pending' and r.expires_at <= now() for update skip locked);
  if not p_demo and (select count(*) from public.ride_requests r
      where r.created_at > now() - interval '1 hour' and (r.ip_hash = p_ip or r.customer_phone = p_phone)) >= 5 then
    raise exception 'too_many';
  end if;
  select * into f from public.free_ambulances(p_demo) a where a.vehicle_id = p_vehicle;
  if not found then raise exception 'taken'; end if;
  if public.km_between(p_lat, p_lng, f.lat, f.lng) > 100 then raise exception 'too_far'; end if;
  begin
    insert into public.ride_requests as q (company_id, vehicle_id, driver_id, customer_name, customer_phone, pickup_lat, pickup_lng, dropoff, ip_hash)
    values (f.company_id, f.vehicle_id, f.driver_id, nullif(left(trim(p_name), 80), ''), p_phone, p_lat, p_lng, nullif(left(trim(p_dropoff), 200), ''), p_ip)
    returning q.token into new_token;
  exception when unique_violation then
    if exists (select 1 from public.ride_requests r where r.customer_phone = p_phone and r.status in ('pending', 'accepted', 'onboard')) then
      raise exception 'already_active';
    end if;
    raise exception 'taken';
  end;
  return query select new_token, (select d.user_id from public.drivers d where d.id = f.driver_id);
end $$;

-- Suivi par le client : le jeton (secret) suffit, rien d'autre n'est exposé.
create or replace function public.ride_status(p_token uuid)
returns table (status text, company_name text, company_phone text, is_demo boolean, driver_name text, plate text,
  pickup_lat double precision, pickup_lng double precision, lat double precision, lng double precision,
  position_at timestamptz, expires_at timestamptz, reviewed boolean)
language sql stable security definer set search_path = public as $$
  select case when r.status = 'pending' and r.expires_at <= now() then 'expired' else r.status end,
    c.name, c.phone, c.is_demo,
    case when r.status in ('accepted', 'onboard') then split_part(d.full_name, ' ', 1) end,
    case when r.status in ('accepted', 'onboard') then v.plate end,
    r.pickup_lat, r.pickup_lng,
    case when r.status in ('accepted', 'onboard') then l.lat end,
    case when r.status in ('accepted', 'onboard') then l.lng end,
    case when r.status in ('accepted', 'onboard') then l.updated_at end,
    r.expires_at, exists (select 1 from public.reviews w where w.request_id = r.id)
  from public.ride_requests r
  join public.companies c on c.id = r.company_id
  left join public.drivers d on d.id = r.driver_id
  left join public.vehicles v on v.id = r.vehicle_id
  left join public.vehicle_live l on l.vehicle_id = r.vehicle_id
  where r.token = p_token;
$$;

-- Ordre de verrouillage unique (course puis demande), le même que lorsque la société clôture la course.
create or replace function public.lock_ride(p_ride uuid)
returns public.ride_requests language plpgsql security definer set search_path = public as $$
declare r public.ride_requests;
begin
  perform 1 from public.trips t where t.id = (select q.trip_id from public.ride_requests q where q.id = p_ride) for no key update;
  select * into r from public.ride_requests where id = p_ride for update;
  return r;
end $$;
revoke all on function public.lock_ride(uuid) from public, anon, authenticated;

-- Fin d'une demande : libère l'ambulance et met la course à jour.
create or replace function public.close_ride(p_ride uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
declare r public.ride_requests;
begin
  update public.ride_requests set status = p_status, finished_at = now()
    where id = p_ride and status in ('pending', 'accepted', 'onboard') returning * into r;
  if r.id is null then return; end if;
  if r.trip_id is not null then
    update public.trips set status = case when p_status = 'completed' then 'done' else 'cancelled' end, finished_at = now()
      where id = r.trip_id and status in ('planned', 'in_progress');
    update public.vehicles set status = 'available' where id = r.vehicle_id and status = 'busy';
  end if;
end $$;
revoke all on function public.close_ride(uuid, text) from public, anon, authenticated;

create or replace function public.cancel_ride(p_token uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare r public.ride_requests;
begin
  r := public.lock_ride((select q.id from public.ride_requests q where q.token = p_token));
  if r.id is null or r.status not in ('pending', 'accepted') then return false; end if;
  perform public.close_ride(r.id, 'cancelled');
  return true;
end $$;

create or replace function public.submit_review(p_token uuid, p_rating int, p_comment text)
returns boolean language plpgsql security definer set search_path = public as $$
declare r public.ride_requests;
begin
  select * into r from public.ride_requests where token = p_token and status = 'completed' and finished_at > now() - interval '30 days';
  if r.id is null or p_rating is null or p_rating not between 1 and 5 then return false; end if;
  insert into public.reviews (request_id, company_id, rating, comment)
    values (r.id, r.company_id, p_rating, nullif(left(trim(p_comment), 500), '')) on conflict do nothing;
  return found;
end $$;

-- Note moyenne publique (les commentaires restent visibles par la société et l'admin seulement).
create or replace function public.company_rating(p_company uuid)
returns table (rating numeric, review_count bigint) language sql stable security definer set search_path = public as $$
  select round(avg(rating), 1), count(*) from public.reviews
  where company_id = p_company and public.is_listed_company(p_company);
$$;

-- ---------------------------------------------------------------------
-- Côté chauffeur
-- ---------------------------------------------------------------------
-- Envoi de position (toutes les quelques secondes) ; renvoie la demande en cours, s'il y en a une.
create or replace function public.driver_ping(p_vehicle uuid, p_lat double precision, p_lng double precision, p_demo_driver uuid default null)
returns table (id uuid, status text, customer_name text, customer_phone text, pickup_lat double precision,
  pickup_lng double precision, dropoff text, expires_at timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare me public.drivers; veh uuid;
begin
  me := public.acting_driver(p_demo_driver);
  if me.id is null then raise exception 'forbidden'; end if;
  -- Pendant une demande, l'ambulance ne peut pas être changée.
  select r.vehicle_id into veh from public.ride_requests r where r.driver_id = me.id
    and (r.status in ('accepted', 'onboard') or (r.status = 'pending' and r.expires_at > now())) limit 1;
  veh := coalesce(veh, p_vehicle);
  -- Le verrou met en file deux chauffeurs qui prennent la même ambulance en même temps.
  perform 1 from public.vehicles v where v.id = veh and v.company_id = me.company_id for no key update;
  if not found then raise exception 'forbidden'; end if;
  if exists (select 1 from public.ride_requests r where r.vehicle_id = veh and r.driver_id <> me.id and r.status in ('accepted', 'onboard')) then
    raise exception 'vehicle_in_use';
  end if;
  -- Sans GPS (p_lat null), le chauffeur voit et termine quand même sa demande, mais n'apparaît pas sur la carte.
  if p_lat is not null and p_lng is not null then
    if exists (select 1 from public.vehicle_live l where l.vehicle_id = veh and l.driver_id <> me.id and l.updated_at > now() - interval '2 minutes') then
      raise exception 'vehicle_in_use';
    end if;
    delete from public.vehicle_live l where (l.driver_id = me.id and l.vehicle_id <> veh) or (l.vehicle_id = veh and l.driver_id <> me.id);
    insert into public.vehicle_live as l (vehicle_id, driver_id, company_id, lat, lng) values (veh, me.id, me.company_id, p_lat, p_lng)
      on conflict (vehicle_id) do update set lat = excluded.lat, lng = excluded.lng, updated_at = now();
  end if;
  return query select r.id, r.status, r.customer_name, r.customer_phone, r.pickup_lat, r.pickup_lng, r.dropoff, r.expires_at
    from public.ride_requests r where r.driver_id = me.id
      and (r.status in ('accepted', 'onboard') or (r.status = 'pending' and r.expires_at > now()))
    order by r.status = 'pending', r.created_at limit 1;
end $$;

create or replace function public.driver_offline(p_demo_driver uuid default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare me public.drivers;
begin
  me := public.acting_driver(p_demo_driver);
  if me.id is null then raise exception 'forbidden'; end if;
  if exists (select 1 from public.ride_requests r where r.driver_id = me.id and r.status in ('accepted', 'onboard')) then return false; end if;
  update public.ride_requests set status = 'declined', finished_at = now() where driver_id = me.id and status = 'pending';
  delete from public.vehicle_live where driver_id = me.id;
  return true;
end $$;

-- p_action : accept, decline, onboard, complete, release (le chauffeur ne peut plus venir)
create or replace function public.driver_ride_action(p_ride uuid, p_action text, p_demo_driver uuid default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare me public.drivers; r public.ride_requests; tid uuid;
begin
  me := public.acting_driver(p_demo_driver);
  r := public.lock_ride(p_ride);
  if me.id is null or r.id is null or r.driver_id is distinct from me.id then raise exception 'forbidden'; end if;
  if p_action = 'accept' then
    if r.status <> 'pending' or r.expires_at <= now() then return false; end if;
    insert into public.trips (company_id, vehicle_id, driver_id, pickup, dropoff, status, contact_name, contact_phone, started_at, is_live)
      values (r.company_id, r.vehicle_id, r.driver_id, round(r.pickup_lat::numeric, 5) || ',' || round(r.pickup_lng::numeric, 5),
        coalesce(r.dropoff, '—'), 'in_progress', r.customer_name, r.customer_phone, now(), true)
      returning id into tid;
    update public.ride_requests set status = 'accepted', accepted_at = now(), trip_id = tid where id = r.id;
    update public.vehicles set status = 'busy' where id = r.vehicle_id;
  elsif p_action = 'decline' and r.status = 'pending' then perform public.close_ride(r.id, 'declined');
  elsif p_action = 'onboard' and r.status = 'accepted' then update public.ride_requests set status = 'onboard' where id = r.id;
  elsif p_action = 'complete' and r.status = 'onboard' then perform public.close_ride(r.id, 'completed');
  elsif p_action = 'release' and r.status = 'accepted' then perform public.close_ride(r.id, 'declined');
  else return false;
  end if;
  return true;
end $$;

-- La société peut clôturer depuis « Courses » : la demande liée suit, pour qu'une ambulance ne reste jamais bloquée.
create or replace function public.sync_ride_from_trip()
returns trigger language plpgsql security definer set search_path = public as $$
declare rid uuid;
begin
  if tg_op = 'DELETE' then
    select id into rid from public.ride_requests where trip_id = old.id and status in ('accepted', 'onboard');
    if rid is not null then
      update public.ride_requests set status = 'cancelled', finished_at = now() where id = rid;
      update public.vehicles set status = 'available' where id = old.vehicle_id and status = 'busy';
    end if;
    return old;
  end if;
  if new.status in ('done', 'cancelled') and old.status is distinct from new.status then
    select id into rid from public.ride_requests where trip_id = new.id and status in ('accepted', 'onboard');
    if rid is not null then perform public.close_ride(rid, case when new.status = 'done' then 'completed' else 'cancelled' end); end if;
  end if;
  return new;
end $$;
drop trigger if exists trips_sync_ride on public.trips;
create trigger trips_sync_ride after update of status on public.trips for each row execute function public.sync_ride_from_trip();
drop trigger if exists trips_sync_ride_delete on public.trips;
create trigger trips_sync_ride_delete before delete on public.trips for each row execute function public.sync_ride_from_trip();

-- Une demande en direct en cours garde son ambulance et son chauffeur : le client suit cette ambulance-là.
create or replace function public.protect_live_trip()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    if current_setting('request.jwt.claims', true)::json->>'role' in ('anon', 'authenticated') and not exists (
      select 1 from public.ride_requests r where r.driver_id = new.driver_id and r.vehicle_id = new.vehicle_id and r.status = 'pending' and r.expires_at > now()) then
      new.is_live := false;
    end if;
    return new;
  end if;
  new.is_live := old.is_live;
  if old.is_live and exists (select 1 from public.ride_requests r where r.trip_id = old.id and r.status in ('accepted', 'onboard')) then
    -- Seule exception : l'ambulance ou le chauffeur vient d'être supprimé (la base met alors null).
    if exists (select 1 from public.vehicles v where v.id = old.vehicle_id) then new.vehicle_id := old.vehicle_id; end if;
    if exists (select 1 from public.drivers d where d.id = old.driver_id) then new.driver_id := old.driver_id; end if;
  end if;
  return new;
end $$;
drop trigger if exists trips_protect_live on public.trips;
create trigger trips_protect_live before insert or update on public.trips for each row execute function public.protect_live_trip();
revoke all on function public.protect_live_trip() from public, anon, authenticated;

-- Droits d'exécution
revoke all on function public.create_ride(uuid, text, text, double precision, double precision, text, text, boolean) from public, anon, authenticated;
grant execute on function public.create_ride(uuid, text, text, double precision, double precision, text, text, boolean) to service_role;
revoke all on function public.driver_ping(uuid, double precision, double precision, uuid), public.driver_offline(uuid),
  public.driver_ride_action(uuid, text, uuid), public.sync_ride_from_trip() from public, anon;
grant execute on function public.driver_ping(uuid, double precision, double precision, uuid), public.driver_offline(uuid),
  public.driver_ride_action(uuid, text, uuid) to authenticated;
grant execute on function public.live_ambulances(double precision, double precision, boolean), public.ride_status(uuid),
  public.cancel_ride(uuid), public.submit_review(uuid, int, text), public.company_rating(uuid) to anon, authenticated;

notify pgrst, 'reload schema';
$m$; end $wrapper$;
