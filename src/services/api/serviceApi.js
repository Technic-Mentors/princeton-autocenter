import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getServices = () => apiClient.get("/services");
export const getServiceBySlug = (slug) => apiClient.get(`/services/${slug}`);

// ---------- Admin ----------
export const adminListServices = (params = {}) =>
  apiClient.get(`/admin/services?${new URLSearchParams(params)}`, { auth: true });
export const adminGetService = (id) => apiClient.get(`/admin/services/${id}`, { auth: true });
export const adminCreateService = (payload) => apiClient.post("/admin/services", payload, { auth: true });
export const adminUpdateService = (id, payload) => apiClient.put(`/admin/services/${id}`, payload, { auth: true });
export const adminUpdateServiceStatus = (id, status) =>
  apiClient.patch(`/admin/services/${id}/status`, { status }, { auth: true });
export const adminReorderServices = (order) => apiClient.post("/admin/services/reorder", { order }, { auth: true });
export const adminDeleteService = (id) => apiClient.delete(`/admin/services/${id}`, { auth: true });
