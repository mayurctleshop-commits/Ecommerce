// @ts-check
import { listOrders } from './orders';

// Revenue counts any order that was actually confirmed — the sale is real
// from that point on, whether or not it's since been delivered. Pending
// hasn't happened yet and cancelled didn't happen, so neither counts.
/** @type {Set<OrderStatus>} */
const REVENUE_STATUSES = new Set(['confirmed', 'delivered']);

/**
 * @returns {Promise<{ orders: Order[], confirmed: Order[], totalRevenue: number, totalSales: number }>}
 */
export async function getOrderAnalytics() {
  const orders = await listOrders();
  const confirmed = orders.filter((o) => REVENUE_STATUSES.has(o.status));
  const totalRevenue = confirmed.reduce((sum, o) => sum + Number(o.total_amount), 0);
  const totalSales = confirmed.length;

  return { orders, confirmed, totalRevenue, totalSales };
}

/**
 * @param {string} isoString
 * @returns {string} YYYY-MM-DD
 */
function toDateKey(isoString) {
  return isoString.slice(0, 10); // YYYY-MM-DD
}

// Builds a zero-filled daily series so the chart always shows a continuous
// run of days, not just the days that happened to have a sale.
/**
 * @param {Order[]} confirmedOrders
 * @param {number} [days]
 * @param {Date} [referenceDate]
 * @returns {{ date: string, revenue: number }[]}
 */
export function buildRevenueSeries(confirmedOrders, days = 14, referenceDate = new Date()) {
  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(referenceDate);
    d.setDate(d.getDate() - i);
    series.push({ date: d.toISOString().slice(0, 10), revenue: 0 });
  }

  const byDate = new Map(series.map((s) => [s.date, s]));

  for (const order of confirmedOrders) {
    const key = toDateKey(order.confirmed_at || order.created_at);
    const bucket = byDate.get(key);
    if (bucket) bucket.revenue += Number(order.total_amount);
  }

  return series;
}

// Zero-filled daily order-count series — a separate signal from revenue
// (buildRevenueSeries): a day can have many low-value orders or one big one,
// and this is what surfaces that difference.
/**
 * @param {Order[]} orders
 * @param {number} [days]
 * @param {Date} [referenceDate]
 * @returns {{ date: string, count: number }[]}
 */
export function buildOrderCountSeries(orders, days = 14, referenceDate = new Date()) {
  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(referenceDate);
    d.setDate(d.getDate() - i);
    series.push({ date: d.toISOString().slice(0, 10), count: 0 });
  }

  const byDate = new Map(series.map((s) => [s.date, s]));

  for (const order of orders) {
    const key = toDateKey(order.created_at);
    const bucket = byDate.get(key);
    if (bucket) bucket.count += 1;
  }

  return series;
}

/** @type {OrderStatus[]} */
const STATUS_ORDER = ['pending', 'confirmed', 'delivered', 'cancelled'];

// Always returns all four statuses, zero-filled, in a fixed order — so the
// chart's legend and colors never shuffle between renders just because a
// status happens to have no orders right now.
/**
 * @param {Order[]} orders
 * @returns {{ status: OrderStatus, count: number }[]}
 */
export function getOrderStatusBreakdown(orders) {
  /** @type {Map<OrderStatus, number>} */
  const counts = new Map(STATUS_ORDER.map((s) => [s, 0]));
  for (const order of orders) {
    if (counts.has(order.status)) counts.set(order.status, (counts.get(order.status) ?? 0) + 1);
  }
  return STATUS_ORDER.map((status) => ({ status, count: counts.get(status) ?? 0 }));
}

// Aggregates order_items across confirmed/delivered orders by product, so
// the dashboard can show what's actually selling rather than just how much
// money came in.
/**
 * @param {Order[]} confirmedOrders
 * @param {number} [limit]
 * @returns {{ name: string, quantity: number, revenue: number }[]}
 */
export function getTopProducts(confirmedOrders, limit = 5) {
  /** @type {Map<string, { name: string, quantity: number, revenue: number }>} */
  const byProduct = new Map();
  for (const order of confirmedOrders) {
    for (const item of order.order_items || []) {
      // Keyed by product_id, not product_name — two products can share a
      // name (recreated after deletion, duplicate listing), which would
      // otherwise silently merge their sales into one incorrect row here.
      const existing = byProduct.get(item.product_id) || { name: item.product_name, quantity: 0, revenue: 0 };
      existing.quantity += item.quantity;
      existing.revenue += Number(item.line_total);
      byProduct.set(item.product_id, existing);
    }
  }
  return [...byProduct.values()].sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}
