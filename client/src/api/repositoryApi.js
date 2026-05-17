import { api } from "./axios.js";

export const repositoryApi = {
  upload: (projectId, file) => {
    const form = new FormData();
    form.append("projectId", projectId);
    form.append("repository", file);
    return api.post("/repositories/upload", form).then((res) => res.data);
  },
  github: (payload) => api.post("/repositories/github", payload).then((res) => res.data)
};
