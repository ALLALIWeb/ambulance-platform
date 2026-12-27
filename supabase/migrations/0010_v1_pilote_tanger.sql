-- À exécuter APRÈS 0009. Sans risque si exécuté plusieurs fois.
-- Ajoute des tables, des colonnes et des fonctions ; ne modifie et ne supprime aucune donnée existante.
-- V1 du pilote de Tanger : équipe et rôles, quatre types de transport (location, direct, convention, assistance),
-- prise en charge, course créée par le chauffeur, bouton « j'ai un problème », documents obligatoires
-- avant de faire travailler une ambulance, bons de commande, relevés et factures du mois.
do $wrapper$ begin execute $m$

-- ---------------------------------------------------------------------
-- 1) Équipe : une personne peut avoir plusieurs rôles dans une société.
--    Le responsable (owner_id) a tous les droits. admin = mêmes droits que lui, sauf les paramètres.
--    dispatcher = courses, direct, clients. accountant = factures, paiements, clients, statistiques.
--    Le rôle chauffeur reste la fiche « drivers » liée au compte (drivers.user_id).
-- ---------------------------------------------------------------------
create table if not exists public.company_members (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  phone text check (char_length(phone) <= 30),
  roles text[] not null check (cardinality(roles) >= 1 and roles <@ array['admin', 'dispatcher', 'accountant']::text[]),
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists company_members_company_idx on public.company_members(company_id);

-- Responsable, ou membre actif qui a ce rôle (ou le rôle admin).
create or replace function public.has_company_role(cid uuid, r text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.companies c where c.id = cid and c.owner_id = auth.uid())
    or exists (select 1 from public.company_members m where m.company_id = cid and m.user_id = auth.uid()
      and m.active and ('admin' = any(m.roles) or r = any(m.roles)));
$$;

-- owns_company protège toutes les tables métier : il couvre maintenant aussi les membres « admin ».
create or replace function public.owns_company(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_company_role(cid, 'admin');
$$;
create or replace function public.can_dispatch(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_company_role(cid, 'dispatcher');
$$;
create or replace function public.can_account(cid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.has_company_role(cid, 'accountant');
$$;

alter table public.company_members enable row level security;
revoke all on public.company_members from anon, authenticated;
grant select on public.company_members to authenticated;
grant all on public.company_members to service_role;
drop policy if exists "company_members read" on public.company_members;
create policy "company_members read" on public.company_members for select
  using (user_id = auth.uid() or public.owns_company(company_id) or public.is_admin());

drop policy if exists "companies member read" on public.companies;
create policy "companies member read" on public.companies for select
  using (exists (select 1 from public.company_members m where m.company_id = companies.id and m.user_id = auth.uid() and m.active));

-- Un membre d'équipe ou un chauffeur ne peut pas créer sa propre société.
create or replace function public.force_pending_on_insert()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.profiles where id = auth.uid() and role = 'driver')
    or exists (select 1 from public.company_members where user_id = auth.uid()) then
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

-- ---------------------------------------------------------------------
-- 2) Clients et contrats : location, convention (hôpital / clinique), assistance (assurance).
--    Le transport direct (particulier, paiement cash) n'a pas de contrat.
-- ---------------------------------------------------------------------
alter table public.clients add column if not exists kind text not null default 'particulier'
  check (kind in ('particulier', 'entreprise', 'hopital', 'assurance'));

create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  kind text not null check (kind in ('location', 'convention', 'assistance')),
  reference text check (char_length(reference) <= 80),
  starts_on date not null,
  ends_on date,
  monthly_amount numeric(12,2) check (monthly_amount >= 0),
  with_driver boolean not null default true,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  order_id uuid,
  notes text check (char_length(notes) <= 1000),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  check (ends_on is null or ends_on >= starts_on),
  check (kind <> 'location' or monthly_amount is not null)
);
create index if not exists contracts_company_idx on public.contracts(company_id, active);

-- Une ligne par contrat et par mois : empêche de facturer deux fois le même mois.
create table if not exists public.contract_periods (
  contract_id uuid not null references public.contracts(id) on delete cascade,
  period date not null check (extract(day from period) = 1),
  invoice_id uuid references public.invoices(id) on delete set null,
  statement_id uuid references public.invoices(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (contract_id, period)
);

-- Bons de commande (BC-…) et relevés (R-…) à côté des factures et devis.
alter table public.invoices drop constraint if exists invoices_kind_check;
alter table public.invoices add constraint invoices_kind_check check (kind in ('invoice', 'quote', 'order', 'statement'));
alter table public.invoices add column if not exists contract_id uuid references public.contracts(id) on delete set null;
alter table public.invoices add column if not exists period date;
alter table public.companies add column if not exists order_seq int not null default 0;
alter table public.companies add column if not exists statement_seq int not null default 0;
do $c$ begin
  alter table public.contracts add constraint contracts_order_fk foreign key (order_id) references public.invoices(id) on delete set null;
exception when duplicate_object then null; end $c$;

-- Numéro suivant, sans contrôle d'accès (appelée seulement par les fonctions ci-dessous).
create or replace function public.next_number_internal(p_company uuid, p_kind text)
returns text language plpgsql security definer set search_path = public as $$
declare n int; prefix text;
begin
  if p_kind = 'quote' then
    update public.companies set quote_seq = quote_seq + 1 where id = p_company returning quote_seq into n; prefix := 'D';
  elsif p_kind = 'order' then
    update public.companies set order_seq = order_seq + 1 where id = p_company returning order_seq into n; prefix := 'BC';
  elsif p_kind = 'statement' then
    update public.companies set statement_seq = statement_seq + 1 where id = p_company returning statement_seq into n; prefix := 'R';
  else
    update public.companies set invoice_seq = invoice_seq + 1 where id = p_company returning invoice_seq into n; prefix := 'F';
  end if;
  if n is null then raise exception 'company not found'; end if;
  return prefix || '-' || to_char(current_date, 'YYYY') || '-' || lpad(n::text, 4, '0');
end $$;
revoke all on function public.next_number_internal(uuid, text) from public, anon, authenticated;

-- Même nom qu'avant (le site l'appelle) : ouvert aussi au comptable.
create or replace function public.next_invoice_number(p_company uuid, p_kind text)
returns text language plpgsql security definer set search_path = public as $$
begin
  if not (public.owns_company(p_company) or public.can_account(p_company) or public.is_admin()) then
    raise exception 'forbidden';
  end if;
  return public.next_number_internal(p_company, p_kind);
end $$;

-- ---------------------------------------------------------------------
-- 3) Courses : type de transport, contrat, origine (site / client à moi), prise en charge, cash.
-- ---------------------------------------------------------------------
alter table public.trips add column if not exists agreement text not null default 'direct'
  check (agreement in ('direct', 'location', 'convention', 'assistance'));
