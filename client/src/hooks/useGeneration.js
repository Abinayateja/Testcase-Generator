import { useGenerationStore } from "../store/generationStore.js";

export function useGeneration() {
  return useGenerationStore();
}
