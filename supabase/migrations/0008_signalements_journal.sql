-- À exécuter APRÈS 0007. Sans risque si exécuté plusieurs fois ; ne modifie aucune donnée existante.
do $wrapper$ begin execute $m$

-- 1) Signalements envoyés depuis une fiche (« c'est ma société », numéro faux, retrait…)
create table if not exists public.listing_reports (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  kind text not null check (kind in ('claim', 'wrong_info', 'closed', 'remove')),
  name text check (char_length(name) <= 80),
  phone text check (char_length(phone) <= 20),
  message text check (char_length(message) <= 500),
  ip_hash text,
  handled_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists listing_reports_open_idx on public.listing_reports(created_at desc) where handled_at is null;
create index if not exists listing_reports_ip_idx on public.listing_reports(ip_hash, created_at desc);
alter table public.listing_reports enable row level security;
revoke all on public.listing_reports from anon, authenticated;
grant select, update (handled_at) on public.listing_reports to authenticated;
grant all on public.listing_reports to service_role;
drop policy if exists "listing_reports admin read" on public.listing_reports;
create policy "listing_reports admin read" on public.listing_reports for select using (public.is_admin());
drop policy if exists "listing_reports admin update" on public.listing_reports;
create policy "listing_reports admin update" on public.listing_reports for update using (public.is_admin()) with check (public.is_admin());

-- 2) Journal : qui a changé quoi, quand, ancienne et nouvelle valeur (sociétés et documents, hors démo)
create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid,
  company_id uuid not null,
  entity text not null,
  entity_id uuid not null,
  action text not null,
  changes jsonb not null default '{}'
);
create index if not exists audit_log_company_idx on public.audit_log(company_id, at desc);
alter table public.audit_log enable row level security;
revoke all on public.audit_log from anon, authenticated, service_role;
grant select on public.audit_log to authenticated, service_role;
drop policy if exists "audit_log admin read" on public.audit_log;
create policy "audit_log admin read" on public.audit_log for select using (public.is_admin());

create or replace function public.write_audit()
returns trigger language plpgsql security definer set search_path = public as $$
declare o jsonb := case when tg_op <> 'INSERT' then to_jsonb(old) else '{}' end;
  n jsonb := case when tg_op <> 'DELETE' then to_jsonb(new) else '{}' end;
  r jsonb := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  company uuid := case when tg_table_name = 'companies' then (r->>'id')::uuid else (r->>'company_id')::uuid end;
  diff jsonb := '{}';
begin
  if coalesce((r->>'is_demo')::boolean, (select c.is_demo from public.companies c where c.id = company), false) then return null; end if;
  if tg_op = 'UPDATE' then
    select coalesce(jsonb_object_agg(k, jsonb_build_array(o->k, n->k)), '{}') into diff
      from jsonb_object_keys(n) k where o->k is distinct from n->k and k not in ('updated_at', 'last_alert_at');
    if diff = '{}' then return null; end if;
  end if;
  insert into public.audit_log (actor, company_id, entity, entity_id, action, changes)
    values (auth.uid(), company, tg_table_name, (r->>'id')::uuid, lower(tg_op), diff);
  return null;
end $$;
revoke all on function public.write_audit() from public, anon, authenticated;
drop trigger if exists companies_audit on public.companies;
create trigger companies_audit after insert or update or delete on public.companies for each row execute function public.write_audit();
drop trigger if exists documents_audit on public.documents;
create trigger documents_audit after insert or update or delete on public.documents for each row execute function public.write_audit();

-- 3) Fichiers : le stockage n'accepte que des images et des PDF, 5 Mo maximum
update storage.buckets set file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'] where id = 'documents';

notify pgrst, 'reload schema';
$m$; end $wrapper$;
