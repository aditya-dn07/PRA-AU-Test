"use client";

import { useEffect } from "react";

interface HeadScriptsProps {
  rawHeader?: string;
}

export default function HeadScripts({ rawHeader }: HeadScriptsProps) {
  useEffect(() => {
    const injectedElements: Element[] = [];

    // Inject rawHeader HTML into head
    if (rawHeader) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = rawHeader;
      const scripts = tempDiv.querySelectorAll("script");
      const noscripts = tempDiv.querySelectorAll("noscript");
      const otherElements = Array.from(tempDiv.children).filter(
        (el) =>
          el.tagName !== "SCRIPT" &&
          el.tagName !== "NOSCRIPT" &&
          el.tagName !== "META" &&
          el.tagName !== "TITLE" &&
          !(el.tagName === "LINK" && el.getAttribute("rel") === "canonical")
      );

      // Handle script tags
      scripts.forEach((script) => {
        const newScript = document.createElement("script");
        Array.from(script.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = script.textContent;
        newScript.dataset.praRawHead = "true";
        document.head.appendChild(newScript);
        injectedElements.push(newScript);
      });

      // Handle noscript tags (append to body)
      noscripts.forEach((noscript) => {
        const newNoscript = document.createElement("noscript");
        newNoscript.innerHTML = noscript.innerHTML;
        newNoscript.dataset.praRawHead = "true";
        document.body.insertBefore(newNoscript, document.body.firstChild);
        injectedElements.push(newNoscript);
      });

      // Handle other elements (meta tags, links, etc.)
      otherElements.forEach((element) => {
        const newElement = element.cloneNode(true) as HTMLElement;
        newElement.dataset.praRawHead = "true";
        document.head.appendChild(newElement);
        injectedElements.push(newElement);
      });
    }

    return () => injectedElements.forEach((element) => element.remove());
  }, [rawHeader]);

  return null;
}

