import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getPodcastEpisodes = () => apiClient.get("/podcasts");

// ---------- Admin ----------
export const adminListPodcastEpisodes = () => apiClient.get("/admin/podcasts", { auth: true });
export const adminGetPodcastEpisode = (id) => apiClient.get(`/admin/podcasts/${id}`, { auth: true });
export const adminCreatePodcastEpisode = (payload) => apiClient.post("/admin/podcasts", payload, { auth: true });
export const adminUpdatePodcastEpisode = (id, payload) =>
  apiClient.put(`/admin/podcasts/${id}`, payload, { auth: true });
export const adminDeletePodcastEpisode = (id) => apiClient.delete(`/admin/podcasts/${id}`, { auth: true });
