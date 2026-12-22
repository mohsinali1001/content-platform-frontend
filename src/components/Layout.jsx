import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../context/auth';

const linkClass = ({ isActive }) => (isActive ? 'font-semibold text-teal' : 'hover:text-teal');

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-ink">
        <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4">
          <Link to="/" className="mr-auto font-serif text-3xl font-bold">Inkwell</Link>
          <NavLink to="/articles" className={linkClass}>Articles</NavLink>
          {user?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Dashboard</NavLink>}
          {user?.role === 'reader' && <NavLink to="/account" className={linkClass}>My account</NavLink>}
          {user ? (
            <button type="button" className="btn-quiet" onClick={() => { navigate('/'); logout(); }}>Log out</button>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Log in</NavLink>
              <Link to="/register" className="btn">Register</Link>
            </>
          )}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-rule py-6 text-center text-sm text-muted">
        Inkwell is a university lab project. Premium upgrades are simulated.
      </footer>
    </div>
  );
}
