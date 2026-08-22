import { supabase } from './supabaseClient';

// The client only ever sends {product_id, quantity, color, size} — no
// price, no total. create_pending_order re-derives everything trustworthy
// from the live products table and returns the server-computed result.
export async function createPendingOrder(items) {
  const { data, error } = await supabase.rpc('create_pending_order', { items });
  if (error) throw error;
  return data;
}

export async function listOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*, order_items(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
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
