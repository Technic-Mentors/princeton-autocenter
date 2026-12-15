import { apiClient, setAdminToken } from "./apiClient";

export async function login(email, password) {
  const res = await apiClient.post("/admin/auth/login", { email, password });
  setAdminToken(res.data.token);
  return res.data.admin;
}

export async function logout() {
  try {
    await apiClient.post("/admin/auth/logout", {}, { auth: true });
  } finally {
    setAdminToken(null);
  }
}

export const getMe = () => apiClient.get("/admin/auth/me", { auth: true });
export const changePassword = (payload) =>
  apiClient.put("/admin/auth/change-password", payload, { auth: true });
export const updateProfile = (payload) => apiClient.put("/admin/auth/profile", payload, { auth: true });