alter table public.trips add column if not exists contract_id uuid references public.contracts(id) on delete set null;
alter table public.trips add column if not exists source text check (source in ('site', 'own'));
alter table public.trips add column if not exists pec_number text check (char_length(pec_number) <= 60);
alter table public.trips add column if not exists pec_photo_path text;
alter table public.trips add column if not exists cash_amount numeric(12,2) check (cash_amount >= 0);
alter table public.trips add column if not exists cash_received_at timestamptz;
alter table public.trips add column if not exists created_by_driver boolean not null default false;
create index if not exists trips_contract_idx on public.trips(contract_id, trip_date);

-- ---------------------------------------------------------------------
-- 4) Ambulances : documents obligatoires avant de travailler.
--    Les ambulances déjà enregistrées gardent docs_required = false (elles continuent de travailler,
--    la page leur montre ce qui manque) ; toute nouvelle ambulance est bloquée tant qu'il manque un document.
-- ---------------------------------------------------------------------
alter table public.vehicles add column if not exists docs_required boolean not null default false;
alter table public.vehicles alter column docs_required set default true;
alter table public.drivers add column if not exists default_vehicle_id uuid references public.vehicles(id) on delete set null;

-- Documents obligatoires manquants ou expirés (tableau vide : l'ambulance peut travailler).
create or replace function public.vehicle_missing_docs(p_vehicle uuid)
returns text[] language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(k), '{}') from unnest(array['carte_grise', 'assurance', 'autorisation_transport', 'visite_technique']) k
  where not exists (select 1 from public.documents d where d.vehicle_id = p_vehicle and d.kind = k
    and (d.expires_on is null or d.expires_on >= current_date));
