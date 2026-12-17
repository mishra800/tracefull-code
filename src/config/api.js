// Centralized API configuration with runtime override (/config.json)
// and fail-closed validation against retired/decommissioned API hosts.

export const RETIRED_API_HOSTS = Object.freeze([
  'trace-backed-1.onrender.com',
]);

function normalizeApiUrl(rawUrl) {
  const value = String(rawUrl || '').trim();
  if (!value) return '/api';
  return value.replace(/\/+$/, '');
}

export function assertSafeApiHost(rawUrl) {
  const urlStr = String(rawUrl || '').trim();
  if (!urlStr || urlStr.startsWith('/')) return;

  let hostname;
  try {
    hostname = new URL(urlStr).hostname.toLowerCase();
  } catch {
    throw new Error(`Invalid API URL configured: ${urlStr}`);
  }

  if (RETIRED_API_HOSTS.includes(hostname)) {
    throw new Error(
      `Configuration blocked: API host "${hostname}" has been retired and cannot be used.`
    );
  }
}

export function getApiBaseUrl() {
  const runtimeUrl =
    typeof window !== 'undefined' ? window.__TRACE_CONFIG__?.apiUrl : '';
  const candidate = normalizeApiUrl(
    runtimeUrl || import.meta.env.VITE_API_URL || '/api'
  );
  assertSafeApiHost(candidate);
  return candidate;
}

export function getApiOrigin() {
  const apiUrl = getApiBaseUrl();
  if (!/^https?:\/\//i.test(apiUrl)) return '';
  return apiUrl.replace(/\/api$/i, '');
}

export async function loadRuntimeApiConfig() {
  if (typeof window === 'undefined') return;
  try {
    const resp = await fetch('/config.json', { cache: 'no-store' });
    const contentType = resp.headers?.get?.('content-type') || '';
    if (resp.ok && contentType.includes('application/json')) {
      const cfg = await resp.json();
      if (cfg && typeof cfg.apiUrl === 'string' && cfg.apiUrl.trim()) {
        assertSafeApiHost(cfg.apiUrl.trim());
        window.__TRACE_CONFIG__ = {
          ...(window.__TRACE_CONFIG__ || {}),
          apiUrl: cfg.apiUrl.trim(),
        };
      }
    }
  } catch (err) {
    if (err?.message?.startsWith('Configuration blocked:')) {
      throw err;
    }
    // Optional runtime config file unavailable; fall back to build-time VITE_API_URL
  }
  // Always validate the active API host before the app boots
  getApiBaseUrl();
}

// Keep API_ENDPOINTS as dynamic getters via a Proxy so runtime /config.json overrides apply everywhere
function buildEndpoints() {
  const origin = getApiOrigin();
  return {
    CONTACT_SEND: `${origin}/api/contact/send`,
    CONTACT_CAREER: `${origin}/api/contact/submit`,
    CONTACT_SERVICE_REQUEST: `${origin}/api/contact/service-request`,
    CONTACT_CERTIFICATE_REGISTER: `${origin}/api/contact/certificate-register`,
    AUTH_LOGIN: `${origin}/api/auth/login`,
    BLOGS_LIST: `${origin}/api/blogs`,
    BLOGS_CREATE: `${origin}/api/blogs`,
    BLOGS_UPDATE: (id) => `${origin}/api/blogs/${id}`,
    BLOGS_DELETE: (id) => `${origin}/api/blogs/${id}`,
    EVENTS_LIST: `${origin}/api/events`,
    EVENTS_CREATE: `${origin}/api/events`,
    EVENTS_UPDATE: (id) => `${origin}/api/events/${id}`,
    EVENTS_DELETE: (id) => `${origin}/api/events/${id}`,
  };
}

export const API_ENDPOINTS = new Proxy(
  {},
  {
    get(_target, prop) {
      return buildEndpoints()[prop];
    },
  }
);

export default getApiOrigin();
