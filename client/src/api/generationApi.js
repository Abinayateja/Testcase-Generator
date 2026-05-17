import { api } from "./axios.js";

export const generationApi = {
  generate: (payload) => api.post("/generate/tests", payload).then((res) => res.data),
  regenerate: (payload) => api.post("/generate/regenerate", payload).then((res) => res.data),
  feedback: (id, payload) => api.patch(`/generate/${id}/feedback`, payload).then((res) => res.data)
};
