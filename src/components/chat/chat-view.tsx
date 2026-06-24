"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  User, Code2, FolderGit2, Briefcase, Award,
  Github, Mail, BarChart3, FileText, ArrowRight, Sparkles,
} from "lucide-react";
import { useChatStore } from "@/lib/store";
import { detectWidget, widgetIntro, ASK_WIDGET_EVENT, type WidgetType } from "@/lib/widgets";
import { siteConfig } from "@/lib/site-config";
import { MessageItem } from "./message-item";
import { Composer } from "./composer";
import { SparkLogo } from "./spark-logo";

const STATS = [
  { value: "9", label: "Certifications" },
  { value: "2", label: "Internships" },
  { value: "2", label: "Open-source projects" },
  { value: "95%", label: "ML accuracy" },
];

const WIDGET_PHRASE: Record<WidgetType, string> = {
  about: "Who is Nitish?",
  skills: "What are his skills?",
  projects: "Show me his projects",
  experience: "What's his experience?",
  certifications: "What certifications does he have?",
  achievements: "Show his achievements by the numbers",
  github: "Show his GitHub activity",
  contact: "How can I contact him?",
  resume: "Can I see his resume?",
};

const STARTERS: { icon: typeof User; label: string; query: string }[] = [
  { icon: User, label: "Who is Nitish?", query: "Who is Nitish?" },
  { icon: FolderGit2, label: "Show his projects", query: "Show me his projects" },
  { icon: Code2, label: "What are his skills?", query: "What are his skills?" },
  { icon: Briefcase, label: "His experience", query: "What's his experience?" },
  { icon: Sparkles, label: "Why should we hire him?", query: "Why should we hire him?" },
  { icon: Github, label: "GitHub activity", query: "Show his GitHub activity" },
];

const QUICK: { icon: typeof User; type: WidgetType }[] = [
  { icon: User, type: "about" },
  { icon: Code2, type: "skills" },
  { icon: FolderGit2, type: "projects" },
  { icon: Briefcase, type: "experience" },
  { icon: Award, type: "certifications" },
  { icon: BarChart3, type: "achievements" },
  { icon: Github, type: "github" },
  { icon: Mail, type: "contact" },
  { icon: FileText, type: "resume" },
];

function RotatingTagline() {
  const titles = siteConfig.rotatingTitles;
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % titles.length), 2200);
    return () => clearInterval(id);
  }, [titles.length]);
  return (
    <motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-primary">
      {titles[i]}
    </motion.span>
  );
}

