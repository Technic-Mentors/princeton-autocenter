import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getGalleryImages = (category) =>
  apiClient.get(`/gallery${category ? `?category=${encodeURIComponent(category)}` : ""}`);

// ---------- Admin ----------
export const adminListGalleryImages = () => apiClient.get("/admin/gallery", { auth: true });
export const adminGetGalleryImage = (id) => apiClient.get(`/admin/gallery/${id}`, { auth: true });
export const adminCreateGalleryImage = (payload) => apiClient.post("/admin/gallery", payload, { auth: true });
export const adminUpdateGalleryImage = (id, payload) =>
  apiClient.put(`/admin/gallery/${id}`, payload, { auth: true });
export const adminReorderGalleryImages = (order) =>
  apiClient.post("/admin/gallery/reorder", { order }, { auth: true });
export const adminDeleteGalleryImage = (id) => apiClient.delete(`/admin/gallery/${id}`, { auth: true });
