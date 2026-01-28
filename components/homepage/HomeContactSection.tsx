"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HiMail, HiPhone } from "react-icons/hi";
import {
  getHomeContactSection,
  HomeContactSectionData,
} from "@/lib/home-contact-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

interface HomeContactSectionProps {
  initialData?: HomeContactSectionData | null;
}

export default function HomeContactSection({
  initialData,
}: HomeContactSectionProps = {}) {
  const [contactData, setContactData] =
    useState<HomeContactSectionData | null>(initialData ?? null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    if (initialData !== undefined) return;
    getHomeContactSection().then(setContactData).catch(console.error);
  }, [initialData]);

  // Fallback content
  const heading = contactData?.heading || "CONTACT US";
  const content =
    contactData?.content ||
    "Contact us today to book a visit and take the first step towards discovering your perfect house.";
  const email = contactData?.email || "paiman@pradevelopments.com.au";
  const phone = contactData?.phone || "+61 424 715 722";
  const contactImage = contactData?.image
    ? getSanityImageUrl(contactData.image)
    : "/hero/Elizabeth_Quay_Pedestrian_Bridge_April_2017-1.webp";

  return (
    <section
      ref={ref}
      className="relative py-0 border-y-4 border-[#ffcb05] overflow-hidden"
    >
      <div className="flex flex-col md:flex-row h-auto md:min-h-[600px] lg:min-h-[700px]">
        {/* Left Column - Image (50% width) */}
        <div className="relative w-full md:w-1/2 h-64 md:h-full min-h-[400px] md:min-h-[600px] lg:min-h-[700px]">
          <Image
            src={contactImage}
            alt="Contact Us"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right Column - Contact Info (50% width) */}
        <div className="w-full md:w-1/2 bg-zinc-800 flex items-end justify-end p-8 md:p-12 lg:p-16">
          <motion.div
            className="w-full max-w-2xl text-right"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Heading - Right Aligned */}
            <div className="mb-8 md:mb-12 flex flex-col items-end">
              <h2 className="text-sm tracking-[0.2em] uppercase text-white urw-bold mb-2">
                {heading}
              </h2>
              <div className="h-1 w-20 bg-[#ffcb05]"></div>
            </div>

            {/* Main Call-to-Action Text - Right Aligned */}
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white urw-bold mb-12 md:mb-16 leading-tight text-right">
              {content}
            </p>

            {/* Contact Information - Right Aligned */}
            <div className="space-y-6 flex flex-col">
              {/* Email */}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 group justify-end"
              >
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffcb05] transition-colors">
                  <HiMail className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                </div>
                <span className="text-white text-lg md:text-xl sentient-light">
                  {email}
                </span>
              </a>

              {/* Phone */}
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex items-center gap-4 group justify-end"
              >
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#ffcb05] transition-colors">
                  <HiPhone className="w-6 h-6 text-white group-hover:text-black transition-colors" />
                </div>
                <span className="text-white text-lg md:text-xl sentient-light">
                  {phone}
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
