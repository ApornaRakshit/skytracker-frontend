
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://api.skytracker.com/api',

  withCredentials: true,

  headers: {
    'Content-Type': 'application/json'
  }
});

export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return url;
  if (url.startsWith('/uploads/')) {
    const apiOrigin = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '');
    return `${apiOrigin}${url}`;
  }
  return url;
}

export default api;
