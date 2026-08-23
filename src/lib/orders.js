import { supabase } from './supabaseClient';
import { ORDERS_PAGE_SIZE } from './constants';

// The client only ever sends {product_id, quantity, color, size} — no
// price, no total. create_pending_order re-derives everything trustworthy
// from the live products table and returns the server-computed result.
export async function createPendingOrder(items) {
  const { data, error } = await supabase.rpc('create_pending_order', { items });
  if (error) throw error;
  return data;
}

// Fetches every order — used by lib/analytics.js, which needs the complete
// history to compute correct revenue/status/top-product figures. Never add
// pagination here: a paginated version lives separately as listOrdersPage
// below specifically so the dashboard's analytics can never accidentally
// end up calculating from just one page of orders.
export async function listOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

// Server-side paginated order list for the admin Orders page — mirrors the
// { data, count } shape and .range() approach lib/products.js's
// listProducts() already uses, for the same reason: fetching one page's
// worth of rows plus an exact total count in a single request.
export async function listOrdersPage({ page = 1, pageSize = ORDERS_PAGE_SIZE } = {}) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from('orders')
    .select('*, order_items(*)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);
  if (error) throw error;
  return { orders: data, count: count ?? 0 };
}

export async function confirmOrder(orderId) {
  const { data, error } = await supabase.rpc('confirm_order', { p_order_id: orderId });
  if (error) throw error;
  return data;
}

export async function cancelOrder(orderId) {
  const { data, error } = await supabase.rpc('cancel_order', { p_order_id: orderId });
  if (error) throw error;
  return data;
}

export async function markDelivered(orderId) {
  const { data, error } = await supabase.rpc('mark_delivered', { p_order_id: orderId });
  if (error) throw error;
  return data;
}

// Deletes order_items first (FK constraint) then the order itself.
export async function deleteOrder(orderId) {
  const { error: itemsError } = await supabase
    .from('order_items')
    .delete()
    .eq('order_id', orderId);
  if (itemsError) throw itemsError;

  const { error } = await supabase.from('orders').delete().eq('id', orderId);
  if (error) throw error;
}

// Wipes every order_item then every order — mirrors the safe SQL order:
// DELETE FROM order_items; DELETE FROM orders;
// .not('id', 'is', null) means WHERE id IS NOT NULL, which matches all rows
// regardless of column type (unlike .neq('id', '') which breaks on UUIDs).
export async function clearAllOrders() {
  const { error: itemsError } = await supabase.from('order_items').delete().not('id', 'is', null);
  if (itemsError) throw itemsError;

  const { error } = await supabase.from('orders').delete().not('id', 'is', null);
  if (error) throw error;
}
