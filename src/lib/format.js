// @ts-check
// Shared formatting helpers for the admin dashboard's charts.

/**
 * @param {string} dateStr YYYY-MM-DD
 * @returns {string}
 */
export function formatShortDate(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

// decimals defaults to 2 (RevenueChart's exact-amount display); TopProductsChart
// passes 0 for its rounded, compact-list display — the two intentionally differ.
/**
 * @param {number} value
 * @param {{ decimals?: number }} [options]
 * @returns {string}
 */
export function formatCurrency(value, { decimals = 2 } = {}) {
  return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}
