-- À exécuter APRÈS 0005. Sans risque si exécuté plusieurs fois ; ne modifie aucune donnée existante.
do $wrapper$ begin execute $m$

-- 1) Sociétés de démonstration : visibles uniquement par l'admin, jamais dans l'annuaire public.
alter table public.companies add column if not exists is_demo boolean not null default false;
alter table public.companies alter column owner_id drop not null;
alter table public.companies drop constraint if exists companies_owner_or_demo;
alter table public.companies add constraint companies_owner_or_demo check (owner_id is not null or is_demo);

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
    new.is_demo := false;
  end if;
  return new;
end $$;

-- is_demo est fixé à la création : une fiche de démo ne peut jamais devenir publique.
create or replace function public.lock_is_demo()
returns trigger language plpgsql set search_path = public as $$
begin
  new.is_demo := old.is_demo;
  return new;
end $$;
drop trigger if exists companies_lock_is_demo on public.companies;
create trigger companies_lock_is_demo before update on public.companies
  for each row execute function public.lock_is_demo();

create or replace view public.public_companies with (security_invoker = false) as
  select c.id, c.name, c.slug, c.city_slug, c.address, c.phone, c.whatsapp, c.email,
         c.description_fr, c.description_ar, c.services, c.is_24h, c.lat, c.lng,
         (c.featured_until is not null and c.featured_until >= current_date) as featured,
         (select count(*) from public.vehicles v where v.company_id = c.id) as vehicle_count
  from public.companies c
  where c.status = 'approved' and not c.is_demo
    and c.subscription_until is not null and c.subscription_until >= current_date;

-- Même forme, sociétés de démo seulement ; security_invoker : la RLS de companies la réserve à l'admin.
create or replace view public.demo_companies with (security_invoker = true) as
  select c.id, c.name, c.slug, c.city_slug, c.address, c.phone, c.whatsapp, c.email,
         c.description_fr, c.description_ar, c.services, c.is_24h, c.lat, c.lng,
         (c.featured_until is not null and c.featured_until >= current_date) as featured,
         (select count(*) from public.vehicles v where v.company_id = c.id) as vehicle_count,
         c.is_demo
  from public.companies c
  where c.is_demo;
revoke all on public.demo_companies from anon;
grant select on public.demo_companies to authenticated;

create or replace function public.nearby_companies(p_lat double precision, p_lng double precision, p_limit int default 20)
returns table (
  id uuid, name text, slug text, city_slug text, address text, phone text, whatsapp text,
  is_24h boolean, services text[], lat double precision, lng double precision,
  distance_km double precision, featured boolean, vehicle_count bigint
) language sql stable security definer set search_path = public as $$
  with base as (
    select p.*,
      6371 * 2 * asin(sqrt(
        power(sin(radians(p.lat - p_lat) / 2), 2) +
        cos(radians(p_lat)) * cos(radians(p.lat)) * power(sin(radians(p.lng - p_lng) / 2), 2)
      )) as dist
    from public.public_companies p
  )
  select b.id, b.name, b.slug, b.city_slug, b.address, b.phone, b.whatsapp, b.is_24h, b.services, b.lat, b.lng,
         round(b.dist::numeric, 1)::double precision, b.featured, b.vehicle_count
  from base b
  order by (b.featured and b.dist <= 25) desc, b.dist asc
  limit least(greatest(coalesce(p_limit, 20), 1), 50);
$$;

create or replace function public.is_listed_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.public_companies where id = cid);
$$;

-- 2) Photos de la carte nationale et du permis du chauffeur (bucket privé « documents »).
alter table public.drivers add column if not exists cin_recto_path text;
alter table public.drivers add column if not exists cin_verso_path text;
alter table public.drivers add column if not exists permis_recto_path text;
alter table public.drivers add column if not exists permis_verso_path text;

notify pgrst, 'reload schema';
$m$; end $wrapper$;
