"use client";

import React from "react";

interface BackToTopButtonProps {
  label?: string;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({ label = "BACK TO TOP" }) => {
  return (
    <div className="site-back-to-top flex items-center space-x-2">
      <span className="text-[12px] tracking-[0.2em] uppercase text-white urw-bold">{label}</span>
      <button
        aria-label={label}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-[#ffcb05] text-black transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </div>
  );
};

export default BackToTopButton;

