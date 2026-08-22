import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function resolveAdmin(currentSession) {
      if (!currentSession) return false;
      const { data, error } = await supabase.rpc('is_admin');
      return !error && data === true;
    }

    supabase.auth.getSession().then(async ({ data: { session: initialSession } }) => {
      const admin = await resolveAdmin(initialSession);
      if (!mounted) return;
      setSession(initialSession);
      setIsAdmin(admin);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      const admin = await resolveAdmin(newSession);
      if (!mounted) return;
      setSession(newSession);
      setIsAdmin(admin);
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = {
    session,
    user: session?.user ?? null,
    isAdmin,
    loading,
    signOut: () => supabase.auth.signOut(),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
