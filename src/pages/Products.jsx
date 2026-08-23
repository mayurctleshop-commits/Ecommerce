import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import ProductFilters from '../components/ProductFilters';
import QuickViewModal from '../components/QuickViewModal';
import { listCategories, listProducts } from '../lib/products';
import { PRODUCTS_PAGE_SIZE } from '../lib/constants';

function Products() {
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';
  const categoryFromUrl = searchParams.get('category') || '';

  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState(categoryFromUrl);
  const [searchInput, setSearchInput] = useState(searchFromUrl);
  const [search, setSearch] = useState(searchFromUrl);

  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    listCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  // Lets the navbar's search (which always navigates to /products?search=…)
  // and links like Buying Guides' "Shop Electronics" (?category=…) drive
  // results here even if this page was already mounted — a plain useState
  // initializer would only catch the very first navigation.
  useEffect(() => {
    setSearchInput(searchFromUrl);
    setSearch(searchFromUrl);
    setCategoryId(categoryFromUrl);
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchFromUrl, categoryFromUrl]);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, categoryId]);

  async function refresh() {
    setLoading(true);
    setError('');
    try {
      const { products: data, count: total } = await listProducts({ search, categoryId, page });
      setProducts(data);
      setCount(total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Search/category updates go through these instead of the raw setters so
  // the page reset and the filter change land in the same render — one
  // fetch at page 1 for the new filter, not a wasted fetch at the old page.
  function handleCategoryChange(id) {
    setCategoryId(id);
    setPage(1);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  }

  const hasActiveFilters = Boolean(search || categoryId);
  const totalPages = Math.max(1, Math.ceil(count / PRODUCTS_PAGE_SIZE));

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">All Products</h1>

        <ProductFilters
          categories={categories}
          categoryId={categoryId}
          onCategoryChange={handleCategoryChange}
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
        />

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: PRODUCTS_PAGE_SIZE }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-sm text-red-500 mb-3">{error}</p>
            <button onClick={refresh} className="text-sm text-gray-700 underline">
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-20">
            {hasActiveFilters ? 'No products match your search.' : 'No products available yet. Check back soon.'}
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-10">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="text-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
                >
                  ← Previous
                </button>
                <span className="text-xs text-gray-400">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="text-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
}

export default Products;
