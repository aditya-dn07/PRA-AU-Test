"use client";

import { useRef, useState } from "react";
import type { HomeProperty } from "@/lib/properties";
import PropertyGrid from "./PropertyGrid";

const propertiesPerPage = 3;

export default function PropertyCarousel({ properties }: { properties: HomeProperty[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const pageCount = Math.ceil(properties.length / propertiesPerPage);

  if (pageCount <= 1) return <PropertyGrid properties={properties} />;

  return (
    <>
      <div
        ref={viewport}
        role="region"
        aria-label="Property listings"
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto pb-2 [scrollbar-width:none] motion-safe:scroll-smooth"
        onScroll={({ currentTarget }) => {
          if (currentTarget.clientWidth) {
            setCurrentPage(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
          }
        }}
      >
        {Array.from({ length: pageCount }, (_, index) => {
          const start = index * propertiesPerPage;
          return (
            <div key={start} className="w-full min-w-0 shrink-0 snap-start">
              <PropertyGrid properties={properties.slice(start, start + propertiesPerPage)} />
            </div>
          );
        })}
      </div>
      <div aria-label="Property listing pages" role="group" className="mt-4 flex flex-wrap justify-center gap-2">
        {Array.from({ length: pageCount }, (_, index) => {
          const active = index === Math.min(currentPage, pageCount - 1);
          return (
            <button
              key={index}
              type="button"
              aria-label={`Show property listings page ${index + 1}`}
              aria-current={active ? "page" : undefined}
              className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => {
                const container = viewport.current;
                if (container) container.scrollTo({ left: index * container.clientWidth });
              }}
            >
              <span aria-hidden className={`size-3 rounded-full border border-zinc-600 ${active ? "bg-[#ffcb05]" : ""}`} />
            </button>
          );
        })}
      </div>
    </>
  );
}
