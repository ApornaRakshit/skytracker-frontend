import { resolveMediaUrl } from '../services/api';

export function getMediaUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  return resolveMediaUrl(path);
}
