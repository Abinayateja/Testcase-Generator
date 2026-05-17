import { api } from "./axios.js";

export const chatApi = {
  send: (payload) => api.post("/chat", payload).then((res) => res.data),
  list: (projectId) => api.get("/chat", { params: { projectId } }).then((res) => res.data)
};
