-- Anisi Callection additive upgrade. Run after the existing schema.sql and PDF migration.
create extension if not exists pgcrypto;
alter table public.site_settings add column if not exists brand_name text default 'Anisi Callection';
alter table public.site_settings add column if not exists brand_tagline text default 'SHOP WITH CARE';
alter table public.site_settings add column if not exists logo_url text;
alter table public.site_settings add column if not exists banner_url text;
alter table public.site_settings add column if not exists hero_title text;
alter table public.site_settings add column if not exists hero_eyebrow text;
alter table public.site_settings add column if not exists hero_text text;
alter table public.site_settings add column if not exists creator_site_url text;
create table if not exists public.creator_profile (id int primary key default 1 check(id=1), display_name text not null default 'Anisur Rahaman', headline text, short_bio text, full_bio text, photo_url text, profile_slug text default 'anisur-rahaman', email text, phone text, address text, education jsonb not null default '[]', social_links jsonb not null default '[]', gallery jsonb not null default '[]', updated_at timestamptz default now());
alter table public.creator_profile enable row level security;
drop policy if exists "Public read creator profile" on public.creator_profile; create policy "Public read creator profile" on public.creator_profile for select using(true);
drop policy if exists "Store admins manage creator profile" on public.creator_profile; create policy "Store admins manage creator profile" on public.creator_profile for all using(public.is_store_admin()) with check(public.is_store_admin());
insert into public.creator_profile(id,display_name,headline) values(1,'Anisur Rahaman','Creator of Anisi Callection') on conflict(id) do nothing;

-- Sync users explicitly marked admin in Supabase Auth into the store admin allow-list.
insert into public.admins(user_id,display_name) select id, coalesce(raw_user_meta_data->>'full_name',email) from auth.users where raw_app_meta_data->>'role'='admin' on conflict(user_id) do nothing;
