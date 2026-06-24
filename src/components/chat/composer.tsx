"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Mic, ArrowUp, Square, FolderGit2, Code2, FileText, Mail } from "lucide-react";
import { ASK_WIDGET_EVENT, type WidgetType } from "@/lib/widgets";

interface ComposerProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  onStop?: () => void;
  streaming?: boolean;
}

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
};

const QUICK_ACTIONS: { icon: typeof FolderGit2; label: string; type: WidgetType }[] = [
  { icon: FolderGit2, label: "Projects", type: "projects" },
  { icon: Code2, label: "Skills", type: "skills" },
  { icon: FileText, label: "Resume", type: "resume" },
  { icon: Mail, label: "Contact", type: "contact" },
];

export function Composer({ onSend, disabled, onStop, streaming }: ComposerProps) {
  const [value, setValue] = useState("");
  const [listening, setListening] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 200)}px`;
  }, [value]);

  // Close the quick-actions menu on outside click.
  useEffect(() => {
    if (!menuOpen) return;
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [menuOpen]);

  function submit() {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function toggleDictation() {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      alert("Voice input isn't supported in this browser. Try Chrome or Edge.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onresult = (e) => {
      let transcript = "";
      for (let i = 0; i < e.results.length; i++) transcript += e.results[i][0].transcript;
      setValue(transcript);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }

  function quickAction(type: WidgetType) {
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent(ASK_WIDGET_EVENT, { detail: type }));
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-3 sm:px-4">
      <div className="flex items-end gap-1.5 rounded-[26px] border border-[#282D38] bg-[#14161C]/90 px-2.5 py-2 shadow-lg backdrop-blur transition-all focus-within:border-primary/60 focus-within:shadow-primary/10 sm:gap-2 sm:px-3">
        {/* Quick-actions menu */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Quick actions"
            aria-expanded={menuOpen}
            className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full transition-colors hover:bg-[#2C313D] hover:text-white ${menuOpen ? "bg-[#2C313D] text-white" : "text-[#A6A7AF]"}`}
          >
            <Plus size={20} className={menuOpen ? "rotate-45 transition-transform" : "transition-transform"} />
          </button>
          {menuOpen && (
            <div className="absolute bottom-12 left-0 z-50 w-44 overflow-hidden rounded-xl border border-[#282D38] bg-[#0F1116] py-1 shadow-2xl">
              {QUICK_ACTIONS.map((a) => (
                <button
                  key={a.type}
                  type="button"
                  onClick={() => quickAction(a.type)}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-[#ECEAE3] hover:bg-[#181B21]"
                >
                  <a.icon size={16} className="text-primary" /> {a.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <textarea
          ref={taRef}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask anything about Nitish"
          aria-label="Message AI Nitish"
          className="max-h-[200px] flex-1 resize-none bg-transparent py-1.5 text-[15px] text-white outline-none placeholder:text-[#74757E]"
        />

        {streaming ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Stop generating"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white text-black hover:bg-white/90"
          >
            <Square size={15} fill="currentColor" />
          </button>
        ) : value.trim() ? (
          <button
            type="button"
            onClick={submit}
            disabled={disabled}
            aria-label="Send message"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white text-black transition-transform hover:bg-white/90 active:scale-95 disabled:opacity-40"
          >
            <ArrowUp size={20} />
          </button>
        ) : (
          <button
            type="button"
            onClick={toggleDictation}
            aria-label={listening ? "Stop dictation" : "Dictate with voice"}
            className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full transition-colors ${
              listening ? "animate-pulse bg-primary text-white" : "bg-white text-black hover:bg-white/90"
            }`}
          >
            <Mic size={18} />
          </button>
        )}
      </div>
      <p className="px-2 py-2 text-center text-[11px] leading-tight text-[#74757E]">
        AI Nitish is grounded in Nitish Kalidandi&apos;s real profile. It can make mistakes.
      </p>
    </div>
  );
}
