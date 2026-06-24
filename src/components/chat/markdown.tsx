"use client";

import { Fragment } from "react";

/** Render inline **bold** and `code` spans. */
function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={`${keyPrefix}-${i}`} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={`${keyPrefix}-${i}`} className="rounded bg-[#1D212A] px-1.5 py-0.5 text-[13px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={`${keyPrefix}-${i}`}>{part}</Fragment>;
  });
}

/**
 * Minimal markdown renderer tuned for the assistant's output:
 * paragraphs, bullet lists (-, *, •) and headings (#).
 */
export function Markdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];

  const flushList = (key: string) => {
    if (list.length === 0) return;
    blocks.push(
      <ul key={key} className="my-2 ml-1 space-y-1.5">
        {list.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#74757E]" />
            <span>{renderInline(item, `${key}-${i}`)}</span>
          </li>
        ))}
      </ul>
    );
    list = [];
  };

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
    const heading = line.match(/^#{1,3}\s+(.*)$/);

    if (bullet) {
      list.push(bullet[1]);
      return;
    }
    flushList(`list-${idx}`);

    if (heading) {
      blocks.push(
        <h3 key={`h-${idx}`} className="mb-1 mt-3 font-semibold text-white">
          {renderInline(heading[1], `h-${idx}`)}
        </h3>
      );
    } else if (line.trim() === "") {
      // skip empty lines (spacing handled by block margins)
    } else {
      blocks.push(
        <p key={`p-${idx}`} className="my-1.5 leading-7">
          {renderInline(line, `p-${idx}`)}
        </p>
      );
    }
  });
  flushList("list-final");

  return <div className="text-[15px] text-[#ECEAE3]">{blocks}</div>;
}
