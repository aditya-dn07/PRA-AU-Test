"use client";

import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { WorkWithUsRaisingTheBarSection } from "@/lib/work-with-us-page";
import RichTextRenderer from "@/components/RichTextRenderer";

interface RaisingTheBarProps {
  data?: WorkWithUsRaisingTheBarSection | null;
}

const RaisingTheBar: React.FC<RaisingTheBarProps> = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const heading =
    data?.heading ||
    "Raising the bar in construction through trusted relationships";
  const description =
    data?.description ||
    "Our team at PRA Developments believes in having partnerships with contractors and customers which is built on trust. Our vision is to create a more thriving landscape, ensuring attention to detail, and catering to the needs of both our clients and contractors.";
  const email = data?.email || "paiman@pradevelopments.com.au";
  const phone = publishedAustralianPhone(data?.phone || AU_GENERAL_ENQUIRY_PHONE) || AU_GENERAL_ENQUIRY_PHONE;

  return (
    <section ref={sectionRef} className="py-16 px-4 bg-[#f6f1ea]">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold leading-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {heading}
        </motion.h2>

        {/* Description Paragraph */}
        <motion.div
          className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light mb-12 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <RichTextRenderer
            content={description}
            paragraphClassName="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light"
          />
        </motion.div>

        {/* Contact Information */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {/* Email Contact */}
          <a
            href={`mailto:${email}`}
            className="flex min-w-0 max-w-full items-center gap-3 group cursor-pointer"
          >
            <div className="w-12 h-12 shrink-0 bg-[#ffcb05] rounded-full flex items-center justify-center group-hover:bg-zinc-800 transition-colors duration-300">
              <svg
                className="w-6 h-6 text-zinc-800 group-hover:text-white transition-colors duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="min-w-0 break-all text-base text-zinc-700 urw-bold transition-colors duration-300 group-hover:text-zinc-800 sm:text-lg">
              {email}
            </span>
          </a>

          {/* Phone Contact */}
          <a
            href={australianTelHref(phone)}
            className="flex min-w-0 max-w-full items-center gap-3 group cursor-pointer"
          >
            <div className="w-12 h-12 shrink-0 bg-[#ffcb05] rounded-full flex items-center justify-center group-hover:bg-zinc-800 transition-colors duration-300">
              <svg
                className="w-6 h-6 text-zinc-800 group-hover:text-white transition-colors duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <span className="min-w-0 break-all text-base text-zinc-700 urw-bold transition-colors duration-300 group-hover:text-zinc-800 sm:text-lg">
              {phone}
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default RaisingTheBar;
