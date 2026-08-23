import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { WHATSAPP_NUMBER } from '../lib/constants';

const SearchIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M18 10.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
  </svg>
);

const CloseIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h1.5l1.9 10.45a2 2 0 002 1.55h8.63a2 2 0 002-1.55L20.5 6H5.4" />
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="17" cy="20" r="1.4" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const socialLinks = [
  { href: 'https://www.instagram.com/_mayur_eshop_?igsi=bHF3bHBjbHVmYWp4', label: 'Instagram', Icon: InstagramIcon },
  { href: `https://wa.me/${WHATSAPP_NUMBER}`, label: 'WhatsApp', Icon: WhatsAppIcon },
  { href: 'https://www.facebook.com/share/1L8a7aCUZi/', label: 'Facebook', Icon: FacebookIcon },
];

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Collections' },
  { to: '/contact', label: 'Contact' },
];

function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [mobileSearchValue, setMobileSearchValue] = useState('');
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const closeSidebar = () => setSidebarOpen(false);

  function runSearch(term) {
    const trimmed = term.trim();
    if (!trimmed) return;
    navigate(`/products?search=${encodeURIComponent(trimmed)}`);
  }

  function handleDesktopSearchSubmit(e) {
    e.preventDefault();
    runSearch(searchValue);
    setSearchValue('');
    setSearchOpen(false);
  }

  function handleMobileSearchSubmit(e) {
    e.preventDefault();
    runSearch(mobileSearchValue);
    setMobileSearchValue('');
    closeSidebar();
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b transition-shadow duration-300 ${
          scrolled ? 'border-gray-200 shadow-[0_1px_12px_rgba(0,0,0,0.04)]' : 'border-gray-100'
        }`}
      >
        <div className="relative flex items-center justify-between px-5 sm:px-8 h-16 sm:h-20">

          {/* Brand */}
          <Link to="/" className="z-10 shrink-0 transition-opacity hover:opacity-80">
            <img src="/logoo.png" alt="Logo" className="h-9 sm:h-11 w-auto" />
          </Link>

          {/* Desktop Nav — absolutely centered */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2 bg-gray-100/70 rounded-full p-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-4 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    isActive ? 'bg-brand-green text-white' : 'text-gray-500 hover:text-gray-900'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden md:flex items-center gap-1.5 z-10">
            <form onSubmit={handleDesktopSearchSubmit} className="flex items-center">
              {searchOpen && (
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setSearchOpen(false);
                      setSearchValue('');
                    }
                  }}
                  placeholder="Search products…"
                  autoFocus
                  className="w-44 lg:w-56 mr-1 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 bg-gray-100/70 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-900 transition-colors"
                />
              )}
              <button
                type="button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-label={searchOpen ? 'Close search' : 'Search'}
                className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              >
                {searchOpen ? <CloseIcon className="w-4 h-4" /> : <SearchIcon className="w-4 h-4" />}
              </button>
            </form>
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors" aria-label={label}>
                <Icon />
              </a>
            ))}
            <div className="w-px h-5 bg-gray-200 mx-2" />
            <Link
              to="/cart"
              className="relative flex items-center gap-2 pl-4 pr-4 py-2 bg-brand-green text-white text-sm font-medium rounded-full hover:bg-brand-green-dark transition-colors"
            >
              <CartIcon />
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[1.15rem] h-[1.15rem] px-1 flex items-center justify-center rounded-full bg-white text-gray-900 text-[10px] font-semibold shadow ring-1 ring-black/5">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile: Cart + Hamburger */}
          <div className="flex md:hidden items-center gap-2 z-10">
            <Link to="/cart" className="relative flex items-center gap-1.5 pl-3 pr-3 py-1.5 bg-brand-green text-white text-xs font-medium rounded-full hover:bg-brand-green-dark transition-colors">
              <CartIcon />
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[1.1rem] h-[1.1rem] px-1 flex items-center justify-center rounded-full bg-white text-gray-900 text-[9px] font-semibold shadow ring-1 ring-black/5">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu — full-screen panel that drops down from the top,
          rather than a side drawer, so it reads as one continuous surface
          with the header instead of a narrow strip fighting for space. */}
      <div
        className={`fixed inset-0 z-[60] bg-white md:hidden flex flex-col transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <Link to="/" onClick={closeSidebar}>
            <img src="/logoo.png" alt="Logo" className="h-9 w-auto" />
          </Link>
          <button
            onClick={closeSidebar}
            className="p-2 text-gray-500 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100"
            aria-label="Close menu"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Search — full-width with its own tappable submit button, sized
              for touch rather than squeezed into a narrow drawer. */}
          <form onSubmit={handleMobileSearchSubmit} className="flex items-center gap-2 px-5 py-5">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                type="search"
                value={mobileSearchValue}
                onChange={(e) => setMobileSearchValue(e.target.value)}
                placeholder="Search products…"
                className="w-full border border-gray-200 rounded-full pl-11 pr-4 py-3.5 text-base text-gray-900 placeholder-gray-400 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
              />
            </div>
            <button
              type="submit"
              aria-label="Search"
              className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-brand-green text-white hover:bg-brand-green-dark transition-colors"
            >
              <SearchIcon className="w-4 h-4" />
            </button>
          </form>

          {/* Nav Links */}
          <nav className="flex flex-col px-5 gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={label}
                to={to}
                end={to === '/'}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `text-base font-medium px-4 py-3.5 rounded-xl transition-colors ${
                    isActive ? 'bg-brand-green text-white' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <div className="h-px bg-gray-100 my-3" />

            <Link
              to="/cart"
              onClick={closeSidebar}
              className="text-base font-semibold text-white bg-brand-green hover:bg-brand-green-dark px-4 py-3.5 rounded-xl transition-colors text-center mt-1"
            >
              Cart ({itemCount})
            </Link>
          </nav>
        </div>

        {/* Footer — Social Icons */}
        <div className="px-5 py-5 border-t border-gray-100 flex-shrink-0">
          <p className="text-xs text-gray-400 mb-3 font-medium">Follow us</p>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-400 transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