$$;
create or replace function public.vehicle_ready(p_vehicle uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select not v.docs_required from public.vehicles v where v.id = p_vehicle), true)
    or cardinality(public.vehicle_missing_docs(p_vehicle)) = 0;
$$;
grant execute on function public.vehicle_missing_docs(uuid), public.vehicle_ready(uuid) to authenticated;

-- Règles communes à toutes les courses (site, société, chauffeur).
create or replace function public.trips_v1_rules()
returns trigger language plpgsql security definer set search_path = public as $$
declare k public.contracts;
begin
  if new.is_live then new.source := 'site'; end if;
  if new.contract_id is not null and (tg_op = 'INSERT' or new.contract_id is distinct from old.contract_id) then
    select * into k from public.contracts where id = new.contract_id;
    if k.id is null or k.company_id <> new.company_id then raise exception 'contract_forbidden'; end if;
    new.agreement := k.kind;
    new.client_id := coalesce(new.client_id, k.client_id);
  end if;
  if new.agreement = 'direct' then new.contract_id := null; end if;
  -- Une ambulance sans ses documents (ou avec un document expiré) ne peut pas partir en course.
  if new.vehicle_id is not null and new.status in ('planned', 'in_progress')
    and (tg_op = 'INSERT' or new.vehicle_id is distinct from old.vehicle_id or new.status is distinct from old.status)
    and not public.vehicle_ready(new.vehicle_id) then
    raise exception 'vehicle_docs_missing';
  end if;
  return new;
end $$;
revoke all on function public.trips_v1_rules() from public, anon, authenticated;
drop trigger if exists trips_v1_rules on public.trips;
create trigger trips_v1_rules before insert or update on public.trips for each row execute function public.trips_v1_rules();

-- Pas de passage en ligne (carte en direct) sans les documents.
create or replace function public.vehicle_live_ready()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (tg_op = 'INSERT' or new.vehicle_id is distinct from old.vehicle_id) and not public.vehicle_ready(new.vehicle_id) then
    raise exception 'vehicle_docs_missing';
  end if;
  return new;
end $$;
revoke all on function public.vehicle_live_ready() from public, anon, authenticated;
drop trigger if exists vehicle_live_ready on public.vehicle_live;
create trigger vehicle_live_ready before insert or update on public.vehicle_live for each row execute function public.vehicle_live_ready();

-- ---------------------------------------------------------------------
-- 5) Notifications du responsable et problèmes signalés par le chauffeur.
-- ---------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  kind text not null check (kind in ('driver_trip', 'problem', 'info')),
  title text not null check (char_length(title) <= 200),
  body text check (char_length(body) <= 500),
  link text check (char_length(link) <= 200),
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_company_idx on public.notifications(company_id, created_at desc);

create table if not exists public.driver_problems (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  driver_id uuid references public.drivers(id) on delete set null,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  trip_id uuid references public.trips(id) on delete set null,
  kind text not null check (kind in ('panne', 'accident', 'manque', 'autre')),
  note text check (char_length(note) <= 500),
  photo_path text,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists driver_problems_company_idx on public.driver_problems(company_id, created_at desc);

-- Paiements : catégorie (carburant, entretien…) et ambulance concernée, pour les statistiques.
alter table public.payments add column if not exists category text
  check (category in ('carburant', 'entretien', 'fournisseur', 'loyer', 'salaire', 'cnss', 'credit', 'autre'));
alter table public.payments add column if not exists vehicle_id uuid references public.vehicles(id) on delete set null;

-- ---------------------------------------------------------------------
-- 6) Droits (RLS) des nouvelles tables et des rôles d'équipe.
-- ---------------------------------------------------------------------
alter table public.contracts enable row level security;
alter table public.contract_periods enable row level security;
alter table public.notifications enable row level security;
alter table public.driver_problems enable row level security;
revoke all on public.contracts, public.contract_periods, public.notifications, public.driver_problems from anon;
revoke all on public.notifications, public.driver_problems, public.contract_periods from authenticated;
grant select, insert, update, delete on public.contracts to authenticated;
grant select on public.contract_periods to authenticated;
grant select, update (read_at) on public.notifications to authenticated;
grant select, update (resolved_at) on public.driver_problems to authenticated;
grant all on public.contracts, public.contract_periods, public.notifications, public.driver_problems to service_role;

