import { useCallback, useState } from "react";
import { API_ROOT } from "../utils/apiConfig";

const API_URL = API_ROOT

const readStoredUser = () => {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const useAuth = () => {
  const [user, setUser] = useState(readStoredUser);

  const persist = (nextUser, token) => {
    if (nextUser) {
      localStorage.setItem("user", JSON.stringify(nextUser));
    } else {
      localStorage.removeItem("user");
    }
    if (token) localStorage.setItem("token", token);
    setUser(nextUser);
  };

  /**
   * @param {object} credentials   { email, password, username? }
   * @param {"login"|"signup"} mode
   * @returns {Promise<object>}    the authenticated user
   */
  const login = useCallback(async (credentials, mode = "login") => {
    const res = await fetch(`${API_URL}/users/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Authentication failed");
    persist(data.user, data.token);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  const becomeHost = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("You must be logged in");
    const res = await fetch(`${API_URL}/users/become-host`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to become host");
    persist(data.user);
    return data.user;
  }, []);

  return { user, login, logout, becomeHost };
};