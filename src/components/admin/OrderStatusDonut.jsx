import { useState } from 'react';

const SIZE = 160;
const STROKE = 22;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const STATUS_META = {
  pending: { label: 'Pending', color: '#d97706' },
  confirmed: { label: 'Confirmed', color: '#1f7a52' },
  delivered: { label: 'Delivered', color: '#0d1f17' },
  cancelled: { label: 'Cancelled', color: '#dc2626' },
};

function OrderStatusDonut({ breakdown }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = breakdown.reduce((sum, b) => sum + b.count, 0);

  let offset = 0;
  const segments = breakdown
    .filter((b) => b.count > 0)
    .map((b) => {
      const fraction = b.count / total;
      const dash = fraction * CIRCUMFERENCE;
      const segment = { ...b, dash, offset };
      offset += dash;
      return segment;
    });

  return (
    <div className="bg-white border border-mist rounded-2xl p-4 sm:p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-pine-950">Order Status</h2>
        <p className="text-xs text-gray-400">Breakdown of all orders</p>
      </div>

      {total === 0 ? (
        <p className="text-sm text-gray-400 py-16 text-center">No orders yet.</p>
      ) : (
        <div className="flex items-center gap-6 flex-wrap justify-center sm:justify-start">
          <div className="relative flex-shrink-0" style={{ width: SIZE, height: SIZE }}>
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Order status breakdown">
              <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="#eaf3ee" strokeWidth={STROKE} />
              {segments.map((s, i) => (
                <circle
                  key={s.status}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={RADIUS}
                  fill="none"
                  stroke={STATUS_META[s.status].color}
                  strokeWidth={activeIndex === i ? STROKE + 4 : STROKE}
                  strokeDasharray={`${s.dash} ${CIRCUMFERENCE - s.dash}`}
                  strokeDashoffset={-s.offset}
                  transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                  className="transition-all duration-150 cursor-pointer"
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xl font-bold text-pine-950">
                {activeIndex !== null ? segments[activeIndex].count : total}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">
                {activeIndex !== null ? STATUS_META[segments[activeIndex].status].label : 'Orders'}
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-2.5">
            {breakdown.map((b, i) => {
              const segIndex = segments.findIndex((s) => s.status === b.status);
              return (
                <li
                  key={b.status}
                  className="flex items-center gap-2 text-sm cursor-pointer"
                  onMouseEnter={() => segIndex >= 0 && setActiveIndex(segIndex)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: STATUS_META[b.status].color }}
                  />
                  <span className="text-gray-600">{STATUS_META[b.status].label}</span>
                  <span className="text-pine-950 font-medium ml-auto">{b.count}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default OrderStatusDonut;
