import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router';
import { ErrorBox } from '../components/ui';
import { useAuth } from '../context/auth';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, login, register } = useAuth();
  const { state } = useLocation();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={state?.from || (user.role === 'admin' ? '/admin' : '/')} replace />;

  const submit = async (event) => {
    event.preventDefault();
    const { confirm, ...form } = Object.fromEntries(new FormData(event.target));
    if (isRegister && form.password !== confirm) return setError(new Error('Passwords do not match'));
    setBusy(true);
    setError(null);
    try {
      await (isRegister ? register(form) : login(form));
    } catch (failure) {
      setError(failure);
      setBusy(false);
    }
  };

  const field = (label, name, type, props) => (
    <label className="block text-sm font-medium">
      {label}
      <input name={name} type={type} required className="field" {...props} />
    </label>
  );

  return (
    <form key={mode} onSubmit={submit} className="mx-auto max-w-sm space-y-4">
      <h1 className="font-serif text-4xl font-semibold">{isRegister ? 'Create your account' : 'Log in'}</h1>
      <ErrorBox error={error} />
      {isRegister && field('Name', 'name', 'text', { maxLength: 80, autoComplete: 'name' })}
      {field('Email', 'email', 'email', { autoComplete: 'email' })}
      {field('Password', 'password', 'password', isRegister ? { minLength: 8, autoComplete: 'new-password' } : { autoComplete: 'current-password' })}
      {isRegister && field('Confirm password', 'confirm', 'password', { minLength: 8, autoComplete: 'new-password' })}
      <button className="btn w-full" disabled={busy}>{isRegister ? 'Register' : 'Log in'}</button>
      <p className="text-sm text-muted">
        {isRegister ? 'Already registered? ' : 'New here? '}
        <Link className="underline" to={isRegister ? '/login' : '/register'} state={state}>
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </form>
  );
}
