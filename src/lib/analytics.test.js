import { beforeEach, describe, expect, it, vi } from 'vitest';

const listOrders = vi.fn();
vi.mock('./orders', () => ({ listOrders }));

const {
  buildOrderCountSeries,
  buildRevenueSeries,
  getOrderAnalytics,
  getOrderStatusBreakdown,
  getTopProducts,
} = await import('./analytics');

beforeEach(() => {
  listOrders.mockReset();
});

describe('getOrderAnalytics', () => {
  it('counts revenue only from confirmed and delivered orders', async () => {
    listOrders.mockResolvedValue([
      { id: '1', status: 'pending', total_amount: '100.00' },
      { id: '2', status: 'confirmed', total_amount: '200.00' },
      { id: '3', status: 'delivered', total_amount: '300.00' },
      { id: '4', status: 'cancelled', total_amount: '400.00' },
    ]);

    const { totalRevenue, totalSales, confirmed, orders } = await getOrderAnalytics();

    expect(orders).toHaveLength(4); // the complete dataset, not a page of it
    expect(confirmed).toHaveLength(2);
    expect(totalSales).toBe(2);
    expect(totalRevenue).toBe(500);
  });
});

describe('buildRevenueSeries', () => {
  it('zero-fills every day in the window and buckets by confirmed_at (falling back to created_at)', () => {
    const reference = new Date('2026-08-22T00:00:00.000Z');
    const orders = [
      { confirmed_at: '2026-08-22T10:00:00.000Z', created_at: '2026-08-20T10:00:00.000Z', total_amount: '150.00' },
      { confirmed_at: null, created_at: '2026-08-21T10:00:00.000Z', total_amount: '50.00' },
    ];

    const series = buildRevenueSeries(orders, 3, reference);

    expect(series).toHaveLength(3);
    expect(series.map((s) => s.date)).toEqual(['2026-08-20', '2026-08-21', '2026-08-22']);
    expect(series.find((s) => s.date === '2026-08-22').revenue).toBe(150);
    expect(series.find((s) => s.date === '2026-08-21').revenue).toBe(50);
    expect(series.find((s) => s.date === '2026-08-20').revenue).toBe(0);
  });
});

describe('buildOrderCountSeries', () => {
  it('counts every order (any status) by created_at', () => {
    const reference = new Date('2026-08-22T00:00:00.000Z');
    const orders = [
      { created_at: '2026-08-22T10:00:00.000Z' },
      { created_at: '2026-08-22T11:00:00.000Z' },
    ];

    const series = buildOrderCountSeries(orders, 2, reference);
    expect(series.find((s) => s.date === '2026-08-22').count).toBe(2);
    expect(series.find((s) => s.date === '2026-08-21').count).toBe(0);
  });
});

describe('getOrderStatusBreakdown', () => {
  it('always returns all four statuses, zero-filled, in a fixed order', () => {
    const breakdown = getOrderStatusBreakdown([{ status: 'confirmed' }, { status: 'confirmed' }]);
    expect(breakdown).toEqual([
      { status: 'pending', count: 0 },
      { status: 'confirmed', count: 2 },
      { status: 'delivered', count: 0 },
      { status: 'cancelled', count: 0 },
    ]);
  });
});

describe('getTopProducts', () => {
  it('aggregates by product_id, sorts by revenue desc, and respects the limit', () => {
    const orders = [
      { order_items: [{ product_id: 'a', product_name: 'A', quantity: 1, line_total: '100.00' }] },
      { order_items: [{ product_id: 'b', product_name: 'B', quantity: 5, line_total: '500.00' }] },
      { order_items: [{ product_id: 'a', product_name: 'A', quantity: 2, line_total: '200.00' }] },
    ];

    const top = getTopProducts(orders, 1);

    expect(top).toHaveLength(1);
    expect(top[0]).toEqual({ name: 'B', quantity: 5, revenue: 500 });
  });

  it('keeps two same-named products separate when their product_id differs', () => {
    const orders = [
      { order_items: [{ product_id: 'a', product_name: 'Same Name', quantity: 1, line_total: '10.00' }] },
      { order_items: [{ product_id: 'b', product_name: 'Same Name', quantity: 1, line_total: '20.00' }] },
    ];

    const top = getTopProducts(orders, 5);
    expect(top).toHaveLength(2);
  });
});
