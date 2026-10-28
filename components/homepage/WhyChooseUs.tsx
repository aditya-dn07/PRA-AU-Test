"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  getWhyChooseUsSection,
  WhyChooseUsSectionData,
} from "@/lib/why-choose-us-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import RichTextRenderer from "@/components/RichTextRenderer";

interface WhyChooseUsProps {
  initialData?: WhyChooseUsSectionData | null;
}

export default function WhyChooseUs({ initialData }: WhyChooseUsProps = {}) {
  const [whyChooseUsSection, setWhyChooseUsSection] =
    useState<WhyChooseUsSectionData | null>(initialData ?? null);

  useEffect(() => {
    if (initialData !== undefined) return;
    getWhyChooseUsSection().then(setWhyChooseUsSection).catch(console.error);
  }, [initialData]);

  // Default features (fallback)
  const defaultFeatures = [
    {
      title: "Local Expertise",
      description:
        "PRA Development's High End Property Developers in Perth ensure your investment flourishes! As leading experts, we navigate the local market, aligning projects with Perth's growth potential for a smart, future-proof investment.",
      icon: "/homepage/whychooseus/1.svg",
    },
    {
      title: "Premium Finishes",
      description:
        "As leading Property Developers in Perth, we create timeless, high-quality homes that blend exceptional design with enduring craftsmanship, setting the standard for excellence in construction and innovation.",
      icon: "/homepage/whychooseus/2.svg",
    },
    {
      title: "Australian Owned",
      description:
        "As specialists in Property Development Perth, we create luxurious homes that seamlessly blend West Australian style with innovation, ensuring each residence is a masterpiece of quality, comfort, and community-inspired design.",
      icon: "/homepage/whychooseus/3.svg",
    },
    {
      title: "Customer Centric",
      description:
        "As a leading name in High-End Property Development in Perth, we put you first! With bespoke service and meticulous attention to detail, we bring your vision to life—seamlessly, stylishly, and without stress. Let's create something extraordinary together.",
      icon: "/homepage/whychooseus/4.svg",
    },
    {
      title: "Innovative Solutions",
      description:
        "As leading High End Property Developers, we design modern, elegant homes by blending advanced technology with contemporary trends—creating stylish, functional spaces that redefine comfort and sophistication.",
      icon: "/homepage/whychooseus/5.svg",
    },
    {
      title: "Competitive Pricing",
      description:
        "Our Property Developer in Perth team crafts high-quality homes in prime locations at competitive prices, seamlessly blending affordability with excellence to bring your dream home to life. Let's make it happen.",
      icon: "/homepage/whychooseus/6.svg",
    },
  ];

  const features =
    whyChooseUsSection?.features && whyChooseUsSection.features.length > 0
      ? whyChooseUsSection.features.map((feature, index) => ({
          title: feature.title || defaultFeatures[index]?.title || "",
          description:
            feature.description || defaultFeatures[index]?.description || "",
          icon: feature.icon
            ? getSanityImageUrl(feature.icon) ||
              defaultFeatures[index]?.icon ||
              ""
            : defaultFeatures[index]?.icon || "",
        }))
      : defaultFeatures;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  const headerVariants = {
    hidden: {
      opacity: 0,
      y: -30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };


  return (
    <section className="bg-gray-100 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          className="text-center mb-16"
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Small Title */}
          <div className="mb-6">
            <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
              {whyChooseUsSection?.title || "WHY CHOOSE US"}
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto"></span>
            </p>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
            {<RichContent value={getRichField(whyChooseUsSection, "subtitle")} fallback={whyChooseUsSection?.subtitle || "Experience Excellence With Us!"} />}
          </h2>
        </motion.div>

        {/* First Row - Three Feature Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.slice(0, 3).map((feature, index) => (
            <motion.div key={index} className="text-center" variants={cardVariants}>
              <div className="flex justify-center mb-6">
                <Image
                  src={feature.icon}
                  alt={`${feature.title} Icon`}
                  width={64}
                  height={64}
                  className="w-16 h-16"
                />
              </div>
              <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                {feature.title}
              </h3>
              <RichTextRenderer 
                content={feature.description} 
                paragraphClassName="text-base md:text-lg text-zinc-700 leading-relaxed sentient-light mb-4 last:mb-0" 
              />
            </motion.div>
          ))}

          {/* Divider lines positioned in the middle */}
          <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
          <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
        </motion.div>

        {/* Second Row - Three Additional Feature Cards */}
        {features.length > 3 && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {features.slice(3, 6).map((feature, index) => (
              <motion.div
                key={index + 3}
                className="text-center"
                variants={cardVariants}
              >
                <div className="flex justify-center mb-6">
                  <Image
                    src={feature.icon}
                    alt={`${feature.title} Icon`}
                    width={64}
                    height={64}
                    className="w-16 h-16"
                  />
                </div>
                <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                  {feature.title}
                </h3>
                <RichTextRenderer 
                  content={feature.description} 
                  paragraphClassName="text-base md:text-lg text-zinc-700 leading-relaxed sentient-light mb-4 last:mb-0" 
                />
              </motion.div>
            ))}

            {/* Divider lines positioned in the middle */}
            <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
            <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
