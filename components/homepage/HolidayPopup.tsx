"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useDialog } from "@/lib/use-dialog";

export default function HolidayPopup() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialogRef = useDialog(open, close);

  useEffect(() => {
    // Wait for any active menu or enquiry dialog before taking focus.
    const showPopup = () => {
      const activeDialog = [...document.querySelectorAll<HTMLElement>(
        '[role="dialog"][aria-modal="true"]'
      )].some((dialog) => dialog.getClientRects().length > 0);

      if (activeDialog) {
        timer = window.setTimeout(showPopup, 250);
        return;
      }

      setOpen(true);
    };

    let timer = window.setTimeout(showPopup, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Merry Christmas and a Happy New Year from PRA Developments"
        tabIndex={-1}
        className="relative max-w-[800px] overflow-hidden rounded-lg shadow-2xl"
      >
        <picture className="block">
          <source
            media="(max-width: 767px)"
            srcSet="/images/holiday-greeting-mobile.webp"
            width={780}
            height={1400}
          />
          <Image
            src="/images/holiday-greeting.webp"
            alt="Merry Christmas and a Happy New Year — festive homes illuminated with Christmas lights."
            width={2048}
            height={1280}
            sizes="(max-width: 832px) calc(100vw - 32px), 800px"
            className="block h-auto max-h-[calc(100dvh-2rem)] w-auto max-w-full object-contain"
            loading="eager"
          />
        </picture>
        <button
          type="button"
          aria-label="Close holiday popup"
          onClick={close}
          className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-black/75 text-3xl text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </div>,
    document.body
  );
}
