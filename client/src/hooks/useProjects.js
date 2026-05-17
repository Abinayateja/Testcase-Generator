import { useProjectStore } from "../store/projectStore.js";

export function useProjects() {
  return useProjectStore();
}
