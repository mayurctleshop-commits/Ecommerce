import { describe, expect, it } from 'vitest';
import { getBusinessErrorMessage } from './errors';

describe('getBusinessErrorMessage', () => {
  it('surfaces the raw message for a P0001 (RAISE EXCEPTION) error', () => {
    const err = { code: 'P0001', message: 'Not enough stock for this item.' };
    expect(getBusinessErrorMessage(err)).toBe('Not enough stock for this item.');
  });

  it('falls back to a generic message for any other error code', () => {
    const err = { code: '23505', message: 'duplicate key value violates unique constraint' };
    expect(getBusinessErrorMessage(err)).toBe('Something went wrong. Please try again.');
  });

  it('accepts a custom fallback message', () => {
    const err = { code: 'PGRST116', message: 'network error' };
    expect(getBusinessErrorMessage(err, 'Custom fallback.')).toBe('Custom fallback.');
  });

  it('falls back gracefully when err is null/undefined', () => {
    expect(getBusinessErrorMessage(null)).toBe('Something went wrong. Please try again.');
    expect(getBusinessErrorMessage(undefined)).toBe('Something went wrong. Please try again.');
  });
});
