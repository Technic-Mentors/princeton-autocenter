import { apiClient } from "./apiClient";

export const getDashboard = () => apiClient.get("/admin/dashboard", { auth: true });
