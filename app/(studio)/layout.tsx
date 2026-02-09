"use client";

import { useEffect } from "react";

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Filter out React warnings about unrecognized DOM props from Sanity Studio's styled-components
    // This is a known issue with Sanity Studio and React 19
    const originalError = console.error;
    const filteredError = (...args: any[]) => {
      const message = args[0];
      if (typeof message === "string") {
        // Filter out styled-components prop warnings from Sanity Studio
        if (
          message.includes("React does not recognize the") &&
          message.includes("prop on a DOM element")
        ) {
          return;
        }
        // Filter out hydration mismatch from Sanity Studio styled-components
        if (
          message.includes("hydrated but some attributes") ||
          message.includes("react-hydration-error")
        ) {
          return;
        }
      }
      originalError.apply(console, args);
    };

    console.error = filteredError;

    return () => {
      console.error = originalError;
    };
  }, []);

  return <>{children}</>;
}
