import axios from "axios";

// Configure base URL from environment variable or default to localhost:8000
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

/** Same keys as login; also supports one JSON blob `{ user, token }` under `auth_session`. */
const LS_TOKEN = "auth_token";
const LS_USER = "user";
const LS_SESSION = "auth_session";

// Create an axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const t = localStorage.getItem(LS_TOKEN);
  if (t) {
    config.headers.Authorization = `Bearer ${t}`;
  }
  return config;
});

function persistSessionToStorage(user, token) {
  localStorage.setItem(LS_TOKEN, token);
  localStorage.setItem(LS_USER, JSON.stringify(user));
  try {
    localStorage.setItem(LS_SESSION, JSON.stringify({ user, token }));
  } catch {
    /* ignore quota */
  }
}

function getSessionFromStorage() {
  const token = localStorage.getItem(LS_TOKEN);
  const userStr = localStorage.getItem(LS_USER);
  if (token && userStr) {
    try {
      return { token, user: JSON.parse(userStr) };
    } catch {
      /* fall through */
    }
  }

  const blob = localStorage.getItem(LS_SESSION);
  if (blob) {
    try {
      const data = JSON.parse(blob);
      if (data?.token && data?.user) {
        localStorage.setItem(LS_TOKEN, data.token);
        localStorage.setItem(LS_USER, JSON.stringify(data.user));
        return { token: data.token, user: data.user };
      }
    } catch {
      return null;
    }
  }

  return null;
}

// Auth Service Object
export const authService = {
  /**
   * Register a new user
   */
  async register(userData) {
    try {
      const response = await apiClient.post("/auth/register", userData);
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        if (error.response.data.errors && Array.isArray(error.response.data.errors)) {
          throw new Error(error.response.data.errors.join("\n"));
        }
        throw new Error(error.response.data.message || "Registration failed");
      }
      throw error;
    }
  },

  /**
   * Login user
   */
  async login(credentials) {
    try {
      const response = await apiClient.post("/auth/login", credentials);
      if (response.data.token && response.data.user) {
        persistSessionToStorage(response.data.user, response.data.token);
      }
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.message || "Login failed");
      }
      throw error;
    }
  },

  /**
   * Validate email with OTP
   */
  async validateEmail(otp) {
    try {
      const response = await apiClient.post("/auth/validate-email", { otp });
      if (response.data.token && response.data.user) {
        persistSessionToStorage(response.data.user, response.data.token);
      }
      return response.data;
    } catch (error) {
      if (error.response && error.response.data) {
        throw new Error(error.response.data.message || "Validation failed");
      }
      throw error;
    }
  },

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(LS_TOKEN);
    localStorage.removeItem(LS_USER);
    localStorage.removeItem(LS_SESSION);
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated() {
    return !!localStorage.getItem(LS_TOKEN);
  },

  /**
   * Get current user info from local storage
   */
  getCurrentUser() {
    const session = getSessionFromStorage();
    return session?.user ?? null;
  },

  /** Persist user + token (split keys + optional single blob). */
  persistSession(user, token) {
    persistSessionToStorage(user, token);
  },

  /**
   * Read session from localStorage:
   * - `auth_token` + `user` (login flow), or
   * - `auth_session` JSON `{ user, token }`.
   */
  getSessionFromStorage() {
    return getSessionFromStorage();
  },

  /**
   * GET /me — current user (Bearer token). Updates local `user` on success.
   */
  async fetchMe() {
    const response = await apiClient.get("/me");
    const me = response.data?.user ?? response.data;
    if (me && typeof me === "object") {
      const token = localStorage.getItem(LS_TOKEN);
      if (token) persistSessionToStorage(me, token);
    }
    return me;
  },
};
