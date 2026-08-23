import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteProduct, getProduct } from '../../../lib/products';
import StockBadge from '../../../components/StockBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import LoadingSpinner from '../../../components/LoadingSpinner';

function ProductView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    getProduct(id)
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleConfirmDelete() {
    setDeleting(true);
    try {
      await deleteProduct(id);
      navigate('/admin/products');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
      setDeleteOpen(false);
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <LoadingSpinner size="lg" color="forest" />
        <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
          Loading product…
        </p>
      </div>
    );
  }
  if (error) return <p className="text-sm text-red-500">{error}</p>;
  if (!product) return null;

  const images = [...(product.product_images || [])].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
        ← Back to products
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mt-2 mb-6">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-pine-950 break-words">{product.name}</h1>
          <p className="text-sm text-gray-500 mt-1">{product.category?.name || 'Uncategorized'}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to={`/admin/products/${id}/edit`}
            className="text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg px-4 py-2 transition-colors"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            disabled={deleting}
            className="text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg px-4 py-2 transition-colors disabled:opacity-50"
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3 mb-6">
          {images.map((img) => (
            <div key={img.id} className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 border border-mist">
              <img src={img.media.url} alt={img.media.filename} loading="lazy" className="w-full h-full object-cover" />
              {img.is_primary && (
                <span className="absolute bottom-1.5 left-1.5 text-[10px] font-medium bg-forest-600 text-white px-1.5 py-0.5 rounded">
                  Primary
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="bg-white border border-mist rounded-2xl p-6 flex flex-col gap-5">
        <div className="flex items-center gap-6 flex-wrap">
          <div>
            <p className="text-xs text-gray-400 mb-1">Price</p>
            {product.sale_price ? (
              <p className="text-sm">
                <span className="font-semibold text-gray-900">₹{product.sale_price}</span>{' '}
                <span className="text-gray-400 line-through">₹{product.price}</span>
              </p>
            ) : (
              <p className="text-sm font-semibold text-gray-900">₹{product.price}</p>
            )}
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Stock</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-900">{product.stock_quantity}</span>
              <StockBadge quantity={product.stock_quantity} />
            </div>
          </div>
          {product.brand && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Brand</p>
              <p className="text-sm text-gray-900">{product.brand}</p>
            </div>
          )}
          {product.weight != null && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Weight</p>
              <p className="text-sm text-gray-900">{product.weight} kg</p>
            </div>
          )}
          <div>
            <p className="text-xs text-gray-400 mb-1">Refund policy</p>
            <p className="text-sm text-gray-900">
              {product.is_refundable ? `Refundable within ${product.refund_days} days` : 'Non-Refundable'}
            </p>
          </div>
          {product.estimated_delivery_days != null && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Estimated delivery</p>
              <p className="text-sm text-gray-900">{product.estimated_delivery_days} days</p>
            </div>
          )}
        </div>

        <div>
          <p className="text-xs text-gray-400 mb-1.5">Description</p>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{product.description}</p>
        </div>

        {product.tags?.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-1.5">Tags</p>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="text-xs bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {product.colors?.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-1.5">Colors</p>
            <p className="text-sm text-gray-700">{product.colors.join(', ')}</p>
          </div>
        )}

        {product.sizes?.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-1.5">Sizes</p>
            <p className="text-sm text-gray-700">{product.sizes.join(', ')}</p>
          </div>
        )}

        {product.features?.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-1.5">Specifications</p>
            <dl className="grid grid-cols-2 gap-2">
              {product.features.map((f, i) => (
                <div key={i} className="text-sm">
                  <dt className="text-gray-400 text-xs">{f.key}</dt>
                  <dd className="text-gray-900">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={deleteOpen}
        title={`Delete "${product.name}"?`}
        message="This product and its image attachments will be permanently removed. This cannot be undone."
        tone="danger"
        confirmLabel="Delete product"
        dismissLabel="Cancel"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onDismiss={() => setDeleteOpen(false)}
      />
    </div>
  );
}

export default ProductView;
