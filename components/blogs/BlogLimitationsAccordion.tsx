"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState } from "react";
import type { BlogLimitationItem } from "@/lib/blogs";

function IconFor({ icon }: { icon?: "warning" | "wrench" | "info" | "none" }) {
  if (!icon || icon === "none") return null;
  const className = "w-5 h-5 shrink-0";
  if (icon === "warning")
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    );
  if (icon === "wrench")
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    );
  if (icon === "info")
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    );
  return null;
}

export default function BlogLimitationsAccordion({
  items,
}: {
  items: BlogLimitationItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-lg overflow-hidden border border-zinc-200 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-zinc-800 text-white text-left urw-bold hover:bg-zinc-700 transition-colors"
              aria-expanded={isOpen}
              aria-controls={`limitation-content-${idx}`}
              id={`limitation-trigger-${idx}`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <span
                  className="shrink-0 text-[#ffcb05]"
                  aria-hidden
                >
                  <IconFor icon={item.icon} />
                </span>
                <span className="truncate">{item.title}</span>
              </span>
              <span
                className="shrink-0 w-6 h-6 flex items-center justify-center text-white/90"
                aria-hidden
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={`limitation-content-${idx}`}
              role="region"
              aria-labelledby={`limitation-trigger-${idx}`}
              hidden={!isOpen}
              className="bg-zinc-100 border-t border-zinc-200"
            >
              <div className="px-4 py-4 text-zinc-700 text-lg leading-relaxed sentient-light">
                {<RichContent value={getRichField(item, "body")} fallback={item.body} />}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
