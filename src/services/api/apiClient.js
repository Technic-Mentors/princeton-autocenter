const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3011/api";
const UPLOADS_ORIGIN = BASE_URL.replace(/\/api\/?$/, "");

const TOKEN_KEY = "par_admin_token";

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore (private browsing, etc.)
  }
}

// Resolves an image path coming from the API into a fully-usable <img src>.
// - "/images/..." is served by the frontend's own public folder — left as-is.
// - "/uploads/..." is served by the backend — prefixed with the API's origin.
// - absolute URLs are left as-is.
export function resolveImageUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("/uploads")) return `${UPLOADS_ORIGIN}${path}`;
  return path;
}

async function request(path, { method = "GET", body, auth = false, isFormData = false } = {}) {
  const headers = {};
  if (!isFormData) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      credentials: "include",
      body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch {
    const err = new Error("Could not reach the server. Please check your connection and try again.");
    err.status = 0;
    err.isNetworkError = true;
    throw err;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // no JSON body
  }

  if (!response.ok) {
    const err = new Error(data?.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.errors = data?.errors || null;
    throw err;
  }

  return data;
}

export const apiClient = {
  get: (path, opts) => request(path, { ...opts, method: "GET" }),
  post: (path, body, opts) => request(path, { ...opts, method: "POST", body }),
  put: (path, body, opts) => request(path, { ...opts, method: "PUT", body }),
  patch: (path, body, opts) => request(path, { ...opts, method: "PATCH", body }),
  delete: (path, opts) => request(path, { ...opts, method: "DELETE" }),
};
