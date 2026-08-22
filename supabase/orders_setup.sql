-- Orders + secure checkout functions.
-- Run this once in the Supabase Dashboard -> SQL Editor, after
-- admin_setup.sql and product_catalog_setup.sql.
-- Idempotent: safe to re-run.

-- ============================================================
-- 1. Orders + order items
-- ============================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'delivered', 'cancelled')),
  total_amount numeric(10,2) not null default 0 check (total_amount >= 0),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  delivered_at timestamptz,
  cancelled_at timestamptz
);

-- Both idempotent: safe whether this table already existed (pre-'delivered')
-- or is being created fresh by the block above.
alter table public.orders add column if not exists delivered_at timestamptz;
alter table public.orders drop constraint if exists orders_status_check;
alter table public.orders add constraint orders_status_check
  check (status in ('pending', 'confirmed', 'delivered', 'cancelled'));

-- order_items snapshots product name/price at order time — this is what
-- protects order history if a product's price changes or is deleted later,
-- and it's also what the admin sees and what the WhatsApp message is built
-- from (never localStorage).
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  color text,
  size text,
  line_total numeric(10,2) not null check (line_total >= 0),
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- No public policies on purpose: customers never read/write these tables
-- directly. All access goes through the SECURITY DEFINER functions below,
-- or through an authenticated admin session (RLS-gated by is_admin()).
drop policy if exists "admins manage orders" on public.orders;
create policy "admins manage orders" on public.orders
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins manage order_items" on public.order_items;
create policy "admins manage order_items" on public.order_items
  for all using (public.is_admin()) with check (public.is_admin());

