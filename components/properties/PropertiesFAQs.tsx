"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  getPropertiesFAQsSection,
  PropertiesFAQsSectionData,
} from "@/lib/properties-faqs-section";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

export default function PropertiesFAQs() {
  const [faqsData, setFaqsData] =
    useState<PropertiesFAQsSectionData | null>(null);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchFAQsData = async () => {
      try {
        const data = await getPropertiesFAQsSection();
        setFaqsData(data);
      } catch (error) {
        console.error("Failed to fetch properties FAQs section:", error);
      }
    };

    fetchFAQsData();
  }, []);

  // Fallback content
  const heading = faqsData?.heading || "Property FAQs";
  const faqs: FAQItem[] = faqsData?.faqs
    ? faqsData.faqs.map((faq, index) => ({
        id: index + 1,
        question: faq.question,
        answer: faq.answer,
      answerRich: getRichField(faq, "answer"),
      }))
    : [
        {
          id: 1,
          question: "Are all properties fixed price?",
          answer:
            "Yes. PRA Developments provides transparent, fixed pricing with inclusions clearly outlined.",
        },
        {
          id: 2,
          question: "What is available right now?",
          answer:
            "Availability changes regularly. View current listings above or contact our team for the latest updates.",
        },
        {
          id: 3,
          question: "Do you offer off‑the‑plan properties?",
          answer:
            "Yes. We clearly explain timelines, contracts, and protections before you proceed.",
        },
        {
          id: 4,
          question: "Can I book a viewing?",
          answer:
            "Yes. Contact us to arrange inspections or receive full project details.",
        },
      ];

  const toggleExpanded = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Vertical Heading */}
          <div className="flex flex-col md:justify-start col-span-1">
            <motion.div
              className="space-y-2"
              initial={{ x: -100, opacity: 0 }}
              animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: 0.2,
              }}
            >
              <h2 className="text-4xl md:text-6xl font-bold md:mb-8 text-zinc-700 urw-bold">
                {heading}
              </h2>
            </motion.div>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="space-y-0 col-span-2">
            {faqs.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div
                  className="py-6 cursor-pointer group"
                  onClick={() => toggleExpanded(item.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedItem === (item.id)}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleExpanded(item.id); } }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-zinc-800 pr-8 urw-bold">
                      {item.question}
                    </h3>
                    <div className="flex-shrink-0">
                      <div
                        className={`w-6 h-6 transition-transform duration-200 ${
                          expandedItem === item.id ? "rotate-45" : ""
                        }`}
                      >
                        <Image
                          src="/plus.svg"
                          alt="Expand"
                          width={24}
                          height={24}
                          className="text-zinc-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedItem === item.id
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 pt-2">
                    <p className="text-zinc-700 leading-relaxed sentient-light md:text-[18px]">
                      {<RichContent value={getRichField(item, "answer")} fallback={item.answer} />}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                {index < faqs.length - 1 && (
                  <div className="border-t border-gray-200" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
