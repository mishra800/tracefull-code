import axios from 'axios';
import { getApiBaseUrl } from '../config/api';

const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT, 10) || 60000;

// Ensure any legacy token left in localStorage from older versions is cleared
try {
  localStorage.removeItem('adminToken');
} catch {
  // Ignore storage restrictions
}

// In-memory-only short-lived (5m) access token fallback for cross-origin browsers
// that block third-party cookies; never persisted to localStorage or sessionStorage.
let memoryAccessToken = null;

// Create axios instance with HttpOnly cookie credentials + CSRF header
const api = axios.create({
  timeout: API_TIMEOUT,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

api.interceptors.request.use((config) => {
  config.baseURL = getApiBaseUrl();
  if (memoryAccessToken) {
    config.headers.Authorization = `Bearer ${memoryAccessToken}`;
  }
  return config;
});

const AUTH_NO_RETRY_URLS = [
  '/auth/login',
  '/auth/verify-mfa',
  '/auth/resend-email-otp',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/refresh',
  '/auth/me',
  '/auth/logout',
  '/auth/config',
];

let refreshPromise = null;

// Automatically refresh expired 15-minute access cookie using HttpOnly refresh cookie
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const url = String(originalRequest?.url || '');

    const shouldSkipRetry =
      !originalRequest ||
      originalRequest._retry ||
      AUTH_NO_RETRY_URLS.some((path) => url.includes(path));

    if (status === 401 && !shouldSkipRetry) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = api.post('/auth/refresh').finally(() => {
            refreshPromise = null;
          });
        }
        await refreshPromise;
        return api(originalRequest);
      } catch {
        memoryAccessToken = null;
        if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin') {
          window.location.href = '/admin?reason=timeout';
        }
      }
    }

    return Promise.reject(error);
  }
);

// ============================================
// BLOG API CALLS
// ============================================