-- ============================================================
-- 2. create_pending_order — the only way a cart becomes an order.
--
-- Takes ONLY {product_id, quantity, color, size} per item (whatever the
-- client's localStorage cart holds). Ignores any price/total the client
-- might try to pass — there isn't even a parameter for one. Every price,
-- stock check, and variant check is re-derived from the live `products`
-- row inside this function. Stock is validated but NOT decremented here.
-- ============================================================
create or replace function public.create_pending_order(items jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  item jsonb;
  prod record;
  qty integer;
  color_val text;
  size_val text;
  unit_price numeric(10,2);
  line_total numeric(10,2);
  running_total numeric(10,2) := 0;
  new_order_id uuid;
  result_items jsonb := '[]'::jsonb;
begin
  if items is null or jsonb_typeof(items) <> 'array' or jsonb_array_length(items) = 0 then
    raise exception 'Cart is empty.';
  end if;

  -- Validation pass: check every line before writing anything.
  for item in select * from jsonb_array_elements(items)
  loop
    if item->>'product_id' is null then
      raise exception 'Missing product_id.';
    end if;

    qty := nullif(item->>'quantity', '')::integer;
    if qty is null or qty <= 0 then
      raise exception 'Invalid quantity for product %.', item->>'product_id';
    end if;

    select id, name, price, sale_price, stock_quantity, colors, sizes
      into prod
      from public.products
      where id = (item->>'product_id')::uuid;

    if not found then
      raise exception 'Product % does not exist.', item->>'product_id';
    end if;

    if prod.stock_quantity <= 0 then
      raise exception '% is out of stock.', prod.name;
    end if;

    if prod.stock_quantity < qty then
      raise exception 'Only % of % left in stock (requested %).', prod.stock_quantity, prod.name, qty;
    end if;

    color_val := nullif(item->>'color', '');
    size_val := nullif(item->>'size', '');

    if array_length(prod.colors, 1) > 0 and color_val is null then
      raise exception 'Color is required for %.', prod.name;
    end if;
    if color_val is not null and not (color_val = any(prod.colors)) then
      raise exception 'Invalid color "%" for %.', color_val, prod.name;
    end if;

    if array_length(prod.sizes, 1) > 0 and size_val is null then
      raise exception 'Size is required for %.', prod.name;
    end if;
    if size_val is not null and not (size_val = any(prod.sizes)) then
      raise exception 'Invalid size "%" for %.', size_val, prod.name;
    end if;
  end loop;

  -- Everything validated — create the order. Stock is still untouched.
  insert into public.orders (status, total_amount) values ('pending', 0) returning id into new_order_id;

  for item in select * from jsonb_array_elements(items)
  loop
    qty := (item->>'quantity')::integer;
    color_val := nullif(item->>'color', '');
    size_val := nullif(item->>'size', '');

    select id, name, price, sale_price
      into prod
      from public.products
      where id = (item->>'product_id')::uuid;

    unit_price := coalesce(prod.sale_price, prod.price);
    line_total := unit_price * qty;
    running_total := running_total + line_total;

    insert into public.order_items
      (order_id, product_id, product_name, unit_price, quantity, color, size, line_total)
    values
      (new_order_id, prod.id, prod.name, unit_price, qty, color_val, size_val, line_total);

    result_items := result_items || jsonb_build_object(
      'product_id', prod.id,
      'name', prod.name,
      'unit_price', unit_price,
      'quantity', qty,
      'color', color_val,
      'size', size_val,
      'line_total', line_total
    );
  end loop;

  update public.orders set total_amount = running_total where id = new_order_id;

  return jsonb_build_object(
    'order_id', new_order_id,
    'total_amount', running_total,
    'items', result_items
  );
end;
$$;

revoke all on function public.create_pending_order(jsonb) from public;
grant execute on function public.create_pending_order(jsonb) to anon, authenticated;

-- ============================================================
-- 3. confirm_order — admin-only. Atomically re-checks and decrements
-- stock per item; if ANY item no longer has enough stock, the whole
-- call raises and every change in this transaction is rolled back
-- (order stays pending). The UPDATE ... WHERE stock_quantity >= qty
-- pattern is what makes two concurrent confirms on the same product
-- race-safe: Postgres serializes concurrent updates to the same row,
-- so the second one to run always sees the first one's decrement and
-- correctly fails if that leaves too little stock.
-- ============================================================
create or replace function public.confirm_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  item record;
  updated_rows integer;
  current_status text;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select status into current_status from public.orders where id = p_order_id for update;

  if not found then
    raise exception 'Order not found.';
  end if;
  if current_status <> 'pending' then
    raise exception 'Order is not pending (current status: %).', current_status;
  end if;

  for item in
    select oi.product_id, oi.quantity, oi.product_name
    from public.order_items oi
    where oi.order_id = p_order_id
    order by oi.product_id -- stable lock order avoids deadlocks across orders sharing products
  loop
    update public.products
      set stock_quantity = stock_quantity - item.quantity
      where id = item.product_id
        and stock_quantity >= item.quantity;

    get diagnostics updated_rows = row_count;

    if updated_rows = 0 then
      raise exception 'Insufficient stock for % — cannot confirm order.', item.product_name;
    end if;
  end loop;

  update public.orders
    set status = 'confirmed', confirmed_at = now()
    where id = p_order_id;

  return jsonb_build_object('order_id', p_order_id, 'status', 'confirmed');
end;
$$;

revoke all on function public.confirm_order(uuid) from public;
grant execute on function public.confirm_order(uuid) to authenticated;

-- ============================================================
-- 4. cancel_order — admin-only.
--
-- Cancellation is only ever valid from PENDING. The workflow is a strict
-- one-way path (pending -> confirmed -> delivered), and once an order is
-- confirmed the only forward action is mark_delivered — it can no longer
-- be cancelled from the Orders page or this RPC. Pending never deducted
-- stock, so cancelling one is a no-op on stock; there is nothing to
-- restore. The `select ... for update` lock plus the `status = 'pending'`
-- guard in the final UPDATE make this idempotent: a second cancel_order
-- call on an already-cancelled order finds no matching row and raises.
-- ============================================================
create or replace function public.cancel_order(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  current_status text;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select status into current_status from public.orders where id = p_order_id for update;

  if not found then
    raise exception 'Order not found.';
  end if;
  if current_status <> 'pending' then
    raise exception 'Only pending orders can be cancelled (current status: %).', current_status;
  end if;

  update public.orders
    set status = 'cancelled', cancelled_at = now()
    where id = p_order_id and status = 'pending';

  return jsonb_build_object(
    'order_id', p_order_id,
    'status', 'cancelled',
    'restocked', false
  );
end;
$$;

revoke all on function public.cancel_order(uuid) from public;
grant execute on function public.cancel_order(uuid) to authenticated;

-- ============================================================
-- 5. mark_delivered — admin-only. Only valid from 'confirmed' (stock was
-- already deducted there; delivery doesn't touch stock at all). Confirmed
-- orders are also no longer cancellable at all (see cancel_order above),
-- so once confirmed, mark_delivered is the only forward action available.
-- ============================================================
create or replace function public.mark_delivered(p_order_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  current_status text;
begin
  if not public.is_admin() then
    raise exception 'Not authorized.';
  end if;

  select status into current_status from public.orders where id = p_order_id for update;

  if not found then
    raise exception 'Order not found.';
  end if;
  if current_status <> 'confirmed' then
    raise exception 'Only confirmed orders can be marked as delivered (current status: %).', current_status;
  end if;

  update public.orders
    set status = 'delivered', delivered_at = now()
    where id = p_order_id;

  return jsonb_build_object('order_id', p_order_id, 'status', 'delivered');
end;
$$;

revoke all on function public.mark_delivered(uuid) from public;
grant execute on function public.mark_delivered(uuid) to authenticated;
