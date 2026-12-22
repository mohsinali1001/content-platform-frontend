const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'inkwell_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export async function request(path, { method = 'GET', body } = {}) {
  const token = tokenStore.get();
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the API is running.');
  }
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    // An expired session: forget it and let the app fall back to signed out.
    if (response.status === 401 && token) {
      tokenStore.clear();
      window.dispatchEvent(new Event('auth-expired'));
    }
    const error = new Error(json.message || 'The request failed');
    error.status = response.status;
    error.errors = json.errors;
    throw error;
  }
  return json.data;
}
