import { create } from "zustand";
import { chatApi } from "../api/chatApi.js";

export const useChatStore = create((set) => ({
  messages: [],
  loading: false,
  loadMessages: async (projectId) => {
    const messages = await chatApi.list(projectId);
    set({ messages });
  },
  sendMessage: async (payload) => {
    set({ loading: true });
    const message = await chatApi.send(payload);
    set((state) => ({ messages: [...state.messages, message], loading: false }));
    return message;
  }
}));
