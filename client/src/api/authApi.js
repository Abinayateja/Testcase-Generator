import { api } from "./axios.js";

export const authApi = {
  signup: (payload) => api.post("/auth/signup", payload).then((res) => res.data),
  login: (payload) => api.post("/auth/login", payload).then((res) => res.data),
  me: () => api.get("/auth/me").then((res) => res.data)
};
