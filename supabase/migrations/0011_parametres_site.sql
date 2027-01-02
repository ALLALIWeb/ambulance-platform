-- 0011 : paramètres du site modifiables depuis l'admin (contact du site, WhatsApp du chat d'aide).
-- Ajoute une seule table, ne touche à aucune donnée existante. Peut être relancée sans risque.

create table if not exists public.site_settings (
  id smallint primary key default 1 check (id = 1),
  contact_email text,
  whatsapp text,
  phone text,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "site_settings public read" on public.site_settings;
create policy "site_settings public read" on public.site_settings for select using (true);

drop policy if exists "site_settings admin update" on public.site_settings;
create policy "site_settings admin update" on public.site_settings for update using (public.is_admin()) with check (public.is_admin());

grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
