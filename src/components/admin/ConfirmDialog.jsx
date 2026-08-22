const ICONS = {
  default: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l2.25 2.25 4.5-4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v3.75m0 3.75h.008M10.29 3.86l-8.18 14.18A1.5 1.5 0 003.5 20.25h17a1.5 1.5 0 001.39-2.21L13.71 3.86a1.5 1.5 0 00-2.42 0z"
      />
    </svg>
  ),
};

function ConfirmDialog({ open, title, message, tone = 'default', confirmLabel = 'Confirm', dismissLabel = 'Back', loading = false, onConfirm, onDismiss }) {
  if (!open) return null;

  const iconClasses = tone === 'danger' ? 'bg-red-50 text-red-600' : 'bg-mint-50 text-forest-600';
  const confirmClasses =
    tone === 'danger' ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-forest-600 hover:bg-forest-700 text-white';

  return (
    <div className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4" onClick={onDismiss}>
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${iconClasses}`}>
          {ICONS[tone]}
        </div>

        <h2 className="text-base font-semibold text-pine-950 mb-1.5">{title}</h2>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">{message}</p>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onDismiss}
            disabled={loading}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2.5 transition-colors disabled:opacity-50"
          >
            {dismissLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`text-sm font-semibold rounded-full px-5 py-2.5 transition-colors disabled:opacity-50 ${confirmClasses}`}
          >
            {loading ? 'Please wait…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
