"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type {
  InvestorsHowItWorksSection,
  InvestorsHowItWorksStep,
} from "@/lib/investors-page";
import RichTextRenderer from "@/components/RichTextRenderer";

const DEFAULT_STEPS: InvestorsHowItWorksStep[] = [
  {
    title: "Get Started",
    description:
      "Speak with our team to discuss your investment goals and review available or upcoming opportunities.",
  },
  {
    title: "Conditional Agreement",
    description:
      "Once you select a property, you'll enter a conditional Agreement for Sale and Purchase with guidance from your solicitor.",
  },
  {
    title: "Due Diligence",
    description:
      "Complete legal, financial, and technical checks to ensure the investment aligns with your objectives.",
  },
  {
    title: "Sit Back & Relax",
    description:
      "We manage construction and provide regular updates. Once titles are issued, settlement is completed.",
  },
  {
    title: "Share Your Experience",
    description:
      "Investor feedback helps others make informed decisions and strengthens our investor community.",
  },
];

const DEFAULT_SECTION: InvestorsHowItWorksSection = {
  sectionLabel: "HOW IT WORKS",
  heading: "How It Works",
  steps: DEFAULT_STEPS,
};

interface HowItWorksSectionProps {
  data: InvestorsHowItWorksSection | null | undefined;
}

export default function HowItWorksSection({ data }: HowItWorksSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  const section = data ?? DEFAULT_SECTION;
  const sectionLabel = section.sectionLabel ?? DEFAULT_SECTION.sectionLabel;
  const heading = section.heading ?? DEFAULT_SECTION.heading;
  const steps =
    section.steps?.length ? section.steps : DEFAULT_STEPS;

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#f9fbfd]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label + line */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="text-sm tracking-[0.2em] uppercase text-zinc-500 urw-bold whitespace-nowrap">
            {sectionLabel}
          </h3>
          <span className="h-px flex-1 max-w-[200px] bg-[#ffcb05]" />
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold leading-tight mb-12 md:mb-16 max-w-4xl"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* 5 steps with connector (dashed arc) */}
        <div className="relative">
          <div className="pointer-events-none absolute left-0 right-0 top-0 h-24">
            <svg
              className="hidden md:block w-full h-full"
              viewBox="0 0 1000 96"
              preserveAspectRatio="none"
              aria-hidden
            >
              {/* 5-point wave: through x 100, 300, 500, 700, 900 */}
              <path
                d="M 100 48 C 200 12, 200 12, 300 48 C 400 84, 400 84, 500 48 C 600 12, 600 12, 700 48 C 800 84, 800 84, 900 48"
                stroke="#d4d4d8"
                strokeWidth="3"
                fill="none"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10 items-start">
            {steps.slice(0, 5).map((step, index) => (
              <motion.div
                key={index}
                className="text-center flex flex-col items-center"
                initial={{ y: 50, opacity: 0 }}
                animate={
                  isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }
                }
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                  delay: 0.1 * (index + 1),
                }}
              >
                <div className="relative mb-4">
                  <div className="w-24 h-24 bg-[#ffcb05] rounded-full flex items-center justify-center mx-auto shrink-0">
                    <span className="text-2xl font-bold text-zinc-900 urw-bold">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  {step.title}
                </h3>
                <RichTextRenderer
                  content={step.description}
                  paragraphClassName="text-base md:text-lg text-zinc-600 sentient-light leading-relaxed max-w-xs mx-auto"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
