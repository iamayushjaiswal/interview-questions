let rawUrl = import.meta.env.VITE_API_URL || '';
rawUrl = String(rawUrl).trim().replace(/["']/g, ''); // strip any accidentally quoted strings

if (!rawUrl || rawUrl === 'undefined' || rawUrl === 'null') {
  rawUrl = '';
} else {
  rawUrl = rawUrl.replace(/\/+$/, '');
  // Automatically fix missing http:// or https://
  if (rawUrl && !rawUrl.startsWith('http://') && !rawUrl.startsWith('https://')) {
    rawUrl = 'https://' + rawUrl;
  }
}

export const API_BASE = rawUrl;

export function getApiUrl(path) {
  const cleanPath = path.startsWith('/') ? path : '/' + path;
  return API_BASE ? `${API_BASE}${cleanPath}` : cleanPath;
}
