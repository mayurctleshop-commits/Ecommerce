import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { supabase } from '../lib/supabaseClient';
import { getPrimaryImageUrl } from '../lib/products';
import { createPendingOrder } from '../lib/orders';
import { buildOrderMessage, buildWhatsAppLink } from '../lib/whatsapp';
import { WHATSAPP_NUMBER } from '../lib/constants';
import { getBusinessErrorMessage } from '../lib/errors';

function Cart() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();

  const [productsById, setProductsById] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const productIds = [...new Set(items.map((i) => i.productId))];
  const productIdsKey = productIds.slice().sort().join(',');

  // Prices, stock, name, and image are always re-fetched live here —
  // localStorage only ever supplies productId/quantity/color/size.
  useEffect(() => {
    if (productIds.length === 0) {
      setProductsById({});
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError('');
    supabase
      .from('products')
      .select('*, category:categories(name), product_images(id, is_primary, sort_order, media(url))')
      .in('id', productIds)
      .then(({ data, error }) => {
        if (error) throw error;
        const map = {};
        data.forEach((p) => {
          map[p.id] = p;
        });
        setProductsById(map);
      })
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productIdsKey]);

  const rows = items.map((item) => {
    const product = productsById[item.productId];
    if (!product) {
      return { item, product: null, unavailable: true, insufficientStock: false };
    }
    return {
      item,
      product,
      unavailable: product.stock_quantity <= 0,
      insufficientStock: product.stock_quantity > 0 && item.quantity > product.stock_quantity,
    };
  });

  const hasIssue = !loading && rows.some((r) => r.unavailable || r.insufficientStock);
  const canCheckout = !loading && items.length > 0 && !hasIssue;

  const subtotal = rows.reduce((sum, r) => {
    if (!r.product) return sum;
    const unitPrice = r.product.sale_price ?? r.product.price;
    return sum + unitPrice * r.item.quantity;
  }, 0);

  async function handleCheckout() {
    setSubmitting(true);
    setSubmitError('');
    try {
      const payload = items.map((i) => ({
        product_id: i.productId,
        quantity: i.quantity,
        color: i.color || null,
        size: i.size || null,
      }));
      const result = await createPendingOrder(payload);
      // create_pending_order only returns pricing/variant data — the image
      // comes from the product rows already fetched into productsById for
      // the cart display, matched back up by product_id.
      const itemsWithImages = result.items.map((item) => ({
        ...item,
        imageUrl: getPrimaryImageUrl(productsById[item.product_id]),
      }));
      const message = buildOrderMessage(result.order_id, itemsWithImages, result.total_amount);
      const href = buildWhatsAppLink(message, WHATSAPP_NUMBER);

      clearCart();
      setPlacedOrder({ ...result, whatsappHref: href });
      window.open(href, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setSubmitError(getBusinessErrorMessage(err, "We couldn't place your order. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 max-w-lg w-full mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 mb-3">Order placed</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Ref #{placedOrder.order_id.slice(0, 8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Total ₹{Number(placedOrder.total_amount).toFixed(2)} — we'll confirm availability and delivery with you
            on WhatsApp.
          </p>
          <a
            href={placedOrder.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full px-6 py-3.5 transition-colors"
          >
            Continue to WhatsApp
          </a>
          <div className="mt-6">
            <Link to="/products" className="text-sm text-gray-500 hover:text-gray-900 underline">
              Continue shopping
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-sm text-gray-400 mb-4">Your cart is empty.</p>
            <Link to="/products" className="text-sm font-medium text-gray-900 underline">
              Browse products
            </Link>
          </div>
        ) : loading ? (
          <div className="flex flex-col gap-4 animate-pulse">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-4 border border-gray-100 rounded-2xl p-4">
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="h-3.5 w-1/2 bg-gray-100 rounded-full" />
                  <div className="h-3 w-16 bg-gray-100 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : loadError ? (
          <p className="text-sm text-red-500 text-center py-20">{loadError}</p>
        ) : (
          <>
            <div className="flex flex-col gap-4 mb-8">
              {rows.map(({ item, product, unavailable, insufficientStock }) => {
                const imageUrl = product ? getPrimaryImageUrl(product) : null;
                const unitPrice = product ? product.sale_price ?? product.price : null;

                return (
                  <div key={item.key} className="flex flex-wrap items-center gap-x-4 gap-y-3 border border-gray-100 rounded-2xl p-4">
                    <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0">
                      {imageUrl && (
                        <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
                      )}
                    </div>

                    <div className="flex-1 min-w-[140px]">
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">
                        {product ? product.name : 'Product no longer available'}
                      </p>
                      {(item.color || item.size) && (
                        <p className="text-xs text-gray-400 mt-0.5">
                          {[item.color, item.size].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {product && <p className="text-sm text-gray-900 mt-1">₹{unitPrice}</p>}
                      {unavailable && (
                        <p className="text-xs text-red-500 mt-1">
                          {product ? 'Out of stock' : 'This product is no longer available.'}
                        </p>
                      )}
                      {insufficientStock && (
                        <p className="text-xs text-red-500 mt-1">
                          Only {product.stock_quantity} left — reduce quantity to continue.
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 ml-auto">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="px-2.5 py-1 text-gray-500 hover:text-gray-900"
                        >
                          −
                        </button>
                        <span className="px-2.5 text-sm text-gray-900">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, product ? Math.min(product.stock_quantity, item.quantity + 1) : item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-gray-500 hover:text-gray-900"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-xs text-red-500 hover:text-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

           <div className="flex items-center justify-between border-t border-gray-100 pt-6">
  <div>
    <p className="text-sm text-gray-500">Subtotal</p>
    <p className="text-xs text-gray-400 mt-1">Delivery charges not included</p>
  </div>
  <p className="text-lg font-semibold text-gray-900">₹{subtotal.toFixed(2)}</p>
</div>

            {submitError && <p className="text-xs text-red-500 mt-4 text-center">{submitError}</p>}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={!canCheckout || submitting}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full px-6 py-3.5 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {submitting ? 'Placing order…' : 'Send order via WhatsApp'}
            </button>
            <p className="text-xs text-gray-400 mt-3 text-center">
              We'll confirm final pricing, availability, and delivery with you on WhatsApp.
            </p>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;
