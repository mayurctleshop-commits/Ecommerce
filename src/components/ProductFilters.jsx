const SearchIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M18 10.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
  </svg>
);

const AllIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
  </svg>
);

const CATEGORY_ICONS = {
  electronics: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.75h4.5M9.75 20.25h4.5M3.75 9.75v4.5M20.25 9.75v4.5M6.75 6.75h10.5v10.5H6.75z" />
    </svg>
  ),
  fashion: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5l3 2.25 3-2.25M9 4.5L3.75 8.25 6 12l1.5-1.125V21h9v-10.125L18 12l2.25-3.75L15 4.5M9 4.5a3 3 0 006 0" />
    </svg>
  ),
  'home & living': (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955a1.5 1.5 0 012.122 0L21.75 12M4.5 9.75V21h15V9.75M9.75 21v-6a1.5 1.5 0 011.5-1.5h1.5a1.5 1.5 0 011.5 1.5v6" />
    </svg>
  ),
  beauty: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.456-2.456L14.25 6l1.035-.259a3.375 3.375 0 002.456-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  ),
  toys: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25M6.343 5.343l1.591 1.591M4.5 12h2.25M6.343 18.657l1.591-1.591M12 18.75V21M16.066 17.066l1.591 1.591M17.25 12h2.25M16.066 6.934l1.591-1.591M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

function getCategoryIcon(name) {
  return CATEGORY_ICONS[name?.toLowerCase()] || AllIcon;
}

// Shared by Home's "Shop our picks" section and the full Collections page —
// both filter the same listProducts({ search, categoryId }) query, so the
// search box + category pills live here once rather than drifting apart.
function ProductFilters({
  categories,
  categoryId,
  onCategoryChange,
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  centered = false,
}) {
  return (
    <div className="flex flex-col gap-5 mb-8">
      <form onSubmit={onSearchSubmit} className={`relative w-full sm:max-w-xs ${centered ? 'mx-auto' : ''}`}>
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => onSearchInputChange(e.target.value)}
          placeholder="Search products…"
          className="w-full border border-gray-200 rounded-full pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
        />
      </form>

      {categories.length > 0 && (
        <div
          className={`flex gap-2.5 overflow-x-auto pb-1 -mb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            centered ? 'justify-center' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => onCategoryChange('')}
            className={`group flex items-center gap-2 shrink-0 px-4 py-2.5 rounded-2xl border transition-all ${
              categoryId === ''
                ? 'bg-brand-green border-brand-green text-white shadow-sm'
                : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'
            }`}
          >
            <AllIcon className={`w-4 h-4 ${categoryId === '' ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} />
            <span className="text-sm font-medium whitespace-nowrap">All</span>
          </button>
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.name);
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`group flex items-center gap-2 shrink-0 px-4 py-2.5 rounded-2xl border transition-all ${
                  active
                    ? 'bg-brand-green border-brand-green text-white shadow-sm'
                    : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'}`} />
                <span className="text-sm font-medium whitespace-nowrap">{cat.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProductFilters;
