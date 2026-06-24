"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Search, PenSquare, User, Code2, Briefcase, FolderGit2, Award, BarChart3,
  Github, Linkedin, Mail, Download, CornerDownLeft, ArrowUp, ArrowDown,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { useChatStore } from "@/lib/store";
import { ASK_WIDGET_EVENT, type WidgetType } from "@/lib/widgets";

interface Command {
  id: string;
  label: string;
  hint?: string;
  icon: typeof Search;
  keywords: string;
  run: () => void;
}

export const OPEN_PALETTE_EVENT = "open-command-palette";

export function CommandPalette() {
  const newConversation = useChatStore((s) => s.newConversation);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  }, []);

  const ask = useCallback(
    (type: WidgetType) => {
      close();
      window.dispatchEvent(new CustomEvent(ASK_WIDGET_EVENT, { detail: type }));
    },
    [close]
  );

  const commands = useMemo<Command[]>(
    () => [
      { id: "new", label: "New chat", icon: PenSquare, keywords: "new chat reset clear", run: () => { close(); newConversation(); } },
      { id: "about", label: "About Nitish", icon: User, keywords: "about who story journey", run: () => ask("about") },
      { id: "skills", label: "Show skills", icon: Code2, keywords: "skills tech stack technologies", run: () => ask("skills") },
      { id: "projects", label: "Show projects", icon: FolderGit2, keywords: "projects bizagentx suraksha work", run: () => ask("projects") },
      { id: "experience", label: "Show experience", icon: Briefcase, keywords: "experience internship work", run: () => ask("experience") },
      { id: "certs", label: "Show certifications", icon: Award, keywords: "certifications credentials", run: () => ask("certifications") },
      { id: "achievements", label: "Show achievements", icon: BarChart3, keywords: "achievements stats numbers", run: () => ask("achievements") },
      { id: "github", label: "Show GitHub activity", icon: Github, keywords: "github repos open source", run: () => ask("github") },
      { id: "contact", label: "Contact Nitish", icon: Mail, keywords: "contact email message reach", run: () => ask("contact") },
      { id: "resume", label: "Show resume", icon: Download, keywords: "resume cv download", run: () => ask("resume") },
      { id: "email", label: "Copy email address", hint: siteConfig.email, icon: Mail, keywords: "copy email", run: async () => { await navigator.clipboard.writeText(siteConfig.email); close(); } },
      { id: "gh-ext", label: "Open GitHub profile", hint: "External", icon: Github, keywords: "github external", run: () => { window.open(siteConfig.github, "_blank"); close(); } },
      { id: "li-ext", label: "Open LinkedIn profile", hint: "External", icon: Linkedin, keywords: "linkedin external", run: () => { window.open(siteConfig.linkedin, "_blank"); close(); } },
    ],
    [newConversation, ask, close]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.keywords.includes(q));
  }, [query, commands]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 20);
  }, [open]);
  useEffect(() => setIndex(0), [query]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[index]?.run();
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#282D38] bg-[#0F1116] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#282D38] px-4">
          <Search size={18} className="text-[#74757E]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-[#74757E]"
            aria-label="Command search"
          />
          <kbd className="rounded border border-[#282D38] px-1.5 py-0.5 text-[10px] text-[#74757E]">ESC</kbd>
        </div>

        <div className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && <p className="px-3 py-6 text-center text-sm text-[#74757E]">No matching commands.</p>}
          {filtered.map((c, i) => (
            <button
              key={c.id}
              onMouseEnter={() => setIndex(i)}
              onClick={() => c.run()}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                i === index ? "bg-primary/15" : "hover:bg-[#181B21]"
              }`}
            >
              <c.icon size={17} className={i === index ? "text-primary" : "text-[#74757E]"} />
              <span className="flex-1 text-white">{c.label}</span>
              {c.hint && <span className="text-xs text-[#74757E]">{c.hint}</span>}
              {i === index && <CornerDownLeft size={14} className="text-[#74757E]" />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-[#282D38] px-4 py-2.5 text-[11px] text-[#74757E]">
          <span className="flex items-center gap-1"><ArrowUp size={12} /><ArrowDown size={12} /> navigate</span>
          <span className="flex items-center gap-1"><CornerDownLeft size={12} /> select</span>
          <span className="ml-auto">AI Nitish · ⌘K</span>
        </div>
      </div>
    </div>
  );
}
