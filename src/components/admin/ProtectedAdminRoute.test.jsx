import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

const useAuth = vi.fn();
vi.mock('../../context/AuthContext', () => ({ useAuth }));

const { default: ProtectedAdminRoute } = await import('./ProtectedAdminRoute');

function renderProtected() {
  return render(
    <MemoryRouter initialEntries={['/admin/dashboard']}>
      <Routes>
        <Route path="/admin/login" element={<p>Login page</p>} />
        <Route path="/" element={<p>Home page</p>} />
        <Route path="/admin/dashboard" element={<ProtectedAdminRoute><p>Secret admin content</p></ProtectedAdminRoute>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProtectedAdminRoute', () => {
  it('shows a loading state while auth is resolving', () => {
    useAuth.mockReturnValue({ session: null, isAdmin: false, loading: true });
    renderProtected();
    expect(screen.getByText('Loading…')).toBeTruthy();
  });

  it('redirects to /admin/login when there is no session', () => {
    useAuth.mockReturnValue({ session: null, isAdmin: false, loading: false });
    renderProtected();
    expect(screen.getByText('Login page')).toBeTruthy();
  });

  it('redirects to / when there is a session but the user is not an admin', () => {
    useAuth.mockReturnValue({ session: { user: { id: 'u1' } }, isAdmin: false, loading: false });
    renderProtected();
    expect(screen.getByText('Home page')).toBeTruthy();
  });

  it('renders the protected content when the session belongs to an admin', () => {
    useAuth.mockReturnValue({ session: { user: { id: 'u1' } }, isAdmin: true, loading: false });
    renderProtected();
    expect(screen.getByText('Secret admin content')).toBeTruthy();
  });
});
