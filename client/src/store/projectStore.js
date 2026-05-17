import { create } from "zustand";
import { projectApi } from "../api/projectApi.js";

export const useProjectStore = create((set) => ({
  projects: [],
  activeProject: null,
  generations: [],
  loading: false,
  error: "",
  loadProjects: async () => {
    set({ loading: true, error: "" });
    try {
      const projects = await projectApi.list();
      set({ projects, loading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || "Could not load projects", loading: false });
    }
  },
  createProject: async (payload) => {
    const project = await projectApi.create(payload);
    set((state) => ({ projects: [project, ...state.projects] }));
    return project;
  },
  loadProject: async (id) => {
    set({ loading: true, error: "" });
    const data = await projectApi.get(id);
    set({ activeProject: data.project, generations: data.generations, loading: false });
    return data;
  },
  setActiveProject: (project) => set({ activeProject: project }),
  prependGeneration: (generation) => set((state) => ({ generations: [generation, ...state.generations] })),
  updateGeneration: (generation) => set((state) => ({
    generations: state.generations.map((item) => (item._id === generation._id ? generation : item))
  }))
}));
