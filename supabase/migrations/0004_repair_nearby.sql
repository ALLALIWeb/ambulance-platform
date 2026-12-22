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
select * from public.nearby_companies(35.76, -5.83, 5);
