import { apiClient } from "./apiClient";

// ---------- Public ----------
export const getBlogPosts = (params = {}) => apiClient.get(`/blog?${new URLSearchParams(params)}`);
export const getBlogPostBySlug = (slug) => apiClient.get(`/blog/${slug}`);

// ---------- Admin ----------
export const adminListBlogPosts = (params = {}) =>
  apiClient.get(`/admin/blog?${new URLSearchParams(params)}`, { auth: true });
export const adminGetBlogPost = (id) => apiClient.get(`/admin/blog/${id}`, { auth: true });
export const adminCreateBlogPost = (payload) => apiClient.post("/admin/blog", payload, { auth: true });
export const adminUpdateBlogPost = (id, payload) => apiClient.put(`/admin/blog/${id}`, payload, { auth: true });
export const adminDeleteBlogPost = (id) => apiClient.delete(`/admin/blog/${id}`, { auth: true });
