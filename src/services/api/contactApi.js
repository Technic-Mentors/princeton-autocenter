import { apiClient } from "./apiClient";

// ---------- Public ----------
export const submitContactMessage = (payload) => apiClient.post("/contact", payload);

// ---------- Admin ----------
export const adminListMessages = (params = {}) =>
  apiClient.get(`/admin/messages?${new URLSearchParams(params)}`, { auth: true });
export const adminGetMessage = (id) => apiClient.get(`/admin/messages/${id}`, { auth: true });
export const adminUpdateMessageStatus = (id, payload) =>
  apiClient.patch(`/admin/messages/${id}/status`, payload, { auth: true });
export const adminDeleteMessage = (id) => apiClient.delete(`/admin/messages/${id}`, { auth: true });
