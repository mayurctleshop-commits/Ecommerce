// @ts-check
import { LOW_STOCK_THRESHOLD } from './constants';

export const STOCK_STATUS = /** @type {const} */ ({
  OUT_OF_STOCK: 'out_of_stock',
  LOW_STOCK: 'low_stock',
  IN_STOCK: 'in_stock',
});

/**
 * @param {number} quantity
 * @param {number} [threshold]
 * @returns {typeof STOCK_STATUS[keyof typeof STOCK_STATUS]}
 */
export function getStockStatus(quantity, threshold = LOW_STOCK_THRESHOLD) {
  if (quantity <= 0) return STOCK_STATUS.OUT_OF_STOCK;
  if (quantity <= threshold) return STOCK_STATUS.LOW_STOCK;
  return STOCK_STATUS.IN_STOCK;
}

export const STOCK_STATUS_LABEL = {
  [STOCK_STATUS.OUT_OF_STOCK]: 'Out of Stock',
  [STOCK_STATUS.LOW_STOCK]: 'Low Stock',
  [STOCK_STATUS.IN_STOCK]: 'In Stock',
};
