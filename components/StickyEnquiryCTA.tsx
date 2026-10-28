"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HiMail, HiPhone } from "react-icons/hi";
import { useHeaderSettings } from "@/components/HeaderSettingsProvider";
import EnquiryPopup from "@/components/EnquiryPopup";
import { normalizeTelHref } from "@/lib/link-url";

const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

export default function StickyEnquiryCTA() {
  const pathname = usePathname();
  const settings = useHeaderSettings();
  const [expanded, setExpanded] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const [otherDialogOpen, setOtherDialogOpen] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLButtonElement>(null);
  const callSettings = settings?.callUsButton;
  const phoneHref = normalizeTelHref(callSettings?.phoneNumber ||
    (callSettings?.url?.startsWith("tel:") ? callSettings.url : undefined));
  const thankYou = pathname === "/thank-you" || pathname.startsWith("/thank-you/");
  const hidden = popupOpen || otherDialogOpen || thankYou;

  useEffect(() => {
    setExpanded(false);
    setPopupOpen(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => setOtherDialogOpen(
      [...document.querySelectorAll<HTMLElement>('[role="dialog"][aria-modal="true"]')]
        .some((dialog) => !dialog.closest("[data-enquiry-popup]") && dialog.getClientRects().length > 0)
    );
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-modal", "hidden"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.dataset.stickyCta = thankYou ? "off" : hidden ? "hidden" : "visible";
    return () => { delete document.body.dataset.stickyCta; };
  }, [hidden, thankYou]);

  useEffect(() => {
    if (!expanded || popupOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !desktopRef.current?.contains(event.target)) setExpanded(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setExpanded(false);
        pillRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded, popupOpen]);

  const callLink = (className: string) => phoneHref ? (
    <a href={phoneHref} className={className}>
      <HiPhone aria-hidden="true" className="h-5 w-5" />Call
    </a>
  ) : (
    <button type="button" disabled className={`${className} opacity-50`}>
      <HiPhone aria-hidden="true" className="h-5 w-5" />Call
    </button>
  );

  return (
    <>
      {!thankYou && <div aria-hidden="true" className="h-[calc(65px+env(safe-area-inset-bottom))] min-[1024px]:hidden" />}
      <div hidden={hidden} data-sticky-enquiry>
        <div ref={desktopRef} className="fixed bottom-6 right-6 z-[8000] hidden min-[1024px]:block">
          <div id="sticky-enquiry-options" hidden={!expanded} className="absolute bottom-full right-0 mb-3 w-full min-w-48 space-y-2 rounded-2xl bg-white p-2 text-black shadow-lg">
            <button type="button" onClick={() => setPopupOpen(true)} className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#ffcb05] px-4 py-3 urw-bold hover:bg-[#e6b800] ${focusClass}`}>
              <HiMail aria-hidden="true" className="h-5 w-5" />Contact Us
            </button>
            {callLink(`flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-zinc-800 px-4 py-3 urw-bold hover:bg-zinc-100 ${focusClass}`)}
          </div>
          <button
            ref={pillRef}
            type="button"
            aria-expanded={expanded}
            aria-controls="sticky-enquiry-options"
            onClick={() => setExpanded((value) => !value)}
            className={`flex min-h-12 items-center gap-2 rounded-full bg-[#ffcb05] px-6 py-3 text-[12px] font-semibold text-black urw-bold tracking-[0.2em] shadow-lg transition-colors hover:bg-[#e6b800] ${focusClass}`}
          >
            <HiMail aria-hidden="true" className="h-5 w-5" />Connect with us
          </button>
        </div>
        <div className="fixed inset-x-0 bottom-0 z-[8000] grid grid-cols-2 border-t border-zinc-700 bg-zinc-800 p-2 pb-[calc(8px+env(safe-area-inset-bottom))] min-[1024px]:hidden">
          {callLink("flex min-h-12 items-center justify-center gap-2 border border-white/70 text-white urw-bold focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white")}
          <button type="button" onClick={() => setPopupOpen(true)} className={`flex min-h-12 items-center justify-center gap-2 bg-[#ffcb05] px-4 text-black urw-bold hover:bg-[#e6b800] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black`}>
            <HiMail aria-hidden="true" className="h-5 w-5" />Contact Us
          </button>
        </div>
      </div>
      <EnquiryPopup open={popupOpen && !thankYou} onClose={() => setPopupOpen(false)} />
    </>
  );
}
