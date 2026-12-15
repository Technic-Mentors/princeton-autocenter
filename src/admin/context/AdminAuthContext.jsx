import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getAdminToken, setAdminToken } from "../../services/api/apiClient";
import * as authApi from "../../services/api/authApi";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .getMe()
      .then((res) => setAdmin(res.data))
      .catch(() => setAdminToken(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const adminData = await authApi.login(email, password);
    setAdmin(adminData);
    return adminData;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout().catch(() => {});
    setAdmin(null);
  }, []);

  const refreshProfile = useCallback((data) => setAdmin((prev) => ({ ...prev, ...data })), []);

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout, refreshProfile }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
