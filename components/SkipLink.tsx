"use client";

export default function SkipLink() {
  return <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10001] focus:bg-white focus:p-3 focus:text-black" onClick={(event) => {
    const main = document.getElementById("main-content");
    const target = main?.querySelector<HTMLElement>("h1") || main;
    if (target) {
      event.preventDefault();
      target.setAttribute("tabindex", "-1");
      target.focus();
      target.scrollIntoView({ block: "start" });
    }
  }}>Skip to content</a>;
}
