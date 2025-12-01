"use client";

import { useEffect } from "react";

interface BodyScriptsProps {
  gtmBodyScript?: string;
}

export default function BodyScripts({ gtmBodyScript }: BodyScriptsProps) {
  useEffect(() => {
    if (gtmBodyScript) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = gtmBodyScript;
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
        document.body.insertBefore(newScript, document.body.firstChild);
      });

      // Handle noscript tags
      noscripts.forEach((noscript) => {
        const newNoscript = document.createElement("noscript");
        newNoscript.innerHTML = noscript.innerHTML;
        document.body.insertBefore(newNoscript, document.body.firstChild);
      });

      // Handle other elements
      otherElements.forEach((element) => {
        const newElement = element.cloneNode(true) as HTMLElement;
        document.body.insertBefore(newElement, document.body.firstChild);
      });
    }
  }, [gtmBodyScript]);

  return null;
}

