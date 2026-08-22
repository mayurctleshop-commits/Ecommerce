import { describe, expect, it } from 'vitest';
import { formatCurrency, formatShortDate } from './format';

describe('formatCurrency', () => {
  it('defaults to 2 decimal places', () => {
    expect(formatCurrency(1234.5)).toBe('₹1,234.50');
  });

  it('respects a custom decimals option', () => {
    expect(formatCurrency(1234.5, { decimals: 0 })).toBe('₹1,235');
  });
});

describe('formatShortDate', () => {
  it('formats a YYYY-MM-DD string as "D Mon" in en-IN', () => {
    expect(formatShortDate('2026-08-22')).toBe('22 Aug');
  });
});
