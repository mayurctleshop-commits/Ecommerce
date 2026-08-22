import { Link } from 'react-router-dom';
import { getPrimaryImageUrl } from '../lib/products';
import StockBadge from './StockBadge';

function ProductCard({ product, onQuickView }) {
  const imageUrl = getPrimaryImageUrl(product);

  return (
    <div className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-md transition-shadow">
      <Link to={`/products/${product.id}`} className="block">
        <div className="aspect-square bg-gray-50 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No image</div>
          )}
        </div>
      </Link>

      {onQuickView && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onQuickView(product);
          }}
          className="absolute top-3 right-3 text-xs font-medium bg-white/95 text-gray-900 px-3 py-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Quick View
        </button>
      )}

      <Link to={`/products/${product.id}`} className="flex flex-col gap-1.5 p-4">
        <p className="text-xs text-gray-400">{product.category?.name || 'Uncategorized'}</p>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mt-1">
          <div>
            {product.sale_price ? (
              <span className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-gray-900">₹{product.sale_price}</span>
                <span className="text-xs text-gray-400 line-through">₹{product.price}</span>
              </span>
            ) : (
              <span className="text-sm font-semibold text-gray-900">₹{product.price}</span>
            )}
          </div>
          <StockBadge quantity={product.stock_quantity} />
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
