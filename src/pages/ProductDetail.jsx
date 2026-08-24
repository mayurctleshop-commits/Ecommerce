import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StockBadge from '../components/StockBadge';
import ProductCard from '../components/ProductCard';
import { getExpectedDeliveryDate, getProduct, getPrimaryImageUrl, listRelatedProducts } from '../lib/products';
import { useCart } from '../context/CartContext';
import { WHATSAPP_NUMBER } from '../lib/constants';
import { buildOrderMessage, buildWhatsAppLink } from '../lib/whatsapp';
import { createPendingOrder } from '../lib/orders';
import { getBusinessErrorMessage } from '../lib/errors';

const TruckIcon = () => (
  <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V6a1 1 0 011-1h9a1 1 0 011 1v10.5M3 16.5h11M3 16.5H1.5m12.5 0h3.5l3-4h-6.5v4zm0 0v-4m8 4a1.75 1.75 0 11-3.5 0 1.75 1.75 0 013.5 0zM8 16.5a1.75 1.75 0 11-3.5 0 1.75 1.75 0 013.5 0z" />
  </svg>
);

const RefundIcon = () => (
  <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h10a6 6 0 016 6v1" />
  </svg>
);

function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [activeImage, setActiveImage] = useState(null);
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState('');
  const [added, setAdded] = useState(false);
  const [buyNowSubmitting, setBuyNowSubmitting] = useState(false);
  const [buyNowError, setBuyNowError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setRelatedProducts([]);
    getProduct(id)
      .then((data) => {
        setProduct(data);
        const images = [...(data.product_images || [])].sort((a, b) => a.sort_order - b.sort_order);
        const primary = images.find((img) => img.is_primary) || images[0];
        setActiveImage(primary?.media.url || null);
      })
      .catch(() => setError('This product could not be found.'))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!product?.category_id) return;
    listRelatedProducts(product.category_id, product.id)
      .then(setRelatedProducts)
      .catch(() => setRelatedProducts([]));
  }, [product?.category_id, product?.id]);

  function validateVariants() {
    if (product.colors?.length > 0 && !color) {
      setValidationError('Please select a color.');
      return false;
    }
    if (product.sizes?.length > 0 && !size) {
      setValidationError('Please select a size.');
      return false;
    }
    setValidationError('');
    return true;
  }

  function handleAddToCart() {
    if (!validateVariants()) return;
    addItem(product, { color, size, quantity });
    setAdded(true);
  }

  async function handleBuyNow() {
    if (!validateVariants()) return;
    setBuyNowSubmitting(true);
    setBuyNowError('');
    try {
      const payload = [{
        product_id: product.id,
        quantity,
        color: color || null,
        size: size || null,
      }];
      const result = await createPendingOrder(payload);
      const itemsWithImages = result.items.map((item) => ({
        ...item,
        imageUrl: getPrimaryImageUrl(product),
      }));
      const message = buildOrderMessage(result.order_id, itemsWithImages, result.total_amount);
      const href = buildWhatsAppLink(message, WHATSAPP_NUMBER);
      window.open(href, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setBuyNowError(getBusinessErrorMessage(err, "Couldn't place your order. Please try again."));
    } finally {
      setBuyNowSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-pulse">
            <div className="aspect-square bg-gray-100 rounded-2xl" />
            <div className="flex flex-col gap-4">
              <div className="h-3 w-24 bg-gray-100 rounded-full" />
              <div className="h-7 w-2/3 bg-gray-100 rounded-full" />
              <div className="h-5 w-20 bg-gray-100 rounded-full" />
              <div className="h-3 w-full bg-gray-100 rounded-full mt-2" />
              <div className="h-3 w-5/6 bg-gray-100 rounded-full" />
              <div className="h-10 w-40 bg-gray-100 rounded-full mt-4" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center gap-3 px-5 text-center">
          <p className="text-sm text-gray-500">{error || 'This product could not be found.'}</p>
          <Link to="/products" className="text-sm font-medium text-gray-900 underline">
            Back to all products
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const images = [...(product.product_images || [])].sort((a, b) => a.sort_order - b.sort_order);
  const outOfStock = product.stock_quantity <= 0;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-16">
        <Link to="/products" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
          ← Back to products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-4">
          {/* Gallery */}
          <div>
            <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden mb-3">
              {activeImage ? (
                <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300 text-xs">No image</div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImage(img.media.url)}
                    className={`w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${activeImage === img.media.url ? 'border-gray-900' : 'border-transparent hover:border-gray-200'
                      }`}
                  >
                    <img src={img.media.url} alt={img.media.filename} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                {product.category?.name || 'Uncategorized'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{product.name}</h1>
              {product.brand && <p className="text-sm text-gray-400 mt-1">by {product.brand}</p>}
            </div>

            <div className="flex items-center gap-3">
              {product.sale_price ? (
                <span className="flex items-center gap-2">
                  <span className="text-xl font-semibold text-gray-900">₹{product.sale_price}</span>
                  <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
                </span>
              ) : (
                <span className="text-xl font-semibold text-gray-900">₹{product.price}</span>
              )}
              <StockBadge quantity={product.stock_quantity} />
              {product.stock_quantity > 0 && (
                <span className="text-xs text-gray-400">({product.stock_quantity} available)</span>
              )}
            </div>



            {product.colors?.length > 0 && (
              <div>
                <p className="text-xs font-medium text-gray-700 mb-1.5">Color</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${color === c ? 'border-brand-green bg-brand-green text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400'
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
                      className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${size === s ? 'border-brand-green bg-brand-green text-white' : 'border-gray-200 text-gray-700 hover:border-gray-400'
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

            {validationError && <p className="text-xs text-red-500">{validationError}</p>}
            {added && <p className="text-xs text-emerald-600">Added to cart.</p>}
            {buyNowError && <p className="text-xs text-red-500">{buyNowError}</p>}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                id="add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={outOfStock}
                className="flex-1 sm:flex-none text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-dark rounded-full px-8 py-3.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {outOfStock ? 'Out of Stock' : 'Add to Cart'}
              </button>

              {!outOfStock && (
                <button
                  type="button"
                  id="buy-now-btn"
                  onClick={handleBuyNow}
                  disabled={buyNowSubmitting}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-700 rounded-full px-8 py-3.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {buyNowSubmitting ? 'Placing order…' : 'Buy Now'}
                </button>
              )}
            </div>

            {/* Bulk Order / Wholesale Inquiry */}
            <div className="flex flex-col gap-2 rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
              <p className="text-sm text-gray-700">
                <span className="font-bold text-emerald-700 text-base">Need this product in bulk?</span>{' '}
                <span className="text-gray-500">Contact us on WhatsApp for wholesale pricing.</span>
              </p>
              <a
                href={buildWhatsAppLink(
                  `Hi, I need ${product.name} in bulk quantity. Please share the wholesale price and details.`,
                  WHATSAPP_NUMBER
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-fit text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1ebe57] rounded-full px-6 py-2.5 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Buy in Bulk
              </a>
            </div>

            <div className="mt-4">
              <h4 className="text-lg font-medium text-gray-700 mb-1.5">Product Description</h4>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{product.description}</p>
            </div>

            {/* Refund & delivery */}
            <div className="flex flex-col gap-3 rounded-2xl bg-gray-50 p-4">
              <div className="flex items-center gap-2.5 text-sm text-gray-700">
                <TruckIcon />
                <span>
                  {product.estimated_delivery_days != null ? (
                    <>
                      Expected delivery by{' '}
                      <span className="font-medium text-gray-900">
                        {getExpectedDeliveryDate(product.estimated_delivery_days)}
                      </span>
                    </>
                  ) : (
                    <>
                      Estimated delivery in{' '}
                      <span className="font-medium text-gray-900">3–7 business days</span>
                    </>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-gray-700">
                <RefundIcon />
                <span>
                  {product.is_refundable ? (
                    <>
                      Refundable within <span className="font-medium text-gray-900">{product.refund_days} days</span>
                    </>
                  ) : (
                    'Non-Refundable'
                  )}
                </span>

              </div>
              <p className="text-sm text-gray-500">
                Delivery charges are not included.
              </p>
            </div>

            {/* Specifications */}
            {(product.features?.length > 0 || product.weight != null || product.tags?.length > 0) && (
              <div className="border-t border-gray-100 pt-5 mt-2 flex flex-col gap-4">
                {product.features?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2">Specifications</p>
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
                {product.weight != null && (
                  <p className="text-sm text-gray-600">
                    <span className="text-gray-400">Weight:</span> {product.weight} kg
                  </p>
                )}
                {product.tags?.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-50 text-gray-600 px-2.5 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-16 sm:mt-20 border-t border-gray-100 pt-10 sm:pt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
              {product.category?.name ? `More in ${product.category.name}` : 'You may also like'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetail;
