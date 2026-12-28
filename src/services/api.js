const DEFAULT_API_BASE_URL = 'https://salonbook-server-pnsm.onrender.com';

const rawBaseUrl = import.meta.env.VITE_API_URL || DEFAULT_API_BASE_URL;
export const API_BASE_URL = String(rawBaseUrl).trim().replace(/\/+$/, '') || DEFAULT_API_BASE_URL;

const TOKEN_KEY = 'salonbook_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function buildApiUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers = {}, auth = true } = options;

  const finalHeaders = {
    Accept: 'application/json',
    ...headers,
  };

  if (body !== undefined && !(body instanceof FormData) && !finalHeaders['Content-Type']) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  const token = getToken();
  if (auth && token && !finalHeaders.Authorization) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(buildApiUrl(path), {
      method,
      headers: finalHeaders,
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : typeof body === 'string'
              ? body
              : JSON.stringify(body),
    });
  } catch (err) {
    const networkError = new Error(
      `Failed to fetch (${API_BASE_URL}). Server is offline, sleeping, or blocking CORS.`
    );
    networkError.cause = err;
    networkError.isNetworkError = true;
    throw networkError;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => ({}))
    : await response.text().catch(() => '');

  if (!response.ok) {
    const message =
      (typeof data === 'object' && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;
    const apiError = new Error(message);
    apiError.status = response.status;
    apiError.data = data;
    throw apiError;
  }

  return data;
}