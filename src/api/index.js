import { request } from './client';

const query = (params) => {
  const entries = Object.entries(params).filter(([, value]) => value);
  return entries.length ? `?${new URLSearchParams(entries)}` : '';
};

export const authApi = {
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  me: () => request('/auth/me'),
};

export const articleApi = {
  list: (params = {}) => request(`/articles${query(params)}`),
  categories: () => request('/articles/categories'),
  get: (slug) => request(`/articles/${encodeURIComponent(slug)}`),
};

export const adminApi = {
  list: (params = {}) => request(`/admin/articles${query(params)}`),
  get: (id) => request(`/admin/articles/${id}`),
  create: (body) => request('/admin/articles', { method: 'POST', body }),
  update: (id, body) => request(`/admin/articles/${id}`, { method: 'PUT', body }),
  setStatus: (id, status) => request(`/admin/articles/${id}/status`, { method: 'PATCH', body: { status } }),
  remove: (id) => request(`/admin/articles/${id}`, { method: 'DELETE' }),
};

export const subscriptionApi = {
  me: () => request('/subscription/me'),
  upgrade: () => request('/subscription/upgrade', { method: 'POST' }),
};
