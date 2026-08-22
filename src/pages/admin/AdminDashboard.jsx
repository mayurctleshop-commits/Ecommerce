import { useEffect, useState } from 'react';
import { listProducts } from '../../lib/products';
import {
  buildRevenueSeries,
  buildOrderCountSeries,
  getOrderAnalytics,
  getOrderStatusBreakdown,
  getTopProducts,
} from '../../lib/analytics';
import RevenueChart from '../../components/admin/RevenueChart';
import OrdersTrendChart from '../../components/admin/OrdersTrendChart';
import OrderStatusDonut from '../../components/admin/OrderStatusDonut';
import TopProductsChart from '../../components/admin/TopProductsChart';

function AdminDashboard() {
  const [stats, setStats] = useState({ productCount: null, orderCount: null, totalRevenue: null, totalSales: null });
  const [revenueSeries, setRevenueSeries] = useState([]);
  const [orderCountSeries, setOrderCountSeries] = useState([]);
  const [statusBreakdown, setStatusBreakdown] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([listProducts({ page: 1, pageSize: 1 }), getOrderAnalytics()])
      .then(([{ count: productCount }, { orders, confirmed, totalRevenue, totalSales }]) => {
        setStats({ productCount, orderCount: orders.length, totalRevenue, totalSales });
        setRevenueSeries(buildRevenueSeries(confirmed, 14));
        setOrderCountSeries(buildOrderCountSeries(orders, 14));
        setStatusBreakdown(getOrderStatusBreakdown(orders));
        setTopProducts(getTopProducts(confirmed, 5));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const tiles = [
    { label: 'Products', value: stats.productCount },
    { label: 'Orders', value: stats.orderCount },
    { label: 'Total Sales', value: stats.totalSales },
    { label: 'Revenue', value: stats.totalRevenue != null ? `₹${stats.totalRevenue.toFixed(2)}` : null },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-pine-950 mb-1">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8">Overview of your store.</p>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {tiles.map((stat) => (
          <div key={stat.label} className="bg-white border-x border-b border-mist rounded-2xl p-5 border-t-2 border-t-forest-600">
            <p className="text-xs text-gray-400 mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-pine-950">{loading ? '—' : (stat.value ?? '—')}</p>
          </div>
        ))}
      </div>

      {!loading && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart series={revenueSeries} />
            <OrdersTrendChart series={orderCountSeries} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <OrderStatusDonut breakdown={statusBreakdown} />
            <TopProductsChart products={topProducts} />
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
