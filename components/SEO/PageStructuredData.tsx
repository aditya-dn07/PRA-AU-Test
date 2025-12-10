"use client";

import { useEffect } from "react";

interface PageStructuredDataProps {
  structuredData?: string;
}

export default function PageStructuredData({
  structuredData,
}: PageStructuredDataProps) {
  useEffect(() => {
    if (structuredData) {
      try {
        // Parse structured data (could be JSON string or already parsed)
        let parsedData: object;
        if (typeof structuredData === "string") {
          // Check if the string looks like JSON (starts with { or [)
          const trimmed = structuredData.trim();
          if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
            console.error("Structured data does not appear to be valid JSON");
            return;
          }
          parsedData = JSON.parse(structuredData);
        } else {
          parsedData = structuredData;
        }

        // Remove existing structured data if present
        const existing = document.getElementById("page-structured-data");
        if (existing) {
          existing.remove();
        }

        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "page-structured-data";
        script.textContent = JSON.stringify(parsedData);
        document.head.appendChild(script);
      } catch (error) {
        console.error("Error parsing structured data:", error);
      }
    }
  }, [structuredData]);

  return null;
}

