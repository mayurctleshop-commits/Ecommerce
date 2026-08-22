-- Product catalog + image gallery setup.
-- Run this once in the Supabase Dashboard -> SQL Editor, after admin_setup.sql.
-- Idempotent: safe to re-run.

-- ============================================================
-- 1. Categories
-- ============================================================
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

drop policy if exists "public can read categories" on public.categories;
create policy "public can read categories" on public.categories
  for select using (true);

drop policy if exists "admins manage categories" on public.categories;
create policy "admins manage categories" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

insert into public.categories (name, slug) values
  ('Electronics', 'electronics'),
  ('Fashion', 'fashion'),
  ('Home & Living', 'home-living'),
  ('Beauty', 'beauty')
on conflict (name) do nothing;

-- ============================================================
-- 2. Products
-- ============================================================
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  category_id uuid references public.categories(id) on delete restrict,
  price numeric(10,2) not null check (price >= 0),
  sale_price numeric(10,2) check (sale_price is null or (sale_price >= 0 and sale_price <= price)),
  brand text,
  tags text[] not null default '{}',
  features jsonb not null default '[]',
  colors text[] not null default '{}',
  sizes text[] not null default '{}',
  weight numeric(10,3),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_refundable boolean not null default false,
  refund_days integer,
  estimated_delivery_days integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "public can read products" on public.products;
create policy "public can read products" on public.products
  for select using (true);

drop policy if exists "admins manage products" on public.products;
create policy "admins manage products" on public.products
  for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Refund policy + delivery estimate columns. Added after the initial launch,
-- so these are separate idempotent alters (not folded into the create table
-- above) to safely migrate databases that already have a populated
-- products table — existing rows default to non-refundable with no
-- estimate, which the app treats as "unknown" rather than erroring.
alter table public.products add column if not exists is_refundable boolean not null default false;
alter table public.products add column if not exists refund_days integer;
alter table public.products add column if not exists estimated_delivery_days integer;

-- Refund days only make sense (and are only required) when the product is
-- refundable; keep that invariant enforced in the DB, not just the UI.
alter table public.products drop constraint if exists products_refund_days_check;
alter table public.products add constraint products_refund_days_check
  check (
    (is_refundable = false and refund_days is null)
    or (is_refundable = true and refund_days > 0)
  );

alter table public.products drop constraint if exists products_estimated_delivery_days_check;
alter table public.products add constraint products_estimated_delivery_days_check
  check (estimated_delivery_days is null or estimated_delivery_days > 0);

-- ============================================================
-- 3. Media (the reusable image gallery)
-- ============================================================
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  url text not null,
  filename text not null,
  size_bytes bigint,
  created_at timestamptz not null default now()
);

alter table public.media enable row level security;

drop policy if exists "public can read media" on public.media;
create policy "public can read media" on public.media
  for select using (true);

drop policy if exists "admins manage media" on public.media;
create policy "admins manage media" on public.media
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 4. Product <-> Media join (per-product gallery attachment)
-- ============================================================
create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  media_id uuid not null references public.media(id) on delete cascade,
  is_primary boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  unique (product_id, media_id)
);

-- At most one primary image per product, enforced at the DB level.
create unique index if not exists product_images_one_primary
  on public.product_images (product_id)
  where is_primary;

alter table public.product_images enable row level security;

drop policy if exists "public can read product_images" on public.product_images;
create policy "public can read product_images" on public.product_images
  for select using (true);

drop policy if exists "admins manage product_images" on public.product_images;
create policy "admins manage product_images" on public.product_images
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 5. Storage bucket for product images
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public can read product-images bucket" on storage.objects;
create policy "public can read product-images bucket" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "admins can upload product-images" on storage.objects;
create policy "admins can upload product-images" on storage.objects
  for insert with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins can update product-images" on storage.objects;
create policy "admins can update product-images" on storage.objects
  for update using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "admins can delete product-images" on storage.objects;
create policy "admins can delete product-images" on storage.objects
  for delete using (bucket_id = 'product-images' and public.is_admin());
