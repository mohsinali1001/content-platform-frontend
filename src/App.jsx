import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AuthProvider from './context/AuthProvider';
import Account from './pages/Account';
import ArticleDetail from './pages/ArticleDetail';
import Articles from './pages/Articles';
import AuthPage from './pages/AuthPage';
import Home from './pages/Home';
import Dashboard from './pages/admin/Dashboard';
import Editor from './pages/admin/Editor';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const NotFound = () => (
  <p className="py-12 text-center">That page doesn’t exist. <Link className="underline" to="/">Go to the home page</Link></p>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/:slug" element={<ArticleDetail />} />
            <Route path="login" element={<AuthPage mode="login" />} />
            <Route path="register" element={<AuthPage mode="register" />} />
            <Route element={<ProtectedRoute role="reader" />}>
              <Route path="account" element={<Account />} />
            </Route>
            <Route element={<ProtectedRoute role="admin" />}>
              <Route path="admin" element={<Dashboard />} />
              <Route path="admin/new" element={<Editor />} />
              <Route path="admin/edit/:id" element={<Editor />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App
