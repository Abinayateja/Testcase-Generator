import { api } from "./axios.js";

export const exportApi = {
  url: (type, projectId) => `${api.defaults.baseURL}/export/${type}/${projectId}`,
  json: (projectId) => api.get(`/export/json/${projectId}`).then((res) => res.data)
};
