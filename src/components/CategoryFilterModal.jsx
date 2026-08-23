import { useState } from 'react';

const CheckIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const CloseIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Changes are staged locally and only pushed up to the parent on "Apply" —
// closing without applying (backdrop click, Cancel, the X) must leave the
// caller's actual filter untouched.
function CategoryFilterModal({ categories, selectedIds, onApply, onClose }) {
  const [draftIds, setDraftIds] = useState(selectedIds);

  function toggleCategory(id) {
    setDraftIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function handleApply() {
    onApply(draftIds);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Filter by Category</h2>
            <p className="text-xs text-gray-400 mt-0.5">Select one or more categories</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Category list */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          {categories.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No categories available.</p>
          ) : (
            <div className="flex flex-col gap-1">
              {categories.map((cat) => {
                const checked = draftIds.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-colors ${
                      checked ? 'bg-gray-900/[0.04]' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span
                      className={`flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        checked ? 'bg-brand-green border-brand-green' : 'border-gray-300'
                      }`}
                    >
                      {checked && <CheckIcon className="w-3 h-3 text-white" />}
                    </span>
                    <span className="text-sm font-medium text-gray-900">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-100">
          <button
            type="button"
            onClick={() => setDraftIds([])}
            disabled={draftIds.length === 0}
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-dark rounded-full px-6 py-2.5 transition-colors"
          >
            Apply{draftIds.length > 0 ? ` (${draftIds.length})` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CategoryFilterModal;
