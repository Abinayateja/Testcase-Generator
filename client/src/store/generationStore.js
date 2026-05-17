import { create } from "zustand";
import { generationApi } from "../api/generationApi.js";

export const useGenerationStore = create((set) => ({
  loading: false,
  error: "",
  generate: async (payload) => {
    set({ loading: true, error: "" });
    try {
      const generation = await generationApi.generate(payload);
      set({ loading: false });
      return generation;
    } catch (error) {
      set({ error: error.response?.data?.message || "Generation failed", loading: false });
      throw error;
    }
  },
  regenerate: async (payload) => {
    set({ loading: true, error: "" });
    const generation = await generationApi.regenerate(payload);
    set({ loading: false });
    return generation;
  }
}));
