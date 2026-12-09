import axios from 'axios';

// Empty base = same origin (backend serves /api and /uploads; Vite dev proxies them).
const getApiBaseUrl = () => (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

const BASE_URL = getApiBaseUrl();

const client = axios.create({ baseURL: BASE_URL });

// Attach JWT to every request when present
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Redirect to /login on 401
client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = `${import.meta.env.BASE_URL}login`;
    }
    return Promise.reject(err);
  }
);

export default client;
export const UPLOADS_URL = `${BASE_URL}/uploads`;

