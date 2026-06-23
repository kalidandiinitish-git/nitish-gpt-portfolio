"use client";

import { useState } from "react";
import { ChevronDown, Share, MoreHorizontal, PenSquare, Check, Search } from "lucide-react";
import { useChatStore } from "@/lib/store";
import { OPEN_PALETTE_EVENT } from "@/components/command-palette";

export function TopBar({ sidebarOpen }: { sidebarOpen: boolean }) {
  const [shared, setShared] = useState(false);
  const newConversation = useChatStore((s) => s.newConversation);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1500);
    } catch {
      /* ignore */
    }
  }

  return (
    <header className="flex h-14 items-center justify-between px-3 sm:px-4">
      <div className={`flex items-center gap-1 ${sidebarOpen ? "" : "pl-12 md:pl-12"}`}>
        <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-lg font-semibold text-white hover:bg-[#2f2f2f]">
          AI Nitish
          <ChevronDown size={18} className="text-[#b4b4b4]" />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
          className="flex items-center gap-2 rounded-full border border-[#3a3a3a] px-3 py-1.5 text-sm text-[#b4b4b4] hover:bg-[#2f2f2f] hover:text-white"
          aria-label="Open command palette"
        >
          <Search size={15} />
          <kbd className="hidden rounded border border-[#3a3a3a] px-1 text-[10px] sm:inline">⌘K</kbd>
        </button>
        <button
          onClick={share}
          className="flex items-center gap-2 rounded-full border border-[#3a3a3a] px-3 py-1.5 text-sm text-white hover:bg-[#2f2f2f]"
        >
          {shared ? <Check size={16} /> : <Share size={16} />}
          <span className="hidden sm:inline">{shared ? "Copied" : "Share"}</span>
        </button>
        <button
          onClick={() => newConversation()}
          aria-label="New chat"
          className="grid h-9 w-9 place-items-center rounded-lg text-[#b4b4b4] hover:bg-[#2f2f2f] hover:text-white"
        >
          <PenSquare size={18} />
        </button>
        <button aria-label="More" className="grid h-9 w-9 place-items-center rounded-lg text-[#b4b4b4] hover:bg-[#2f2f2f] hover:text-white">
          <MoreHorizontal size={18} />
        </button>
      </div>
    </header>
  );
}
