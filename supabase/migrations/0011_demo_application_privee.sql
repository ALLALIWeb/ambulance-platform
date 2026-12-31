-- Application privée d'une société (mode « tenant ») : lignes de démonstration ajoutées depuis Paramètres,
-- notées ici pour pouvoir toutes les enlever d'un clic. Ajout seulement ; sans effet sur ambulances.ma.
create table if not exists public.tenant_demo_rows (
  company_id uuid not null references public.companies(id) on delete cascade,
  table_name text not null,
  row_id text not null,
  created_at timestamptz not null default now(),
  primary key (table_name, row_id)
);
alter table public.tenant_demo_rows enable row level security;
revoke all on public.tenant_demo_rows from anon, authenticated;
grant all on public.tenant_demo_rows to service_role;
