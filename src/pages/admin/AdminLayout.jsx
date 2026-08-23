import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ConfirmDialog from '../../components/admin/ConfirmDialog';

const navItems = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/slider', label: 'Hero Slider' },
];

function SidebarNav({ location, onNavigate }) {
  return (
    <nav className="flex-1 flex flex-col gap-1 px-3 py-4">
      {navItems.map((item) => {
        const active = item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={`text-sm px-3 py-2 rounded-lg border-l-2 transition-colors ${
              active
                ? 'bg-pine-800 border-forest-600 text-white font-medium'
                : 'border-transparent text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter({ user, onSignOutClick }) {
  return (
    <div className="px-3 py-4 border-t border-white/10">
      <p className="text-xs text-white/40 truncate mb-2 px-2">{user?.email}</p>
      <button
        onClick={onSignOutClick}
        className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium bg-white text-black"
      >
        <svg
          className="h-4 w-4 flex-shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H3m0 0 4-4m-4 4 4 4M12 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
        </svg>
        Sign out
      </button>
    </div>
  );
}

function AdminLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-canvas flex flex-col lg:flex-row">
      {/* Mobile top bar */}
      <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-black text-white">
        <div className="flex items-center gap-2.5">
          <img src="/logoo.png" alt="Logo" className="h-8 w-auto" />
          <p className="text-sm font-bold tracking-tight">Admin Panel</p>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Open menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {/* Mobile drawer overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 lg:hidden" onClick={closeSidebar} aria-hidden="true" />
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 max-w-[80vw] bg-black text-white z-[60] shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/logoo.png" alt="Logo" className="h-8 w-auto" />
            <p className="text-sm font-bold tracking-tight">Admin Panel</p>
          </div>
          <button
            onClick={closeSidebar}
            className="p-2 text-white/60 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <SidebarNav location={location} onNavigate={closeSidebar} />
        <SidebarFooter user={user} onSignOutClick={() => setLogoutConfirmOpen(true)} />
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 bg-black text-white flex-col">
        <div className="px-5 py-5 border-b border-white/10 flex items-center gap-2.5">
          <img src="/logoo.png" alt="Logo" className="h-8 w-auto" />
          <p className="text-sm font-bold tracking-tight">Admin Panel</p>
        </div>
        <SidebarNav location={location} />
        <SidebarFooter user={user} onSignOutClick={() => setLogoutConfirmOpen(true)} />
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
        <Outlet />
      </main>

      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Confirm Sign Out"
        message="Are you sure you want to sign out of the admin panel?"
        tone="default"
        confirmLabel="Sign out"
        dismissLabel="Cancel"
        onConfirm={() => {
          setLogoutConfirmOpen(false);
          signOut();
        }}
        onDismiss={() => setLogoutConfirmOpen(false)}
      />
    </div>
  );
}

export default AdminLayout;
