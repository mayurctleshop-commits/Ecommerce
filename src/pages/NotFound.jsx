import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-5 py-20">
        <div className="max-w-md w-full text-center">
          <div className="relative inline-block mb-2">
            <p className="text-[7rem] sm:text-[9rem] font-black leading-none text-gray-100 select-none">404</p>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="absolute inset-0 m-auto w-14 h-14 sm:w-16 sm:h-16 text-gray-900"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.75 9.75c0-1.795 1.045-3.25 2.25-3.25s2.25 1.455 2.25 3.25c0 1.263-.72 2.008-1.44 2.746-.539.554-1.06 1.09-1.06 1.754v.5M12 17.25h.008v.008H12v-.008zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Nothing is here — impossibly.</h1>
          <p className="text-sm text-gray-500 leading-relaxed mb-8">
            The page you're looking for doesn't exist, moved, or the link's a little off. Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto text-sm font-semibold text-white bg-gray-900 hover:bg-gray-700 rounded-full px-8 py-3.5 transition-colors"
            >
              Back to home
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto text-sm font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-full px-8 py-3.5 transition-colors"
            >
              Browse products
            </Link>
          </div>
        </div>
      </main>

      <Footer showOrderBanner={false} />
    </div>
  );
}

export default NotFound;
