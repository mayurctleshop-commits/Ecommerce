import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function ProtectedAdminRoute({ children }) {
  const { session, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-pine-950">
        {/* Ring + logo */}
        <div className="relative w-16 h-16">
          <svg
            className="absolute inset-0 w-full h-full animate-spin text-forest-500"
            viewBox="0 0 100 100"
            fill="none"
          >
            <circle
              cx="50" cy="50" r="44"
              stroke="currentColor"
              strokeWidth="5"
              strokeDasharray="70 140"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-1.5 rounded-2xl bg-pine-900 flex items-center justify-center overflow-hidden">
            <img src="/logoo.png" alt="Mayureshops" className="w-8 h-8 object-contain" />
          </div>
        </div>

        {/* Bouncing dots */}
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-forest-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-forest-500 animate-bounce" style={{ animationDelay: '120ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-forest-500 animate-bounce" style={{ animationDelay: '240ms' }} />
        </div>

        <p className="text-xs font-medium tracking-widest uppercase text-white/30 animate-pulse">
          Authenticating…
        </p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Authorization is enforced by the is_admin() RPC (backed by RLS-protected
  // admin_users + a SECURITY DEFINER function) — never by a client-side flag.
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedAdminRoute;
