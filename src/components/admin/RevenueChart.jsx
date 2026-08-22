import { useEffect, useRef, useState } from 'react';
import { formatCurrency, formatShortDate } from '../../lib/format';

const HEIGHT = 200;
const PADDING = { top: 16, right: 8, bottom: 28, left: 8 };
const MIN_LABEL_SPACING = 52; // px — keeps x-axis date labels from colliding on narrow screens
const FALLBACK_WIDTH = 640;

function RevenueChart({ series }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(FALLBACK_WIDTH);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [showTable, setShowTable] = useState(false);

  // Measuring the real container width — rather than scaling a fixed-size
  // SVG down with CSS (w-full h-auto) — is what keeps axis labels and the
  // tooltip legible on a phone. A scaled SVG shrinks its text along with
  // everything else; a fontSize of 10 in a viewBox scaled to 40% of its
  // native size renders as ~4px, unreadable. Here 1 SVG unit always equals
  // 1 real CSS pixel, so text stays the size it's declared at.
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

  const hasData = series.some((s) => s.revenue > 0);
  const maxRevenue = Math.max(1, ...series.map((s) => s.revenue));

  const chartWidth = width - PADDING.left - PADDING.right;
  const chartHeight = HEIGHT - PADDING.top - PADDING.bottom;
  const n = series.length;
  const slot = chartWidth / n;
  const barWidth = Math.max(4, slot * 0.55);
  const labelEvery = Math.max(1, Math.ceil(MIN_LABEL_SPACING / slot));

  function toggleIndex(i) {
    // Tap-to-toggle: touch devices fire click, not mouseenter/mouseleave,
    // so this is what makes the tooltip usable on mobile at all.
    setHoverIndex((prev) => (prev === i ? null : i));
  }

  return (
    <div className="bg-white border border-mist rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4 gap-2">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-pine-950">Revenue</h2>
          <p className="text-xs text-gray-400">Confirmed &amp; delivered, last {n} days</p>
        </div>
        {hasData && (
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="text-xs text-gray-400 hover:text-forest-700 transition-colors flex-shrink-0"
          >
            {showTable ? 'Show chart' : 'Show as table'}
          </button>
        )}
      </div>

      {!hasData ? (
        <p className="text-sm text-gray-400 py-16 text-center">No confirmed sales yet.</p>
      ) : showTable ? (
        <div className="max-h-64 overflow-y-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-400">
                <th className="py-1.5 font-medium">Date</th>
                <th className="py-1.5 font-medium text-right">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {series.map((s) => (
                <tr key={s.date} className="border-t border-mist">
                  <td className="py-1.5 text-gray-600">{formatShortDate(s.date)}</td>
                  <td className="py-1.5 text-right text-pine-950">{formatCurrency(s.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div ref={containerRef} className="relative">
          <svg
            width={width}
            height={HEIGHT}
            viewBox={`0 0 ${width} ${HEIGHT}`}
            className="block w-full"
            role="img"
            aria-label={`Daily revenue for the last ${n} days`}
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

            {series.map((s, i) => {
              const barHeight = s.revenue > 0 ? Math.max((s.revenue / maxRevenue) * chartHeight, 3) : 0;
              const x = PADDING.left + i * slot + (slot - barWidth) / 2;
              const y = PADDING.top + chartHeight - barHeight;
              const isHovered = hoverIndex === i;
              const showLabel = i % labelEvery === 0;

              return (
                <g key={s.date}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={4}
                    fill={isHovered ? '#186241' : '#1f7a52'}
                    className="transition-colors pointer-events-none"
                  />
                  {/* Full-height hit target, bigger than the visible bar — this is
                      what makes each day tappable on a phone, and what makes
                      hovering the empty space above a short bar still work. */}
                  <rect
                    x={PADDING.left + i * slot}
                    y={PADDING.top}
                    width={slot}
                    height={chartHeight}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIndex(i)}
                    onMouseLeave={() => setHoverIndex(null)}
                    onClick={() => toggleIndex(i)}
                  />
                  {showLabel && (
                    <text
                      x={x + barWidth / 2}
                      y={HEIGHT - 8}
                      textAnchor="middle"
                      fontSize={11}
                      fill="#9ca3af"
                      className="pointer-events-none"
                    >
                      {formatShortDate(s.date)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {hoverIndex !== null && (
            <div
              className="absolute bg-pine-900 text-white text-xs rounded-lg px-2.5 py-1.5 pointer-events-none -translate-x-1/2 -translate-y-full whitespace-nowrap z-10"
              style={{
                left: Math.min(
                  Math.max(PADDING.left + hoverIndex * slot + slot / 2, 40),
                  width - 40,
                ),
                top: PADDING.top,
              }}
            >
              <p className="font-medium">{formatShortDate(series[hoverIndex].date)}</p>
              <p>{formatCurrency(series[hoverIndex].revenue)}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default RevenueChart;
