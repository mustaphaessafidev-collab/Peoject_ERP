import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authService } from "../services/auth";

const AuthContext = createContext(null);

/**
 * Loads session from localStorage, then calls GET /me once to refresh user on first load.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const session = authService.getSessionFromStorage();
      if (!session?.token) {
        if (!cancelled) {
          setUser(null);
          setToken(null);
          setIsLoading(false);
        }
        return;
      }

      if (!cancelled) {
        setUser(session.user);
        setToken(session.token);
      }

      try {
        const freshUser = await authService.fetchMe();
        if (!cancelled && freshUser) {
          setUser(freshUser);
        }
      } catch (err) {
        const status = err?.response?.status;
        if (status === 401) {
          authService.logout();
          if (!cancelled) {
            setUser(null);
            setToken(null);
          }
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setToken(null);
  }, []);

  const setSession = useCallback((nextUser, nextToken) => {
    authService.persistSession(nextUser, nextToken);
    setUser(nextUser);
    setToken(nextToken);
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const fresh = await authService.fetchMe();
      if (fresh) setUser(fresh);
      return fresh;
    } catch {
      return null;
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(token),
      logout,
      setSession,
      refreshUser,
    }),
    [user, token, isLoading, logout, setSession, refreshUser],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
