import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getPublicSettings = () => apiClient.get("/settings");

// ---------- Admin ----------
export const adminGetSettings = () => apiClient.get("/admin/settings", { auth: true });
export const adminUpdateSettings = (payload) => apiClient.put("/admin/settings", payload, { auth: true });
