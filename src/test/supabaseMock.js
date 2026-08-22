import { vi } from 'vitest';

// A minimal stand-in for supabase-js's chainable PostgrestFilterBuilder.
// Every filter/modifier method returns the same object so calls can chain
// in any order/count the way real code does; the object is itself awaitable
// (via `then`), resolving to the configured { data, error, count }. Each
// call is recorded on `calls` so a test can assert exactly which methods
// (and with what arguments) the code under test invoked.
export function makeQueryResult({ data = null, error = null, count = null } = {}) {
  const calls = [];
  const chainMethods = ['select', 'insert', 'update', 'delete', 'eq', 'neq', 'in', 'ilike', 'order', 'range', 'limit'];

  const builder = { calls };
  for (const method of chainMethods) {
    builder[method] = (...args) => {
      calls.push([method, ...args]);
      return builder;
    };
  }
  builder.single = () => {
    calls.push(['single']);
    return builder;
  };
  builder.then = (onFulfilled, onRejected) => Promise.resolve({ data, error, count }).then(onFulfilled, onRejected);

  return builder;
}

export function makeSupabaseMock() {
  return {
    from: vi.fn(),
    rpc: vi.fn(),
    storage: { from: vi.fn() },
  };
}
