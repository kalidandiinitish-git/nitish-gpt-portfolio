"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, Mic, AudioLines, ArrowUp, Square } from "lucide-react";

interface ComposerProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  onStop?: () => void;
  streaming?: boolean;
}

// Minimal typing for the Web Speech API (not in standard TS lib DOM).
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
};

export function Composer({ onSend, disabled, onStop, streaming }: ComposerProps) {
  const [value, setValue] = useState("");
  const [listening, setListening] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  // Auto-resize the textarea up to a max height.
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 200)}px`;
  }, [value]);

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
      alert("Voice input isn't supported in this browser.");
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
      for (let i = 0; i < e.results.length; i++) {
        transcript += e.results[i][0].transcript;
      }
      setValue(transcript);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4">
      <div className="flex items-end gap-2 rounded-[26px] border border-[#3a3a3a] bg-[#303030]/90 px-3 py-2 shadow-lg backdrop-blur transition-all focus-within:border-primary/60 focus-within:shadow-primary/10">
        <button
          type="button"
          aria-label="Attach"
          className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full text-[#b4b4b4] hover:bg-[#454545] hover:text-white"
        >
          <Plus size={20} />
        </button>

        <textarea
          ref={taRef}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask anything"
          aria-label="Message AI Nitish"
          className="max-h-[200px] flex-1 resize-none bg-transparent py-1.5 text-[15px] text-white outline-none placeholder:text-[#8e8e8e]"
        />

        <button
          type="button"
          onClick={toggleDictation}
          aria-label="Dictate"
          className={`grid h-9 w-9 flex-shrink-0 place-items-center rounded-full hover:bg-[#454545] hover:text-white ${
            listening ? "animate-pulse text-primary" : "text-[#b4b4b4]"
          }`}
        >
          <Mic size={20} />
        </button>

        {streaming ? (
          <button
            type="button"
            onClick={onStop}
            aria-label="Stop"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white text-black hover:bg-white/90"
          >
            <Square size={16} fill="currentColor" />
          </button>
        ) : value.trim() ? (
          <button
            type="button"
            onClick={submit}
            disabled={disabled}
            aria-label="Send"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white text-black hover:bg-white/90 disabled:opacity-40"
          >
            <ArrowUp size={20} />
          </button>
        ) : (
          <button
            type="button"
            aria-label="Voice mode"
            className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-white text-black hover:bg-white/90"
          >
            <AudioLines size={18} />
          </button>
        )}
      </div>
      <p className="py-2 text-center text-xs text-[#8e8e8e]">
        AI Nitish is grounded in Nitish Kalidandi&apos;s real profile. It can make mistakes.
      </p>
    </div>
  );
}
