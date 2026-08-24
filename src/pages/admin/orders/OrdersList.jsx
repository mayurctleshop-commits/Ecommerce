import { useEffect, useState } from 'react';
import {
  cancelOrder,
  clearAllOrders,
  confirmOrder,
  deleteOrder,
  listOrdersPage,
  markDelivered,
} from '../../../lib/orders';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import CreateOrderModal from '../../../components/admin/CreateOrderModal';
import { getBusinessErrorMessage } from '../../../lib/errors';
import { ORDERS_PAGE_SIZE } from '../../../lib/constants';
import LoadingSpinner from '../../../components/LoadingSpinner';

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700',
  confirmed: 'bg-emerald-50 text-emerald-700',
  delivered: 'bg-blue-50 text-blue-700',
  cancelled: 'bg-red-50 text-red-700',
};

function getDialogContent(pendingAction) {
  if (!pendingAction) return null;
  const { order, type } = pendingAction;
  const ref = `#${order.id.slice(0, 8).toUpperCase()}`;

  if (type === 'confirm') {
    return {
      title: `Confirm order ${ref}?`,
      message: "Stock will be deducted for every item in this order. This should only be done once you've verified it on WhatsApp.",
      tone: 'default',
      confirmLabel: 'Confirm order',
    };
  }

  if (type === 'deliver') {
    return {
      title: `Mark order ${ref} as delivered?`,
      message: 'This confirms the customer has received their order. Stock is not affected — it was already deducted when the order was confirmed.',
      tone: 'default',
      confirmLabel: 'Mark as delivered',
    };
  }

  if (type === 'delete') {
    return {
      title: `Delete order ${ref}?`,
      message: 'This order and all its items will be permanently deleted and cannot be recovered.',
      tone: 'danger',
      confirmLabel: 'Delete order',
    };
  }

  return {
    title: `Cancel order ${ref}?`,
    message: 'This order will be marked as cancelled. No stock will be changed.',
    tone: 'danger',
    confirmLabel: 'Cancel order',
  };
}

// ── Clear-All confirmation dialog ─────────────────────────────────────────────
// Separate from the generic ConfirmDialog because it needs a type-to-confirm
// input to guard against accidental clicks on this irreversible mass delete.
const CONFIRM_PHRASE = 'CLEAR ALL';

