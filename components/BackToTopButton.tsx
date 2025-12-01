"use client";

import React from "react";

interface BackToTopButtonProps {
  label?: string;
}

const BackToTopButton: React.FC<BackToTopButtonProps> = ({ label = "BACK TO TOP" }) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm text-white">{label}</span>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-yellow-400 text-black hover:text-white transition-colors"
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

