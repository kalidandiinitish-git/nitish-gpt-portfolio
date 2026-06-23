"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WidgetType } from "@/lib/widgets";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: { id: string; title: string }[];
  widget?: WidgetType;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

interface ChatState {
  conversations: Conversation[];
  activeId: string | null;
  search: string;

  setSearch: (q: string) => void;
  newConversation: () => string;
  setActive: (id: string) => void;
  deleteConversation: (id: string) => void;
  clearAll: () => void;
  renameConversation: (id: string, title: string) => void;
  addMessage: (conversationId: string, message: Omit<ChatMessage, "id">) => string;
  updateMessage: (conversationId: string, messageId: string, content: string, sources?: ChatMessage["sources"]) => void;
  getActive: () => Conversation | undefined;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeId: null,
      search: "",

      setSearch: (q) => set({ search: q }),

      newConversation: () => {
        const id = uid();
        const conv: Conversation = {
          id,
          title: "New chat",
          messages: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((s) => ({ conversations: [conv, ...s.conversations], activeId: id }));
        return id;
      },

      setActive: (id) => set({ activeId: id }),

      deleteConversation: (id) =>
        set((s) => {
          const conversations = s.conversations.filter((c) => c.id !== id);
          const activeId = s.activeId === id ? conversations[0]?.id ?? null : s.activeId;
          return { conversations, activeId };
        }),

      clearAll: () => set({ conversations: [], activeId: null }),

      renameConversation: (id, title) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === id ? { ...c, title } : c
          ),
        })),

      addMessage: (conversationId, message) => {
        const id = uid();
        set((s) => ({
          conversations: s.conversations.map((c) => {
            if (c.id !== conversationId) return c;
            const isFirstUser = c.messages.length === 0 && message.role === "user";
            return {
              ...c,
              title: isFirstUser ? message.content.slice(0, 40) : c.title,
              messages: [...c.messages, { ...message, id }],
              updatedAt: Date.now(),
            };
          }),
        }));
        return id;
      },

      updateMessage: (conversationId, messageId, content, sources) =>
        set((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: c.messages.map((m) =>
                    m.id === messageId ? { ...m, content, sources } : m
                  ),
                  updatedAt: Date.now(),
                }
              : c
          ),
        })),

      getActive: () => {
        const { conversations, activeId } = get();
        return conversations.find((c) => c.id === activeId);
      },
    }),
    { name: "ai-nitish-chats" }
  )
);
