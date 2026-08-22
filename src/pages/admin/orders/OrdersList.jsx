import { useEffect, useState } from 'react';
import { cancelOrder, confirmOrder, listOrdersPage, markDelivered } from '../../../lib/orders';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { getBusinessErrorMessage } from '../../../lib/errors';
import { ORDERS_PAGE_SIZE } from '../../../lib/constants';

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
      message: 'Stock will be deducted for every item in this order. This should only be done once you\'ve verified it on WhatsApp.',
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

  return {
    title: `Cancel order ${ref}?`,
    message: 'This order will be marked as cancelled. No stock will be changed.',
    tone: 'danger',
    confirmLabel: 'Cancel order',
  };
}

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actioningId, setActioningId] = useState(null);
  const [actionError, setActionError] = useState('');
  const [pendingAction, setPendingAction] = useState(null);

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

  const dialogContent = getDialogContent(pendingAction);

  return (
    <div>
      <h1 className="text-2xl font-bold text-pine-950 mb-1">Orders</h1>
      <p className="text-sm text-gray-500 mb-6">WhatsApp orders awaiting confirmation.</p>

      {actionError && <p className="text-sm text-red-500 mb-4">{actionError}</p>}
      {loadError && <p className="text-sm text-red-500 mb-4">{loadError}</p>}

      {loading ? (
        <p className="text-sm text-gray-400">Loading…</p>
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
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status]}`}>
                  {order.status}
                </span>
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
    </div>
  );
}

export default OrdersList;
