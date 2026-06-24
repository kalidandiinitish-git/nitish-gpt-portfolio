"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown, Share, MoreHorizontal, PenSquare, Check, Search,
  Trash2, Download, Github, Linkedin, PanelLeft,
} from "lucide-react";
import { useChatStore } from "@/lib/store";
import { siteConfig } from "@/lib/site-config";
import { OPEN_PALETTE_EVENT } from "@/components/command-palette";

export function TopBar({ sidebarOpen, onToggleSidebar }: { sidebarOpen: boolean; onToggleSidebar: () => void }) {
  const [shared, setShared] = useState(false);
  const [titleMenu, setTitleMenu] = useState(false);
  const [moreMenu, setMoreMenu] = useState(false);
  const newConversation = useChatStore((s) => s.newConversation);
  const clearAll = useChatStore((s) => s.clearAll);
  const titleRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (titleRef.current && !titleRef.current.contains(e.target as Node)) setTitleMenu(false);
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreMenu(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 1500);
    } catch {
      /* ignore */
    }
  }

  const menuItem = "flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-[#ECEAE3] hover:bg-[#181B21]";

  return (
    <header className="flex h-14 flex-shrink-0 items-center justify-between px-2 sm:px-4">
      {/* Mobile sidebar toggle */}
      <button
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className="mr-1 grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg text-[#A6A7AF] hover:bg-[#1D212A] hover:text-white md:hidden"
      >
        <PanelLeft size={20} />
      </button>

      <div className={`relative flex items-center ${sidebarOpen ? "" : "md:pl-12"}`} ref={titleRef}>
        <button
          onClick={() => setTitleMenu((v) => !v)}
          aria-expanded={titleMenu}
          className="flex items-center gap-1 rounded-lg px-2 py-1.5 font-display text-lg font-semibold text-white hover:bg-[#1D212A] sm:px-3 sm:text-xl"
        >
          AI Nitish
          <ChevronDown size={18} className={`text-[#A6A7AF] transition-transform ${titleMenu ? "rotate-180" : ""}`} />
        </button>
        {titleMenu && (
          <div className="absolute left-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-[#282D38] bg-[#0F1116] py-1 shadow-2xl">
            <button onClick={() => { newConversation(); setTitleMenu(false); }} className={menuItem}>
              <PenSquare size={16} className="text-primary" /> New chat
            </button>
            <button onClick={() => { clearAll(); newConversation(); setTitleMenu(false); }} className={menuItem}>
              <Trash2 size={16} className="text-red-400" /> Clear all chats
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
          className="flex items-center gap-2 rounded-full border border-[#282D38] px-2.5 py-1.5 text-sm text-[#A6A7AF] hover:bg-[#1D212A] hover:text-white sm:px-3"
          aria-label="Open command palette"
        >
          <Search size={15} />
          <kbd className="hidden rounded border border-[#282D38] px-1 text-[10px] sm:inline">⌘K</kbd>
        </button>
        <button
          onClick={share}
          className="flex items-center gap-2 rounded-full border border-[#282D38] px-2.5 py-1.5 text-sm text-white hover:bg-[#1D212A] sm:px-3"
        >
          {shared ? <Check size={16} /> : <Share size={16} />}
          <span className="hidden sm:inline">{shared ? "Copied" : "Share"}</span>
        </button>
        <button
          onClick={() => newConversation()}
          aria-label="New chat"
          className="grid h-9 w-9 place-items-center rounded-lg text-[#A6A7AF] hover:bg-[#1D212A] hover:text-white"
        >
          <PenSquare size={18} />
        </button>
        <div className="relative" ref={moreRef}>
          <button
            onClick={() => setMoreMenu((v) => !v)}
            aria-label="More options"
            aria-expanded={moreMenu}
            className="grid h-9 w-9 place-items-center rounded-lg text-[#A6A7AF] hover:bg-[#1D212A] hover:text-white"
          >
            <MoreHorizontal size={18} />
          </button>
          {moreMenu && (
            <div className="absolute right-0 top-12 z-50 w-52 overflow-hidden rounded-xl border border-[#282D38] bg-[#0F1116] py-1 shadow-2xl">
              <a href={siteConfig.resumeUrl} download className={menuItem} onClick={() => setMoreMenu(false)}>
                <Download size={16} className="text-primary" /> Download resume
              </a>
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className={menuItem} onClick={() => setMoreMenu(false)}>
                <Github size={16} className="text-primary" /> GitHub profile
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className={menuItem} onClick={() => setMoreMenu(false)}>
                <Linkedin size={16} className="text-primary" /> LinkedIn profile
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
