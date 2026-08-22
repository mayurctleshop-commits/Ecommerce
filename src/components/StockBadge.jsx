import { getStockStatus, STOCK_STATUS, STOCK_STATUS_LABEL } from '../lib/stock';

const STATUS_CLASSES = {
  [STOCK_STATUS.OUT_OF_STOCK]: 'bg-red-50 text-red-700',
  [STOCK_STATUS.LOW_STOCK]: 'bg-amber-50 text-amber-700',
  [STOCK_STATUS.IN_STOCK]: 'bg-emerald-50 text-emerald-700',
};

function StockBadge({ quantity }) {
  const status = getStockStatus(quantity);

  return (
    <span
      className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${STATUS_CLASSES[status]}`}
    >
      {STOCK_STATUS_LABEL[status]}
    </span>
  );
}

export default StockBadge;
