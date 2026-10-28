"use client";

import { flushSync } from "react-dom";
import ContactForm from "@/components/contact-us/ContactForm";
import { useDialog } from "@/lib/use-dialog";

export default function EnquiryPopup({ open, onClose }: {
  open: boolean;
  onClose: () => void;
}) {
  const dialogRef = useDialog(open, onClose);

  if (!open) return null;

  return (
    <div
      data-enquiry-popup
      className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Contact Us"
        tabIndex={-1}
        className="relative w-full max-w-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg bg-white text-black"
      >
        <div className="flex justify-end px-2 pt-2">
          <button
            type="button"
            aria-label="Close enquiry popup"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full text-2xl hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <ContactForm onSuccess={() => { flushSync(onClose); }} />
      </div>
    </div>
  );
}
