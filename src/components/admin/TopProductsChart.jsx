import { formatCurrency } from '../../lib/format';

function TopProductsChart({ products }) {
  const maxRevenue = Math.max(1, ...products.map((p) => p.revenue));

  return (
    <div className="bg-white border border-mist rounded-2xl p-4 sm:p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-pine-950">Top Products</h2>
        <p className="text-xs text-gray-400">By revenue, confirmed &amp; delivered</p>
      </div>

      {products.length === 0 ? (
        <p className="text-sm text-gray-400 py-16 text-center">No confirmed sales yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {products.map((p) => (
            <li key={p.name}>
              <div className="flex items-baseline justify-between gap-2 mb-1.5">
                <p className="text-sm text-gray-700 truncate">{p.name}</p>
                <p className="text-sm font-medium text-pine-950 flex-shrink-0">{formatCurrency(p.revenue, { decimals: 0 })}</p>
              </div>
              <div className="h-2 rounded-full bg-mist overflow-hidden">
                <div
                  className="h-full rounded-full bg-forest-600"
                  style={{ width: `${Math.max((p.revenue / maxRevenue) * 100, 3)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">{p.quantity} sold</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TopProductsChart;
