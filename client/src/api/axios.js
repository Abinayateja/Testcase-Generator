import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const persisted = localStorage.getItem("testcase-generator-auth");
  const token = persisted ? JSON.parse(persisted)?.state?.token : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