drop policy if exists "contracts staff all" on public.contracts;
create policy "contracts staff all" on public.contracts for all
  using (public.owns_company(company_id) or public.can_account(company_id) or public.is_admin())
  with check (public.owns_company(company_id) or public.can_account(company_id) or public.is_admin());
drop policy if exists "contracts dispatch read" on public.contracts;
create policy "contracts dispatch read" on public.contracts for select
  using (public.can_dispatch(company_id) or company_id = public.my_driver_company());
drop policy if exists "contract_periods staff read" on public.contract_periods;
create policy "contract_periods staff read" on public.contract_periods for select
  using (exists (select 1 from public.contracts k where k.id = contract_id
    and (public.owns_company(k.company_id) or public.can_account(k.company_id) or public.is_admin())));

drop policy if exists "notifications owner read" on public.notifications;
create policy "notifications owner read" on public.notifications for select using (public.owns_company(company_id) or public.is_admin());
drop policy if exists "notifications owner update" on public.notifications;
create policy "notifications owner update" on public.notifications for update
  using (public.owns_company(company_id) or public.is_admin()) with check (public.owns_company(company_id) or public.is_admin());

drop policy if exists "driver_problems staff read" on public.driver_problems;
create policy "driver_problems staff read" on public.driver_problems for select
  using (public.owns_company(company_id) or public.can_dispatch(company_id) or public.is_admin());
drop policy if exists "driver_problems staff update" on public.driver_problems;
create policy "driver_problems staff update" on public.driver_problems for update
  using (public.owns_company(company_id) or public.can_dispatch(company_id) or public.is_admin())
  with check (public.owns_company(company_id) or public.can_dispatch(company_id) or public.is_admin());

-- Dispatcher : courses, demandes en direct, ambulances et chauffeurs (lecture), clients.
drop policy if exists "trips dispatch all" on public.trips;
create policy "trips dispatch all" on public.trips for all using (public.can_dispatch(company_id)) with check (public.can_dispatch(company_id));
drop policy if exists "trips accountant read" on public.trips;
create policy "trips accountant read" on public.trips for select using (public.can_account(company_id));
drop policy if exists "vehicles staff read" on public.vehicles;
create policy "vehicles staff read" on public.vehicles for select using (public.can_dispatch(company_id) or public.can_account(company_id));
drop policy if exists "drivers dispatch read" on public.drivers;
create policy "drivers dispatch read" on public.drivers for select using (public.can_dispatch(company_id) or public.can_account(company_id));
drop policy if exists "clients staff all" on public.clients;
create policy "clients staff all" on public.clients for all
  using (public.can_dispatch(company_id) or public.can_account(company_id))
  with check (public.can_dispatch(company_id) or public.can_account(company_id));
drop policy if exists "clients driver read" on public.clients;
create policy "clients driver read" on public.clients for select using (company_id = public.my_driver_company());
drop policy if exists "vehicle_live dispatch read" on public.vehicle_live;
create policy "vehicle_live dispatch read" on public.vehicle_live for select using (public.can_dispatch(company_id));
drop policy if exists "ride_requests dispatch read" on public.ride_requests;
create policy "ride_requests dispatch read" on public.ride_requests for select using (public.can_dispatch(company_id));
drop policy if exists "contact_events accountant read" on public.contact_events;
create policy "contact_events accountant read" on public.contact_events for select using (public.can_account(company_id));
-- Comptable : factures, lignes, paiements.
drop policy if exists "invoices accountant all" on public.invoices;
create policy "invoices accountant all" on public.invoices for all using (public.can_account(company_id)) with check (public.can_account(company_id));
drop policy if exists "invoice_items accountant all" on public.invoice_items;
create policy "invoice_items accountant all" on public.invoice_items for all
  using (exists (select 1 from public.invoices i where i.id = invoice_id and public.can_account(i.company_id)))
  with check (exists (select 1 from public.invoices i where i.id = invoice_id and public.can_account(i.company_id)));
drop policy if exists "payments accountant all" on public.payments;
create policy "payments accountant all" on public.payments for all using (public.can_account(company_id)) with check (public.can_account(company_id));

