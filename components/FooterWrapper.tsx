"use client";

import { usePathname } from "next/navigation";
import FooterContent from "./FooterContent";

export default function FooterWrapper() {
  const pathname = usePathname();
  
  // Don't render Footer in Sanity Studio routes
  // Sanity Studio is at /structure/... (route group (studio) doesn't appear in URL)
  if (pathname?.startsWith("/structure")) {
    return null;
  }

  return <FooterContent />;
}

