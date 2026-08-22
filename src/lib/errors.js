// @ts-check
// Our own plpgsql RAISE EXCEPTION calls (create_pending_order, confirm_order,
// cancel_order, mark_delivered) surface with SQLSTATE P0001 — Postgres's
// default code for a raised exception with no more specific SQLSTATE — and
// carry a message written for the end user (stock/refund/authorization
// rules). Anything else (permission errors, network failures, unexpected
// constraint violations) is a genuine system fault we haven't written
// user-facing text for, so it gets a generic fallback instead of leaking
// internal detail.
/**
 * @param {{ code?: string, message: string } | null | undefined} err
 * @param {string} [fallback]
 * @returns {string}
 */
export function getBusinessErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.code === 'P0001' ? err.message : fallback;
}
