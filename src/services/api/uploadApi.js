import { apiClient } from "./apiClient";

export async function uploadImage(folder, file) {
  const formData = new FormData();
  formData.append("image", file);
  const res = await apiClient.post(`/admin/upload/${folder}`, formData, { auth: true, isFormData: true });
  return res.data.path;
}