-- ---------------------------------------------------------------------
-- 7) Côté chauffeur (le chauffeur connecté, ou un chauffeur de démo présenté par l'admin).
-- ---------------------------------------------------------------------
create or replace function public.notify_company(p_company uuid, p_kind text, p_title text, p_body text, p_link text)
returns void language sql security definer set search_path = public as $$
  insert into public.notifications (company_id, kind, title, body, link)
  values (p_company, p_kind, left(p_title, 200), left(p_body, 500), left(p_link, 200));
$$;
revoke all on function public.notify_company(uuid, text, text, text, text) from public, anon, authenticated;

-- Course créée sur place par le chauffeur, avec le prix convenu. Elle démarre tout de suite.
create or replace function public.driver_create_trip(p_vehicle uuid, p_pickup text, p_dropoff text, p_amount numeric,
  p_agreement text, p_contract uuid, p_source text, p_pec text, p_contact_name text, p_contact_phone text,
  p_demo_driver uuid default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare me public.drivers; tid uuid; plate text;
begin
  me := public.acting_driver(p_demo_driver);
  if me.id is null then raise exception 'forbidden'; end if;
  if p_agreement not in ('direct', 'location', 'convention', 'assistance') then raise exception 'invalid agreement'; end if;
  if p_source is not null and p_source not in ('site', 'own') then raise exception 'invalid source'; end if;
  if p_amount is null or p_amount < 0 or p_amount > 1000000 then raise exception 'invalid amount'; end if;
  if nullif(trim(p_pickup), '') is null then raise exception 'invalid pickup'; end if;
  select v.plate into plate from public.vehicles v where v.id = p_vehicle and v.company_id = me.company_id;
  if plate is null then raise exception 'forbidden'; end if;
  if p_contract is not null and not exists (select 1 from public.contracts k where k.id = p_contract and k.company_id = me.company_id and k.active) then
    raise exception 'contract_forbidden';
  end if;
  insert into public.trips (company_id, vehicle_id, driver_id, trip_date, pickup, dropoff, amount, status, started_at,
    agreement, contract_id, source, pec_number, contact_name, contact_phone, created_by_driver)
  values (me.company_id, p_vehicle, me.id, now(), left(trim(p_pickup), 200), coalesce(nullif(left(trim(p_dropoff), 200), ''), '—'),
    round(p_amount, 2), 'in_progress', now(), p_agreement, case when p_agreement = 'direct' then null else p_contract end,
    p_source, nullif(left(trim(p_pec), 60), ''), nullif(left(trim(p_contact_name), 80), ''), nullif(left(trim(p_contact_phone), 30), ''), true)
  returning id into tid;
  update public.vehicles set status = 'busy' where id = p_vehicle and status = 'available';
  perform public.notify_company(me.company_id, 'driver_trip', 'Nouvelle course : ' || me.full_name || ' · ' || plate,
    left(trim(p_pickup), 120) || ' → ' || coalesce(nullif(left(trim(p_dropoff), 120), ''), '—') || ' · ' || round(p_amount, 2) || ' DH', '/dashboard/courses?edit=' || tid);
  return tid;
end $$;

-- Démarrer une course planifiée, avec l'ambulance réellement prise (le chauffeur peut changer).
create or replace function public.driver_trip_start(p_trip uuid, p_vehicle uuid default null, p_demo_driver uuid default null)
returns void language plpgsql security definer set search_path = public as $$
declare me public.drivers; t public.trips; veh uuid;
begin
  me := public.acting_driver(p_demo_driver);
  select * into t from public.trips where id = p_trip for update;
  if me.id is null or t.id is null or t.driver_id is distinct from me.id then raise exception 'forbidden'; end if;
  if t.status <> 'planned' then return; end if;
  veh := coalesce(p_vehicle, t.vehicle_id);
  if veh is not null and not exists (select 1 from public.vehicles v where v.id = veh and v.company_id = me.company_id) then raise exception 'forbidden'; end if;
  update public.trips set status = 'in_progress', started_at = coalesce(started_at, now()), vehicle_id = veh where id = p_trip;
  if veh is not null then update public.vehicles set status = 'busy' where id = veh; end if;
end $$;

create or replace function public.driver_trip_finish(p_trip uuid, p_demo_driver uuid default null)
returns void language plpgsql security definer set search_path = public as $$
declare me public.drivers; t public.trips;
begin
  me := public.acting_driver(p_demo_driver);
  select * into t from public.trips where id = p_trip for update;
  if me.id is null or t.id is null or t.driver_id is distinct from me.id then raise exception 'forbidden'; end if;
  if t.status <> 'in_progress' then return; end if;
  update public.trips set status = 'done', finished_at = now() where id = p_trip;
  if t.vehicle_id is not null then update public.vehicles set status = 'available' where id = t.vehicle_id and status = 'busy'; end if;
end $$;

-- « J'ai reçu l'argent » : montant encaissé en cash (remplace le prix s'il n'était pas connu).
create or replace function public.driver_trip_cash(p_trip uuid, p_amount numeric, p_demo_driver uuid default null)
returns void language plpgsql security definer set search_path = public as $$
declare me public.drivers; t public.trips;
begin
  me := public.acting_driver(p_demo_driver);
  select * into t from public.trips where id = p_trip for update;
  if me.id is null or t.id is null or t.driver_id is distinct from me.id then raise exception 'forbidden'; end if;
  if p_amount is null or p_amount < 0 or p_amount > 1000000 then raise exception 'invalid amount'; end if;
  update public.trips set cash_amount = round(p_amount, 2), cash_received_at = now(),
    amount = case when amount = 0 then round(p_amount, 2) else amount end
  where id = p_trip;
end $$;

-- Prise en charge (assurance) : numéro et photo. La photo est déposée par le site dans <société>/pec/.
create or replace function public.driver_trip_pec(p_trip uuid, p_number text, p_photo text, p_demo_driver uuid default null)
returns void language plpgsql security definer set search_path = public as $$
declare me public.drivers; t public.trips;
begin
  me := public.acting_driver(p_demo_driver);
  select * into t from public.trips where id = p_trip for update;
  if me.id is null or t.id is null or t.driver_id is distinct from me.id then raise exception 'forbidden'; end if;
  if p_photo is not null and p_photo not like t.company_id::text || '/pec/%' then raise exception 'forbidden'; end if;
  update public.trips set pec_number = coalesce(nullif(left(trim(p_number), 60), ''), pec_number),
    pec_photo_path = coalesce(p_photo, pec_photo_path)
  where id = p_trip;
end $$;

-- « J'ai un problème » : panne, accident, chose qui manque. Le responsable est prévenu.
create or replace function public.driver_report_problem(p_kind text, p_note text, p_vehicle uuid, p_trip uuid, p_photo text,
  p_demo_driver uuid default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare me public.drivers; pid uuid; plate text;
  labels jsonb := '{"panne": "Panne", "accident": "Accident", "manque": "Il manque quelque chose", "autre": "Problème"}';
begin
  me := public.acting_driver(p_demo_driver);
  if me.id is null then raise exception 'forbidden'; end if;
  if p_kind not in ('panne', 'accident', 'manque', 'autre') then raise exception 'invalid kind'; end if;
  if p_vehicle is not null then
    select v.plate into plate from public.vehicles v where v.id = p_vehicle and v.company_id = me.company_id;
    if plate is null then raise exception 'forbidden'; end if;
  end if;
  if p_trip is not null and not exists (select 1 from public.trips t where t.id = p_trip and t.driver_id = me.id) then raise exception 'forbidden'; end if;
  if p_photo is not null and p_photo not like me.company_id::text || '/problemes/%' then raise exception 'forbidden'; end if;
  insert into public.driver_problems (company_id, driver_id, vehicle_id, trip_id, kind, note, photo_path)
  values (me.company_id, me.id, p_vehicle, p_trip, p_kind, nullif(left(trim(p_note), 500), ''), p_photo)
  returning id into pid;
  perform public.notify_company(me.company_id, 'problem', (labels->>p_kind) || ' : ' || me.full_name || coalesce(' · ' || plate, ''),
    coalesce(nullif(left(trim(p_note), 300), ''), ''), '/dashboard?probleme=' || pid);
  return pid;
end $$;

revoke all on function public.driver_create_trip(uuid, text, text, numeric, text, uuid, text, text, text, text, uuid),
  public.driver_trip_start(uuid, uuid, uuid), public.driver_trip_finish(uuid, uuid), public.driver_trip_cash(uuid, numeric, uuid),
  public.driver_trip_pec(uuid, text, text, uuid), public.driver_report_problem(text, text, uuid, uuid, text, uuid) from public, anon;
grant execute on function public.driver_create_trip(uuid, text, text, numeric, text, uuid, text, text, text, text, uuid),
  public.driver_trip_start(uuid, uuid, uuid), public.driver_trip_finish(uuid, uuid), public.driver_trip_cash(uuid, numeric, uuid),
  public.driver_trip_pec(uuid, text, text, uuid), public.driver_report_problem(text, text, uuid, uuid, text, uuid) to authenticated;

-- ---------------------------------------------------------------------
-- 8) Bons de commande, relevés et factures du mois, à partir des contrats.
-- ---------------------------------------------------------------------
create or replace function public.month_label(p date)
returns text language sql immutable as $$
  select (array['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'])[extract(month from p)::int]
    || ' ' || extract(year from p)::int;
$$;

create or replace function public.contract_access(p_company uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select public.owns_company(p_company) or public.can_account(p_company) or public.is_admin() or auth.role() = 'service_role';
$$;

-- Crée un document (en-tête au nom du client du contrat) et renvoie son id.
create or replace function public.contract_doc(k public.contracts, p_kind text, p_period date, p_notes text)
returns uuid language plpgsql security definer set search_path = public as $$
declare c public.companies; cl public.clients; nid uuid;
begin
  select * into c from public.companies where id = k.company_id;
  select * into cl from public.clients where id = k.client_id;
  insert into public.invoices (company_id, kind, number, client_id, client_name, client_ice, client_address,
    issue_date, due_date, tva_rate, status, notes, contract_id, period)
  values (k.company_id, p_kind, public.next_number_internal(k.company_id, p_kind), cl.id, coalesce(cl.name, '—'), cl.ice, cl.address,
    current_date, case when p_kind = 'invoice' then current_date + 30 end, c.default_tva_rate, 'draft', p_notes, k.id, p_period)
  returning id into nid;
  return nid;
end $$;
revoke all on function public.contract_doc(public.contracts, text, date, text) from public, anon, authenticated;

-- Bon de commande d'un contrat de location (une seule fois par contrat).
create or replace function public.contract_order(p_contract uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare k public.contracts; oid uuid; months int; plate text;
begin
  select * into k from public.contracts where id = p_contract for update;
  if k.id is null or not public.contract_access(k.company_id) then raise exception 'forbidden'; end if;
  if k.kind <> 'location' then raise exception 'not a rental'; end if;
  if k.order_id is not null and exists (select 1 from public.invoices i where i.id = k.order_id) then return k.order_id; end if;
  select v.plate into plate from public.vehicles v where v.id = k.vehicle_id;
  months := case when k.ends_on is null then 1
    else greatest(1, (extract(year from age(k.ends_on + 1, k.starts_on)) * 12 + extract(month from age(k.ends_on + 1, k.starts_on))
      + case when extract(day from age(k.ends_on + 1, k.starts_on)) > 0 then 1 else 0 end)::int) end;
  oid := public.contract_doc(k, 'order', null, 'Contrat de location du ' || to_char(k.starts_on, 'DD/MM/YYYY')
    || coalesce(' au ' || to_char(k.ends_on, 'DD/MM/YYYY'), ' (sans date de fin)') || coalesce(' · Réf. ' || k.reference, ''));
  insert into public.invoice_items (invoice_id, position, description, quantity, unit_price)
  values (oid, 0, 'Location d''ambulance ' || case when k.with_driver then 'avec chauffeur' else 'sans chauffeur' end
    || coalesce(' (' || plate || ')', '') || case when k.ends_on is null then ' — par mois' else ' — ' || months || ' mois' end,
    months, k.monthly_amount);
  update public.contracts set order_id = oid where id = k.id;
  return oid;
end $$;

-- Facture (et relevé pour une convention) d'un contrat pour un mois. Sans effet si le mois est déjà fait.
create or replace function public.contract_month(p_contract uuid, p_period date)
returns jsonb language plpgsql security definer set search_path = public as $$
declare k public.contracts; cp public.contract_periods; per date := date_trunc('month', p_period)::date;
  per_end date := (date_trunc('month', p_period) + interval '1 month')::date;
  inv uuid; st uuid; n int; plate text; ids uuid[];
begin
  select * into k from public.contracts where id = p_contract;
  if k.id is null or not public.contract_access(k.company_id) then raise exception 'forbidden'; end if;
  if not k.active or k.starts_on >= per_end or (k.ends_on is not null and k.ends_on < per) then return null; end if;
  insert into public.contract_periods (contract_id, period) values (k.id, per) on conflict do nothing;
  select * into cp from public.contract_periods where contract_id = k.id and period = per for update;
  if cp.invoice_id is not null then
    return jsonb_build_object('invoice', cp.invoice_id, 'statement', cp.statement_id, 'new', false);
  end if;

  if k.kind = 'location' then
    select v.plate into plate from public.vehicles v where v.id = k.vehicle_id;
    inv := public.contract_doc(k, 'invoice', per, 'Période : ' || public.month_label(per) || coalesce(' · Contrat ' || k.reference, ''));
    insert into public.invoice_items (invoice_id, position, description, quantity, unit_price)
    values (inv, 0, 'Location d''ambulance ' || case when k.with_driver then 'avec chauffeur' else 'sans chauffeur' end
      || coalesce(' (' || plate || ')', '') || ' — ' || public.month_label(per), 1, k.monthly_amount);
  else
    -- Courses effectuées du mois liées au contrat, pas encore facturées.
    select array_agg(t.id order by t.trip_date) into ids from public.trips t
      where t.company_id = k.company_id and t.status = 'done' and t.trip_date >= per and t.trip_date < per_end
        and (t.contract_id = k.id or (t.contract_id is null and t.agreement = k.kind and t.client_id = k.client_id))
        and not exists (select 1 from public.invoice_items it join public.invoices i on i.id = it.invoice_id
          where it.trip_id = t.id and i.kind = 'invoice' and i.status <> 'cancelled');
    n := coalesce(cardinality(ids), 0);
    if n = 0 then
      delete from public.contract_periods where contract_id = k.id and period = per;
      return jsonb_build_object('invoice', null, 'statement', null, 'new', false, 'trips', 0);
    end if;
    if k.kind = 'convention' then
      st := public.contract_doc(k, 'statement', per, 'Relevé des transports de ' || public.month_label(per) || ' · ' || n || ' transport(s)');
      insert into public.invoice_items (invoice_id, position, description, quantity, unit_price, trip_id)
        select st, (row_number() over (order by t.trip_date))::int - 1,
          to_char(t.trip_date, 'DD/MM') || ' · ' || left(t.pickup, 80) || ' → ' || left(t.dropoff, 80), 1, t.amount, t.id
        from public.trips t where t.id = any(ids);
    end if;
    inv := public.contract_doc(k, 'invoice', per, 'Période : ' || public.month_label(per) || ' · ' || n || ' transport(s)'
      || coalesce(' · Contrat ' || k.reference, ''));
    insert into public.invoice_items (invoice_id, position, description, quantity, unit_price, trip_id)
      select inv, (row_number() over (order by t.trip_date))::int - 1,
        to_char(t.trip_date, 'DD/MM') || ' · ' || left(t.pickup, 80) || ' → ' || left(t.dropoff, 80)
          || case when k.kind = 'assistance' then ' · PEC ' || coalesce(t.pec_number, 'manquante') else '' end, 1, t.amount, t.id
      from public.trips t where t.id = any(ids);
  end if;
  update public.contract_periods set invoice_id = inv, statement_id = st where contract_id = k.id and period = per;
  return jsonb_build_object('invoice', inv, 'statement', st, 'new', true);
end $$;

-- Tous les contrats actifs d'une société pour un mois ; renvoie le nombre de factures créées.
create or replace function public.company_month(p_company uuid, p_period date)
returns int language plpgsql security definer set search_path = public as $$
declare k record; r jsonb; n int := 0;
begin
  if not public.contract_access(p_company) then raise exception 'forbidden'; end if;
  for k in select id from public.contracts where company_id = p_company and active order by created_at loop
    r := public.contract_month(k.id, p_period);
    if coalesce((r->>'new')::boolean, false) then n := n + 1; end if;
  end loop;
  return n;
end $$;

revoke all on function public.contract_order(uuid), public.contract_month(uuid, date), public.company_month(uuid, date) from public, anon;
grant execute on function public.contract_order(uuid), public.contract_month(uuid, date), public.company_month(uuid, date) to authenticated, service_role;

notify pgrst, 'reload schema';
$m$; end $wrapper$;
