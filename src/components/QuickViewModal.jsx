import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getPrimaryImageUrl } from '../lib/products';
import { useCart } from '../context/CartContext';
import StockBadge from './StockBadge';

function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart();
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  const imageUrl = getPrimaryImageUrl(product);
  const outOfStock = product.stock_quantity <= 0;

  function handleAddToCart() {
    if (product.colors?.length > 0 && !color) {
      setError('Please select a color.');
      return;
    }
    if (product.sizes?.length > 0 && !size) {
      setError('Please select a size.');
      return;
    }
    setError('');
    addItem(product, { color, size, quantity });
    setAdded(true);
  }

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-square bg-gray-50 sm:rounded-l-2xl overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No image</div>
          )}
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-1">{product.category?.name || 'Uncategorized'}</p>
              <h2 className="text-lg font-bold text-gray-900">{product.name}</h2>
            </div>
            <button type="button" onClick={onClose} className="text-red-500  text-sm">
              Close
            </button>
          </div>

          <div className="flex items-center gap-3">
            {product.sale_price ? (
              <span className="flex items-center gap-1.5">
                <span className="text-lg font-semibold text-gray-900">₹{product.sale_price}</span>
                <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
              </span>
            ) : (
              <span className="text-lg font-semibold text-gray-900">₹{product.price}</span>
            )}
            <StockBadge quantity={product.stock_quantity} />
            {product.stock_quantity > 0 && (
              <span className="text-xs text-gray-400">({product.stock_quantity} available)</span>
            )}
          </div>

          {product.description && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1.5">Description</p>
              <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{product.description}</p>
            </div>
          )}

          {product.colors?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1.5">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      color === c ? 'border-brand-green bg-brand-green text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes?.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-700 mb-1.5">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      size === s ? 'border-brand-green bg-brand-green text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!outOfStock && (
            <div className="flex items-center gap-3">
              <p className="text-xs font-medium text-gray-700">Qty</p>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1.5 text-gray-500 hover:text-gray-900"
                >
                  −
                </button>
                <span className="px-3 text-sm text-gray-900">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock_quantity, q + 1))}
                  className="px-3 py-1.5 text-gray-500 hover:text-gray-900"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {error && <p className="text-xs text-red-500">{error}</p>}
          {added && <p className="text-xs text-emerald-600">Added to cart.</p>}

          <div className="flex items-center gap-3 mt-auto pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={outOfStock}
              className="flex-1 text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-dark rounded-full px-5 py-3 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {outOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <Link
              to={`/products/${product.id}`}
              className="text-sm font-medium text-gray-700 border border-gray-200 hover:bg-gray-50 rounded-full px-5 py-3 transition-colors"
            >
              View Product
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuickViewModal;
