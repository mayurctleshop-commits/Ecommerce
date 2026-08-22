// @ts-check
import { createContext, useContext, useEffect, useState } from 'react';
import { CART_STORAGE_KEY } from '../lib/constants';

/**
 * @typedef {Object} CartContextValue
 * @property {CartItem[]} items
 * @property {(product: { id: string }, options?: { color?: string, size?: string, quantity?: number }) => void} addItem
 * @property {(key: string) => void} removeItem
 * @property {(key: string, quantity: number) => void} updateQuantity
 * @property {() => void} clearCart
 * @property {number} itemCount
 */

const CartContext = createContext(/** @type {CartContextValue | undefined} */ (undefined));

/**
 * @param {string} productId
 * @param {string} color
 * @param {string} size
 * @returns {string}
 */
function itemKey(productId, color, size) {
  return `${productId}::${color || ''}::${size || ''}`;
}

// localStorage is a client-side cache only — it must never hold price,
// stock, or anything else that matters for security. Only the product id,
// the chosen variant, and a quantity live here. This function also acts as
// a sanitizer: it discards any other field an older cart version (or
// someone editing localStorage by hand) might have left in there.
/**
 * @returns {CartItem[]}
 */
function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((i) => i && typeof i.productId === 'string')
      .map((i) => {
        const color = typeof i.color === 'string' ? i.color : '';
        const size = typeof i.size === 'string' ? i.size : '';
        const quantity = Number.isInteger(i.quantity) && i.quantity > 0 ? i.quantity : 1;
        return { key: itemKey(i.productId, color, size), productId: i.productId, color, size, quantity };
      });
  } catch {
    return [];
  }
}

/**
 * @param {{ children: import('react').ReactNode }} props
 */
export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  /**
   * @param {{ id: string }} product
   * @param {{ color?: string, size?: string, quantity?: number }} [options]
   */
  function addItem(product, { color = '', size = '', quantity = 1 } = {}) {
    const key = itemKey(product.id, color, size);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [...prev, { key, productId: product.id, color, size, quantity }];
    });
  }

  /** @param {string} key */
  function removeItem(key) {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }

  /**
   * @param {string} key
   * @param {number} quantity
   */
  function updateQuantity(key, quantity) {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, quantity) } : i)));
  }

  function clearCart() {
    setItems([]);
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const value = { items, addItem, removeItem, updateQuantity, clearCart, itemCount };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
