import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi } from "../api/authApi.js";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      darkMode: false,
      loading: false,
      error: "",
      login: async (payload) => {
        set({ loading: true, error: "" });
        try {
          const data = await authApi.login(payload);
          set({ user: data.user, token: data.token, loading: false });
          return data;
        } catch (error) {
          set({ error: error.response?.data?.message || "Login failed", loading: false });
          throw error;
        }
      },
      signup: async (payload) => {
        set({ loading: true, error: "" });
        try {
          const data = await authApi.signup(payload);
          set({ user: data.user, token: data.token, loading: false });
          return data;
        } catch (error) {
          set({ error: error.response?.data?.message || "Signup failed", loading: false });
          throw error;
        }
      },
      logout: () => set({ user: null, token: null }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode }))
    }),
    {
      name: "testcase-generator-auth",
      partialize: (state) => ({ user: state.user, token: state.token, darkMode: state.darkMode })
    }
  )
);
