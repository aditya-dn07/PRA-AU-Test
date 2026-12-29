"use client";

import { useId, useState } from "react";
import RichTextRenderer from "@/components/RichTextRenderer";
import type { Property } from "@/lib/properties";

export default function AboutProperty({ property }: { property: Property }) {
  const detailsId = useId();
  const [expanded, setExpanded] = useState(false);
  const about = property.about;
  if (!about || (Array.isArray(about) && about.length === 0)) return null;

  const previewLength = 320;
  const firstBlockText = Array.isArray(about)
    ? about[0]?.children?.map((child: { text?: string }) => child.text ?? "").join("") ?? ""
    : about;
  const clipped = firstBlockText.length > previewLength;
  const truncated = clipped || (Array.isArray(about) && about.length > 1);
  const paragraphClass = "text-lg leading-relaxed text-zinc-700 sentient-light md:text-[22px]";

  return (
    <section aria-label="Property description" className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
      <div id={detailsId}>
        {(!expanded && clipped) || typeof about === "string" ? (
          <p className={paragraphClass}>
            {!expanded && clipped ? `${firstBlockText.slice(0, previewLength).replace(/\s+\S*$/, "")}…` : firstBlockText}
          </p>
        ) : (
          <RichTextRenderer content={expanded ? about : about.slice(0, 1)}
            paragraphClassName={`${paragraphClass} mb-4 last:mb-0`} />
        )}
      </div>
      {truncated && (
        <button type="button" aria-expanded={expanded} aria-controls={detailsId}
          onClick={() => setExpanded(!expanded)} className="mt-3 min-h-11 underline underline-offset-4 urw-bold">
          {expanded ? "Read Less" : "Read More"}
        </button>
      )}
    </section>
  );
}
