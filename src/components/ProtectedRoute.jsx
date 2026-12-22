import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/auth';
import { Loading } from './ui';

// The API enforces access; this only keeps people off pages they cannot use.
export default function ProtectedRoute({ role }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loading />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <Navigate to="/" replace />;
  return <Outlet />;
}
