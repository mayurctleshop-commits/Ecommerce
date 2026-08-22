-- Admin authorization setup for the ecom project.
-- Run this once in the Supabase Dashboard -> SQL Editor.
-- Idempotent: safe to re-run.

-- 1. Table marking which auth.users are admins.
--    RLS is enabled with NO policies defined, so anon/authenticated
--    can never read or write this table directly — default-deny.
--    Only the table owner (you, via the SQL Editor) can touch it.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

revoke all on public.admin_users from anon, authenticated;

-- 2. is_admin(): the only way the frontend can learn "am I an admin".
--    SECURITY DEFINER lets this function read admin_users on behalf of
--    the caller even though RLS above blocks direct table access.
--    It only ever returns a boolean for the *current* user — it never
--    exposes the admin list itself. Deliberately takes NO parameter: an
--    earlier version accepted a client-supplied uid override, which let
--    any anon/authenticated caller probe whether an arbitrary user UUID
--    was an admin via a direct RPC call. Every call site (RLS policies,
--    the confirm/cancel/mark_delivered functions, and the app's own
--    supabase.rpc('is_admin') call) already only ever used the
--    current-user form, so removing the parameter changes no behavior.
--    If this function already exists with the old (uid uuid) signature,
--    drop it first — create or replace cannot change a function's
--    parameter list.
drop function if exists public.is_admin(uuid);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 3. One-time: create the admin auth user, then mark it as admin.
--    a) Dashboard -> Authentication -> Users -> Add user
--       Use the admin email/password you already have on hand.
--       Copy the generated User UID.
--    b) Run below, substituting the UID from step (a):
--
-- insert into public.admin_users (user_id) values ('paste-uid-here');
--
--    To remove an admin later:
-- delete from public.admin_users where user_id = 'paste-uid-here';

-- 4. Pattern to reuse for future admin-only tables (products, orders, etc.)
--    once they exist — public can read, only admins can write:
--
-- alter table public.products enable row level security;
-- create policy "public can read products" on public.products
--   for select using (true);
-- create policy "only admins can write products" on public.products
--   for all using (public.is_admin()) with check (public.is_admin());
