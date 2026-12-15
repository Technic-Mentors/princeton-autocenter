import { apiClient } from "./apiClient";

// ---------- Public ----------
export const createAppointment = (payload) => apiClient.post("/appointments", payload);
export const getAvailability = (date) => apiClient.get(`/appointments/availability?date=${date}`);

// ---------- Admin ----------
export const adminListAppointments = (params = {}) =>
  apiClient.get(`/admin/appointments?${new URLSearchParams(params)}`, { auth: true });
export const adminGetAppointment = (id) => apiClient.get(`/admin/appointments/${id}`, { auth: true });
export const adminUpdateAppointment = (id, payload) =>
  apiClient.put(`/admin/appointments/${id}`, payload, { auth: true });
export const adminUpdateAppointmentStatus = (id, status) =>
  apiClient.patch(`/admin/appointments/${id}/status`, { status }, { auth: true });
export const adminDeleteAppointment = (id) => apiClient.delete(`/admin/appointments/${id}`, { auth: true });

// ---------- Admin: availability settings ----------
export const adminGetAvailabilitySettings = () => apiClient.get("/admin/availability/settings", { auth: true });
export const adminUpdateAvailabilitySettings = (payload) =>
  apiClient.put("/admin/availability/settings", payload, { auth: true });

export const adminListBlockedDates = () => apiClient.get("/admin/availability/blocked-dates", { auth: true });
export const adminAddBlockedDate = (payload) =>
  apiClient.post("/admin/availability/blocked-dates", payload, { auth: true });
export const adminRemoveBlockedDate = (id) =>
  apiClient.delete(`/admin/availability/blocked-dates/${id}`, { auth: true });

export const adminListBlockedTimeSlots = () => apiClient.get("/admin/availability/blocked-slots", { auth: true });
export const adminAddBlockedTimeSlot = (payload) =>
  apiClient.post("/admin/availability/blocked-slots", payload, { auth: true });
export const adminRemoveBlockedTimeSlot = (id) =>
  apiClient.delete(`/admin/availability/blocked-slots/${id}`, { auth: true });
