"use client";

import { useEffect } from "react";

interface HeadScriptsProps {
  rawHeader?: string;
  structuredData?: object;
}

export default function HeadScripts({
  rawHeader,
  structuredData,
}: HeadScriptsProps) {
  useEffect(() => {
    // Inject rawHeader HTML into head
    if (rawHeader) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = rawHeader;
      const scripts = tempDiv.querySelectorAll("script");
      const noscripts = tempDiv.querySelectorAll("noscript");
      const otherElements = Array.from(tempDiv.children).filter(
        (el) => el.tagName !== "SCRIPT" && el.tagName !== "NOSCRIPT"
      );

      // Handle script tags
      scripts.forEach((script) => {
        const newScript = document.createElement("script");
        Array.from(script.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = script.textContent;
        document.head.appendChild(newScript);
      });

      // Handle noscript tags (append to body)
      noscripts.forEach((noscript) => {
        const newNoscript = document.createElement("noscript");
        newNoscript.innerHTML = noscript.innerHTML;
        document.body.insertBefore(newNoscript, document.body.firstChild);
      });

      // Handle other elements (meta tags, links, etc.)
      otherElements.forEach((element) => {
        const newElement = element.cloneNode(true) as HTMLElement;
        document.head.appendChild(newElement);
      });
    }

    // Inject structured data
    if (structuredData) {
      // Remove existing structured data if present
      const existing = document.getElementById("structured-data");
      if (existing) {
        existing.remove();
      }

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "structured-data";
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [rawHeader, structuredData]);

  return null;
}

