import { useEffect, useRef, useState } from 'react';
import { listProducts } from '../../lib/products';
import { createPendingOrder } from '../../lib/orders';
import { getBusinessErrorMessage } from '../../lib/errors';

// ── Helpers ───────────────────────────────────────────────────────────────────

function getPrimaryImageUrl(product) {
  const images = product?.product_images || [];
  if (images.length === 0) return null;
  const sorted = [...images].sort((a, b) => a.sort_order - b.sort_order);
  const primary = sorted.find((i) => i.is_primary) || sorted[0];
  return primary?.media?.url || null;
}

// ── Product search result row ─────────────────────────────────────────────────

function SearchResultRow({ product, onAdd }) {
  const imgUrl = getPrimaryImageUrl(product);
  const displayPrice = product.sale_price ?? product.price;
  const outOfStock = product.stock_quantity <= 0;

  return (
    <button
      type="button"
      onClick={() => !outOfStock && onAdd(product)}
      disabled={outOfStock}
      className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
        {imgUrl ? (
          <img src={imgUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-[10px]">—</div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
        <p className="text-xs text-gray-400">
          ₹{displayPrice}
          {product.sale_price && (
            <span className="line-through ml-1.5 text-gray-300">₹{product.price}</span>
          )}
          <span className="mx-1.5">·</span>
          {outOfStock ? (
            <span className="text-red-500">Out of stock</span>
          ) : (
            <span>{product.stock_quantity} in stock</span>
          )}
        </p>
      </div>
      {!outOfStock && (
        <span className="text-xs font-medium text-forest-600 flex-shrink-0">+ Add</span>
      )}
    </button>
  );
}

// ── Line item card (selected product in the order) ────────────────────────────

function LineItemCard({ item, onUpdate, onRemove }) {
  const { product } = item;
  const displayPrice = product.sale_price ?? product.price;
  const lineTotal = displayPrice * item.quantity;
  const colors = product.colors || [];
  const sizes = product.sizes || [];

  return (
    <div className="flex flex-col gap-2 bg-white border border-mist rounded-xl p-3">
      {/* Header row */}
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">₹{displayPrice} each</p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs text-red-500 hover:text-red-700 transition-colors flex-shrink-0 pt-0.5"
        >
          Remove
        </button>
      </div>

      {/* Variant selectors + quantity */}
      <div className="flex flex-wrap items-end gap-3">
        {colors.length > 0 && (
          <div className="flex-1 min-w-[100px]">
            <label className="text-[11px] font-medium text-gray-500 mb-1 block">Color</label>
            <select
              value={item.color}
              onChange={(e) => onUpdate({ color: e.target.value })}
              className="w-full text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
            >
              <option value="">Select</option>
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {sizes.length > 0 && (
          <div className="flex-1 min-w-[100px]">
            <label className="text-[11px] font-medium text-gray-500 mb-1 block">Size</label>
            <select
              value={item.size}
              onChange={(e) => onUpdate({ size: e.target.value })}
              className="w-full text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent"
            >
              <option value="">Select</option>
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="text-[11px] font-medium text-gray-500 mb-1 block">Qty</label>
          <div className="flex items-center border border-gray-200 rounded-lg">
            <button
              type="button"
              onClick={() => onUpdate({ quantity: Math.max(1, item.quantity - 1) })}
              className="px-2 py-1 text-gray-500 hover:text-gray-900 text-xs"
            >
              −
            </button>
            <span className="px-2 text-xs text-gray-900 min-w-[20px] text-center">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdate({ quantity: Math.min(product.stock_quantity, item.quantity + 1) })}
              className="px-2 py-1 text-gray-500 hover:text-gray-900 text-xs"
            >
              +
            </button>
          </div>
        </div>

        <p className="text-sm font-semibold text-gray-900 ml-auto">₹{lineTotal.toFixed(2)}</p>
      </div>

      {/* Validation hints */}
      {colors.length > 0 && !item.color && (
        <p className="text-[11px] text-amber-600">Please select a color</p>
      )}
      {sizes.length > 0 && !item.size && (
        <p className="text-[11px] text-amber-600">Please select a size</p>
      )}
    </div>
  );
}

// ── Main modal ────────────────────────────────────────────────────────────────

function CreateOrderModal({ open, onClose, onCreated }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [lineItems, setLineItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const searchInputRef = useRef(null);
  const debounceRef = useRef(null);

  // Reset state when modal opens
  useEffect(() => {
    if (open) {
      setSearchQuery('');
      setSearchResults([]);
      setLineItems([]);
      setSubmitError('');
      // Focus search input after mount
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [open]);

  // Debounced product search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!searchQuery.trim()) {
      setSearchResults([]);
      setSearching(false);
      return;
    }

    setSearching(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const { products } = await listProducts({ search: searchQuery.trim(), pageSize: 8 });
        setSearchResults(products);
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery]);

  // ── Item management ─────────────────────────────────────────────────────────

  function addProduct(product) {
    // Check if already added (same product id — different variant = same line
    // item to start; admin picks variant after adding)
    const exists = lineItems.find((li) => li.product.id === product.id);
    if (exists) return;

    setLineItems((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        product,
        color: '',
        size: '',
        quantity: 1,
      },
    ]);
    // Clear search after adding
    setSearchQuery('');
    setSearchResults([]);
  }

  function updateLineItem(id, updates) {
    setLineItems((prev) => prev.map((li) => (li.id === id ? { ...li, ...updates } : li)));
  }

  function removeLineItem(id) {
    setLineItems((prev) => prev.filter((li) => li.id !== id));
  }

  // ── Validation ──────────────────────────────────────────────────────────────

  const hasVariantErrors = lineItems.some((li) => {
    const colors = li.product.colors || [];
    const sizes = li.product.sizes || [];
    return (colors.length > 0 && !li.color) || (sizes.length > 0 && !li.size);
  });

  const canSubmit = lineItems.length > 0 && !hasVariantErrors && !submitting;

  const estimatedTotal = lineItems.reduce((sum, li) => {
    const price = li.product.sale_price ?? li.product.price;
    return sum + price * li.quantity;
  }, 0);

  // ── Submit ──────────────────────────────────────────────────────────────────

  async function handleSubmit() {
    setSubmitting(true);
    setSubmitError('');
    try {
      const payload = lineItems.map((li) => ({
        product_id: li.product.id,
        quantity: li.quantity,
        color: li.color || null,
        size: li.size || null,
      }));
      await createPendingOrder(payload);
      onCreated();
    } catch (err) {
      setSubmitError(getBusinessErrorMessage(err, "Couldn't create the order. Please check stock and try again."));
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/50 flex items-stretch justify-end" onClick={onClose}>
      <div
        className="bg-white w-full max-w-lg flex flex-col shadow-2xl animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <h2 className="text-base font-semibold text-pine-950">Create Order</h2>
            <p className="text-xs text-gray-400 mt-0.5">Add products for a WhatsApp or direct order</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-700 transition-colors rounded-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body (scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-5">
          {/* ── Product search ──────────────────────────────────────────── */}
          <div className="relative">
            <label className="text-xs font-medium text-gray-700 mb-1.5 block">Search products</label>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type product name…"
                autoComplete="off"
                className="w-full border border-gray-200 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition"
              />
            </div>

            {/* Search results dropdown */}
            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto z-10">
                {searching ? (
                  <p className="text-xs text-gray-400 px-3 py-4 text-center">Searching…</p>
                ) : searchResults.length === 0 ? (
                  <p className="text-xs text-gray-400 px-3 py-4 text-center">No products found</p>
                ) : (
                  <div className="divide-y divide-gray-50">
                    {searchResults.map((product) => (
                      <SearchResultRow key={product.id} product={product} onAdd={addProduct} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Selected items ─────────────────────────────────────────── */}
          {lineItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <svg className="w-10 h-10 text-gray-200 mb-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <p className="text-sm text-gray-400">Search and add products above</p>
              <p className="text-xs text-gray-300 mt-1">Items will appear here</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-gray-900 uppercase tracking-wide">
                Order Items ({lineItems.length})
              </p>
              {lineItems.map((item) => (
                <LineItemCard
                  key={item.id}
                  item={item}
                  onUpdate={(updates) => updateLineItem(item.id, updates)}
                  onRemove={() => removeLineItem(item.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer — summary + submit */}
        {lineItems.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 flex flex-col gap-3">
            {submitError && <p className="text-xs text-red-500">{submitError}</p>}

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">
                  {lineItems.length} {lineItems.length === 1 ? 'item' : 'items'}
                </p>
                <p className="text-lg font-bold text-pine-950">₹{estimatedTotal.toFixed(2)}</p>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="text-sm font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-full px-6 py-3 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {submitting ? 'Creating…' : 'Create Order'}
              </button>
            </div>

            {hasVariantErrors && (
              <p className="text-[11px] text-amber-600">Select all required variants (color/size) before submitting.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateOrderModal;
