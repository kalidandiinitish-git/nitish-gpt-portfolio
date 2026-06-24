"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/chat/sidebar";
import { TopBar } from "@/components/chat/top-bar";
import { ChatView } from "@/components/chat/chat-view";
import { CommandPalette } from "@/components/command-palette";
import { SpotlightProvider } from "@/components/spotlight-provider";
import { AmbientBackground } from "@/components/chat/ambient-background";
import { useChatStore } from "@/lib/store";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const conversations = useChatStore((s) => s.conversations);
  const activeId = useChatStore((s) => s.activeId);
  const newConversation = useChatStore((s) => s.newConversation);
  const setActive = useChatStore((s) => s.setActive);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  const convCount = conversations.length;
  useEffect(() => {
    if (!mounted) return;
    if (convCount === 0) {
      newConversation();
    } else if (!activeId) {
      setActive(useChatStore.getState().conversations[0].id);
    }
  }, [mounted, convCount, activeId, newConversation, setActive]);

  if (!mounted) {
    return <div className="h-screen w-screen bg-[#070809]" aria-hidden />;
  }

  return (
    <div className="grain relative flex h-screen w-screen overflow-hidden bg-[#070809] text-[#ECEAE3]">
      <AmbientBackground />
      <SpotlightProvider />
      <CommandPalette />
      <div className="relative z-10 flex w-full">
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((v) => !v)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar sidebarOpen={sidebarOpen} onToggleSidebar={() => setSidebarOpen((v) => !v)} />
          <main id="main" className="min-h-0 flex-1">
            <ChatView />
          </main>
        </div>
      </div>
    </div>
  );
}
