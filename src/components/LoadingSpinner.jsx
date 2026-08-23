// @ts-check

const SIZE_MAP = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-10 h-10',
  xl: 'w-14 h-14',
};

const COLOR_MAP = {
  forest: 'text-forest-600',
  pine: 'text-pine-950',
  emerald: 'text-emerald-600',
  white: 'text-white',
  gray: 'text-gray-400',
};

/**
 * Reusable animated loading spinner with modern styling.
 * @param {{
 *   size?: 'sm' | 'md' | 'lg' | 'xl',
 *   color?: 'forest' | 'pine' | 'emerald' | 'white' | 'gray',
 *   label?: string,
 *   className?: string,
 * }} props
 */
export function LoadingSpinner({
  size = 'md',
  color = 'forest',
  label = '',
  className = '',
}) {
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;
  const colorClass = COLOR_MAP[color] || COLOR_MAP.forest;

  return (
    <div className={`inline-flex items-center justify-center gap-3 ${className}`}>
      <svg
        className={`animate-spin ${sizeClass} ${colorClass}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle
          className="opacity-20"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      {label && (
        <span className="text-xs font-medium text-gray-500 animate-pulse">
          {label}
        </span>
      )}
    </div>
  );
}

export default LoadingSpinner;
