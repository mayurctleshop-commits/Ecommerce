import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';

// Every page used to be imported eagerly here, so a single ~544KB bundle
// loaded on every visit regardless of route — an anonymous customer on the
// homepage was downloading the entire admin panel's code. Route-level
// lazy() splits each page into its own chunk, fetched only when visited.
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const OrderDelivery = lazy(() => import('./pages/OrderDelivery'));
const WhyChooseMayur = lazy(() => import('./pages/WhyChooseMayur'));
const QualityPromise = lazy(() => import('./pages/QualityPromise'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Returns = lazy(() => import('./pages/Returns'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ProductsList = lazy(() => import('./pages/admin/products/ProductsList'));
const ProductForm = lazy(() => import('./pages/admin/products/ProductForm'));
const ProductView = lazy(() => import('./pages/admin/products/ProductView'));
const OrdersList = lazy(() => import('./pages/admin/orders/OrdersList'));
const SliderManager = lazy(() => import('./pages/admin/slider/SliderManager'));
const NotFound = lazy(() => import('./pages/NotFound'));

// products/new and products/:id/edit both render ProductForm. Without a key
// tied to the route param, navigating directly between "new" and "edit" (or
// between two different products' edit pages) reuses the same component
// instance and its state — including the selected images — instead of
// remounting fresh. The key forces a clean remount every time.
function ProductFormRoute() {
  const { id } = useParams();
  return <ProductForm key={id || 'new'} />;
}

function RouteFallback() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-white">
      {/* Animated logo card */}
      <div className="relative w-16 h-16">
        {/* spinning ring */}
        <svg
          className="absolute inset-0 w-full h-full animate-spin text-emerald-600"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50" cy="50" r="44"
            stroke="currentColor"
            strokeWidth="5"
            strokeDasharray="70 140"
            strokeLinecap="round"
          />
        </svg>
        {/* logo inside ring */}
        <div className="absolute inset-1.5 rounded-2xl bg-white shadow-md flex items-center justify-center overflow-hidden">
          <img src="/logoo.png" alt="Mayureshops" className="w-8 h-8 object-contain" />
        </div>
      </div>

      {/* Bouncing dots */}
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '120ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '240ms' }} />
      </div>

      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
        Loading…
      </p>
    </div>
  );
}

export function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <main className="min-h-screen">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order-delivery" element={<OrderDelivery />} />
            <Route path="/why-choose-mayur" element={<WhyChooseMayur />} />
            <Route path="/quality-promise" element={<QualityPromise />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/returns" element={<Returns />} />

            {/* Admin — not linked from any customer-facing nav */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<ProductsList />} />
              <Route path="products/new" element={<ProductFormRoute />} />
              <Route path="products/:id" element={<ProductView />} />
              <Route path="products/:id/edit" element={<ProductFormRoute />} />
              <Route path="orders" element={<OrdersList />} />
              <Route path="slider" element={<SliderManager />} />
              {/* Unmatched admin sub-paths bounce to the dashboard rather
                  than falling through to the public 404 page below. */}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}

export default App;
