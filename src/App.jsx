import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import OrderDelivery from './pages/OrderDelivery';
import './App.css';

function Products() {
  return <div className="p-8 md:p-16"><h2 className="text-3xl font-bold text-white">Products</h2></div>;
}

function Cart() {
  return <div className="p-8 md:p-16"><h2 className="text-3xl font-bold text-white">Cart</h2></div>;
}

export function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/order-delivery" element={<OrderDelivery />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
