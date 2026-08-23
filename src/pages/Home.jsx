import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import CategoryFilterModal from '../components/CategoryFilterModal';
import QuickViewModal from '../components/QuickViewModal';
import WhyChooseMayurSection from '../components/WhyChooseMayur';
import { listCategories, listProducts } from '../lib/products';
import { listActiveSlides } from '../lib/slider';

const FEATURED_COUNT = 12;

const CategoryIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h18M6 9h12M9 13.5h6M10.5 18h3" />
  </svg>
);

function Home() {
  const [slides, setSlides] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Fetch active slider slides on mount (silently — homepage won't crash if
  // the table doesn't exist or there are no slides yet)
  useEffect(() => {
    listActiveSlides()
      .then(setSlides)
      .catch(() => {});
  }, []);

  useEffect(() => {
    listCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError('');
    listProducts({ categoryIds: selectedCategoryIds, page: 1, pageSize: FEATURED_COUNT })
      .then(({ products: data }) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [selectedCategoryIds]);

  function removeCategory(id) {
    setSelectedCategoryIds((prev) => prev.filter((i) => i !== id));
  }

  const selectedCategories = categories.filter((cat) => selectedCategoryIds.includes(cat.id));

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <main className="relative bg-white">
        <HeroSlider slides={slides} />

        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="relative flex items-center justify-center mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center">Shop our picks</h2>
            <Link
              to="/products"
              className="absolute right-0 text-xs text-gray-400 hover:text-gray-700 transition-colors"
            >
              View all →
            </Link>
          </div>

          {/* Category filter trigger */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => setCategoryModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors"
            >
              <CategoryIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium">
                {selectedCategoryIds.length > 0 ? `Categories (${selectedCategoryIds.length})` : 'Categories'}
              </span>
            </button>

            {selectedCategories.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {selectedCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => removeCategory(cat.id)}
                    className="group inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-brand-green text-white text-xs font-medium hover:bg-brand-green-dark transition-colors"
                  >
                    {cat.name}
                    <span className="text-white/60 group-hover:text-white">✕</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedCategoryIds([])}
                  className="text-xs text-gray-400 hover:text-gray-700 underline transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: FEATURED_COUNT }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <p className="text-sm text-red-500 text-center py-12">{error}</p>
          ) : products.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-12">
              {selectedCategoryIds.length > 0 ? 'No products match your selected categories.' : 'No products available yet.'}
            </p>
          ) : (
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
                >
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </div>
              ))}
            </div>
          )}
        </section>

        <WhyChooseMayurSection />
      </main>

      <Footer showTopBorder={false} />

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}

      {categoryModalOpen && (
        <CategoryFilterModal
          categories={categories}
          selectedIds={selectedCategoryIds}
          onApply={setSelectedCategoryIds}
          onClose={() => setCategoryModalOpen(false)}
        />
      )}
    </div>
  );
}

export default Home;
