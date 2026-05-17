import { api } from "./axios.js";

export const projectApi = {
  create: (payload) => api.post("/projects", payload).then((res) => res.data),
  list: () => api.get("/projects").then((res) => res.data),
  get: (id) => api.get(`/projects/${id}`).then((res) => res.data)
};
