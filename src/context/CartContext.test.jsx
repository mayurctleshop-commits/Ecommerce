import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { CartProvider, useCart } from './CartContext';

function renderCart() {
  return renderHook(() => useCart(), { wrapper: CartProvider });
}

beforeEach(() => {
  window.localStorage.clear();
});

describe('CartContext', () => {
  it('starts empty when localStorage has no cart', () => {
    const { result } = renderCart();
    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
  });

  it('addItem adds a new line and itemCount reflects total quantity', () => {
    const { result } = renderCart();

    act(() => result.current.addItem({ id: 'p1' }, { color: 'Red', size: 'M', quantity: 2 }));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.itemCount).toBe(2);
  });

  it('addItem merges quantity into the existing line for the same product+variant', () => {
    const { result } = renderCart();

    act(() => result.current.addItem({ id: 'p1' }, { color: 'Red', size: 'M', quantity: 2 }));
    act(() => result.current.addItem({ id: 'p1' }, { color: 'Red', size: 'M', quantity: 3 }));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].quantity).toBe(5);
    expect(result.current.itemCount).toBe(5);
  });

  it('addItem keeps different variants of the same product as separate lines', () => {
    const { result } = renderCart();

    act(() => result.current.addItem({ id: 'p1' }, { color: 'Red', size: 'M', quantity: 1 }));
    act(() => result.current.addItem({ id: 'p1' }, { color: 'Blue', size: 'M', quantity: 1 }));

    expect(result.current.items).toHaveLength(2);
    expect(result.current.itemCount).toBe(2);
  });

  it('updateQuantity clamps to a minimum of 1', () => {
    const { result } = renderCart();
    act(() => result.current.addItem({ id: 'p1' }, { quantity: 1 }));
    const key = result.current.items[0].key;

    act(() => result.current.updateQuantity(key, 0));

    expect(result.current.items[0].quantity).toBe(1);
  });

  it('removeItem removes only the matching line', () => {
    const { result } = renderCart();
    act(() => result.current.addItem({ id: 'p1' }, { color: 'Red' }));
    act(() => result.current.addItem({ id: 'p2' }, { color: 'Blue' }));
    const keyToRemove = result.current.items[0].key;

    act(() => result.current.removeItem(keyToRemove));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0].productId).toBe('p2');
  });

  it('clearCart empties all items', () => {
    const { result } = renderCart();
    act(() => result.current.addItem({ id: 'p1' }));
    act(() => result.current.clearCart());
    expect(result.current.items).toEqual([]);
  });

  it('persists items to localStorage under CART_STORAGE_KEY', () => {
    const { result } = renderCart();
    act(() => result.current.addItem({ id: 'p1' }, { quantity: 2 }));

    const stored = JSON.parse(window.localStorage.getItem('ecom_cart_v1'));
    expect(stored).toHaveLength(1);
    expect(stored[0].productId).toBe('p1');
  });

  it('sanitizes malformed localStorage content instead of throwing', () => {
    window.localStorage.setItem('ecom_cart_v1', JSON.stringify([
      { productId: 'p1', quantity: -5, extraField: 'should be dropped' },
      { productId: 42 }, // invalid: not a string id, should be filtered out
      'not an object',
    ]));

    const { result } = renderCart();

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]).toEqual({ key: 'p1::::', productId: 'p1', color: '', size: '', quantity: 1 });
  });

  it('does not throw when localStorage holds invalid JSON', () => {
    window.localStorage.setItem('ecom_cart_v1', '{not valid json');
    const { result } = renderCart();
    expect(result.current.items).toEqual([]);
  });
});
