// Empty base = same origin (backend serves /api and /uploads; Vite dev proxies them).
export const getApiBaseUrl = () =>
  (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const BASE_URL = getApiBaseUrl();
