import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getTestimonials = () => apiClient.get("/testimonials");

// ---------- Admin ----------
export const adminListTestimonials = () => apiClient.get("/admin/testimonials", { auth: true });
export const adminGetTestimonial = (id) => apiClient.get(`/admin/testimonials/${id}`, { auth: true });
export const adminCreateTestimonial = (payload) => apiClient.post("/admin/testimonials", payload, { auth: true });
export const adminUpdateTestimonial = (id, payload) =>
  apiClient.put(`/admin/testimonials/${id}`, payload, { auth: true });
export const adminDeleteTestimonial = (id) => apiClient.delete(`/admin/testimonials/${id}`, { auth: true });
