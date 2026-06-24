"use client";

import { useMemo } from "react";
import {
  PenSquare, Search, Trash2, PanelLeftClose, PanelLeft,
  User, Code2, FolderGit2, Briefcase, Award, BarChart3, Github, Mail, FileText,
  Linkedin,
} from "lucide-react";
import { useChatStore } from "@/lib/store";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ASK_WIDGET_EVENT, type WidgetType } from "@/lib/widgets";
import { LiveClock } from "@/components/live-clock";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

const EXPLORE: { icon: typeof User; label: string; type: WidgetType }[] = [
  { icon: User, label: "About", type: "about" },
  { icon: Code2, label: "Skills", type: "skills" },
  { icon: FolderGit2, label: "Projects", type: "projects" },
  { icon: Briefcase, label: "Experience", type: "experience" },
  { icon: Award, label: "Certifications", type: "certifications" },
  { icon: BarChart3, label: "Achievements", type: "achievements" },
  { icon: Github, label: "GitHub", type: "github" },
  { icon: Mail, label: "Contact", type: "contact" },
  { icon: FileText, label: "Resume", type: "resume" },
];

function askWidget(type: WidgetType) {
  window.dispatchEvent(new CustomEvent(ASK_WIDGET_EVENT, { detail: type }));
}

export function Sidebar({ open, onToggle }: SidebarProps) {
  const conversations = useChatStore((s) => s.conversations);
  const activeId = useChatStore((s) => s.activeId);
  const search = useChatStore((s) => s.search);
  const setSearch = useChatStore((s) => s.setSearch);
  const setActive = useChatStore((s) => s.setActive);
  const newConversation = useChatStore((s) => s.newConversation);
  const deleteConversation = useChatStore((s) => s.deleteConversation);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const sorted = [...conversations].sort((a, b) => b.updatedAt - a.updatedAt);
    if (!q) return sorted;
    return sorted.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
    );
  }, [conversations, search]);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onToggle} aria-hidden />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col bg-[#0B0D10] text-[#ECEAE3] transition-transform duration-300 md:static md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full md:w-0 md:overflow-hidden"
        )}
      >
        <div className="flex items-center justify-between px-3 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-sm font-bold text-white shadow-sm shadow-primary/30">
              N
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">Nitish K.</span>
          </div>
          <button onClick={onToggle} aria-label="Collapse sidebar" className="grid h-9 w-9 place-items-center rounded-lg text-[#A6A7AF] hover:bg-[#1D212A]">
            <PanelLeftClose size={20} />
          </button>
        </div>

        <nav className="px-2">
          <button onClick={() => newConversation()} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-[#1D212A]">
            <PenSquare size={18} /> New chat
          </button>
          <div className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-[#1D212A]">
            <Search size={18} className="text-[#A6A7AF]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#74757E]"
              aria-label="Search chats"
            />
          </div>
        </nav>

        {/* Explore the portfolio (widget triggers) */}
        <div className="mt-3 px-2">
          <p className="px-3 py-1 text-xs font-medium text-[#74757E]">Explore</p>
          <ul className="grid grid-cols-3 gap-1">
            {EXPLORE.map((e) => (
              <li key={e.type}>
                <button
                  onClick={() => askWidget(e.type)}
                  className="flex w-full flex-col items-center gap-1 rounded-lg px-1 py-2.5 text-[11px] text-[#A6A7AF] transition-colors hover:bg-[#1D212A] hover:text-white"
                >
                  <e.icon size={16} className="text-primary" />
                  {e.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Recents */}
        <div className="mt-3 flex-1 overflow-y-auto px-2">
          <p className="px-3 py-2 text-xs font-medium text-[#74757E]">Recents</p>
          {filtered.length === 0 && <p className="px-3 py-2 text-xs text-[#52535B]">No conversations yet.</p>}
          <ul className="space-y-0.5">
            {filtered.map((c) => (
              <li key={c.id}>
                <div
                  className={cn(
                    "group flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                    c.id === activeId ? "bg-[#1D212A]" : "hover:bg-[#1D212A]"
                  )}
                >
                  <button onClick={() => setActive(c.id)} className="flex-1 truncate text-left" title={c.title}>
                    {c.title}
                  </button>
                  <button onClick={() => deleteConversation(c.id)} aria-label="Delete conversation" className="opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100">
                    <Trash2 size={15} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#1D212A] p-2">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-[#1D212A]">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1D212A] text-xs font-semibold">NK</span>
            <div className="flex-1 leading-tight">
              <p className="text-sm">Nitish Kalidandi</p>
              <LiveClock />
            </div>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[#A6A7AF] hover:text-white">
              <Linkedin size={16} />
            </a>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[#A6A7AF] hover:text-white">
              <Github size={16} />
            </a>
          </div>
        </div>
      </aside>

      {!open && (
        <button onClick={onToggle} aria-label="Open sidebar" className="fixed left-3 top-3 z-40 hidden h-9 w-9 place-items-center rounded-lg bg-[#13151A] text-[#A6A7AF] hover:bg-[#1D212A] md:grid">
          <PanelLeft size={20} />
        </button>
      )}
    </>
  );
}
