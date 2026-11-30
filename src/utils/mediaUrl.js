const BACKEND_ORIGIN = (
  import.meta.env.VITE_API_URL || 'http://api.skytracker.com/api'
).replace(/\/api\/?$/, '');

export function getMediaUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  if (path.startsWith('/uploads/')) {
    return `${BACKEND_ORIGIN}${path}`;
  }
  return path;
}