export function ChatView() {
  const conversations = useChatStore((s) => s.conversations);
  const activeId = useChatStore((s) => s.activeId);
  const newConversation = useChatStore((s) => s.newConversation);
  const setActive = useChatStore((s) => s.setActive);
  const addMessage = useChatStore((s) => s.addMessage);
  const updateMessage = useChatStore((s) => s.updateMessage);

  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<{ cancelled: boolean }>({ cancelled: false });

  const active = conversations.find((c) => c.id === activeId);
  const messages = active?.messages ?? [];
  const lastContent = messages[messages.length - 1]?.content ?? "";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages.length, lastContent, streaming]);

  function ensureConversation(): string {
    let id = useChatStore.getState().activeId;
    if (!id || !useChatStore.getState().conversations.find((c) => c.id === id)) {
      id = newConversation();
      setActive(id);
    }
    return id;
  }

  async function typewriter(convId: string, msgId: string, full: string, after?: () => void) {
    let i = 0;
    const step = Math.max(2, Math.round(full.length / 80));
    await new Promise<void>((resolve) => {
      const tick = () => {
        if (abortRef.current.cancelled) {
          updateMessage(convId, msgId, full);
          after?.();
          return resolve();
        }
        i += step;
        updateMessage(convId, msgId, full.slice(0, i));
        if (i >= full.length) {
          updateMessage(convId, msgId, full);
          after?.();
          return resolve();
        }
        setTimeout(tick, 14);
      };
      tick();
    });
  }

  async function send(text: string) {
    const convId = ensureConversation();
    addMessage(convId, { role: "user", content: text });

    const widget = detectWidget(text);
    const assistantId = addMessage(convId, { role: "assistant", content: "" });
    setStreaming(true);
    abortRef.current = { cancelled: false };

    try {
      if (widget) {
        // Instant, reliable rich response — type a short intro, then reveal widget.
        await typewriter(convId, assistantId, widgetIntro[widget]);
        updateMessage(convId, assistantId, widgetIntro[widget]);
        useChatStore.setState((s) => ({
          conversations: s.conversations.map((c) =>
            c.id === convId
              ? { ...c, messages: c.messages.map((m) => (m.id === assistantId ? { ...m, widget } : m)) }
              : c
          ),
        }));
      } else {
        const prior = (useChatStore.getState().getActive()?.messages ?? [])
          .filter((m) => m.role === "user" || m.role === "assistant")
          .slice(0, -1)
          .map((m) => ({ role: m.role, content: m.content }));

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, history: prior }),
        });
        const data = await res.json();
        const full: string = data.answer || data.error || "Sorry, something went wrong.";
        await typewriter(convId, assistantId, full);
        updateMessage(convId, assistantId, full, data.sources);
      }
    } catch {
      updateMessage(convId, assistantId, "I couldn't reach the AI service. Please try again.");
    } finally {
      setStreaming(false);
    }
  }

  // Listen for widget triggers from the sidebar / command palette.
  useEffect(() => {
    function onAsk(e: Event) {
      const type = (e as CustomEvent<WidgetType>).detail;
      if (type && WIDGET_PHRASE[type]) send(WIDGET_PHRASE[type]);
    }
    window.addEventListener(ASK_WIDGET_EVENT, onAsk as EventListener);
    return () => window.removeEventListener(ASK_WIDGET_EVENT, onAsk as EventListener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function regenerate() {
    const lastUser = [...(active?.messages ?? [])].reverse().find((m) => m.role === "user");
    if (lastUser) send(lastUser.content);
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-full flex-col">
      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-8">
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative mb-6 grid place-items-center"
          >
            <div className="absolute h-24 w-24 rounded-full bg-primary/20 blur-2xl" />
            <SparkLogo size={52} className="relative drop-shadow-[0_0_20px_rgba(16,163,127,0.45)]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-center text-[34px] font-semibold leading-tight tracking-tight sm:text-5xl"
          >
            Hi, I&apos;m <span className="text-shimmer">AI Nitish</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="mt-3 max-w-md text-center text-[15px] leading-relaxed text-[#A6A7AF]"
          >
            Ask me anything about {siteConfig.name} — <RotatingTagline /> from Hyderabad.
          </motion.p>

          {/* Credibility strip */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#74757E]"
          >
            {STATS.map((s) => (
              <span key={s.label} className="flex items-center gap-1.5">
                <span className="font-semibold text-primary">{s.value}</span> {s.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {STARTERS.map((s) => (
              <button
                key={s.label}
                onClick={() => send(s.query)}
                className="spotlight group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#16181F] to-[#111318] p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <s.icon size={17} />
                </span>
                <span className="flex-1 text-sm text-white">{s.label}</span>
                <ArrowRight size={15} className="text-[#52535B] opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))}
          </motion.div>

          <p className="mt-8 text-xs text-[#52535B]">
            Press <kbd className="rounded border border-[#282D38] px-1.5 py-0.5">⌘K</kbd> for the command palette · or just start typing
          </p>
        </div>
      ) : (
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
            {messages.map((m, i) => (
              <MessageItem
                key={m.id}
                message={m}
                isLast={i === messages.length - 1}
                streaming={streaming && i === messages.length - 1}
                onRegenerate={regenerate}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quick-access widget rail */}
      {!isEmpty && (
        <div className="mx-auto w-full max-w-3xl px-3 sm:px-4">
          <div className="marquee-mask flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {QUICK.map((q) => (
              <button
                key={q.type}
                onClick={() => send(WIDGET_PHRASE[q.type])}
                className="flex flex-shrink-0 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#15171D] px-3 py-1.5 text-xs capitalize text-[#A6A7AF] transition-all hover:border-primary/60 hover:text-white"
              >
                <q.icon size={13} className="text-primary" /> {q.type}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="pb-3 pt-1">
        <Composer
          onSend={send}
          disabled={streaming}
          streaming={streaming}
          onStop={() => {
            abortRef.current.cancelled = true;
          }}
        />
      </div>
    </div>
  );
}