export const blogAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/blogs', {
        params: { _t: Date.now() },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching blogs:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching blog:', error);
      throw error;
    }
  },

  create: async (blogData) => {
    try {
      const response = await api.post('/blogs', blogData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating blog:', error);
      throw error;
    }
  },

  update: async (id, blogData) => {
    try {
      const response = await api.put(`/blogs/${id}`, blogData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (error) {
      console.error('Error updating blog:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/blogs/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting blog:', error);
      throw error;
    }
  },
};

// ============================================
// EVENT API CALLS
// ============================================

export const eventAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/events');
      return response.data;
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/events/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching event:', error);
      throw error;
    }
  },

  create: async (eventData) => {
    try {
      const isFormData = eventData instanceof FormData;
      const response = await api.post('/events', eventData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return response.data;
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  },

  update: async (id, eventData) => {
    try {
      const isFormData = eventData instanceof FormData;
      const response = await api.put(`/events/${id}`, eventData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return response.data;
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/events/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting event:', error);
      throw error;
    }
  },
};

// ============================================
// ADMIN AUTH & SECURITY API CALLS
// ============================================

export const authAPI = {
  getConfig: async () => {
    const response = await api.get('/auth/config');
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data?.accessToken) {
      memoryAccessToken = response.data.accessToken;
    }
    return response.data;
  },

  verifyMfa: async (payload) => {
    const response = await api.post('/auth/verify-mfa', payload);
    if (response.data?.accessToken) {
      memoryAccessToken = response.data.accessToken;
    }
    return response.data;
  },

  resendEmailOtp: async (mfaToken) => {
    const response = await api.post('/auth/resend-email-otp', { mfaToken });
    return response.data;
  },

  refresh: async () => {
    const response = await api.post('/auth/refresh');
    if (response.data?.accessToken) {
      memoryAccessToken = response.data.accessToken;
    }
    return response.data;
  },

  logout: async (reason = 'manual') => {
    try {
      await api.post('/auth/logout', { reason });
    } catch {
      // Ignore network errors during logout
    }
    memoryAccessToken = null;
    try {
      localStorage.removeItem('adminToken');
    } catch {
      // Ignore storage errors
    }
  },

  logoutAll: async () => {
    const response = await api.post('/auth/logout-all');
    memoryAccessToken = null;
    try {
      localStorage.removeItem('adminToken');
    } catch {
      // Ignore storage errors
    }
    return response.data;
  },

  getCurrentAdmin: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  changePassword: async (passwords) => {
    const response = await api.post('/auth/change-password', passwords);
    if (response.data?.accessToken) {
      memoryAccessToken = response.data.accessToken;
    }
    return response.data;
  },

  sendChangePasswordOtp: async () => {
    const response = await api.post('/auth/change-password/send-otp');
    return response.data;
  },

  forgotPassword: async (payload) => {
    const response = await api.post('/auth/forgot-password', payload);
    return response.data;
  },

  resetPassword: async (payload) => {
    const response = await api.post('/auth/reset-password', payload);
    return response.data;
  },

  setupTotp: async () => {
    const response = await api.post('/auth/mfa/totp/setup');
    return response.data;
  },

  confirmTotp: async (payload) => {
    const response = await api.post('/auth/mfa/totp/confirm', payload);
    return response.data;
  },

  setupEmailMfa: async (payload) => {
    const response = await api.post('/auth/mfa/email/setup', payload);
    return response.data;
  },

  confirmEmailMfa: async (payload) => {
    const response = await api.post('/auth/mfa/email/confirm', payload);
    return response.data;
  },

  sendActionOtp: async () => {
    const response = await api.post('/auth/mfa/send-action-otp');
    return response.data;
  },

  disableMfa: async (payload) => {
    const response = await api.post('/auth/mfa/disable', payload);
    return response.data;
  },

  regenerateRecoveryCodes: async (payload) => {
    const response = await api.post('/auth/mfa/regenerate-recovery-codes', payload);
    return response.data;
  },

  updateSecurityEmail: async (payload) => {
    const response = await api.put('/auth/security-email', payload);
    return response.data;
  },

  getTeamAdmins: async () => {
    const response = await api.get('/auth/team-admins');
    return response.data;
  },

  provisionTeamAdmins: async () => {
    const response = await api.post('/auth/team-admins/provision-defaults');
    return response.data;
  },

  resetTeamAdminDefault: async (username) => {
    const response = await api.post('/auth/team-admins/reset-default', { username });
    return response.data;
  },

  updateTeamAdminRole: async ({ username, role }) => {
    const response = await api.patch('/auth/team-admins/role', { username, role });
    return response.data;
  },

  updateTeamAdminEmail: async ({ username, email }) => {
    const response = await api.patch('/auth/team-admins/email', { username, email });
    return response.data;
  },

  getWafEvents: async () => {
    const response = await api.get('/auth/waf-events');
    return response.data;
  },

  getAuditLogs: async () => {
    const response = await api.get('/auth/audit-logs');
    return response.data;
  },

  ping: async () => {
    const response = await api.get('/health', { timeout: 60000 });
    return response.data;
  },
};

// ============================================
// NEWS API CALLS
// ============================================

export const newsAPI = {
  getAll: async () => {
    try {
      const response = await api.get('/news', {
        params: { _t: Date.now() },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching news:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/news/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching news article:', error);
      throw error;
    }
  },

  create: async (newsData) => {
    try {
      const isFormData = newsData instanceof FormData;
      const response = await api.post('/news', newsData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return response.data;
    } catch (error) {
      console.error('Error creating news article:', error);
      throw error;
    }
  },

  update: async (id, newsData) => {
    try {
      const isFormData = newsData instanceof FormData;
      const response = await api.put(`/news/${id}`, newsData, {
        headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
      });
      return response.data;
    } catch (error) {
      console.error('Error updating news article:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/news/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting news article:', error);
      throw error;
    }
  },
};

// ============================================
// FILE UPLOAD API
// ============================================

export const uploadAPI = {
  uploadImage: async (file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  },
};

export default api;
