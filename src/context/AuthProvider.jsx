import { useEffect, useState } from 'react';
import { authApi } from '../api';
import { tokenStore } from '../api/client';
import { AuthContext } from './auth';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(tokenStore.get()));

  useEffect(() => {
    const expired = () => setUser(null);
    window.addEventListener('auth-expired', expired);
    if (tokenStore.get()) {
      authApi.me().then((data) => setUser(data.user)).catch(() => {}).finally(() => setLoading(false));
    }
    return () => window.removeEventListener('auth-expired', expired);
  }, []);

  const start = ({ token, user: next }) => {
    tokenStore.set(token);
    setUser(next);
    return next;
  };

  const value = {
    user,
    loading,
    login: async (form) => start(await authApi.login(form)),
    register: async (form) => start(await authApi.register(form)),
    logout: () => {
      tokenStore.clear();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
