const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export function getToken() {
  return localStorage.getItem('salonbook_token') || '';
}

export function setToken(token) {
  if (token) localStorage.setItem('salonbook_token', token);
  else localStorage.removeItem('salonbook_token');
}

export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const authToken = token ?? getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}