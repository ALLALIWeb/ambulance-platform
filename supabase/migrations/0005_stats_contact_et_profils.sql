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
