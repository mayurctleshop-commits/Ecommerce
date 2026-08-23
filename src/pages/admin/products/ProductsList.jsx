import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteProduct, getPrimaryImageUrl, listCategories, listProducts } from '../../../lib/products';
import { PRODUCTS_PAGE_SIZE } from '../../../lib/constants';
import StockBadge from '../../../components/StockBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import LoadingSpinner from '../../../components/LoadingSpinner';

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    listCategories().then(setCategories).catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, categoryId, page]);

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

  function handleSearchSubmit(e) {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput);
  }

  function handleDelete(product) {
    setDeleteTarget(product);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeletingId(deleteTarget.id);
    try {
      await deleteProduct(deleteTarget.id);
      setDeleteTarget(null);
      await refresh();
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    } finally {
      setDeletingId(null);
    }
  }

  const totalPages = Math.max(1, Math.ceil(count / PRODUCTS_PAGE_SIZE));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pine-950">Products</h1>
          <p className="text-sm text-gray-500 mt-1">{count} product{count === 1 ? '' : 's'} total</p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-4 py-2.5 transition-colors self-start sm:self-auto"
        >
          Add product
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <form onSubmit={handleSearchSubmit} className="flex-1 flex gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search products by name…"
            className="w-full sm:max-w-xs border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
          />
          <button
            type="submit"
            className="text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg px-4 py-2.5 transition-colors"
          >
            Search
          </button>
        </form>

        <select
          value={categoryId}
          onChange={(e) => {
            setPage(1);
            setCategoryId(e.target.value);
          }}
          className="border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
        >
          <option value="">All categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div className="bg-white border border-mist rounded-2xl overflow-hidden">
        {/* Desktop/tablet: table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-14 text-center">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <LoadingSpinner size="lg" color="forest" />
                      <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
                        Loading products…
                      </p>
                    </div>
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                    No products found.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const imageUrl = getPrimaryImageUrl(product);
                  return (
                    <tr key={product.id} className="border-b border-gray-50 last:border-0">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                            {imageUrl && (
                              <img src={imageUrl} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
                            )}
                          </div>
                          <span className="font-medium text-gray-900 line-clamp-1">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-gray-500">{product.category?.name || '—'}</td>
                      <td className="px-5 py-3">
                        {product.sale_price ? (
                          <span className="flex items-center gap-1.5">
                            <span className="text-gray-900 font-medium">₹{product.sale_price}</span>
                            <span className="text-gray-400 line-through text-xs">₹{product.price}</span>
                          </span>
                        ) : (
                          <span className="text-gray-900 font-medium">₹{product.price}</span>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">{product.stock_quantity}</span>
                          <StockBadge quantity={product.stock_quantity} />
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-3">
                          <Link to={`/admin/products/${product.id}`} className="text-gray-500 hover:text-forest-700 transition-colors">
                            View
                          </Link>
                          <Link to={`/admin/products/${product.id}/edit`} className="text-gray-500 hover:text-forest-700 transition-colors">
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            disabled={deletingId === product.id}
                            className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
                          >
                            {deletingId === product.id ? 'Deleting…' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile: card list, no horizontal scroll needed */}
        <div className="sm:hidden divide-y divide-gray-50">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-14 gap-3">
              <LoadingSpinner size="lg" color="forest" />
              <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
                Loading products…
              </p>
            </div>
          ) : products.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-gray-400">No products found.</p>
          ) : (
            products.map((product) => {
              const imageUrl = getPrimaryImageUrl(product);
              return (
                <div key={product.id} className="p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                      {imageUrl && (
                        <img src={imageUrl} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                      <p className="text-xs text-gray-400">{product.category?.name || '—'}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    {product.sale_price ? (
                      <span className="flex items-center gap-1.5">
                        <span className="text-gray-900 font-medium text-sm">₹{product.sale_price}</span>
                        <span className="text-gray-400 line-through text-xs">₹{product.price}</span>
                      </span>
                    ) : (
                      <span className="text-gray-900 font-medium text-sm">₹{product.price}</span>
                    )}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{product.stock_quantity}</span>
                      <StockBadge quantity={product.stock_quantity} />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm pt-1 border-t border-gray-50">
                    <Link
                      to={`/admin/products/${product.id}`}
                      className="text-gray-500 hover:text-forest-700 transition-colors pt-2"
                    >
                      View
                    </Link>
                    <Link
                      to={`/admin/products/${product.id}/edit`}
                      className="text-gray-500 hover:text-forest-700 transition-colors pt-2"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(product)}
                      disabled={deletingId === product.id}
                      className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50 ml-auto pt-2"
                    >
                      {deletingId === product.id ? 'Deleting…' : 'Delete'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="text-sm text-gray-600 hover:text-forest-700 disabled:opacity-40 disabled:hover:text-gray-600 transition-colors"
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
            className="text-sm text-gray-600 hover:text-forest-700 disabled:opacity-40 disabled:hover:text-gray-600 transition-colors"
          >
            Next →
          </button>
        </div>
      )}

      {/* Product delete confirmation modal */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        message="This product and its image attachments will be permanently removed. This cannot be undone."
        tone="danger"
        confirmLabel="Delete product"
        dismissLabel="Cancel"
        loading={Boolean(deletingId)}
        onConfirm={handleConfirmDelete}
        onDismiss={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default ProductsList;
