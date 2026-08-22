import { beforeEach, describe, expect, it, vi } from 'vitest';
import { makeQueryResult, makeSupabaseMock } from '../test/supabaseMock';

const supabase = makeSupabaseMock();
vi.mock('./supabaseClient', () => ({ get supabase() { return supabase; } }));

const {
  cancelOrder,
  confirmOrder,
  createPendingOrder,
  listOrders,
  listOrdersPage,
  markDelivered,
} = await import('./orders');

beforeEach(() => {
  vi.clearAllMocks();
});

describe('createPendingOrder', () => {
  it('calls the create_pending_order RPC with the items and returns its data', async () => {
    supabase.rpc.mockResolvedValue({ data: { id: 'order-1', total_amount: 500 }, error: null });

    const result = await createPendingOrder([{ product_id: 'p1', quantity: 2 }]);

    expect(supabase.rpc).toHaveBeenCalledWith('create_pending_order', { items: [{ product_id: 'p1', quantity: 2 }] });
    expect(result).toEqual({ id: 'order-1', total_amount: 500 });
  });

  it('throws when the RPC returns an error', async () => {
    supabase.rpc.mockResolvedValue({ data: null, error: { code: 'P0001', message: 'Not enough stock.' } });
    await expect(createPendingOrder([])).rejects.toEqual({ code: 'P0001', message: 'Not enough stock.' });
  });
});

// listOrders must always fetch the complete, unfiltered order history — the
// admin dashboard's analytics (getOrderAnalytics) depend on this. Pagination
// lives only in listOrdersPage, which is a separate function.
describe('listOrders', () => {
  it('fetches every order with no range/limit applied', async () => {
    const orders = [{ id: 'o1' }, { id: 'o2' }];
    const result = makeQueryResult({ data: orders });
    supabase.from.mockReturnValue(result);

    const data = await listOrders();

    expect(supabase.from).toHaveBeenCalledWith('orders');
    expect(result.calls.some(([method]) => method === 'range' || method === 'limit')).toBe(false);
    expect(data).toEqual(orders);
  });

  it('throws when the query errors', async () => {
    supabase.from.mockReturnValue(makeQueryResult({ error: { message: 'boom' } }));
    await expect(listOrders()).rejects.toEqual({ message: 'boom' });
  });
});

describe('listOrdersPage', () => {
  it('requests an exact count and the correct range for the given page', async () => {
    const result = makeQueryResult({ data: [{ id: 'o1' }], count: 25 });
    supabase.from.mockReturnValue(result);

    const { orders, count } = await listOrdersPage({ page: 3, pageSize: 10 });

    expect(supabase.from).toHaveBeenCalledWith('orders');
    expect(result.calls).toContainEqual(['select', expect.any(String), { count: 'exact' }]);
    expect(result.calls).toContainEqual(['range', 20, 29]);
    expect(orders).toEqual([{ id: 'o1' }]);
    expect(count).toBe(25);
  });

  it('defaults to page 1 and count 0 when count comes back null', async () => {
    const result = makeQueryResult({ data: [], count: null });
    supabase.from.mockReturnValue(result);

    const { count } = await listOrdersPage();

    expect(result.calls).toContainEqual(['range', 0, 9]);
    expect(count).toBe(0);
  });
});

describe('confirmOrder / cancelOrder / markDelivered', () => {
  it('confirmOrder calls confirm_order with p_order_id', async () => {
    supabase.rpc.mockResolvedValue({ data: { status: 'confirmed' }, error: null });
    await confirmOrder('order-1');
    expect(supabase.rpc).toHaveBeenCalledWith('confirm_order', { p_order_id: 'order-1' });
  });

  it('cancelOrder calls cancel_order with p_order_id', async () => {
    supabase.rpc.mockResolvedValue({ data: { status: 'cancelled' }, error: null });
    await cancelOrder('order-1');
    expect(supabase.rpc).toHaveBeenCalledWith('cancel_order', { p_order_id: 'order-1' });
  });

  it('markDelivered calls mark_delivered with p_order_id', async () => {
    supabase.rpc.mockResolvedValue({ data: { status: 'delivered' }, error: null });
    await markDelivered('order-1');
    expect(supabase.rpc).toHaveBeenCalledWith('mark_delivered', { p_order_id: 'order-1' });
  });

  it('propagates errors from the RPC instead of swallowing them', async () => {
    supabase.rpc.mockResolvedValue({ data: null, error: { code: 'P0001', message: 'Order already cancelled.' } });
    await expect(confirmOrder('order-1')).rejects.toEqual({ code: 'P0001', message: 'Order already cancelled.' });
  });
});
