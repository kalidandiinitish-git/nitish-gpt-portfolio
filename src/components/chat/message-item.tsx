"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ThumbsUp, ThumbsDown, RefreshCw, Volume2, Sparkles } from "lucide-react";
import type { ChatMessage } from "@/lib/store";
import { Markdown } from "./markdown";
import { WidgetRenderer } from "./widgets";

interface MessageItemProps {
  message: ChatMessage;
  isLast: boolean;
  streaming?: boolean;
  onRegenerate?: () => void;
}

export function MessageItem({ message, isLast, streaming, onRegenerate }: MessageItemProps) {
  const [copied, setCopied] = useState(false);
  const [vote, setVote] = useState<"up" | "down" | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  function speak() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(message.content));
  }

  if (message.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="flex justify-end"
      >
        <div className="max-w-[75%] rounded-3xl bg-gradient-to-br from-[#222730] to-[#14161B] px-5 py-2.5 text-[15px] text-white shadow-sm">
          <span className="whitespace-pre-wrap">{message.content}</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-4"
    >
      <span className="mt-1 grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-sm shadow-primary/20">
        <Sparkles size={16} />
      </span>
      <div className="min-w-0 flex-1">
        {message.content ? (
          <Markdown content={message.content} />
        ) : (
          <div className="flex items-center gap-1 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#74757E]" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#74757E] [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#74757E] [animation-delay:300ms]" />
          </div>
        )}

        {message.widget && !streaming && <WidgetRenderer type={message.widget} />}

        {message.sources && message.sources.length > 0 && !streaming && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {message.sources.map((s) => (
              <span
                key={s.id}
                className="rounded-full border border-[#1D212A] bg-[#13151A] px-2.5 py-1 text-xs text-[#A6A7AF]"
              >
                {s.title}
              </span>
            ))}
          </div>
        )}

        {!streaming && message.content && (
          <div className="mt-2 flex items-center gap-1 text-[#74757E]">
            <button onClick={copy} aria-label="Copy" className="rounded-md p-1.5 hover:bg-[#1D212A] hover:text-white">
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
            <button
              onClick={() => setVote(vote === "up" ? null : "up")}
              aria-label="Good response"
              className={`rounded-md p-1.5 hover:bg-[#1D212A] hover:text-white ${vote === "up" ? "text-primary" : ""}`}
            >
              <ThumbsUp size={16} />
            </button>
            <button
              onClick={() => setVote(vote === "down" ? null : "down")}
              aria-label="Bad response"
              className={`rounded-md p-1.5 hover:bg-[#1D212A] hover:text-white ${vote === "down" ? "text-red-400" : ""}`}
            >
              <ThumbsDown size={16} />
            </button>
            <button onClick={speak} aria-label="Read aloud" className="rounded-md p-1.5 hover:bg-[#1D212A] hover:text-white">
              <Volume2 size={16} />
            </button>
            {isLast && onRegenerate && (
              <button onClick={onRegenerate} aria-label="Regenerate" className="rounded-md p-1.5 hover:bg-[#1D212A] hover:text-white">
                <RefreshCw size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
