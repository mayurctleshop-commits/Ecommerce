import { describe, expect, it } from 'vitest';
import { getStockStatus, STOCK_STATUS } from './stock';

describe('getStockStatus', () => {
  it('treats zero and negative quantities as out of stock', () => {
    expect(getStockStatus(0)).toBe(STOCK_STATUS.OUT_OF_STOCK);
    expect(getStockStatus(-1)).toBe(STOCK_STATUS.OUT_OF_STOCK);
  });

  it('treats quantities at or below the threshold as low stock', () => {
    expect(getStockStatus(5, 5)).toBe(STOCK_STATUS.LOW_STOCK);
    expect(getStockStatus(1, 5)).toBe(STOCK_STATUS.LOW_STOCK);
  });

  it('treats quantities above the threshold as in stock', () => {
    expect(getStockStatus(6, 5)).toBe(STOCK_STATUS.IN_STOCK);
  });

  it('uses the default LOW_STOCK_THRESHOLD when none is passed', () => {
    expect(getStockStatus(5)).toBe(STOCK_STATUS.LOW_STOCK);
    expect(getStockStatus(6)).toBe(STOCK_STATUS.IN_STOCK);
  });
});
