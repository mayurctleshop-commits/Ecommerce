-- Hero Slider slides table.
-- Run this once in the Supabase Dashboard -> SQL Editor.
-- Idempotent: safe to re-run.

-- ============================================================
-- 1. Table
-- ============================================================
create table if not exists public.slider_slides (
  id               uuid        primary key default gen_random_uuid(),
  cloudinary_url   text        not null,
  cloudinary_public_id text    not null default '',
  title            text,
  subtitle         text,
  button_text      text,
  button_link      text,
  sort_order       integer     not null default 0,
  is_active        boolean     not null default true,
  created_at       timestamptz not null default now()
);

-- ============================================================
-- 2. RLS
-- ============================================================
alter table public.slider_slides enable row level security;

-- Storefront: anonymous users can read active slides
drop policy if exists "public can read slider_slides" on public.slider_slides;
create policy "public can read slider_slides" on public.slider_slides
  for select using (true);

-- Admin: full access
drop policy if exists "admins manage slider_slides" on public.slider_slides;
create policy "admins manage slider_slides" on public.slider_slides
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 3. Seed 3 placeholder slides so the homepage isn't blank
--    on first deploy.  Admin can replace images at any time.
-- ============================================================
insert into public.slider_slides (cloudinary_url, cloudinary_public_id, title, subtitle, sort_order, is_active)
values
  ('https://picsum.photos/seed/mavur-hero-1/1600/500', 'placeholder-1', 'Welcome to Mayur', 'Quality products at great prices', 0, true),
  ('https://picsum.photos/seed/mavur-hero-2/1600/500', 'placeholder-2', 'New Arrivals', 'Shop the latest collection', 1, true),
  ('https://picsum.photos/seed/mavur-hero-3/1600/500', 'placeholder-3', 'Best Deals', 'Exclusive offers just for you', 2, true)
on conflict do nothing;