function ClearAllDialog({ open, loading, onConfirm, onDismiss }) {
  const [typed, setTyped] = useState('');

  // Reset input whenever the dialog opens / closes
  useEffect(() => {
    if (!open) setTyped('');
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4"
      onClick={onDismiss}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Icon */}
        <div className="w-11 h-11 rounded-full flex items-center justify-center mb-4 bg-red-50 text-red-600">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m0 3.75h.008M10.29 3.86l-8.18 14.18A1.5 1.5 0 003.5 20.25h17a1.5 1.5 0 001.39-2.21L13.71 3.86a1.5 1.5 0 00-2.42 0z"
            />
          </svg>
        </div>

        <h2 className="text-base font-semibold text-pine-950 mb-1.5">Clear all orders?</h2>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">
          Every order and all related order items will be <strong>permanently deleted</strong> and
          cannot be recovered. Products, categories, and customer data will not be affected.
        </p>

        {/* Type-to-confirm */}
        <p className="text-xs text-gray-500 mb-1.5">
          Type <span className="font-mono font-semibold text-red-600">{CONFIRM_PHRASE}</span> to
          enable the button:
        </p>
        <input
          id="clear-all-confirm-input"
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder={CONFIRM_PHRASE}
          autoComplete="off"
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition mb-6"
        />

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onDismiss}
            disabled={loading}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2.5 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            id="clear-all-confirm-btn"
            onClick={onConfirm}
            disabled={loading || typed !== CONFIRM_PHRASE}
            className="text-sm font-semibold rounded-full px-5 py-2.5 transition-colors bg-red-600 hover:bg-red-700 text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Deleting…' : 'Delete all orders'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actioningId, setActioningId] = useState(null);
  const [actionError, setActionError] = useState('');
  const [pendingAction, setPendingAction] = useState(null);

  // Clear-All state
  const [clearAllOpen, setClearAllOpen] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);

  // Create-Order modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  async function refresh() {
    setLoading(true);
    setLoadError('');
    try {
      const { orders: data, count: total } = await listOrdersPage({ page });
      setOrders(data);
      setCount(total);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.max(1, Math.ceil(count / ORDERS_PAGE_SIZE));

  // ── Confirm / Cancel / Deliver / Delete (individual) ──────────────────────
  async function handleDialogConfirm() {
    if (!pendingAction) return;
    const { order, type } = pendingAction;

    setActioningId(order.id);
    setActionError('');
    try {
      if (type === 'confirm') {
        await confirmOrder(order.id);
      } else if (type === 'deliver') {
        await markDelivered(order.id);
      } else if (type === 'delete') {
        await deleteOrder(order.id);
      } else {
        await cancelOrder(order.id);
      }
      await refresh();
    } catch (err) {
      setActionError(getBusinessErrorMessage(err, "We couldn't update this order. Please try again."));
    } finally {
      setActioningId(null);
      setPendingAction(null);
    }
  }

  // ── Clear All ─────────────────────────────────────────────────────────────
  async function handleClearAll() {
    setClearingAll(true);
    setActionError('');
    try {
      await clearAllOrders();
      setPage(1);
      await refresh();
      setClearAllOpen(false);
    } catch (err) {
      setActionError(err.message || 'Failed to clear orders. Please try again.');
      setClearAllOpen(false);
    } finally {
      setClearingAll(false);
    }
  }

  const dialogContent = getDialogContent(pendingAction);

  return (
    <div>
      {/* Page header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pine-950 mb-1">Orders</h1>
          <p className="text-sm text-gray-500">WhatsApp orders awaiting confirmation.</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Create Order */}
          <button
            id="create-order-btn"
            type="button"
            onClick={() => setCreateModalOpen(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-3 py-2 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Create Order
          </button>

          {/* Clear All — shown only when there are orders */}
          {!loading && orders.length > 0 && (
            <button
              id="clear-all-orders-btn"
              type="button"
              onClick={() => setClearAllOpen(true)}
              className="flex items-center gap-1.5 text-xs font-medium text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 rounded-lg px-3 py-2 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
              </svg>
              Clear all orders
            </button>
          )}
        </div>
      </div>

      {actionError && <p className="text-sm text-red-500 mb-4">{actionError}</p>}
      {loadError && <p className="text-sm text-red-500 mb-4">{loadError}</p>}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <LoadingSpinner size="lg" color="forest" />
          <p className="text-xs font-medium tracking-widest uppercase text-gray-400 animate-pulse">
            Loading orders…
          </p>
        </div>
      ) : orders.length === 0 ? (
        <p className="text-sm text-gray-400">No orders yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-mist rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm font-semibold text-gray-900">#{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>
                    {order.status}
                  </span>
                  {/* Delete individual order */}
                  <button
                    type="button"
                    id={`delete-order-${order.id}`}
                    title="Delete this order"
                    onClick={() => setPendingAction({ order, type: 'delete' })}
                    disabled={actioningId === order.id}
                    className="flex items-center justify-center w-7 h-7 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors disabled:opacity-40"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mb-3">
                {order.order_items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">
                      {item.product_name}
                      {(item.color || item.size) && (
                        <span className="text-gray-400"> ({[item.color, item.size].filter(Boolean).join(', ')})</span>
                      )}{' '}
                      x{item.quantity}
                    </span>
                    <span className="text-gray-900">₹{item.line_total}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                <p className="text-sm font-semibold text-gray-900">Total: ₹{order.total_amount}</p>
                {order.status === 'pending' && (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPendingAction({ order, type: 'cancel' })}
                      disabled={actioningId === order.id}
                      className="text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingAction({ order, type: 'confirm' })}
                      disabled={actioningId === order.id}
                      className="text-xs font-medium text-white bg-forest-600 hover:bg-forest-700 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-50"
                    >
                      {actioningId === order.id ? 'Confirming…' : 'Confirm order'}
                    </button>
                  </div>
                )}
                {order.status === 'confirmed' && (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPendingAction({ order, type: 'deliver' })}
                      disabled={actioningId === order.id}
                      className="text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg px-3 py-1.5 transition-colors disabled:opacity-50"
                    >
                      {actioningId === order.id ? 'Updating…' : 'Mark as delivered'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-between mt-10">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="text-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
          >
            ← Previous
          </button>
          <span className="text-xs text-gray-400">Page {page} of {totalPages}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="text-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 transition-colors"
          >
            Next →
          </button>
        </div>
      )}

      {/* Individual order confirm/cancel/deliver/delete dialog */}
      <ConfirmDialog
        open={Boolean(pendingAction)}
        title={dialogContent?.title}
        message={dialogContent?.message}
        tone={dialogContent?.tone}
        confirmLabel={dialogContent?.confirmLabel}
        loading={Boolean(pendingAction && actioningId === pendingAction.order.id)}
        onConfirm={handleDialogConfirm}
        onDismiss={() => setPendingAction(null)}
      />

      {/* Clear All dialog with type-to-confirm */}
      <ClearAllDialog
        open={clearAllOpen}
        loading={clearingAll}
        onConfirm={handleClearAll}
        onDismiss={() => setClearAllOpen(false)}
      />

      {/* Create Order modal */}
      <CreateOrderModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={() => {
          setCreateModalOpen(false);
          setPage(1);
          refresh();
        }}
      />
    </div>
  );
}

export default OrdersList;
