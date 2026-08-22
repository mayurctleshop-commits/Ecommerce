import { useEffect, useRef, useState } from 'react';
import { formatShortDate } from '../../lib/format';

const HEIGHT = 180;
const PADDING = { top: 16, right: 8, bottom: 28, left: 8 };
const MIN_LABEL_SPACING = 52;
const FALLBACK_WIDTH = 640;

function OrdersTrendChart({ series }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hasData = series.some((s) => s.count > 0);
  const maxCount = Math.max(1, ...series.map((s) => s.count));

  const chartWidth = width - PADDING.left - PADDING.right;
  const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;
  const n = series.length;
  const slot = chartWidth / Math.max(n - 1, 1);
  const labelEvery = Math.max(1, Math.ceil(MIN_LABEL_SPACING / slot));

  const points = series.map((s, i) => ({
    x: PADDING.left + i * slot,
    y: PADDING.top + chartHeight - (s.count / maxCount) * chartHeight,
    ...s,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1]?.x ?? 0} ${PADDING.top + chartHeight} L ${points[0]?.x ?? 0} ${PADDING.top + chartHeight} Z`;

  function toggleIndex(i) {
    setHoverIndex((prev) => (prev === i ? null : i));
  }

  return (
    <div className="bg-white border border-mist rounded-2xl p-4 sm:p-5">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-pine-950">Orders Placed</h2>
        <p className="text-xs text-gray-400">Daily order volume, last {n} days</p>
      </div>

      {!hasData ? (
        <p className="text-sm text-gray-400 py-16 text-center">No orders yet.</p>
      ) : (
        <div ref={containerRef} className="relative">
          <svg
            width={width}
            height={HEIGHT}
            viewBox={`0 0 ${width} ${HEIGHT}`}
            className="block w-full"
            role="img"
            aria-label={`Daily order count for the last ${n} days`}
          >
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <line
                key={f}
                x1={PADDING.left}
                x2={width - PADDING.right}
                y1={PADDING.top + chartHeight * (1 - f)}
                y2={PADDING.top + chartHeight * (1 - f)}
                stroke="#eaf3ee"
                strokeWidth={1}
              />
            ))}

            <path d={areaPath} fill="#1f7a52" fillOpacity={0.08} className="pointer-events-none" />
            <path d={linePath} fill="none" stroke="#1f7a52" strokeWidth={2} className="pointer-events-none" />

            {points.map((p, i) => (
              <g key={p.date}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoverIndex === i ? 5 : 3}
                  fill="#1f7a52"
                  className="transition-all pointer-events-none"
                />
                <rect
                  x={p.x - slot / 2}
                  y={PADDING.top}
                  width={slot}
                  height={chartHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(i)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onClick={() => toggleIndex(i)}
                />
                {i % labelEvery === 0 && (
                  <text x={p.x} y={HEIGHT - 8} textAnchor="middle" fontSize={11} fill="#9ca3af" className="pointer-events-none">
                    {formatShortDate(p.date)}
                  </text>
                )}
              </g>
            ))}
          </svg>

          {hoverIndex !== null && (
            <div
              className="absolute bg-pine-900 text-white text-xs rounded-lg px-2.5 py-1.5 pointer-events-none -translate-x-1/2 -translate-y-full whitespace-nowrap z-10"
              style={{
                left: Math.min(Math.max(points[hoverIndex].x, 40), width - 40),
                top: PADDING.top,
              }}
            >
              <p className="font-medium">{formatShortDate(points[hoverIndex].date)}</p>
              <p>{points[hoverIndex].count} order{points[hoverIndex].count === 1 ? '' : 's'}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default OrdersTrendChart;
