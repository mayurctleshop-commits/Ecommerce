import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeQueryResult, makeSupabaseMock } from '../test/supabaseMock';

const supabase = makeSupabaseMock();
vi.mock('./supabaseClient', () => ({ get supabase() { return supabase; } }));

const {
  createProduct,
  deleteProduct,
  getExpectedDeliveryDate,
  getPrimaryImageUrl,
  joinCsv,
  listProducts,
  slugify,
  splitCsv,
  updateProduct,
} = await import('./products');

beforeEach(() => {
  vi.clearAllMocks();
});

describe('slugify', () => {
  it('lowercases, replaces non-alphanumerics with hyphens, and trims edge hyphens', () => {
    expect(slugify('  Red Sneakers - Size 9! ')).toBe('red-sneakers-size-9');
  });
});

describe('splitCsv / joinCsv', () => {
  it('splitCsv trims entries and drops empties', () => {
    expect(splitCsv('Red, Blue ,, Green')).toEqual(['Red', 'Blue', 'Green']);
  });

  it('splitCsv returns [] for null/undefined/empty input', () => {
    expect(splitCsv(null)).toEqual([]);
    expect(splitCsv(undefined)).toEqual([]);
    expect(splitCsv('')).toEqual([]);
  });

  it('joinCsv joins with a comma-space separator', () => {
    expect(joinCsv(['Red', 'Blue'])).toBe('Red, Blue');
  });
});

describe('getExpectedDeliveryDate', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-08-22T00:00:00.000Z'));
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns null when no estimate is set', () => {
    expect(getExpectedDeliveryDate(null)).toBeNull();
  });

  it('adds the given number of days to today', () => {
    expect(getExpectedDeliveryDate(5)).toBe('27 August');
  });
});

describe('getPrimaryImageUrl', () => {
  it('returns null when the product has no images', () => {
    expect(getPrimaryImageUrl({ product_images: [] })).toBeNull();
    expect(getPrimaryImageUrl({})).toBeNull();
  });

  it('prefers the image flagged is_primary regardless of sort order', () => {
    const product = {
      product_images: [
        { sort_order: 0, is_primary: false, media: { url: 'first.jpg' } },
        { sort_order: 1, is_primary: true, media: { url: 'primary.jpg' } },
      ],
    };
    expect(getPrimaryImageUrl(product)).toBe('primary.jpg');
  });

  it('falls back to the lowest sort_order when nothing is flagged primary', () => {
    const product = {
      product_images: [
        { sort_order: 2, is_primary: false, media: { url: 'second.jpg' } },
        { sort_order: 1, is_primary: false, media: { url: 'first.jpg' } },
      ],
    };
    expect(getPrimaryImageUrl(product)).toBe('first.jpg');
  });
});

describe('listProducts', () => {
  it('escapes LIKE wildcards in the search term so they match literally', async () => {
    const result = makeQueryResult({ data: [], count: 0 });
    supabase.from.mockReturnValue(result);

    await listProducts({ search: '50% off_deal' });

    expect(result.calls).toContainEqual(['ilike', 'name', '%50\\% off\\_deal%']);
  });

  it('categoryIds takes precedence over categoryId when both are given', async () => {
    const result = makeQueryResult({ data: [], count: 0 });
    supabase.from.mockReturnValue(result);

    await listProducts({ categoryId: 'cat-1', categoryIds: ['cat-2', 'cat-3'] });

    expect(result.calls).toContainEqual(['in', 'category_id', ['cat-2', 'cat-3']]);
    expect(result.calls.some(([method, col]) => method === 'eq' && col === 'category_id')).toBe(false);
  });

  it('computes the correct range for the requested page/pageSize', async () => {
    const result = makeQueryResult({ data: [], count: 0 });
    supabase.from.mockReturnValue(result);

    await listProducts({ page: 2, pageSize: 20 });

    expect(result.calls).toContainEqual(['range', 20, 39]);
  });
});

describe('createProduct / updateProduct / deleteProduct', () => {
  it('createProduct inserts the payload and returns the created row', async () => {
    const result = makeQueryResult({ data: { id: 'p1', name: 'New' } });
    supabase.from.mockReturnValue(result);

    const product = await createProduct({ name: 'New' });

    expect(supabase.from).toHaveBeenCalledWith('products');
    expect(result.calls).toContainEqual(['insert', { name: 'New' }]);
    expect(product).toEqual({ id: 'p1', name: 'New' });
  });

  it('updateProduct throws when the query errors', async () => {
    supabase.from.mockReturnValue(makeQueryResult({ error: { message: 'not found' } }));
    await expect(updateProduct('p1', { name: 'X' })).rejects.toEqual({ message: 'not found' });
  });

  it('deleteProduct deletes by id', async () => {
    const result = makeQueryResult({ error: null });
    supabase.from.mockReturnValue(result);

    await deleteProduct('p1');

    expect(result.calls).toContainEqual(['delete']);
    expect(result.calls).toContainEqual(['eq', 'id', 'p1']);
  });
});
