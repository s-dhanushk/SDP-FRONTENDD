import axios from "axios";

// ✅ Correct base URL (adds /api automatically)
const BASE_URL =
  (import.meta.env.VITE_API_URL || "http://localhost:5000") + "/api";

// 🔹 Main API instance
const api = axios.create({
  baseURL: BASE_URL,
});

// 🔹 Attach token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("tribalcrafts_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🔹 Upload API (same base URL)
export const uploadApi = axios.create({
  baseURL: BASE_URL,
});

// 🔹 Attach token to upload requests
uploadApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("tribalcrafts_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🔹 Export main API
export default api;