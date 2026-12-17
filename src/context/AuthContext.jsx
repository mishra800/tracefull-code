import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

const IDLE_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
const SLIDING_REFRESH_INTERVAL_MS = 3 * 60 * 1000; // Refresh cookie every 3 min while active

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const lastActivityRef = useRef(0);
  const lastRefreshRef = useRef(0);
  const isLoggingOutRef = useRef(false);

  const refreshAdmin = useCallback(async () => {
    const adminData = await authAPI.getCurrentAdmin();
    const now = Date.now();
    lastActivityRef.current = now;
    lastRefreshRef.current = now;
    setAdmin(adminData);
    setIsAuthenticated(true);
    return adminData;
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await refreshAdmin();
      } catch (err) {
        if (err?.response?.status === 401) {
          try {
            await authAPI.refresh();
            await refreshAdmin();
            return;
          } catch {
            // No valid session
          }
        }
        setIsAuthenticated(false);
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [refreshAdmin]);

  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      if (response.mfaRequired) {
        return {
          success: false,
          mfaRequired: true,
          mfaType: response.mfaType,
          mfaToken: response.mfaToken,
          maskedEmail: response.maskedEmail,
        };
      }
      await refreshAdmin();
      return { success: true };
    } catch (error) {
      const msg = error.response?.data?.message
        || (!error.response
          ? 'Unable to reach the authentication server. Please try again in a moment.'
          : 'Login failed. Please check your credentials.');
      return {
        success: false,
        error: msg,
        retryAfterSeconds: error.response?.data?.retryAfterSeconds || 0,
      };
    }
  };

  const verifyMfa = async (payload) => {
    try {
      await authAPI.verifyMfa(payload);
      await refreshAdmin();
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Invalid verification code.',
        retryAfterSeconds: error.response?.data?.retryAfterSeconds || 0,
      };
    }
  };

  const logout = useCallback(async (reason = 'manual') => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;
    const normalizedReason = reason === 'inactivity' ? 'inactivity' : 'manual';
    await authAPI.logout(normalizedReason);
    setIsAuthenticated(false);
    setAdmin(null);
    window.location.href = normalizedReason === 'inactivity' ? '/admin?reason=timeout' : '/admin';
  }, []);

  const logoutAll = useCallback(async () => {
    if (isLoggingOutRef.current) return;
    isLoggingOutRef.current = true;
    await authAPI.logoutAll();
    setIsAuthenticated(false);
    setAdmin(null);
    window.location.href = '/admin';
  }, []);

  // Auto-logout after 5 minutes of inactivity; slide session forward while active
  useEffect(() => {
    if (!isAuthenticated) return;

    const now = Date.now();
    lastActivityRef.current = now;
    lastRefreshRef.current = now;
    isLoggingOutRef.current = false;

    const markActive = () => {
      const current = Date.now();
      // If already idle past 5 min (e.g., laptop woke from sleep), log out instead of refreshing
      if (current - lastActivityRef.current >= IDLE_TIMEOUT_MS) {
        logout('inactivity');
        return;
      }
      lastActivityRef.current = current;
    };

    const checkIdleAndRefresh = async () => {
      const current = Date.now();
      const idleFor = current - lastActivityRef.current;

      if (idleFor >= IDLE_TIMEOUT_MS) {
        logout('inactivity');
        return;
      }

      if (current - lastRefreshRef.current >= SLIDING_REFRESH_INTERVAL_MS) {
        lastRefreshRef.current = current;
        try {
          await authAPI.refresh();
        } catch {
          logout('inactivity');
        }
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        checkIdleAndRefresh();
      }
    };

    const activityEvents = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click'];
    activityEvents.forEach((evt) => window.addEventListener(evt, markActive, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('focus', handleVisibilityOrFocus);

    const intervalId = setInterval(checkIdleAndRefresh, 5000);

    return () => {
      clearInterval(intervalId);
      activityEvents.forEach((evt) => window.removeEventListener(evt, markActive));
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('focus', handleVisibilityOrFocus);
    };
  }, [isAuthenticated, logout]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        admin,
        loading,
        login,
        verifyMfa,
        logout,
        logoutAll,
        refreshAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
